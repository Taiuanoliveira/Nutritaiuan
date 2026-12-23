/* Regras de negócio de contas: login, cadastro, perfil.
   Nada de tela aqui — a tela (conta.js) só chama estas funções. */
import * as F from './conta-firebase.js';
import { VERSAO_CONSENTIMENTO } from './conta-config.js';
import { validarNome, normalizarWhatsapp, validarEmail, validarSenha } from './conta-validacao.js';

/* 'local' = a mensagem já está em português e pode ser mostrada como está */
function erro(code, mensagem) { const e = new Error(mensagem || code); e.code = code; e.local = Boolean(mensagem); return e; }

export const pronto = F.pronto;
export const sdkIndisponivel = F.sdkIndisponivel;
export function usuarioAtual() { return F.auth ? F.auth.currentUser : null; }
export function observar(callback) { return F.onAuthStateChanged(F.auth, callback); }

/* ---------- Entrar / cadastrar ---------- */
export async function entrarComEmail(email, senha) {
  const e = validarEmail(email);
  if (!e.ok) throw erro('auth/invalid-email', e.erro);
  if (!senha) throw erro('auth/invalid-credential');
  const r = await F.signInWithEmailAndPassword(F.auth, e.valor, senha);
  return r.user;
}

export async function entrarComGoogle() {
  const provedor = new F.GoogleAuthProvider();
  provedor.setCustomParameters({ prompt: 'select_account' });
  try {
    const r = await F.signInWithPopup(F.auth, provedor);
    return r.user;
  } catch (e) {
    if (e && e.code === 'auth/popup-blocked') { await F.signInWithRedirect(F.auth, provedor); return null; }
    throw e;
  }
}

/* Chamada ao abrir a página: captura erros de um login por redirecionamento */
export async function resultadoRedirecionamento() {
  try { await F.getRedirectResult(F.auth); return null; } catch (e) { return e; }
}

/* Cria o acesso (e-mail+senha) e envia o e-mail de verificação.
   O perfil (nome, WhatsApp, código) só é criado depois que o e-mail for confirmado. */
export async function cadastrarComEmail({ email, senha, nome, whatsapp, consentimento }) {
  if (consentimento !== true) throw erro('validacao', 'É necessário aceitar o uso dos dados para criar o cadastro.');
  const n = validarNome(nome); if (!n.ok) throw erro('validacao', n.erro);
  const w = normalizarWhatsapp(whatsapp); if (!w.ok) throw erro('validacao', w.erro);
  const e = validarEmail(email); if (!e.ok) throw erro('auth/invalid-email', e.erro);
  const s = validarSenha(senha); if (!s.ok) throw erro('auth/weak-password', s.erro);
  const r = await F.createUserWithEmailAndPassword(F.auth, e.valor, s.valor);
  guardarRascunho(r.user.uid, { nome: n.valor, whatsapp: w.valor, consentimento: true });
  try { await enviarVerificacao(r.user); } catch (_) { /* a tela oferece "reenviar" */ }
  return r.user;
}

export function enviarVerificacao(usuario) {
  return F.sendEmailVerification(usuario, { url: location.href.split('#')[0] });
}

/* Atualiza o usuário E o token: as regras do Firestore enxergam o e-mail como
   verificado só depois que o token é renovado. */
export async function recarregarUsuario() {
  const u = F.auth.currentUser;
  if (!u) return null;
  await u.reload();
  await u.getIdToken(true);
  return F.auth.currentUser;
}

export function redefinirSenha(email) {
  const e = validarEmail(email);
  if (!e.ok) return Promise.reject(erro('auth/invalid-email', e.erro));
  return F.sendPasswordResetEmail(F.auth, e.valor, { url: location.href.split('#')[0] });
}

export function sair() { limparRascunhos(); return F.signOut(F.auth); }

/* ---------- Rascunho de cadastro (só na aba, só até criar o perfil) ---------- */
const CHAVE = 'nutri-rascunho-cadastro';
function guardarRascunho(uid, dados) { try { sessionStorage.setItem(CHAVE, JSON.stringify({ uid, ...dados })); } catch (_) {} }
export function lerRascunho(uid) {
  try { const d = JSON.parse(sessionStorage.getItem(CHAVE)); return d && d.uid === uid ? d : null; } catch (_) { return null; }
}
export function limparRascunhos() { try { sessionStorage.removeItem(CHAVE); } catch (_) {} }

/* ---------- Perfil no Firestore ---------- */
export async function buscarPerfil(uid) {
  const s = await F.getDoc(F.doc(F.db, 'users', uid));
  return s.exists() ? s.data() : null;
}

/* Cria o perfil com número permanente de paciente (PAC-000001, 000002…).
   Contador e perfil são gravados na MESMA transação: ou os dois, ou nenhum. */
export async function criarPerfil(usuario, { nome, whatsapp, consentimento }) {
  const n = validarNome(nome); if (!n.ok) throw erro('validacao', n.erro);
  const w = normalizarWhatsapp(whatsapp); if (!w.ok) throw erro('validacao', w.erro);
  if (consentimento !== true) throw erro('validacao', 'É necessário aceitar o uso dos dados para criar o cadastro.');
  if (!usuario.email) throw erro('validacao', 'Sua conta não tem e-mail.');

  const refContador = F.doc(F.db, 'meta', 'contadorPacientes');
  const refPerfil = F.doc(F.db, 'users', usuario.uid);
  await F.runTransaction(F.db, async (tx) => {
    const existente = await tx.get(refPerfil);
    if (existente.exists()) throw erro('perfil-existente');
    const c = await tx.get(refContador);
    if (!c.exists()) throw erro('contador-ausente');
    const proximo = Number(c.data().ultimo) + 1;
    tx.update(refContador, { ultimo: proximo });
    tx.set(refPerfil, {
      uid: usuario.uid,
      numero: proximo,
      nome: n.valor,
      whatsapp: w.valor,
      email: usuario.email,
      foto: '',
      papel: 'paciente',
      situacao: 'ativo',
      consentimento: { aceito: true, versao: VERSAO_CONSENTIMENTO, em: F.serverTimestamp() },
      criadoEm: F.serverTimestamp(),
      atualizadoEm: F.serverTimestamp()
    });
  });
  limparRascunhos();
  return buscarPerfil(usuario.uid);
}

/* Só estes três campos podem ser alterados pelo próprio usuário */
export async function atualizarPerfil(uid, { nome, whatsapp, foto }) {
  const n = validarNome(nome); if (!n.ok) throw erro('validacao', n.erro);
  const w = normalizarWhatsapp(whatsapp); if (!w.ok) throw erro('validacao', w.erro);
  await F.updateDoc(F.doc(F.db, 'users', uid), {
    nome: n.valor, whatsapp: w.valor, foto: foto || '', atualizadoEm: F.serverTimestamp()
  });
  return buscarPerfil(uid);
}
