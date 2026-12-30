// Tutor online: Gemini pelo Firebase AI Logic (Gemini Developer API, plano gratuito, projeto no Spark).
// Carregado só quando a pessoa manda a primeira mensagem. Exige App Check: é ele que protege a cota grátis
// contra quem copiar a configuração pública; sem a chave do App Check, o Tutor fica só com o modelo do aparelho.
import {FIREBASE_SDK,firebaseApp,ensureAppCheck,firebaseConfig} from './firebase-shared.js';
export const DEFAULT_CLOUD_MODEL='gemini-3.5-flash-lite';
const MAX_TURNS=6,MAX_OUTPUT_TOKENS=450,TIMEOUT_MS=30_000;
export function cloudSettings(cfg=firebaseConfig()){
 if(!cfg?.apiKey||!cfg?.projectId||!cfg?.appId||!cfg?.appCheckSiteKey||cfg.aiTutor===false)return null;
 const model=typeof cfg.aiModel==='string'&&/^[a-z0-9.-]{3,60}$/.test(cfg.aiModel)?cfg.aiModel:DEFAULT_CLOUD_MODEL;
 return {model};
}
// No plano gratuito, a Gemini Developer API não atende o Espaço Econômico Europeu, a Suíça e o Reino Unido
// (lá só no plano pago). O app não sabe o país; o fuso do aparelho é a melhor pista: nessas regiões, só a IA do aparelho.
const NOT_EEA=new Set(['Moscow','Kaliningrad','Samara','Volgograd','Kirov','Saratov','Ulyanovsk','Astrakhan','Istanbul','Minsk','Kyiv','Kiev','Chisinau','Tiraspol','Simferopol','Belgrade','Sarajevo','Skopje','Podgorica','Tirane','Zaporozhye','Uzhgorod']);
export function freeTierRegion(tz){
 let zone=tz;if(zone===undefined){try{zone=Intl.DateTimeFormat().resolvedOptions().timeZone;}catch{zone='';}}zone=String(zone||'');
 if(zone.startsWith('Europe/'))return NOT_EEA.has(zone.slice(7));
 return !/^(Atlantic\/(Reykjavik|Canary|Madeira|Azores)|Arctic\/Longyearbyen)$/.test(zone);
}
export const cloudReady=(env=globalThis)=>Boolean(cloudSettings())&&env.navigator?.onLine!==false&&freeTierRegion();
// As mensagens do tutor (sistema + conversa) viram o formato do Gemini: instrução de sistema e turnos user/model.
export function toGemini(messages){
 const list=Array.isArray(messages)?messages:[],system=list.filter(m=>m.role==='system').map(m=>m.content).join('\n');
 const turns=list.filter(m=>m.role==='user'||m.role==='assistant').slice(-(MAX_TURNS+1)).map(m=>({role:m.role==='assistant'?'model':'user',parts:[{text:String(m.content||'')}]}));
 while(turns[0]?.role==='model')turns.shift();
 return {systemInstruction:system,contents:turns};
}
// Erro em linguagem simples, e se vale a pena cair para o modelo do aparelho.
export function cloudError(e,env=globalThis){
 const text=String(e?.message||e||''),code=String(e?.code||'');
 if(env.navigator?.onLine===false||/network|fetch|Failed to fetch|offline/i.test(text))return {message:'Sem internet agora.',fallback:true};
 if(/429|quota|RESOURCE_EXHAUSTED|rate/i.test(text+code))return {message:'A IA online atingiu o limite gratuito por agora.',fallback:true};
 if(/app.?check|appCheck|403|PERMISSION_DENIED|unauthenticated|401/i.test(text+code))return {message:'A IA online não liberou este aparelho.',fallback:true};
 if(/timeout|aborted|demor/i.test(text))return {message:'A IA online demorou demais.',fallback:true};
 if(/SAFETY|blocked/i.test(text))return {message:'A IA online não respondeu a essa mensagem. Escreva de outro jeito.',fallback:false};
 return {message:'A IA online não respondeu.',fallback:true};
}
let modelPending=null,modelKey='';
async function getModel(load){
 const s=cloudSettings();if(!s)throw Error('IA online não configurada.');
 const key=s.model;if(modelPending&&modelKey===key)return modelPending;modelKey=key;
 modelPending=(async()=>{
  const app=await firebaseApp(load);
  if(!await ensureAppCheck(app,load))throw Error('App Check não configurado.');
  const ai=await load('firebase-ai.js');
  return {ai,service:ai.getAI(app,{backend:new ai.GoogleAIBackend()}),model:s.model};
 })().catch(e=>{modelPending=null;throw e;});
 return modelPending;
}
// Gera a resposta em pedaços. onToken recebe cada trecho; isCurrent() diz se a pessoa ainda espera esta resposta.
export async function cloudGenerate(messages,{onToken=()=>{},isCurrent=()=>true,load=f=>import(FIREBASE_SDK+f)}={}){
 const {ai,service,model}=await getModel(load),{systemInstruction,contents}=toGemini(messages);
 if(!contents.length)throw Error('Mensagem vazia.');
 const gm=ai.getGenerativeModel(service,{model,systemInstruction,generationConfig:{maxOutputTokens:MAX_OUTPUT_TOKENS,temperature:.6}},{timeout:TIMEOUT_MS});
 const result=await gm.generateContentStream({contents});let full='';
 for await(const chunk of result.stream){if(!isCurrent())return full;let t='';try{t=chunk.text();}catch{}if(t){full+=t;onToken(t);}}
 return full;
}
