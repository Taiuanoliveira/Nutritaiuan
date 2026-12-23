/* Único ponto de contato com o SDK do Firebase.
   Se um dia trocar de versão, mude SÓ a constante V abaixo. */
import { FIREBASE_CONFIG, firebaseConfigurado } from './conta-config.js';

const V = '10.14.1';
const BASE = 'https://www.gstatic.com/firebasejs/' + V + '/';

/* Se o navegador não conseguir baixar o SDK (sem internet, bloqueio), a tela mostra um aviso em vez de travar */
let A = {}, S = {}, initializeApp = null;
export let sdkIndisponivel = false;
try {
  ({ initializeApp } = await import(BASE + 'firebase-app.js'));
  A = await import(BASE + 'firebase-auth.js');
  S = await import(BASE + 'firebase-firestore.js');
} catch (_) { sdkIndisponivel = true; }

export const pronto = firebaseConfigurado() && !sdkIndisponivel;
export const app = pronto ? initializeApp(FIREBASE_CONFIG) : null;
export const auth = pronto ? A.getAuth(app) : null;
export const db = pronto ? S.getFirestore(app) : null;
if (auth) auth.languageCode = 'pt-BR';

/* Autenticação */
export const onAuthStateChanged = A.onAuthStateChanged;
export const createUserWithEmailAndPassword = A.createUserWithEmailAndPassword;
export const signInWithEmailAndPassword = A.signInWithEmailAndPassword;
export const signInWithPopup = A.signInWithPopup;
export const signInWithRedirect = A.signInWithRedirect;
export const getRedirectResult = A.getRedirectResult;
export const GoogleAuthProvider = A.GoogleAuthProvider;
export const sendEmailVerification = A.sendEmailVerification;
export const sendPasswordResetEmail = A.sendPasswordResetEmail;
export const signOut = A.signOut;

/* Firestore */
export const doc = S.doc;
export const getDoc = S.getDoc;
export const updateDoc = S.updateDoc;
export const runTransaction = S.runTransaction;
export const serverTimestamp = S.serverTimestamp;
