/* Validações puras (sem Firebase e sem tela). Reutilizadas por todos os módulos. */

/* DDDs brasileiros válidos */
const DDDS = new Set([
  11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35, 37, 38,
  41, 42, 43, 44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 63, 64, 65, 66, 67, 68, 69,
  71, 73, 74, 75, 77, 79, 81, 82, 83, 84, 85, 86, 87, 88, 89, 91, 92, 93, 94, 95, 96, 97, 98, 99
]);

export function limparEspacos(t) {
  return String(t == null ? '' : t).replace(/\s+/g, ' ').trim();
}

/* Nome completo: pelo menos duas palavras, só letras e . ' - */
export function validarNome(entrada) {
  const valor = limparEspacos(entrada);
  if (!valor) return { ok: false, erro: 'Informe seu nome completo.' };
  if (valor.length < 5 || valor.length > 100) return { ok: false, erro: 'O nome deve ter entre 5 e 100 caracteres.' };
  const partes = valor.split(' ');
  if (partes.length < 2) return { ok: false, erro: 'Informe nome e sobrenome.' };
  const parte = /^\p{L}[\p{L}'’.\-]*$/u;
  if (!partes.every((p) => parte.test(p))) return { ok: false, erro: 'Use apenas letras no nome.' };
  if (partes[0].length < 2 || partes[partes.length - 1].length < 2) return { ok: false, erro: 'Informe nome e sobrenome completos, sem abreviar.' };
  return { ok: true, valor };
}

/* WhatsApp brasileiro de celular → '+55DDD9XXXXXXXX' */
export function normalizarWhatsapp(entrada) {
  let d = String(entrada == null ? '' : entrada).replace(/\D/g, '');
  if (!d) return { ok: false, erro: 'Informe seu WhatsApp com DDD.' };
  if (d.startsWith('55') && (d.length === 12 || d.length === 13)) d = d.slice(2);
  if (d.startsWith('0') && d.length === 12) d = d.slice(1);
  if (d.length !== 11) return { ok: false, erro: 'Use DDD + número com 9 dígitos. Ex.: (75) 99999-9999.' };
  if (!DDDS.has(Number(d.slice(0, 2)))) return { ok: false, erro: 'DDD inválido.' };
  if (d[2] !== '9') return { ok: false, erro: 'Informe um número de celular (começa com 9 depois do DDD).' };
  if (/^(\d)\1+$/.test(d.slice(2))) return { ok: false, erro: 'Número de WhatsApp inválido.' };
  return { ok: true, valor: '+55' + d };
}

/* '+5575999999999' → '(75) 99999-9999' */
export function formatarWhatsapp(e164) {
  const d = String(e164 || '').replace(/\D/g, '').replace(/^55/, '');
  if (d.length !== 11) return String(e164 || '');
  return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
}

/* Máscara enquanto digita: (75) 99999-9999 */
export function mascararWhatsapp(entrada) {
  let d = String(entrada || '').replace(/\D/g, '');
  if (d.startsWith('55') && d.length > 11) d = d.slice(2);
  d = d.slice(0, 11);
  if (d.length <= 2) return d ? '(' + d : '';
  if (d.length <= 7) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
  return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
}

export function validarEmail(entrada) {
  const valor = limparEspacos(entrada).toLowerCase();
  if (!valor) return { ok: false, erro: 'Informe seu e-mail.' };
  if (valor.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) return { ok: false, erro: 'E-mail inválido.' };
  return { ok: true, valor };
}

export function validarSenha(senha) {
  const s = String(senha == null ? '' : senha);
  if (s.length < 8) return { ok: false, erro: 'A senha deve ter pelo menos 8 caracteres.' };
  if (s.length > 128) return { ok: false, erro: 'A senha é longa demais.' };
  if (!/[A-Za-z]/.test(s) || !/\d/.test(s)) return { ok: false, erro: 'Use letras e números na senha.' };
  return { ok: true, valor: s };
}

/* 128 → 'PAC-000128'. O número é permanente e nunca reutilizado. */
export function codigoPaciente(numero) {
  const n = Number(numero);
  if (!Number.isInteger(n) || n < 1) return '—';
  return 'PAC-' + String(n).padStart(6, '0');
}

export function iniciais(nome) {
  const p = limparEspacos(nome).split(' ').filter(Boolean);
  if (!p.length) return '?';
  return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase();
}

/* Mensagens em português para os códigos de erro do Firebase */
export function mensagemErro(erro) {
  const c = (erro && erro.code) || '';
  const mapa = {
    'auth/invalid-email': 'E-mail inválido.',
    'auth/user-not-found': 'E-mail ou senha incorretos.',
    'auth/wrong-password': 'E-mail ou senha incorretos.',
    'auth/invalid-credential': 'E-mail ou senha incorretos.',
    'auth/invalid-login-credentials': 'E-mail ou senha incorretos.',
    'auth/email-already-in-use': 'Esse e-mail já tem cadastro. Entre ou use "Esqueci minha senha".',
    'auth/weak-password': 'Senha fraca. Use pelo menos 8 caracteres, com letras e números.',
    'auth/too-many-requests': 'Muitas tentativas. Aguarde alguns minutos e tente de novo.',
    'auth/network-request-failed': 'Sem conexão. Verifique sua internet.',
    'auth/popup-closed-by-user': 'A janela do Google foi fechada antes de concluir.',
    'auth/cancelled-popup-request': 'A janela do Google foi fechada antes de concluir.',
    'auth/popup-blocked': 'O navegador bloqueou a janela do Google. Permita pop-ups e tente de novo.',
    'auth/account-exists-with-different-credential': 'Esse e-mail já está cadastrado com outro método de entrada. Entre com e-mail e senha.',
    'auth/unauthorized-domain': 'Este endereço do site não está autorizado no Firebase (veja o guia, passo "Domínios autorizados").',
    'auth/operation-not-allowed': 'Esse método de entrada não está ativado no Firebase (veja o guia).',
    'auth/user-disabled': 'Esta conta foi desativada.',
    'permission-denied': 'Sem permissão para esta operação. Verifique se o e-mail foi confirmado e se as regras do Firestore foram publicadas.',
    'unavailable': 'Serviço indisponível no momento. Tente novamente.',
    'perfil-existente': 'Seu cadastro já existe.',
    'contador-ausente': 'O contador de pacientes não foi criado no Firestore (veja o guia, passo "Contador").',
    'cloudinary-nao-configurado': 'O envio de fotos ainda não está configurado.',
    'arquivo-invalido': 'Escolha uma imagem JPG, PNG ou WebP.',
    'arquivo-grande': 'A imagem é grande demais (máximo 8 MB).',
    'upload-falhou': 'Não foi possível enviar a foto. Tente novamente.'
  };
  return mapa[c] || 'Algo deu errado. Tente novamente.';
}
