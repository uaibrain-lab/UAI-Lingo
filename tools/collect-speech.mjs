// Lista as frases que o app fala em inglês, francês e espanhol, para gravar com voz neural gratuita (Piper) no CI.
// Saída: uma linha JSON por frase {lang,key,text}. Fontes: pacotes em content/ (questões de ouvir, diálogos e
// exemplos da teoria) e os bancos em JS (nivelamento e avaliações).
import fs from 'node:fs';import zlib from 'node:zlib';
import {audioKey,normSpeech} from '../src/audio-key.js';
import {spokenForm} from '../src/word-bank.js';
const LANGS=['en','fr','es'],out=new Map();
const add=(lang,text)=>{const t=normSpeech(text);if(!LANGS.includes(lang)||!t||t.length>600)return;const key=audioKey(t,lang);if(!out.has(lang+key))out.set(lang+key,{lang,key,text:t});};
function walk(o,lang,theory=true){
 if(!o||typeof o!=='object')return;
 if(Array.isArray(o)){for(const x of o)walk(x,lang,theory);return;}
 const here=typeof o.locale==='string'?o.locale.slice(0,2):lang;
 if(typeof o.speech==='string')add(here,o.speech);
 if(Array.isArray(o.turns))for(const t of o.turns)if(typeof t?.text==='string')add(here,t.text);
 // Respostas no idioma estudado (montar, escrever, falar) e o lado do idioma nas associações: tocam ao corrigir.
 if(['order','type','speak'].includes(o.type)&&typeof o.answer==='string')add(here,spokenForm(o.answer));
 if(o.type==='match'&&Array.isArray(o.pairs))for(const p of o.pairs)if(typeof p?.[0]==='string')add(here,spokenForm(p[0]));
 if(theory&&o.theory&&Array.isArray(o.theory.examples))for(const e of o.theory.examples)if(typeof e?.source==='string')add(here,spokenForm(e.source));
 for(const [k,v] of Object.entries(o)){const m=/^(en|fr|es)-/.exec(k);walk(v,m?m[1]:here,theory);}
}
for(const f of fs.readdirSync(new URL('../content/',import.meta.url))){
 const m=/^(en|fr|es)-pt-a1-(a1|a2|b1|b2|c1|c2)\.json(\.gz)?$/.exec(f);if(!m)continue;
 let buf=fs.readFileSync(new URL('../content/'+f,import.meta.url));if(m[3])buf=zlib.gunzipSync(buf);
 walk(JSON.parse(buf),m[1]);
}
// Palavras por tema: a palavra e a frase de exemplo (o ♫ de cada palavra em Praticar).
for(const [course,lang] of [['en-pt-a1','en'],['fr-pt-a1','fr'],['es-pt-a1','es']]){try{const v=JSON.parse(fs.readFileSync(new URL(`../content/vocab/${course}.json`,import.meta.url),'utf8'));for(const t of v.themes||[])for(const w of t.words||[]){if(typeof w[0]==='string')add(lang,spokenForm(w[0]));if(typeof w[3]==='string')add(lang,w[3]);}}catch(e){console.error('vocab',course,e.message);}}
for(const mod of ['diagnostic-bank.js','assessment-banks.js']){try{const m=await import('../src/'+mod);walk(Object.fromEntries(Object.entries(m).filter(([,v])=>typeof v!=='function')),undefined,false);}catch(e){console.error('pulado',mod,e.message);}}
for(const v of out.values())process.stdout.write(JSON.stringify(v)+'\n');
console.error('frases:',Object.fromEntries(LANGS.map(l=>[l,[...out.values()].filter(x=>x.lang===l).length])));
