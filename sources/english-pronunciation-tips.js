// Falar (leia e pratique a pronúncia): a dica genérica sobre o reconhecimento de voz
// vira uma dica de pronúncia ligada à própria frase, com os pontos que mais pegam
// para quem fala português: th, -ed do passado, s + consoante no início, r inicial,
// -ing, consoante final sem "i" de apoio e -tion.
const GENERIC = ['Compare sua própria gravação', 'A transcrição automática', 'Reconhecimento de fala não mede', 'O reconhecimento automático de palavras', 'Reconhecimento de palavras não é avaliação'];
const VOICELESS_TH = new Set(['think', 'thinks', 'thought', 'three', 'thank', 'thanks', 'thirty', 'thirteen', 'third', 'thing', 'things', 'both', 'month', 'months', 'health', 'birthday', 'theatre', 'theater', 'through', 'thousand', 'truth', 'method', 'methods', 'theme', 'theory', 'thorough', 'growth', 'path', 'thursday', 'nothing', 'something', 'everything', 'anything', 'author', 'authority', 'thin', 'thick', 'throat', 'mouth', 'north', 'south', 'youth', 'faith', 'death', 'breath', 'thrilled', 'threat', 'threats', 'math', 'maths', 'enthusiastic', 'sympathy']);
const EXTRA_SYLLABLE_ED = /[td]ed$/;
const NOT_PAST = new Set(['need', 'red', 'bed', 'used', 'tired', 'interested', 'excited', 'bored', 'worried', 'married', 'based', 'related', 'limited', 'detailed', 'indeed', 'speed', 'feed', 'seed', 'hundred', 'shed', 'proceed', 'succeed', 'exceed', 'unstated']);
const STOP_FINAL = /^[a-z]*[aeiou][a-z]*[kgptdb]$/;
// Frases em que as regras acima não acham nenhum ponto: dica escrita à mão.
const BY_SENTENCE = {
  'Libraries provide access to knowledge for everyone.': 'Em “knowledge”, o k é mudo e a força está na primeira sílaba (“NÓ-lidj”). Em “access”, a força também vai no começo: “ÉK-ses”.',
  'It is eight o’clock.': 'Em “o’clock”, a força cai em “clock”, e o o do começo é quase mudo (“uh-CLÓK”). Em “eight”, o som é “eit”, sem “i” no fim.',
  'Today is Monday.': 'Em “today”, a força cai no fim (“tu-DÊI”). Em “Monday”, o o soa como um “a” curto (“MÂN-dei”), não como o de “mono”.',
  'I have a bicycle.': 'Em “bicycle”, a força está na primeira sílaba (“BÁI-si-kol”), e o “a” antes dele quase some: “I have uh BÁI-si-kol”.',
  'I feel tired today.': 'Em “feel”, alongue o i e termine com o l escuro, com a língua recuada, sem virar “fiu”. “Tired” tem uma sílaba só: “TÁIRD”.',
  'I need a doctor.': 'Em “need”, alongue o i (“niid”) e termine no d. Em “doctor”, a força está em “doc”, e o fim é um “ter” bem curto.',
  'He wears glasses.': 'Em “wears”, o som é “uérz”, com z no fim. Em “glasses”, o -es forma uma sílaba a mais: “GLÁ-siz”.',
  'I was at home yesterday.': 'Na frase falada, “was” vira um “uoz” fraco e “at” quase some. A força vai em “home” e em “YES”, a primeira sílaba de “yesterday”.',
  'Did you call me?': 'Na fala, “did you” se junta e soa “didju”. Em “call”, o a é aberto e longo, como em “cól”, terminando no l escuro.',
  'How much water do you need?': 'Em “water”, o t do inglês americano vira um r rápido (“uó-der”). “Do you” se junta num som fraco (“duiu”), e a força vai em “need”.',
  'I will call you later.': 'Na fala natural, “I will” vira “I’ll” (“ail”). Em “later”, o t também pode virar um r rápido (“LEI-der”).',
  'Where did you go after class?': '“Did you” se junta e soa “didju”. Em “after” e “class”, o a é aberto, entre o “a” e o “é” do português.',
  'If I had more time, I would learn Arabic.': 'Em “Arabic”, a força está na primeira sílaba (“É-ra-bik”), diferente do português. “I would” costuma virar “I’d” (“aid”).'
};
const quote = w => `“${w}”`;

function features(sentence) {
  const words = (String(sentence).toLowerCase().match(/[a-z’']+/g) || []).map(w => w.replace(/[’']s$/, ''));
  const tips = [], late = [];
  const thAll = words.filter(w => w.includes('th') && !/^(thomas|thames)$/.test(w));
  const th = thAll.find(w => w !== 'the') || thAll[0];
  if (th) (th === 'the' ? late : tips).push(VOICELESS_TH.has(th)
    ? `No th de ${quote(th)}, ponha a ponta da língua entre os dentes e sopre o ar, sem virar t nem f.`
    : `No th de ${quote(th)}, ponha a ponta da língua entre os dentes e faça vibrar, sem virar d.`);
  const ed = words.find(w => w.length > 4 && w.endsWith('ed') && !NOT_PAST.has(w));
  if (ed) tips.push(EXTRA_SYLLABLE_ED.test(ed)
    ? `Em ${quote(ed)}, o -ed vira uma sílaba a mais (“id”), porque o verbo termina em t ou d.`
    : `Em ${quote(ed)}, o -ed não forma sílaba: o som final é de ${/[pkfsx]$|sh$|ch$/.test(ed.slice(0, -2)) ? 't' : 'd'}, colado ao verbo, sem “e”.`);
  const sc = words.find(w => /^s[ptkclmnw]/.test(w));
  if (sc) tips.push(`Comece ${quote(sc)} direto no s, sem um “i” antes (não “i${sc}”).`);
  const tion = words.find(w => /[^s]tions?$/.test(w));
  if (tion) tips.push(`Em ${quote(tion)}, o -tion soa “shun”, com a força na sílaba anterior.`);
  const r = words.find(w => w.startsWith('r') && w.length > 2);
  if (r) tips.push(`O r de ${quote(r)} não vibra nem soa como o r de “rato”: curve a língua para trás sem tocar o céu da boca.`);
  const ing = words.find(w => w.length > 4 && w.endsWith('ing'));
  if (ing) tips.push(`Em ${quote(ing)}, o -ing termina num som nasal (como em “ping-pong”), sem g forte nem “i” no fim.`);
  const fin = words.find(w => STOP_FINAL.test(w) && w.length > 2 && !/(ed|ng)$/.test(w) && !['and', 'but', 'at', 'it', 'not', 'that', 'what', 'had', 'did', 'could', 'would', 'should', 'eight'].includes(w));
  if (fin) tips.push(`Termine ${quote(fin)} na consoante, sem acrescentar um “i” (não “${fin}i”).`);
  tips.push(...late);
  return tips;
}

export function pronunciationTip(sentence) {
  if (BY_SENTENCE[sentence]) return BY_SENTENCE[sentence];
  const tips = features(sentence).slice(0, 2);
  if (!tips.length) return 'Fale a frase de uma vez só, dando força às palavras principais e reduzindo as pequenas, como a, to e of.';
  return tips.join(' ');
}

export function addPronunciationTips(units) {
  for (const unit of units) for (const lesson of unit.lessons || []) for (const q of lesson.exercises || []) {
    if (q.type === 'speak' && GENERIC.some(g => String(q.tip || '').startsWith(g))) q.tip = pronunciationTip(q.answer);
  }
  return units;
}
// Falas de frase-modelo que repetiam a dica de outra questão da mesma lição (a regra da lição): ganham a dica de pronúncia da própria frase.
export function addSpeakTwins(units) {
  for (const unit of units) for (const lesson of unit.lessons || []) for (const q of lesson.exercises || []) {
    if (q.type !== 'speak' || !q.answer) continue;
    if (!(lesson.exercises || []).some(x => x !== q && x.tip === q.tip)) continue;
    q.tip = pronunciationTip(q.answer);
  }
  return units;
}
