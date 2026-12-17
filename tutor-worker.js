import {MODEL,RUNTIME_ASSET,modelConfig,verifiedAsset} from './tutor-assets.js';
let engine=null,busy=false;
const send=(id,type,more={})=>self.postMessage({id,type,...more});
self.addEventListener('message',async ({data})=>{
 const {id,type}=data||{};if(!Number.isInteger(id)||busy)return;
 busy=true;
 try{
  if(type==='init'){
   if(!self.isSecureContext||!navigator.gpu||!await navigator.gpu.requestAdapter())throw Error('WebGPU indisponível neste navegador ou dispositivo.');
   send(id,'progress',{progress:0,message:'Carregando motor de IA…'});
   const source=await verifiedAsset(RUNTIME_ASSET);
   // Same bytes as the pinned, Apache-2.0 npm package, checked with SHA-256 above.
   const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
   let runtime;try{runtime=await import(url);}finally{URL.revokeObjectURL(url);}
   await verifiedAsset({url:MODEL.lib,sha256:MODEL.libSHA256,bytes:MODEL.libBytes,cache:'webllm/wasm'});
   const config=modelConfig();
   engine=await runtime.CreateMLCEngine(MODEL.id,{appConfig:config,logLevel:'ERROR',initProgressCallback:r=>send(id,'progress',{progress:Math.min(1,Math.max(0,Number(r.progress)||0)),message:'Preparando modelo no dispositivo…'})});
   send(id,'ready');
  }else if(type==='generate'){
   if(!engine)throw Error('Ative o tutor primeiro.');
   const stream=await engine.chat.completions.create({messages:data.messages,max_tokens:256,temperature:0.45,top_p:0.9,stream:true});
   for await(const chunk of stream){
    const text=chunk.choices?.[0]?.delta?.content;if(typeof text==='string'&&text)send(id,'token',{text});
   }
   send(id,'done');
  }
 }catch(error){send(id,'error',{message:error?.name==='QuotaExceededError'?'Sem espaço disponível no navegador. Libere espaço e tente novamente.':'Não foi possível preparar ou executar a IA local. Verifique a conexão, WebGPU e a memória disponível.'});}
 finally{busy=false;}
});
