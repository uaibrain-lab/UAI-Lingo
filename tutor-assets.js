// Public immutable assets; no generation endpoint, billing, key, or app-hosted model.
export const RUNTIME_ASSET=Object.freeze({
 url:'https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.79/lib/index.js',
 sha256:'adf78adb083a12022ca09ad1612594b4c3b44f37ab9689b82671a2344f0cd606',
 bytes:6002196, cache:'uai-lingo-ai-runtime-v1'
});
export const MODEL=Object.freeze({
 id:'Qwen2.5-0.5B-Instruct-q4f32_1-MLC',
 label:'Qwen2.5 0.5B',
 url:'https://huggingface.co/mlc-ai/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/resolve/8e6ec5f417c7d0e1414703ef619b8a24686e3ab0/',
 lib:'https://raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/b8abdcc3cf23f1ad9ad72c865377d246961ffdc4/web-llm-models/v0_2_48/Qwen2-0.5B-Instruct-q4f32_1-ctx4k_cs1k-webgpu.wasm',
 libSHA256:'338ab000a62274cb47fa0696aa244d4b1d73db4e6f144b429915d1cfe44d2e6a',
 libBytes:3735773,downloadMB:310,vramMB:1061
});
export const modelConfig=()=>({useIndexedDBCache:false,model_list:[{model_id:MODEL.id,model:MODEL.url,model_lib:MODEL.lib,vram_required_MB:MODEL.vramMB,low_resource_required:true,overrides:{context_window_size:2048}}]});
async function digest(bytes,cryptoApi){return Array.from(new Uint8Array(await cryptoApi.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');}
// Verify executable assets before importing/instantiating. Corrupt cached files are discarded.
export async function verifiedAsset({url,sha256,bytes,cache},env=globalThis){
 const bucket=await env.caches.open(cache);let response=await bucket.match(url);
 const read=async r=>{if(!r?.ok)return null;const b=await r.arrayBuffer();return b.byteLength===bytes&&await digest(b,env.crypto)===sha256?b:null;};
 if(response){const data=await read(response);if(data)return data;await bucket.delete(url);}
 response=await env.fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'});
 const data=await read(response);if(!data)throw Error('Falha na integridade dos arquivos da IA. Tente novamente mais tarde.');
 await bucket.put(url,new Response(data,{headers:{'Content-Type':url.endsWith('.wasm')?'application/wasm':'text/javascript'}}));return data;
}
// Remove only this model's entries, including interrupted downloads. Does not fetch any file.
export async function removeTutorCache(storage=globalThis.caches){
 if(!storage)return;
 for(const name of ['webllm/model','webllm/config','webllm/wasm',RUNTIME_ASSET.cache]){
  if(!(await storage.keys()).includes(name))continue;
  const bucket=await storage.open(name);
  for(const request of await bucket.keys())if(request.url.startsWith(MODEL.url)||request.url===MODEL.lib||request.url===RUNTIME_ASSET.url)await bucket.delete(request);
 }
}
