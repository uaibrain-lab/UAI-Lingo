// App do Firebase e App Check usados pela sincronização e pelo Tutor online.
// Um só lugar para iniciar os dois: o App Check não pode ser ligado duas vezes no mesmo app.
export const FIREBASE_SDK='https://www.gstatic.com/firebasejs/11.10.0/';
let appCheckPending=null;
export const firebaseConfig=()=>globalThis.window?.UAIBRAIN_LINGUAS_FIREBASE_CONFIG||null;
export async function firebaseApp(load=f=>import(FIREBASE_SDK+f)){
 const cfg=firebaseConfig();if(!cfg?.apiKey||!cfg?.projectId)throw Error('Configure firebase-config.js primeiro.');
 const app=await load('firebase-app.js');return app.getApps().length?app.getApp():app.initializeApp(cfg);
}
// Liga o App Check uma vez (chave do reCAPTCHA v3 em firebase-config.js). Devolve false quando não há chave.
export function ensureAppCheck(firebaseAppInstance,load=f=>import(FIREBASE_SDK+f)){
 const siteKey=firebaseConfig()?.appCheckSiteKey;if(!siteKey)return Promise.resolve(false);
 appCheckPending??=load('firebase-app-check.js').then(check=>{// appCheckProvider: 'enterprise' para chave do reCAPTCHA Enterprise; sem ele, reCAPTCHA v3.
  const Provider=firebaseConfig()?.appCheckProvider==='enterprise'?check.ReCaptchaEnterpriseProvider:check.ReCaptchaV3Provider;
  check.initializeAppCheck(firebaseAppInstance,{provider:new Provider(siteKey),isTokenAutoRefreshEnabled:true});return true;}).catch(e=>{appCheckPending=null;throw e;});
 return appCheckPending;
}
