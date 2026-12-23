/* Tela de conta: só controla a interface. Regras ficam em contas.js. */
import * as C from './conta-logica.js';
import { validarNome, normalizarWhatsapp, validarEmail, validarSenha, mascararWhatsapp, formatarWhatsapp, codigoPaciente, iniciais, mensagemErro } from './conta-validacao.js';
import { enviarImagem, cloudinaryPronto, miniatura } from './conta-cloudinary.js';

const $ = (id) => document.getElementById(id);
const VIEWS = ['carregando', 'config', 'erro', 'auth', 'verificar', 'completar', 'conta'];
let ciclo = 0;          /* descarta respostas antigas quando o login muda no meio */
let sondagem = null;    /* verifica o e-mail de tempos em tempos */
let perfilAtual = null;
let abaInicial = 'entrar'; /* 'cadastro' quando a página abre com ?aba=cadastro */
function limparFormularios() { ['f-login', 'f-cadastro', 'f-completar'].forEach((id) => $(id).reset()); }

function ver(nome) {
  VIEWS.forEach((v) => { $('v-' + v).hidden = v !== nome; });
  if (nome !== 'verificar') pararSondagem();
}
function msg(texto, tipo) {
  const e = $('msg');
  e.textContent = texto; e.className = 'aviso ' + (tipo || 'erro'); e.hidden = false;
}
function limparMsg() { const e = $('msg'); e.hidden = true; e.textContent = ''; }
async function executar(botao, tarefa) {
  limparMsg();
  botao.disabled = true;
  try { return await tarefa(); }
  catch (e) { msg(e && e.local ? e.message : mensagemErro(e)); return undefined; }
  finally { botao.disabled = false; }
}

/* ---------- Roteamento por estado ---------- */
async function rotear(u) {
  const meu = ++ciclo;
  limparMsg();
  limparFormularios();
  if (!u) { perfilAtual = null; trocarAba(abaInicial); abaInicial = 'entrar'; ver('auth'); return; }
  if (!u.emailVerified) { $('email-verificar').textContent = u.email || ''; ver('verificar'); iniciarSondagem(); return; }

  ver('carregando');
  let perfil;
  try { perfil = await C.buscarPerfil(u.uid); }
  catch (e) { if (meu !== ciclo) return; $('erro-texto').textContent = mensagemErro(e); ver('erro'); return; }
  if (meu !== ciclo) return;

  if (perfil) { mostrarConta(u, perfil); return; }

  /* Sem perfil ainda. Se o cadastro foi feito aqui com todos os dados, cria direto. */
  const r = C.lerRascunho(u.uid);
  if (r && r.consentimento === true) {
    try {
      const novo = await C.criarPerfil(u, { nome: r.nome, whatsapp: r.whatsapp, consentimento: true });
      if (meu !== ciclo) return;
      mostrarConta(u, novo); msg('Cadastro concluído. Bem-vindo(a)!', 'ok'); return;
    } catch (e) {
      if (meu !== ciclo) return;
      if (e && e.code === 'perfil-existente') { rotear(u); return; }
      msg(mensagemErro(e));
    }
  }
  $('p-nome').value = (r && r.nome) || u.displayName || '';
  $('p-whats').value = r && r.whatsapp ? mascararWhatsapp(r.whatsapp) : '';
  $('p-consent').checked = false;
  ver('completar');
}

function mostrarConta(u, perfil) {
  perfilAtual = perfil;
  $('c-titulo').textContent = perfil.nome;
  $('c-codigo').textContent = codigoPaciente(perfil.numero);
  $('c-papel').textContent = perfil.papel === 'profissional' ? 'Profissional' : 'Paciente';
  $('e-email').value = perfil.email || u.email || '';
  $('e-nome').value = perfil.nome;
  $('e-whats').value = formatarWhatsapp(perfil.whatsapp);
  $('l-painel').hidden = perfil.papel !== 'profissional';
  const av = $('avatar');
  av.textContent = '';
  const url = perfil.foto ? miniatura(perfil.foto, 160) : '';
  if (url && /^https:\/\/res\.cloudinary\.com\//.test(url)) {
    const img = document.createElement('img');
    img.src = url; img.alt = ''; img.width = 72; img.height = 72;
    av.appendChild(img);
  } else { av.textContent = iniciais(perfil.nome); }
  $('e-foto').disabled = !cloudinaryPronto();
  $('ajuda-foto').textContent = cloudinaryPronto() ? 'JPG, PNG ou WebP. A imagem é reduzida e sem localização antes do envio.' : 'O envio de fotos será ativado quando o Cloudinary for configurado.';
  ver('conta');
}

/* ---------- Verificação de e-mail ---------- */
function iniciarSondagem() {
  pararSondagem();
  sondagem = setInterval(async () => {
    try {
      const u = await C.recarregarUsuario();
      if (u && u.emailVerified) { pararSondagem(); rotear(u); }
    } catch (_) { /* tenta de novo no próximo ciclo */ }
  }, 5000);
}
function pararSondagem() { if (sondagem) { clearInterval(sondagem); sondagem = null; } }

/* ---------- Eventos ---------- */
function trocarAba(aba) {
  const cadastro = aba === 'cadastro';
  $('f-login').hidden = cadastro; $('f-cadastro').hidden = !cadastro;
  $('t-entrar').setAttribute('aria-selected', String(!cadastro));
  $('t-criar').setAttribute('aria-selected', String(cadastro));
  limparMsg();
}
$('t-entrar').addEventListener('click', () => trocarAba('entrar'));
$('t-criar').addEventListener('click', () => trocarAba('cadastro'));

['c-whats', 'p-whats', 'e-whats'].forEach((id) => $(id).addEventListener('input', (e) => { e.target.value = mascararWhatsapp(e.target.value); }));

$('f-login').addEventListener('submit', (ev) => {
  ev.preventDefault();
  executar($('b-entrar'), () => C.entrarComEmail($('l-email').value, $('l-senha').value));
});

$('b-esqueci').addEventListener('click', async () => {
  limparMsg();
  const e = validarEmail($('l-email').value);
  if (!e.ok) { msg('Digite seu e-mail no campo acima e toque em "Esqueci minha senha".'); return; }
  try { await C.redefinirSenha(e.valor); }
  catch (er) { if (er && (er.code === 'auth/network-request-failed' || er.code === 'auth/too-many-requests')) { msg(mensagemErro(er)); return; } }
  msg('Se esse e-mail tiver cadastro, enviamos um link para criar uma nova senha.', 'ok');
});

$('f-cadastro').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const n = validarNome($('c-nome').value); if (!n.ok) return msg(n.erro);
  const w = normalizarWhatsapp($('c-whats').value); if (!w.ok) return msg(w.erro);
  const e = validarEmail($('c-email').value); if (!e.ok) return msg(e.erro);
  const s = validarSenha($('c-senha').value); if (!s.ok) return msg(s.erro);
  if ($('c-senha').value !== $('c-senha2').value) return msg('As senhas não são iguais.');
  if (!$('c-consent').checked) return msg('Marque a caixa de concordância para criar a conta.');
  executar($('b-criar'), () => C.cadastrarComEmail({ email: e.valor, senha: $('c-senha').value, nome: n.valor, whatsapp: w.valor, consentimento: true }));
});

$('b-google').addEventListener('click', () => executar($('b-google'), () => C.entrarComGoogle()));

$('f-completar').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const n = validarNome($('p-nome').value); if (!n.ok) return msg(n.erro);
  const w = normalizarWhatsapp($('p-whats').value); if (!w.ok) return msg(w.erro);
  if (!$('p-consent').checked) return msg('Marque a caixa de concordância para concluir o cadastro.');
  executar($('b-concluir'), async () => {
    const u = C.usuarioAtual();
    try {
      const perfil = await C.criarPerfil(u, { nome: n.valor, whatsapp: w.valor, consentimento: true });
      mostrarConta(u, perfil); msg('Cadastro concluído. Bem-vindo(a)!', 'ok');
    } catch (e) {
      if (e && e.code === 'perfil-existente') { rotear(u); return; }
      throw e;
    }
  });
});

$('b-verifiquei').addEventListener('click', () => executar($('b-verifiquei'), async () => {
  const u = await C.recarregarUsuario();
  if (u && u.emailVerified) rotear(u); else msg('Ainda não encontramos a confirmação. Clique no link do e-mail e tente de novo.');
}));
let ultimoEnvio = 0;
$('b-reenviar').addEventListener('click', () => executar($('b-reenviar'), async () => {
  const falta = 30000 - (Date.now() - ultimoEnvio);
  if (falta > 0) { msg('Aguarde ' + Math.ceil(falta / 1000) + ' segundos para reenviar.'); return; }
  await C.enviarVerificacao(C.usuarioAtual());
  ultimoEnvio = Date.now();
  msg('E-mail reenviado. Confira também o spam.', 'ok');
}));

$('f-perfil').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const n = validarNome($('e-nome').value); if (!n.ok) return msg(n.erro);
  const w = normalizarWhatsapp($('e-whats').value); if (!w.ok) return msg(w.erro);
  executar($('b-salvar'), async () => {
    const u = C.usuarioAtual();
    const perfil = await C.atualizarPerfil(u.uid, { nome: n.valor, whatsapp: w.valor, foto: perfilAtual.foto });
    mostrarConta(u, perfil); msg('Dados atualizados.', 'ok');
  });
});

$('e-foto').addEventListener('change', async (ev) => {
  const arquivo = ev.target.files[0];
  if (!arquivo) return;
  limparMsg(); ev.target.disabled = true;
  try {
    const url = await enviarImagem(arquivo, { maxLado: 512 });
    const u = C.usuarioAtual();
    const perfil = await C.atualizarPerfil(u.uid, { nome: perfilAtual.nome, whatsapp: perfilAtual.whatsapp, foto: url });
    mostrarConta(u, perfil); msg('Foto atualizada.', 'ok');
  } catch (e) { msg(mensagemErro(e)); }
  finally { ev.target.value = ''; ev.target.disabled = !cloudinaryPronto(); }
});

const sair = () => C.sair().catch((e) => msg(mensagemErro(e)));
['b-sair', 'b-sair-erro', 'b-sair-verificar', 'b-sair-completar'].forEach((id) => $(id).addEventListener('click', sair));
$('b-tentar').addEventListener('click', () => { if (C.sdkIndisponivel) location.reload(); else rotear(C.usuarioAtual()); });

/* ---------- Início ---------- */
(async function iniciar() {
  if (new URLSearchParams(location.search).get('aba') === 'cadastro') abaInicial = 'cadastro';
  if (C.sdkIndisponivel) { $('erro-texto').textContent = 'Não foi possível carregar o serviço de login. Verifique sua conexão com a internet e tente de novo.'; ver('erro'); return; }
  if (!C.pronto) { ver('config'); return; }
  const erroRedirect = await C.resultadoRedirecionamento();
  if (erroRedirect) msg(mensagemErro(erroRedirect));
  C.observar((u) => { rotear(u); });
})();
