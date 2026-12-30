// OPCIONAL: coloque aqui a configuração pública do seu projeto Firebase.
// Deixe null para usar o aplicativo completamente em modo local/offline.
// Não coloque segredos ou chaves privadas neste arquivo.
// Projeto falefacil (plano Spark). Estes valores são públicos (vão no site de qualquer jeito); a proteção está
// nas regras do Firestore e no App Check. O Tutor online só liga quando appCheckSiteKey estiver aqui (docs/TUTOR_IA.md).
window.UAIBRAIN_LINGUAS_FIREBASE_CONFIG = {
  apiKey: "AIzaSyA2EjSB_TH4w9Sf8jZDh96wmTpFnRDextU",
  authDomain: "falefacil.firebaseapp.com",
  projectId: "falefacil",
  storageBucket: "falefacil.firebasestorage.app",
  messagingSenderId: "437179634783",
  appId: "1:437179634783:web:f3ab5909973f037d1cb7ea",
  measurementId: "G-1P26QV4ZXV",
  // App Check com reCAPTCHA Enterprise (chave do SITE, pública). Liga o Tutor online com o Gemini.
  appCheckSiteKey: "6LeXA1UuAAAAAL0PPZ6oodHa7XY-ymWDhWIrvNCP",
  appCheckProvider: "enterprise"
};
/* Exemplo:
window.UAIBRAIN_LINGUAS_FIREBASE_CONFIG = {
  apiKey: "...", authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto", appId: "...",
  // Recomendado: chave de site do reCAPTCHA v3 registrada no App Check (ver docs/APP_CHECK.md).
  // Obrigatória para o Tutor online com o Gemini (ver docs/TUTOR_IA.md).
  appCheckSiteKey: "...",
  // Opcionais do Tutor online: outro modelo do Gemini, ou false para desligar só a IA online.
  // aiModel: "gemini-3.5-flash-lite", aiTutor: false
};
*/

// Somente testes locais, nunca é habilitado por padrão.
// Para testes com `firebase emulators:start --project demo-uaibrain-linguas`,
// defina o objeto abaixo como {enabled:true,authPort:9099,firestorePort:8080}
// e abra o site via http://127.0.0.1:PORTA (não em produção).
window.UAIBRAIN_LINGUAS_FIREBASE_EMULATORS = null;
