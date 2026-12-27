// Provas próprias do francês: 6 perguntas inéditas por lição em sources/fr-provas-*.txt, nesta ordem:
// lacuna, lacuna, escuta, tradução (superteste) · lacuna, escuta (diagnóstico inicial). Formato: pergunta | certa | três erradas.
import {readFileSync} from 'node:fs';
const nb=s=>s.replace(/ (?=[?!;:»…])/g,'\u00a0').replace(/« /g,'«\u00a0');
export const assessments=new Map([1,2].flatMap(n=>readFileSync(new URL(`./fr-provas-${n}.txt`,import.meta.url),'utf8').split(/^@/m).slice(1)).map(b=>{const [id,...lines]=b.trim().split('\n');return [id,lines.map(l=>l.split(' | ').map(s=>s.trim()))];}));
export function addAssessments(units){for(const u of units){const skip=[],placement=[];
 for(const l of u.lessons){const rows=assessments.get(l.id);if(!rows)return;const tip=`Reveja a lição “${l.title}”: ${l.goal[0].toLowerCase()}${l.goal.slice(1).replace(/\.$/,'')}.`;
  const gap=([q,a,...w],id)=>({type:'choice',id,lessonId:l.id,prompt:`Complete: ${nb(q)}`,answer:nb(a),choices:[a,...w].map(nb),tip}),listen=([s,...w],id)=>({type:'listen',id,lessonId:l.id,prompt:'Qual frase foi dita?',speech:s,answer:s,choices:[s,...w],tip:`${/[.!?…]$/.test(s)?s:s+'.'} ${tip}`}),say=([q,a,...w],id)=>({type:'choice',id,lessonId:l.id,prompt:/[:“]/.test(q)||/^Escolha/.test(q)?q:`Como se diz em francês? “${q}”`,answer:nb(a),choices:[a,...w].map(nb),tip});
  skip.push(gap(rows[0],`${l.id}-prova1`),gap(rows[1],`${l.id}-prova2`),listen(rows[2],`${l.id}-prova3`),say(rows[3],`${l.id}-prova4`));placement.push(gap(rows[4],`${l.id}-diag1`),listen(rows[5],`${l.id}-diag2`));}
 // Alterna as lições para a prova não vir em blocos do mesmo assunto.
 const n=u.lessons.length,mix=(list,k)=>Array.from({length:k},(_,i)=>Array.from({length:n},(_,j)=>list[j*k+i])).flat();u.independentAssessment={skip:mix(skip,4),placement:mix(placement,2)};}}
