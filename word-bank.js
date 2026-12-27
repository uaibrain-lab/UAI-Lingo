// Vocabulário estudado: lista pesquisável e cartões com repetição espaçada.
// Reaproveita o mesmo registro de revisões dos exercícios, com chave própria (cartao-…).
const hash=s=>{let h=2166136261;for(const c of s){h^=c.codePointAt(0);h=Math.imul(h,16777619);}return (h>>>0).toString(36);};
export const cardKey=(courseId,source)=>`${courseId}:cartao-${hash(source)}`;
export function collectWords(lessons,completed,{guide,translate=()=>null,reading=()=>null,immersion=false,courseId=''}={}){
 const seen=new Map();
 for(const l of lessons){if(!completed.has(l.id))continue;const kind=l.sourceRef?.kind;
  // Nos cursos unificados só as lições importadas são de imersão; as autorais já trazem o português.
  const imm=immersion&&(l.theory?.kind?l.theory.kind==='immersion':Boolean(l.sourceRef));
  if(imm&&!['vocabulary','phrasebook'].includes(kind))continue;
  for(const e of (guide?.(l)?.examples||[])){const source=String(e?.source||'').trim();if(!source||seen.has(source))continue;
   const translated=translate(source),meaning=imm?(translated||e.definition||e.context||''):String(e.target||'');if(!meaning||meaning===source)continue;
   seen.set(source,{key:cardKey(courseId,source),source,meaning,native:!imm||Boolean(translated),reading:reading(source)||'',usage:e.usage||'',usageMeaning:e.usage?translate(e.usage)||'':'',usageReading:e.usage?reading(e.usage)||'':'',lessonId:l.id,lesson:l.title,phrase:immersion?kind==='phrasebook':/\s/.test(source)});}}
 return [...seen.values()];
}
// Vocabulário por tema (inglês e francês): fica fora da trilha e usa os mesmos cartões.
export const THEME_COURSES=['en-pt-a1','fr-pt-a1','es-pt-a1'];
export const themeWords=(theme,courseId)=>theme.words.map(([source,meaning,ipa,usage,usageMeaning=''])=>({key:cardKey(courseId,source),source,meaning,native:true,reading:ipa,usage,usageMeaning,usageReading:'',theme:theme.id,level:theme.level,phrase:false}));
// "gentil(le)" e "beau / belle": a voz lê só a primeira forma.
// O áudio lê a primeira forma, sem o que está entre parênteses, e troca → / : por pausas, para a voz não ler os sinais.
export const spokenForm=s=>String(s).split(' / ')[0].replace(/\s*\([^)]*\)/g,'').replace(/\s*→\s*/g,', ').replace(/\s+:\s+/g,', ').replace(/(\p{L})\/(\p{L})/gu,'$1, $2').trim()||String(s);
export function themeProgress(words,reviews,now=Date.now()){let started=0,firm=0,due=0;for(const w of words){const r=reviews[w.key];if(!r)continue;started++;if(r.due<=now)due++;else if(r.interval>=21)firm++;}return {total:words.length,started,firm,due};}
export function wordStatus(review,now=Date.now()){if(!review)return 'nova';if(review.lastCorrect===false)return 'dificil';if(review.due<=now)return 'revisar';return review.interval>=21?'firme':'aprendendo';}
export const STATUS_LABEL={nova:'Nova',dificil:'Difícil',revisar:'Revisar',aprendendo:'Aprendendo',firme:'Firme'};
// Vencidas primeiro (as mais atrasadas), depois até 8 novas.
export function buildDeck(words,reviews,now=Date.now(),size=15){
 const due=words.filter(w=>reviews[w.key]&&reviews[w.key].due<=now).sort((a,b)=>reviews[a.key].due-reviews[b.key].due),fresh=words.filter(w=>!reviews[w.key]).slice(0,8);
 return [...due.slice(0,Math.max(size-Math.min(fresh.length,3),1)),...fresh].slice(0,size).map((w,i)=>({...w,
  // Primeiro reconhecer; quem já acertou duas vezes passa a produzir a palavra.
  produce:w.native&&(reviews[w.key]?.repetitions||0)>=2&&i%2===1}));
}
export const dueWords=(words,reviews,now=Date.now())=>words.filter(w=>reviews[w.key]&&reviews[w.key].due<=now).length;
// Lembrete no calendário do aparelho: funciona sem servidor, sem conta e com o app fechado.
export function studyReminder({title,time,days,minutes=20,url,now=new Date()}){
 const m=/^([01]\d|2[0-3]):([0-5]\d)$/.exec(time||'');const valid=(days||[]).filter(d=>/^(MO|TU|WE|TH|FR|SA|SU)$/.test(d));if(!m||!valid.length)return null;
 const order=['SU','MO','TU','WE','TH','FR','SA'],pad=n=>String(n).padStart(2,'0'),start=new Date(now);start.setHours(+m[1],+m[2],0,0);
 for(let i=0;i<8&&(!valid.includes(order[start.getDay()])||start<=now);i++)start.setDate(start.getDate()+1);
 const local=d=>`${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`,text=s=>String(s).replace(/([\\;,])/g,'\\$1').replace(/\r?\n/g,'\\n'),end=new Date(start.getTime()+minutes*60000);
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//UaiBrain Linguas//PT-BR','CALSCALE:GREGORIAN','BEGIN:VEVENT',`UID:estudo-${start.getTime().toString(36)}@uaibrain-linguas`,`DTSTAMP:${new Date(now).toISOString().replace(/[-:]|\.\d{3}/g,'')}`,`DTSTART:${local(start)}`,`DTEND:${local(end)}`,`RRULE:FREQ=WEEKLY;BYDAY=${valid.join(',')}`,`SUMMARY:${text(title)}`,...(url?[`DESCRIPTION:${text(url)}`]:[]),'BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${text(title)}`,'TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
}
