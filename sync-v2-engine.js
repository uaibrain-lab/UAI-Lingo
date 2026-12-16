// Motor de sincronização v2 — puro e testável. O acesso ao Firestore entra por "backend".
//
// backend.queryChanged(cursor)    -> [{id,kind,items,rev}]  todos os blocos com rev > cursor (rev em MICROssegundos do servidor)
// backend.commit(entries)         -> [{id,kind,items}]      transação: lê, mescla (mergeItems), grava só se mudou
// backend.readLegacy(knownRev)    -> null | {rev,main,writing[],sessions[]}   documentos do protocolo v1
import {mergeProgress} from './store.js';
import {mergeWriting} from './account-sync-model.js';
import {buildChunks,chunkHash,foldChunks} from './sync-v2-model.js';

// overlapUs: o rev é o horário da requisição, não o do commit; uma transação ainda em curso pode aparecer
// com rev um pouco anterior ao de outro bloco já lido. Por isso o cursor só encosta no maior rev quando ele
// já tem mais de overlapUs; a reconciliação completa semanal cobre qualquer exceção remanescente.
export const V2_POLICY=Object.freeze({fullReconcileMs:7*86_400_000,legacyCheckMs:6*3_600_000,commitGroup:25,maxPasses:3,overlapUs:10_000_000});
const isHash=x=>typeof x==='string'&&/^[0-9a-f]{16}$/.test(x);

export function normalizeMeta(meta){
 const hashes={};
 if(meta&&typeof meta==='object'&&meta.hashes&&typeof meta.hashes==='object')
  for(const [id,h] of Object.entries(meta.hashes))if(isHash(h))hashes[id]=h;
 const n=k=>Number.isSafeInteger(meta?.[k])&&meta[k]>=0?meta[k]:0;
 return {cursor:n('cursor'),hashes,legacyRev:Number.isSafeInteger(meta?.legacyRev)?meta.legacyRev:null,legacyCheckedAt:n('legacyCheckedAt'),fullAt:n('fullAt')};
}

function foldLegacy(state,legacy){
 let merged=legacy.main?mergeProgress(state,legacy.main):state;
 for(const doc of legacy.sessions||[])if(doc)merged=mergeProgress(merged,{sessions:doc.sessions||[]});
 for(const doc of legacy.writing||[])if(doc)merged=mergeWriting(merged,doc.writing||{});
 return merged;
}
function dirtyChunks(state,hashes){
 const dirty=[];
 for(const [id,{kind,items}] of buildChunks(state))if(hashes[id]!==chunkHash(items))dirty.push({id,kind,items});
 return dirty;
}

export async function syncV2({local,meta,backend,write=true,now=Date.now(),policy=V2_POLICY}){
 let m=normalizeMeta(meta),state=local;
 const stats={fetched:0,applied:0,written:0,passes:0,fullReconcile:false,legacyImported:false};
 // Reconciliação completa periódica (e em dispositivo novo): relê tudo e reconstrói os hashes.
 if(m.fullAt===0||now-m.fullAt>policy.fullReconcileMs){m={...m,cursor:0,hashes:{},fullAt:now};stats.fullReconcile=true;}
 // Dados do protocolo v1 são importados uma vez e conferidos de tempos em tempos; nunca apagados.
 if(backend.readLegacy&&(m.legacyCheckedAt===0||now-m.legacyCheckedAt>=policy.legacyCheckMs)){
  const legacy=await backend.readLegacy(m.legacyRev);
  m={...m,legacyCheckedAt:now};
  if(legacy){state=foldLegacy(state,legacy);m={...m,legacyRev:legacy.rev};stats.legacyImported=true;}
 }
 const docs=await backend.queryChanged(m.cursor);stats.fetched=docs.length;
 let newest=0;const hashes={...m.hashes},fresh=[];
 for(const doc of docs){
  newest=Math.max(newest,doc.rev);
  const h=chunkHash(doc.items);
  if(hashes[doc.id]===h)continue; // o próprio bloco já conhecido (limite do cursor ou escrita deste aparelho)
  fresh.push(doc);hashes[doc.id]=h;
 }
 state=foldChunks(state,fresh);stats.applied=fresh.length;
 const cursor=newest===0?m.cursor:Math.max(m.cursor,now*1000-newest>policy.overlapUs?newest:newest-policy.overlapUs);
 m={...m,cursor,hashes};
 let converged=true;
 if(write){
  converged=false;
  for(let pass=0;pass<policy.maxPasses;pass++){
   const dirty=dirtyChunks(state,m.hashes);
   if(!dirty.length){converged=true;break;}
   stats.passes++;
   const all=[];
   for(let i=0;i<dirty.length;i+=policy.commitGroup){
    const finals=await backend.commit(dirty.slice(i,i+policy.commitGroup));
    for(const f of finals){m.hashes[f.id]=chunkHash(f.items);if(f.wrote!==false)stats.written++;}
    all.push(...finals);
   }
   state=foldChunks(state,all); // uma única mesclagem por rodada (CPU baixa em celulares)
  }
  // Se as rodadas se esgotaram sem estabilizar, o app mantém o estado "pendente" e tenta de novo depois.
 }
 return {...state,cloudRevision:m.cursor,cloudV2:m,cloudConverged:converged,cloudStats:stats};
}
