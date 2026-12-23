/* =====================================================================
   CONFIGURAÇÃO DO MÓDULO DE CONTAS — preencha UMA vez (ver GUIA-FIREBASE.md)

   Estes valores NÃO são segredos. A segurança está nas regras do Firestore
   (firestore.rules). NUNCA coloque aqui: chave de servidor, API
   secret do Cloudinary, senha de qualquer tipo.
   ===================================================================== */

/* Firebase: Console → Configurações do projeto → Seus apps → App da Web */
export const FIREBASE_CONFIG = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: ''
};

/* Cloudinary: Dashboard → "Cloud name" e um Upload preset do tipo Unsigned */
export const CLOUDINARY = {
  cloudName: '',
  uploadPreset: ''
};

/* Versão do texto de consentimento (aumente quando a política mudar) */
export const VERSAO_CONSENTIMENTO = 'rascunho-1';

export function firebaseConfigurado() {
  return Boolean(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId && FIREBASE_CONFIG.authDomain && FIREBASE_CONFIG.appId);
}
export function cloudinaryConfigurado() {
  return Boolean(CLOUDINARY.cloudName && CLOUDINARY.uploadPreset);
}
