// Telas extraídas de src/app.js (o estado e as funções compartilhadas continuam lá e chegam por import).
import {MEDIA_KINDS,activeSourceMediaId,archiveLevel,attributes,bilanLab,btn,contrastAnswers,course,courseLang,embedUrl,enSoundId,esc,filterMediaForLang,frLevel,freeChip,frenchBilanProgress,frenchBilans,getContrast,gradeContrast,hasFrenchAteliers,hasSpanishGrammar,langWord,levelMilestones,levels,mediaForLang,mediaPlayback,milestoneProgress,openChallengeKey,openSpeakingChallenges,readingStored,renderSoundDetail,soundLab,soundListSection,sourceKind,sourceLevel,speakingLevel,state,synthesisGuidance} from '../app.js';
export function renderSources(){
 const lang=courseLang(course().locale),all=mediaForLang(lang),list=filterMediaForLang(lang,{kind:sourceKind,level:sourceLevel});
 const kindLabel={news:'Notícias',audiobook:'Audiolivro',library:'Biblioteca',video:'Vídeo',audio:'Áudio',course:'Curso',music:'Música',podcast:'Podcast'};
 const head=`<div class="page-heading"><div><span class="eyebrow">◎ FONTES ABERTAS</span><h1>Escuta e leitura reais em ${esc(langWord())}</h1><p>Músicas, vídeos, podcasts e leituras abrem no site original quando você toca para ouvir. Cada site pode ter anúncios ou bloqueio por região. Nada é copiado para o app.</p></div>${freeChip()}</div>`;
 if(!all.length)return head+`<div class="video-intro"><strong>Ainda sem fontes verificadas para este idioma.</strong><p>Só entram aqui fontes cuja página foi aberta e cuja condição de uso foi registrada. Contribuições são bem-vindas (arquivo open-media-catalog.js).</p></div>`;
 const kindChoices=['todos',...MEDIA_KINDS.filter(k=>all.some(e=>e.kind===k))];
 const levelChoices=['todos',...levels];
 const controls=(values,selected,action,labelKey,aria)=>`<div class="video-filters" role="group" aria-label="${aria}">${values.map(k=>btn(action,esc(labelKey(k)),k===selected?'btn primary':'btn secondary',`data-value="${attributes(k)}" aria-pressed="${k===selected}"`)).join('')}</div>`;
 const filters=controls(kindChoices,sourceKind,'source-kind-filter',k=>k==='todos'?'Todas as mídias':kindLabel[k],'Filtrar mídias por categoria')+
 controls(levelChoices,sourceLevel,'source-level-filter',k=>k==='todos'?'Todos os níveis':k,'Filtrar mídias por nível')+
 `<p class="muted small" role="status">${list.length} de ${all.length} mídias</p>`;
 return head+`<div class="video-intro"><strong>Como estudar</strong><ol class="study-steps"><li>Abra a fonte.</li><li>Faça a tarefa antes, durante e depois.</li><li>Escreva um resumo seu.</li></ol><p>Os níveis são só uma sugestão.</p></div>${filters}${!list.length?`<p class="muted">Nenhuma mídia com estes filtros. Escolha outra categoria ou nível.</p>`:''}<h2 class="sr-only">Lista de fontes</h2><div class="videos-grid">${list.map(e=>`<article class="video-card"><div class="video-top"><span class="chip">${esc(kindLabel[e.kind]||e.kind)} · ${esc(e.levels.length>1?e.levels[0]+' a '+e.levels[e.levels.length-1]:e.levels.join(''))}</span></div><h3>${esc(e.title)}</h3><p class="muted small">${esc(e.note||'')}</p><details><summary>Tarefas sugeridas</summary><ol class="video-prompts">${e.prompts.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></details><details class="video-license"><summary>Licença e origem</summary><p class="muted small">${esc(e.license)} · conferido em ${esc(e.verifiedAt)}</p></details>${renderSourcePlayer(e)}<p class="video-external"><a href="${attributes(e.url)}" target="_blank" rel="noopener noreferrer">Abrir ${esc(e.source)} ↗</a></p></article>`).join('')}</div>`;
}
export function renderSourcePlayer(e){
 const p=mediaPlayback(e);if(!p)return '';
 if(activeSourceMediaId!==e.id)return btn('source-media-open','▶ Carregar player','btn secondary',`data-id="${attributes(e.id)}"`);
 const label=attributes(e.title);
 const player=p.provider==='youtube'
  ? `<iframe src="${attributes(embedUrl(p))}" title="${label}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`
  : p.format==='audio-iframe'
   ? `<iframe class="source-podcast-frame" src="${attributes(p.src)}" title="${label}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`
  : p.format==='audio'
   ? `<audio controls preload="none" src="${attributes(p.src)}" aria-label="${label}"></audio>`
   : `<video controls playsinline preload="metadata" src="${attributes(p.src)}" aria-label="${label}"></video>`;
 return `<div class="source-media-player">${player}<p class="muted small">Se não carregar, abra o link da fonte abaixo.</p>${btn('source-media-close','Fechar player','btn secondary')}</div>`;
}
export function renderReadingContrast(r){
 const c=getContrast(r.id);if(!c)return '';
 let prior=null;try{prior=JSON.parse(readingStored(r.id,'contrast'))}catch{}
 const graded=Boolean(prior?.graded&&Array.isArray(prior.answers)&&prior.answers.length===c.questions.length);
 const evaluation=graded?gradeContrast(r.id,prior.answers):null;
 const answers=evaluation?prior.answers:contrastAnswers;
 const citationA=readingStored(r.id,'evidence-a'),citationB=readingStored(r.id,'evidence-b'),synthesis=readingStored(r.id,'synthesis');
 const hasNotes=Boolean(citationA||citationB||synthesis);
 const evidence=hasNotes?synthesisGuidance(citationA,citationB,synthesis,r.passage,c.passage):null;
 return `<section class="reading-contrast"><div class="reading-contrast-head"><span class="eyebrow">DESAFIO COMPARATIVO · ${esc(r.level)}</span><h2>Uma segunda perspectiva</h2><p>Os dois textos são ficcionais e escritos para este curso. Identifique em que concordam, no que divergem e o que cada um deixa de considerar.</p></div>
 <h3>${esc(c.label)}</h3><p class="muted">${esc(c.focus)}</p><article class="reading-passage" lang="en">${c.passage.split('\n\n').map(t=>`<p>${esc(t)}</p>`).join('')}</article><div class="reading-actions">${btn('reading-hear-contrast','♫ Ouvir a outra opinião','btn secondary')}${btn('reading-hear-contrast-slow','♫ Ouvir devagar','btn secondary')}</div>
 <div class="reading-questions"><h3>Compare as fontes</h3>${c.questions.map((q,i)=>`<fieldset class="reading-question"><legend>${i+1}. ${esc(q.prompt)}</legend>${q.choices.map((choice,j)=>`<button type="button" class="reading-option ${answers[i]===j?'selected':''} ${evaluation&&j===q.correctIndex?'expected':''}" data-action="contrast-answer" data-index="${i}" data-choice="${j}" ${evaluation?'disabled':''} aria-pressed="${answers[i]===j}">${esc(choice)}</button>`).join('')}${evaluation?`<p class="reading-feedback"><strong>${evaluation.feedback[i].correct?'✓ Acertou':'↻ Revise'}:</strong> ${esc(q.explanation)}</p>`:''}</fieldset>`).join('')}
 ${evaluation?`<div class="reading-result" role="status"><strong>${evaluation.correct}/${evaluation.total} respostas corretas na comparação</strong><p>Exercício de interpretação. Não vale como certificado.</p>${btn('contrast-retry','Refazer comparação','btn secondary')}</div>`:btn('contrast-grade','Conferir minha comparação','btn primary wide',contrastAnswers.every(Number.isInteger)?'':'disabled')}</div>
 <section class="reading-reflection"><h3>Caderno de anotações</h3><p>Copie um trecho curto de cada texto (de 18 a 320 caracteres) que apoie sua comparação. Depois escreva em inglês um resumo com a sua opinião.</p>
 <label for="contrast-evidence-a">Trecho do Texto A</label><textarea id="contrast-evidence-a" lang="en" maxlength="320" rows="3" placeholder="Quote a sentence or part of a sentence from Source A…">${esc(citationA)}</textarea>
 <label for="contrast-evidence-b">Trecho do Texto B</label><textarea id="contrast-evidence-b" lang="en" maxlength="320" rows="3" placeholder="Quote a sentence or part of a sentence from Source B…">${esc(citationB)}</textarea>
 <label for="contrast-synthesis">Meu resumo em inglês</label><textarea id="contrast-synthesis" lang="en" maxlength="5000" rows="7" placeholder="Both perspectives agree that... However... A balanced approach would…">${esc(synthesis)}</textarea>
 ${btn('contrast-save-notes','Salvar anotações e resumo','btn secondary')}
 ${evidence?`<p class="reading-evidence-status" role="status"><strong>Trecho A:</strong> ${evidence.aValid?'Localizado':'Não localizado ou curto'} · <strong>Trecho B:</strong> ${evidence.bValid?'Localizado':'Não localizado ou curto'} · <strong>Resumo:</strong> ${evidence.words} palavras.</p><p class="muted small">${esc(evidence.notes)}</p>`:'<p class="muted small">Os dados ficam neste aparelho e entram no backup. A ferramenta não avalia argumentos, gramática, plágio nem fluência.</p>'}
 </section></section>`;
}
export function renderMilestoneCatalog(){
 return `<section class="reading-section milestone-catalog"><div class="reading-head"><div><span class="eyebrow">PROJETOS FINAIS · A1–C2</span><h2>Junte o que você aprendeu</h2><p>Seis desafios, um por nível, que juntam leitura, escuta, escrita e fala. As questões de marcar são corrigidas na hora, e o que você escreve e fala fica guardado para comparar depois. Não valem como certificado.</p></div></div><div class="reading-cards">${levelMilestones.map(m=>{
  const info=milestoneProgress(levelMilestones,state.writing,m.level);
  return `<article class="reading-card"><span class="speaking-level">${m.level}</span><h3>${esc(m.title)}</h3><p>${esc(m.focus)}</p><p class="muted small">${!info.score&&!info.writingWords&&!info.oralWords?'Ainda não começado':[info.score?`Leitura ${info.score.reading}/4 · Escuta ${info.score.listening}/3`:'Questões a fazer',info.writingWords?'Texto salvo':'Texto a escrever',info.oralWords?'Fala registrada':'Fala a fazer'].join(' · ')}</p>${btn('milestone-open','Abrir projeto final →','btn secondary wide',`data-level="${attributes(m.level)}"`)}</article>`;}).join('')}</div>${btn('milestone-export','↓ Baixar meus textos para um professor ler','btn secondary')}<p class="muted small">O áudio usa a voz do seu aparelho, que é mais fácil de entender que pessoas falando de verdade. O app não corrige respostas abertas: peça a alguém para ler.</p></section>`;
}
export function renderFrenchBilanCatalog(){
 return `<section class="reading-section milestone-catalog"><div class="reading-head"><div><span class="eyebrow">${bilanLab().up} · AVALIAÇÕES A1–C2</span><h2>Seis projetos finais em ${bilanLab().name}</h2><p>Leitura, escuta com voz do aparelho, escrita e fala. O resultado serve para você acompanhar seu avanço e não vale como certificado.</p></div></div><div class="reading-cards">${frenchBilans.map(m=>{const info=frenchBilanProgress(frenchBilans,state.writing,m.level);return `<article class="reading-card"><span class="speaking-level">${esc(m.level)}</span><h3>${esc(m.title)}</h3><p>${esc(m.focus)}</p><p class="muted small">${info?.score?`Leitura ${info.score.reading}/4 · Escuta ${info.score.listening}/3`:'Ainda não realizado'} · ${info?.writtenWords?'Redação salva':'Sem redação'}</p>${btn('fr-bilan-open','Abrir avaliação →','btn secondary wide',`data-level="${attributes(m.level)}"`)}</article>`;}).join('')}</div>${btn('fr-bilan-export','↓ Baixar meus textos de francês','btn secondary')}<p class="muted small">Os diálogos foram escritos para o app e são lidos pela voz do seu aparelho, não por pessoas. O app não corrige seus textos livres: peça a um professor ou colega para ler.</p></section>`;
}
export function renderOpenChallengeCatalog(){
 const lvl=hasFrenchAteliers()?frLevel:hasSpanishGrammar()?'todos':speakingLevel,selected=openSpeakingChallenges.filter(c=>lvl==='todos'||c.level===lvl);
 return `<details class="open-speaking-catalog"><summary><strong>Desafios abertos — ${openSpeakingChallenges.length*2} situações para responder sem roteiro</strong><span>Use suas ideias. Não há uma resposta única e o app não dá nota.</span></summary><div class="speaking-grid">${selected.map(c=>{const finished=c.prompts.filter((_,i)=>state.writing?.[openChallengeKey(course().id,c.scenarioId,i,'answer')]).length;
 return `<article class="speaking-card"><div class="speaking-card-head"><span class="speaking-level">${esc(c.level)}</span><small>${finished}/2 tentativas iniciais</small></div><h2>${esc(c.title)}</h2><p>Responda a situações novas sem copiar respostas-modelo.</p>${btn('challenge-open','Praticar sem roteiro →','btn primary wide',`data-id="${attributes(c.scenarioId)}"`)}</article>`;}).join('')}</div></details>`;
}
export function renderSpanishSounds(){
 if(enSoundId)return renderSoundDetail();
 const S=soundLab(),saved=state.writing||{},levels=['A1','A2','B1','B2','C1','C2'];
 const list=S.list.filter(e=>archiveLevel==='todos'||e.level===archiveLevel);
 return `<div class="page-heading"><div><span class="eyebrow">ESPANHOL · SONS E PRONÚNCIA</span><h1>Os sons do espanhol para quem fala português.</h1><p>Explicação antes da pergunta e exemplos para ouvir com a voz do navegador.</p></div></div>
 <div class="video-filters" role="group" aria-label="Filtrar nível das oficinas de sons">${[['todos','Todos os níveis'],...levels.map(l=>[l,l])].map(([level,label])=>btn('archive-level',esc(label),archiveLevel===level?'btn primary':'btn secondary',`data-level="${level}" aria-pressed="${archiveLevel===level}"`)).join('')}</div>
 ${soundListSection(S,saved,list)}`;
}
