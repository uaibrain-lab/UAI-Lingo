// Avaliação das respostas abertas (escrita, resumo, fala transcrita) pelo Tutor online.
// Um botão "Avaliar com o Tutor" aparece embaixo de cada campo de resposta, em qualquer atividade,
// sem mudar o desenho de cada tela. Sem internet (ou sem a IA online), dá um retorno simples e diz que volta depois.
import {cloudReady,cloudGenerate,cloudError} from './tutor-cloud.js';
// Campos que não são respostas para avaliar: o chat, a lição (já corrigida), anotações de previsão e o estúdio.
const SKIP=/^(tutor-input|answer-input|speech-fallback|listening-before|archive-notes)$|^theory-|^studio-|^course-|^question-/;
const results=new Map();
// A mesma tela serve vários itens (um vídeo, depois outro): a avaliação fica presa ao campo e ao título da tela.
const keyOf=id=>id+'|'+Array.from(String(globalThis.document?.querySelector?.('h1')?.textContent||'')).slice(0,80).join('');
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const wordCount=text=>(String(text||'').trim().match(/[\p{L}\p{N}'’-]+/gu)||[]).length;
const short=(x,n)=>Array.from(String(x??'').replace(/\s+/g,' ').trim()).slice(0,n).join('');
function taskOf(el){
 const label=el.labels?.[0]?.textContent||el.getAttribute?.('aria-label')||el.placeholder||'';
 const box=el.closest?.('section,article,.video-learning-panel,.white-panel')||null,head=box?.querySelector?.('h2,h3')?.textContent||'';
 const intro=box?.querySelector?.('p')?.textContent||'',title=globalThis.document?.querySelector?.('h1')?.textContent||'';
 return short([title,head,intro,label].filter(Boolean).join(' · '),700);
}
export function feedbackMessages({language,level,task,text}){
 const system='Você é professor de '+short(language,40)+' e avalia a resposta de um aluno brasileiro (nível '+short(level,8)+') a uma atividade do app Fale Fácil. Responda em português do Brasil, em texto simples, sem markdown, em no máximo 7 linhas. Primeira linha: "Nota: N/10". Depois: uma linha com o que está bom; até 3 correções no formato "errado → certo (motivo curto)"; e, se a resposta foi escrita no idioma estudado, uma versão melhorada curta. Se a tarefa pede português, avalie a compreensão e as ideias. Seja justo e encorajador, sem exagerar. Não invente o que o aluno não escreveu.';
 return [{role:'system',content:system},{role:'user',content:'Atividade: '+task+'\n\nResposta do aluno:\n'+short(text,2500)}];
}
function block(id){
 const r=results.get(keyOf(id)),online=cloudReady();
 const out=!r?'':r.status==='loading'?`<p class="ai-fb-out" role="status">${esc(r.text||'Avaliando…')}</p>`:`<p class="ai-fb-out${r.status==='error'?' is-error':''}" role="status">${esc(r.text)}</p>`;
 return `<button type="button" class="btn secondary ai-fb-btn" data-action="ai-feedback" data-for="${esc(id)}" ${r?.status==='loading'?'disabled':''}>✦ ${r?.status==='done'?'Avaliar de novo':'Avaliar com o Tutor'}</button>${out}${online&&!r?'<small class="ai-fb-note">A avaliação usa o Gemini, do Google.</small>':''}`;
}
// Depois de cada tela desenhada: põe o botão (e a avaliação já feita) embaixo de cada campo de resposta.
export function decorateFeedback(root){
 try{
  for(const el of root?.querySelectorAll?.('textarea[id]')||[]){
   if(SKIP.test(el.id)||el.closest?.('.studio,.studio-edit-grid,.tutor-panel'))continue;
   let box=el.nextElementSibling;if(!box||!box.classList?.contains('ai-fb')){box=document.createElement('div');box.className='ai-fb';el.after(box);}
   box.dataset.for=el.id;box.innerHTML=block(el.id);
  }
 }catch{}
}
function paint(id){const box=globalThis.document?.querySelector?.(`.ai-fb[data-for="${CSS?.escape?CSS.escape(id):id}"]`);if(box)box.innerHTML=block(id);}
export async function runFeedback(id,{language,level,generate=cloudGenerate,ready=cloudReady}={}){
 const el=globalThis.document?.getElementById?.(id);if(!el)return null;const text=String(el.value||'').trim(),n=wordCount(text);
 if(n<3){results.set(keyOf(id),{status:'error',text:'Escreva pelo menos uma frase para o Tutor avaliar.'});paint(id);return results.get(keyOf(id));}
 if(!ready()){results.set(keyOf(id),{status:'error',text:`Sem a IA online agora, então não dá para avaliar. Seu texto tem ${n} palavras. Toque em Avaliar de novo quando a internet voltar.`});paint(id);return results.get(keyOf(id));}
 const task=taskOf(el),k=keyOf(id);results.set(k,{status:'loading',text:''});paint(id);
 try{
  let acc='';await generate(feedbackMessages({language,level,task,text}),{onToken:t=>{acc+=t;results.set(k,{status:'loading',text:acc});paint(id);}});
  results.set(k,acc.trim()?{status:'done',text:acc.trim()}:{status:'error',text:'O Tutor não respondeu. Tente de novo.'});
 }catch(e){results.set(k,{status:'error',text:cloudError(e).message+' Tente de novo daqui a pouco.'});}
 paint(id);return results.get(k);
}
export const clearFeedback=()=>results.clear();
