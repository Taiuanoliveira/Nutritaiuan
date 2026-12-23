/* Envio de imagens ao Cloudinary (upload "unsigned").
   Usado para foto de perfil e, depois, capas de e-books e imagens do site.
   NÃO use para documentos clínicos (exames etc.): o link é público. */
import { CLOUDINARY, cloudinaryConfigurado } from './conta-config.js';

const TIPOS = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_ORIGINAL = 8 * 1024 * 1024;

function erro(code) { const e = new Error(code); e.code = code; return e; }

/* Reduz a imagem (lado maior = max px) e regrava como JPEG.
   Efeitos: arquivo leve e remoção de metadados (inclusive localização GPS). */
async function reduzir(arquivo, max) {
  let bmp;
  try { bmp = await createImageBitmap(arquivo, { imageOrientation: 'from-image' }); }
  catch (_) { bmp = await createImageBitmap(arquivo); } /* navegadores que não aceitam a opção */
  const escala = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * escala), h = Math.round(bmp.height * escala);
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
  ctx.drawImage(bmp, 0, 0, w, h);
  return new Promise((ok, falha) => canvas.toBlob((b) => (b ? ok(b) : falha(erro('arquivo-invalido'))), 'image/jpeg', 0.86));
}

export function cloudinaryPronto() { return cloudinaryConfigurado(); }

/* Retorna a URL https segura da imagem enviada */
export async function enviarImagem(arquivo, { maxLado = 512 } = {}) {
  if (!cloudinaryConfigurado()) throw erro('cloudinary-nao-configurado');
  if (!arquivo || !TIPOS.includes(arquivo.type)) throw erro('arquivo-invalido');
  if (arquivo.size > MAX_ORIGINAL) throw erro('arquivo-grande');
  let blob;
  try { blob = await reduzir(arquivo, maxLado); } catch (_) { throw erro('arquivo-invalido'); }
  const fd = new FormData();
  fd.append('file', blob, 'imagem.jpg');
  fd.append('upload_preset', CLOUDINARY.uploadPreset);
  let resp;
  try {
    resp = await fetch('https://api.cloudinary.com/v1_1/' + encodeURIComponent(CLOUDINARY.cloudName) + '/image/upload', { method: 'POST', body: fd });
  } catch (_) { throw erro('upload-falhou'); }
  if (!resp.ok) throw erro('upload-falhou');
  const dados = await resp.json();
  if (!dados.secure_url || !/^https:\/\/res\.cloudinary\.com\//.test(dados.secure_url)) throw erro('upload-falhou');
  return dados.secure_url;
}

/* Miniatura quadrada centrada no rosto, formato e qualidade automáticos */
export function miniatura(url, tam = 160) {
  if (!/^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\//.test(url || '')) return url || '';
  return url.replace('/image/upload/', '/image/upload/c_fill,g_face,w_' + tam + ',h_' + tam + ',f_auto,q_auto/');
}
