// UaiBrain Línguas v0.40 — política declarativa de atalhos.
// Números escolhem, Enter verifica/continua; nada dispara em um campo de escrita.
const SCREENS=new Set(['run','exam','review','sound','atelier']);
export function resolveStudyShortcut({key,screen,editing=false,actionButton=false,answered=false,isLastTurn=false}={}){
 if(!SCREENS.has(screen)||editing)return null;
 if(/^[1-4]$/.test(key)&&!actionButton&&['run','exam','sound'].includes(screen)&&!(screen==='run'&&answered)&&!(screen==='sound'&&isLastTurn))return {kind:'select',index:Number(key)-1};
 // Enter sobre botão/link já possui comportamento nativo — não duplicar execução.
 if(key!=='Enter'||actionButton)return null;
 if(screen==='review')return {kind:'action',action:'run-review-next'};
 if(screen==='run')return {kind:'action',action:answered?'next-question':'check-answer'};
 if(screen==='exam'&&answered)return {kind:'action',action:'exam-submit'};
 if(screen==='sound'&&answered)return {kind:'action',action:'fr-sound-grade'};
 if(screen==='atelier'&&answered&&!isLastTurn)return {kind:'action',action:'fr-next'};
 return null;
}
export function shortcutLegend(screen,type){
 const options=['run','exam','sound'].includes(screen)&&['choice','read','listen','dialogue'].includes(type);
 const next=['run','exam','sound','atelier'].includes(screen);
 if(!options&&!next)return '';
 const parts=[];
 if(options)parts.push('<span><kbd>1</kbd>–<kbd>4</kbd> Selecionar alternativa</span>');
 if(next)parts.push(`<span><kbd>Enter</kbd> ${screen==='atelier'?'Próximo turno depois de salvar':'Verificar / continuar'}</span>`);
 parts.push('<span><kbd>Tab</kbd> Navegar entre controles</span>');
 return `<div class="keyboard-shortcuts" aria-label="Atalhos de teclado disponíveis">${parts.join('')}</div>`;
}
