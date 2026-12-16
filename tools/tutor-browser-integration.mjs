// Optional real-browser integration; no test runtime in the application.
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {MODEL,RUNTIME_ASSET} from '../tutor-assets.js';
const root=resolve(fileURLToPath(new URL('..',import.meta.url)));
const config=JSON.parse(await readFile(root+'/firebase.json','utf8'));
const csp=config.hosting.headers[0].headers[0].value;
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=createServer(async(req,res)=>{try{
 const name=new URL(req.url,'http://localhost').pathname, file=resolve(root,'.'+(name==='/'?'/index.html':name));
 if(!file.startsWith(root+sep))throw Error('path');const data=await readFile(file);
 res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Content-Security-Policy':csp});res.end(data);
}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const address='http://127.0.0.1:'+server.address().port;
const fixture=process.env.TUTOR_ASSET_FIXTURE; // Optional original public files fetched separately for restricted CI.
let browser;
try{
 browser=await chromium.launch({headless:true,args:['--no-sandbox',...(process.env.TUTOR_SWIFTSHADER==='1'?['--enable-unsafe-webgpu','--use-angle=swiftshader','--enable-features=Vulkan','--disable-vulkan-surface']:[])]});
 const context=await browser.newContext({serviceWorkers:'block',viewport:{width:412,height:850}});
 let assetRequests=0,externalPosts=0;
 context.on('request',r=>{if(r.url()===RUNTIME_ASSET.url||r.url()===MODEL.lib||r.url().startsWith(MODEL.url))assetRequests++;if(!r.url().startsWith(address)&&r.method()==='POST')externalPosts++;});
 if(fixture){
  const headers={'access-control-allow-origin':'*'};
  await context.route(RUNTIME_ASSET.url,route=>route.fulfill({path:resolve(fixture,'cdn.js'),headers:{...headers,'content-type':'text/javascript'}}));
  await context.route(MODEL.lib,route=>route.fulfill({path:resolve(fixture,'model.wasm'),headers:{...headers,'content-type':'application/wasm'}}));
  await context.route(MODEL.url+'**',async route=>{const file=new URL(route.request().url()).pathname.split('/').pop();assert.match(file,/^[a-zA-Z0-9_.-]+$/);await route.fulfill({path:resolve(fixture,'hf',file),headers:{...headers,'content-type':file.endsWith('.json')?'application/json':'application/octet-stream'}});});
 }
 const page=await context.newPage();
 page.on('pageerror',e=>console.error('PAGE:',e.message));
 await page.goto(address+'/#/tutor');
 await page.getByRole('heading',{name:'Tutor IA',exact:true}).waitFor({timeout:30000});
 assert.equal(assetRequests,0,'do not download a model until requested');
 const gpu=await page.evaluate(async()=>Boolean(navigator.gpu&&await navigator.gpu.requestAdapter()));
 assert(gpu,'Real WebGPU adapter unavailable in this environment');
 await page.getByRole('button',{name:'Ativar tutor IA'}).click();
 const start=Date.now();
 while(Date.now()-start<600000){
  const status=await page.locator('.tutor-status').innerText();
  if(status.includes('pronta'))break;
  if(status.includes('indisponível'))throw Error(await page.locator('.tutor-error').innerText());
  await page.waitForTimeout(2000);
 }
 await page.getByText('IA pronta · no dispositivo',{exact:false}).waitFor({timeout:5000});
 console.log('MODEL READY: real local GPU engine');
 await context.setOffline(true); // inference must continue with network disabled
 await page.locator('#tutor-input').fill('Explique a diferença entre good morning e good evening em português.');
 await page.getByRole('button',{name:'Enviar',exact:true}).click();
 await page.getByText('IA pronta · no dispositivo',{exact:false}).waitFor({timeout:180000});
 const answer=await page.locator('.tutor-message.assistant p').last().innerText();
 assert(answer.trim(),'nonempty real model answer');assert.equal(externalPosts,0,'no inference API call');
 console.log('PASS real generation with network disabled:',answer.slice(0,400));
 // Clear only the tutor cache, not the app or progress.
 await page.getByRole('button',{name:'Desativar'}).click();
 await page.getByRole('button',{name:'Liberar espaço'}).click();
 await page.locator('[data-action="accept-confirm"]').click();
 await page.getByRole('button',{name:'Ativar tutor IA'}).waitFor();
 const remains=await page.evaluate(async({model,lib,runtime})=>{for(const name of await caches.keys()){const bucket=await caches.open(name);for(const req of await bucket.keys())if(req.url.startsWith(model)||req.url===lib||req.url===runtime)return true;}return false;},{model:MODEL.url,lib:MODEL.lib,runtime:RUNTIME_ASSET.url});
 assert.equal(remains,false);
 console.log('PASS scoped model cache deletion');
}finally{await browser?.close();server.close();}
