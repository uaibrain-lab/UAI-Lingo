#!/usr/bin/env python3
"""Reproducible FreeLingo curriculum adapter. No network or AI required.

The archives are an exact, pinned snapshot of FreeLingo's data files, not a
runtime dependency. Verify every Git blob before loading the static modules.
Run only the reviewed, pinned revision; do not execute arbitrary downloads.
"""
import ast
import copy
import hashlib
import importlib
import json
import re
import sys
import tempfile
import zipfile
from pathlib import Path
from collections import defaultdict

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "sources" / "freelingo"
REV = "3eb525375ca7285c8443dc1fd66bd39321332970"
LEVELS = "A1 A2 B1 B2 C1 C2".split()
LANGS = {
    "de": ("de-DE", "Alemão", "Alemanha", "🇩🇪"),
    "es": ("es-ES", "Espanhol", "Espanha", "🇪🇸"),
    "it": ("it-IT", "Italiano", "Itália", "🇮🇹"),
    "ja": ("ja-JP", "Japonês", "Japão", "🇯🇵"),
    "ru": ("ru-RU", "Russo", "Rússia", "🇷🇺"),
    "zh": ("zh-CN", "Mandarim", "China · simplificado", "🇨🇳"),
}


def unpack(directory):
    index = json.loads((SRC / "index.json").read_text())
    assert index["commit"] == REV and index["license"] == "AGPL-3.0"
    expected = {x["path"]: x for x in index["files"]}
    found = set()
    for archive in sorted(SRC.glob("*.zip")):
        with zipfile.ZipFile(archive) as z:
            for name in z.namelist():
                assert name in expected and name not in found and not name.startswith("/") and ".." not in Path(name).parts
                row = expected[name]
                data = z.read(name)
                git_sha = hashlib.sha1(b"blob " + str(len(data)).encode() + b"\0" + data).hexdigest()
                assert git_sha == row["sha"] and len(data) == row["size"], name
                dest = directory / name
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.write_bytes(data)
                found.add(name)
    assert found == set(expected), "Incomplete FreeLingo snapshot"
    # The reviewed data packages contain only dataclass constructors, literal
    # data, imports within this data layer, and simple assembly functions.
    # Reject unexpected imports/dunder traversal even for the pinned snapshot.
    for p in (directory / "backend/app/data").glob("*/*.py"):
        for node in ast.walk(ast.parse(p.read_text(encoding="utf-8"))):
            if isinstance(node, ast.Import):
                raise ValueError(f"Unexpected import in {p}")
            if isinstance(node, ast.ImportFrom) and not (
                node.module == "__future__" or (node.module or "").startswith("app.data.")
            ):
                raise ValueError(f"Unexpected import in {p}: {node.module}")
            if isinstance(node, ast.Attribute) and node.attr.startswith("__"):
                raise ValueError(f"Unexpected attribute in {p}")
    sys.path.insert(0, str(directory / "backend"))


def digest(text):
    return hashlib.sha256(text.encode()).hexdigest()[:12]


def stable(*parts):
    # Source IDs, not language-dependent titles or list offsets, identify lessons.
    full = ":".join(map(str, parts))
    stem = re.sub("[^a-z0-9-]+", "-", full.lower()).strip("-")[:48].rstrip("-")
    return stem + "-" + digest(full)


def uniq(items):
    return list(dict.fromkeys(s for s in items if s))


def chunks(xs, n):
    return [xs[i:i+n] for i in range(0, len(xs), n)]


def lesson(cid, uid, kind, ref, title, concept, rule, mistake, practice, examples):
    lid = stable(cid, kind, ref)
    return {
        "id": lid, "title": title, "description": concept, "goal": concept,
        "sourceRef": {"kind": kind, "id": ref, "unit": uid},
        "theory": {"kind": "immersion", "concept": concept, "rule": rule,
                   "mistake": mistake, "practice": practice, "examples": examples},
        "exercises": [],
    }


def question(ls, suffix, typ, prompt, answer, **extra):
    assert answer and isinstance(answer, str)
    q = {"id": stable(ls["id"], suffix), "type": typ, "prompt": prompt, "answer": answer, **extra}
    if "choices" in extra:
        assert answer in extra["choices"] and len(set(extra["choices"])) == len(extra["choices"])
        q["exactChoice"] = True
    ls["exercises"].append(q)


def example(source, target, **extra):
    return {"source": source, "target": target or "Exemplo do material original.", **extra}


def listen(ls, key, text, pool, filler=(), meaning=""):
    # As erradas também usam a frase completa das frases-modelo (sources/es-pt/frases-modelo.txt).
    pool = [DRILLS.get(x, [x])[0] for x in pool]
    filler = [DRILLS.get(x, [x])[0] for x in filler]
    own = [x for x in uniq(pool) if x != text]
    close = lambda x: len(x) <= 3 * len(text) and len(text) <= 3 * len(x)
    alternatives = [x for x in own if close(x)][:3]
    # Faltando alternativas da própria lição, completa com frases do nível a partir de um ponto que
    # depende da frase, para que as lições não repitam sempre as mesmas três erradas.
    rest = [x for x in uniq(filler) if x != text and x not in alternatives]
    if len(alternatives) < 3 and rest:
        # Entre as frases do nível, prefere as de tamanho parecido (uma errada muito curta ou muito
        # longa entrega a resposta), girando entre as mais próximas para variar de lição para lição.
        near = sorted(rest, key=lambda x: (abs(len(x) - len(text)), x))[:9]
        start = int(hashlib.sha256(text.encode()).hexdigest(), 16) % len(near)
        alternatives += (near[start:] + near[:start])[:3 - len(alternatives)]
    # Só volta a usar uma frase da lição de tamanho muito diferente se faltarem outras.
    alternatives += [x for x in own if x not in alternatives][:3 - len(alternatives)]
    if alternatives:
        question(ls, key, "listen", "Ouça e selecione a expressão exata.", text,
                 speech=text, choices=[text, *alternatives],
                 tip="Transcrição: " + text + (" (" + meaning + ")" if meaning else "")
                 + " · Ouça de novo acompanhando o texto e compare com as outras opções.")


def copy_and_say(ls, text, key, meaning="", label="Situação", aliases=(), model=""):
    # Ditado em vez de cópia: a frase é ouvida, não lida no enunciado, e a dica traz o sentido.
    extra = {"aliases": list(aliases)} if aliases else {}
    seen = (" Modelo da lição: " + model + "; aqui ele vem completo, e você pode trocar pelos seus dados." if model else "")
    if "[" in text:  # modelos com lacunas, como [cor/tamanho], não se ditam
        question(ls, key + "-copy", "type", "Copie a expressão atentando à escrita: " + text,
                 text, tip="Troque o trecho entre colchetes pelo que você precisa.")
    else:
        tip = (label + ": " + meaning + ". " if meaning else "") + "Confira a grafia, os acentos e a pontuação: " + text + seen
        question(ls, key + "-copy", "type", "Ouça e escreva a frase.", text, speech=text, tip=tip, **extra)
    question(ls, key + "-speak", "speak", "Pratique a expressão em voz alta.", text,
             tip="Ouça o áudio-modelo, repita no mesmo ritmo e grave: " + text
             + (" (" + meaning + ")" if meaning else "") + seen, **extra)


def grammar_lesson(cid, uid, t, level_pool):
    examples = [example(e.text, " · ".join(x for x in (e.translation, e.note) if x),
                        **({"providedTranslation": e.translation} if e.translation else {}))
                for e in t.examples]
    # Erros comuns revistos (o snapshot fica intacto): (errada, certa) originais -> (errada, certa) usadas.
    fixes = MISTAKES.get(cid, {})
    if fixes:
        import dataclasses
        mistakes = []
        for m in t.common_mistakes:
            fix = fixes.get((m.wrong, m.correct), (m.wrong, m.correct))
            if fix is not None:
                mistakes.append(dataclasses.replace(m, wrong=fix[0], correct=fix[1]))
        t = dataclasses.replace(t, common_mistakes=mistakes)
    wrong = "\n".join(f"{m.wrong} → {m.correct}\n{m.note}" for m in t.common_mistakes)
    rule = "\n\n".join(x for x in (t.explanation, t.structure or "", "\n".join(t.rules)) if x)
    ls = lesson(cid, uid, "grammar", t.slug, t.title, t.summary or t.title, rule or t.title,
                wrong or "Revise a estrutura nos exemplos apresentados.",
                "Leia as regras, observe os exemplos e pratique a escrita e a fala.", examples)
    ls["theory"]["related"] = t.related
    ls["theory"]["category"] = t.category
    for i, m in enumerate(t.common_mistakes):
        if m.wrong != m.correct and m.wrong and m.correct:
            question(ls, f"mistake-{i}", "choice", "Selecione a forma correta segundo a regra estudada.",
                     m.correct, choices=[m.correct, m.wrong], tip=m.note or "Confira a regra.")
    for i, e in enumerate(examples[:3]):
        meaning = e.get("providedTranslation") or ""
        main, *others = DRILLS.get(e["source"], [e["source"]])
        copy_and_say(ls, main, f"ex-{i}", meaning, "Sentido", aliases=others)
        listen(ls, f"ex-{i}-listen", main, [DRILLS.get(x["source"], [x["source"]])[0] for x in examples], level_pool, meaning)
    if not ls["exercises"]:
        raise ValueError(f"Grammar topic without practice: {cid} {t.slug}")
    return ls



def practice_words(words):
    # Tarefa concreta com as palavras da própria lição, no lugar de uma instrução genérica.
    ws = uniq(words)[:3]
    if not ws:
        return "Pratique a identificação, a escrita e a escuta das palavras."
    if all(len(w) == 1 for w in ws):
        return ("Soletre em voz alta seu nome e o de uma cidade, dizendo o nome de cada letra como na lição ("
                + ", ".join(ws) + "…).")
    return ("Escreva uma frase sua com cada palavra (" + ", ".join(ws)
            + "); depois leia em voz alta e grave para comparar com o áudio.")


def practice_phrases(texts):
    ps = uniq(texts)[:2]
    if not ps:
        return "Ouça as expressões e pratique a fala e a escrita."
    tail = " Troque o que está entre colchetes pelos seus dados." if any("[" in p for p in ps) else ""
    return ("Monte um diálogo curto em que você usa " + " e ".join("“" + p + "”" for p in ps)
            + "; grave-se dizendo as falas no tom da situação." + tail)

# Grafia corrigida em palavras do snapshot do FreeLingo (que fica intacto): palavra original -> forma correta.
SPELLING = {"fl-es-es": {"anecdota": "anécdota"}}
# Erros comuns do espanhol em que a forma “errada” também é correta, ou a “certa” tem erro (None tira o item).
MISTAKES = {"fl-es-es": {
    ("Vamos a la playa mañana.", "Vamos a ir a la playa mañana."): ("Vamos ir a la playa mañana.", "Vamos a ir a la playa mañana."),
    ("Si yo sería tú, estudiaría más.", "Si yo fuera tú, estudiaba más. / Yo que tú, estudiaría más."): ("Si yo sería tú, estudiaría más.", "Si yo fuera tú, estudiaría más. / Yo que tú, estudiaría más."),
    ("¡Qué guay! Me encanta tu casa.", "¡Qué guay! / ¡Qué chévere! / ¡Qué padre!"): None,  # as duas formas estão certas
    ("Tu tienes razon, mas yo no.", "Tú tienes razón, más yo no."): ("Tu tienes razon, mas yo no.", "Tú tienes razón, mas yo no."),
}}

def vocabulary_lesson(cid, uid, s, words, idx, total):
    fix = SPELLING.get(cid, {})
    if fix:
        import dataclasses
        words = [dataclasses.replace(w, word=fix[w.word]) if w.word in fix else w for w in words]
    ref = s.id + (f":part-{idx+1}" if total > 1 else "")
    title = s.topic + (f" · {idx+1}/{total}" if total > 1 else "")
    ex = [example(w.word, "\n".join(x for x in (w.definition, w.example,
          f"IPA: {w.ipa}" if w.ipa else "", f"Classe: {w.pos}") if x),
          definition=w.definition, usage=w.example, pos=w.pos, ipa=w.ipa, frequencyRank=w.frequency_rank)
          for w in words]
    ls = lesson(cid, uid, "vocabulary", ref, title, s.topic,
                "Estude cada palavra, seu significado e a frase de exemplo no idioma-alvo.",
                "Observe o contexto e a grafia; palavras próximas nem sempre são intercambiáveis.",
                practice_words([w.word for w in words]), ex)
    allwords = uniq(w.word for w in words)
    definitions = defaultdict(set)
    for w in words:
        definitions[w.definition].add(w.word)
    for i, w in enumerate(words):
        alternatives = [x for x in allwords if x != w.word and x not in definitions[w.definition]][:3]
        if alternatives and len(definitions[w.definition]) == 1 and w.definition:
            question(ls, f"word-{i}", "choice", "Qual palavra corresponde a esta definição?\n" + w.definition,
                     w.word, choices=[w.word, *alternatives],
                     tip=("Exemplo com " + w.word + ": " + w.example) if w.example else ("A definição aponta para " + w.word + ": " + w.definition))
        else:
            question(ls, f"word-{i}", "type", "Copie a palavra: " + w.word, w.word, tip=w.definition or w.word)
    pairs = []
    used = set()
    for w in words:
        if w.definition and len(definitions[w.definition]) == 1 and w.word not in used:
            pairs.append([w.word, w.definition]); used.add(w.word)
    for i, batch in enumerate(chunks(pairs, 6)):
        if len(batch) > 1:
            question(ls, f"match-{i}", "match", "Associe as palavras às definições no idioma-alvo.", "matched",
                     pairs=batch, tip="Nesta rodada: " + ", ".join(p[0] for p in batch)
                     + ". Comece pelas que você já conhece e resolva as outras por eliminação.")
    if words:
        listen(ls, "listen", words[0].word, allwords, meaning=words[0].definition or "")
        question(ls, "speak", "speak", "Pratique esta palavra em voz alta.", words[0].word,
                 tip=("Exemplo de uso: " + words[0].example + " · Diga a palavra sozinha e depois dentro da frase.") if words[0].example else ("Diga " + words[0].word + " devagar, depois no ritmo normal, e grave para comparar."))
    return ls


# Frases-modelo com lacunas ou duas formas: os exercícios usam uma frase completa (sources/es-pt/frases-modelo.txt).
def load_drills():
    out = {}
    path = ROOT / "sources" / "es-pt" / "frases-modelo.txt"
    if path.exists():
        for line in path.read_text(encoding="utf-8").splitlines():
            if not line.strip() or line.startswith("#"):
                continue
            parts = [x.strip() for x in line.split(" | ")]
            assert len(parts) >= 2 and parts[0] not in out and "[" not in "".join(parts[1:]) and "/" not in "".join(parts[1:]), line
            out[parts[0]] = parts[1:]
    return out
DRILLS = load_drills()


def phrase_lesson(cid, uid, cat, phrases, idx, total):
    ref = cat.id + (f":part-{idx+1}" if total > 1 else "")
    title = cat.situation + (f" · {idx+1}/{total}" if total > 1 else "")
    examples = [example(p.text, "\n".join(x for x in (p.context,
                f"Romanização: {p.romanization}" if p.romanization else "",
                f"Registro: {p.register}") if x),
                context=p.context, register=p.register, romanization=p.romanization, unitRef=p.unit_ref) for p in phrases]
    ls = lesson(cid, uid, "phrasebook", ref, title, cat.situation,
                "Observe a situação comunicativa, a forma de tratamento e a expressão original.",
                "Use a expressão de acordo com seu registro e contexto.",
                practice_phrases([p.text for p in phrases]), examples)
    forms = {p.text: DRILLS.get(p.text, [p.text]) for p in phrases}
    pool = uniq(forms[p.text][0] for p in phrases)
    for i, p in enumerate(phrases):
        main, *others = forms[p.text]
        copy_and_say(ls, main, f"phrase-{i}", p.context or "", aliases=others, model=p.text if main != p.text else "")
        listen(ls, f"phrase-{i}-listen", main, pool, meaning=p.context or "")
    return ls


def assessment_lesson(cid, uid, level, questions, idx):
    ls = lesson(cid, uid, "assessment", f"{level}:{idx+1}", f"Questões do banco · {idx+1}",
                f"Questões originais de avaliação {level}", "Resolva as questões e consulte as regras e o vocabulário das unidades anteriores.",
                "Leia todas as alternativas antes de responder.", "Revise os erros e refaça as questões.",
                [example(q.correct, q.question, upstreamQuestionId=q.id) for q in questions])
    for q in questions:
        question(ls, q.id, "choice", q.question, q.correct, choices=q.options,
                 tip="Resposta do banco original: " + q.correct, upstreamQuestionId=q.id, skill=q.skill, grammarSlug=q.grammar_slug)
    return ls


def build(key, meta):
    locale, name, region, flag = meta
    cid = "fl-" + locale.lower()
    def get(module, attr):
        return getattr(importlib.import_module(f"app.data.{key}.{module}"), attr)
    curriculum = get("curriculum", "CURRICULUM")
    grammar = get("grammar", "GRAMMAR_TOPICS")
    vocab = get("vocabulary", "VOCABULARY_SETS")
    phrases = get("phrasebook", "PHRASEBOOK_CATEGORIES")
    bank = get("assessment_bank", "ASSESSMENT_BANK")
    assert list(curriculum) == LEVELS
    units, grammar_seen, vocabulary_seen = [], set(), set()
    vg = {v.id:v for v in vocab}
    gg = {t.slug:t for t in grammar}
    stats = {"curriculumUnits":sum(map(len,curriculum.values())), "grammarTopics":len(grammar),
             "vocabularySets":len(vocab), "words":sum(len(v.words) for v in vocab),
             "phraseCategories":len(phrases), "phrases":sum(len(c.phrases) for c in phrases),
             "bankQuestions":len(bank)}
    for level in LEVELS:
        level_units = {}
        pool = uniq(e.text for t in grammar if t.level == level for e in t.examples)
        for u in curriculum[level]:
            uid = stable(cid, "unit", u.id)
            unit = {"id":uid,"sourceUnitId":u.id,"number":len(units)+1,"title":u.title,
                    "subtitle":" · ".join(u.competency_checklist),"level":level,"icon":"📘","color":"#6675ce",
                    "competencies":u.competency_checklist,"lessonTypes":u.lesson_types,
                    "defaultWeeks":u.default_weeks,"prerequisiteSourceUnit":u.prerequisite_unit,"lessons":[]}
            units.append(unit);level_units[u.id] = unit
            # A topic referenced by multiple units is taught once; all references
            # are preserved in the original source and curriculum metadata.
            unit["grammarPoints"] = u.grammar_points;unit["vocabularySetIds"] = u.vocabulary_set_ids
            for slug in u.grammar_points:
                if slug not in grammar_seen:
                    unit["lessons"].append(grammar_lesson(cid, u.id, gg[slug], pool))
                    grammar_seen.add(slug)
            for sid in u.vocabulary_set_ids:
                if sid in vocabulary_seen: continue
                v = vg[sid]; batches = chunks(v.words, 12)
                for i,b in enumerate(batches):
                    unit["lessons"].append(vocabulary_lesson(cid,u.id,v,b,i,len(batches)))
                vocabulary_seen.add(sid)
        # Retain even entries not referenced by a specific unit.
        review = {"id":stable(cid,"review",level),"sourceUnitId":f"{level}-review","number":len(units)+1,
                  "title":f"{level} · Expressões e revisão","subtitle":"Frases, complementos e banco de questões",
                  "level":level,"icon":"🧭","color":"#4ba99c","lessons":[]}
        for t in grammar:
            if t.level == level and t.slug not in grammar_seen:
                review["lessons"].append(grammar_lesson(cid,review["sourceUnitId"],t,pool));grammar_seen.add(t.slug)
        for v in vocab:
            if v.level == level and v.id not in vocabulary_seen:
                target = level_units.get(v.unit_ref, review)
                batches=chunks(v.words,12)
                for i,b in enumerate(batches):
                    target["lessons"].append(vocabulary_lesson(cid,target["sourceUnitId"],v,b,i,len(batches)))
                vocabulary_seen.add(v.id)
        for cat in phrases:
            if cat.level != level:continue
            # Place in the source unit if all phrases point at one unit;
            # otherwise preserve the category together in the level review.
            refs={p.unit_ref for p in cat.phrases}
            target=level_units.get(next(iter(refs)),review) if len(refs)==1 else review
            batches=chunks(cat.phrases,10)
            for i,b in enumerate(batches):
                target["lessons"].append(phrase_lesson(cid,target["sourceUnitId"],cat,b,i,len(batches)))
        for i,b in enumerate(chunks([q for q in bank if q.difficulty == level],12)):
            review["lessons"].append(assessment_lesson(cid,review["sourceUnitId"],level,b,i))
        # Ensure no empty path (upstream units can reuse prior topics/sets).
        for u in level_units.values():
            if not u["lessons"]:
                previous = [l for earlier in level_units.values() if earlier is not u
                            for l in earlier["lessons"] if l["sourceRef"]["kind"] in ("grammar", "vocabulary")]
                if not previous:
                    raise ValueError(f"Review without earlier material: {cid} {u['sourceUnitId']}")
                # Source review units intentionally introduce no new data.
                ex = [e for l in previous for e in l["theory"]["examples"]][:8]
                ls = lesson(cid,u["sourceUnitId"],"curriculum-review",u["sourceUnitId"],u["title"],
                            u["title"],"Retome os conteúdos previstos na unidade.",
                            "Reveja os pontos em que teve dificuldade.","Resolva novamente o material do nível.",ex)
                for i,q in enumerate([q for l in previous for q in l["exercises"] if q["type"] in ("choice","type","listen")][:12]):
                    item = copy.deepcopy(q)
                    item["reviewOf"] = q["id"];item["id"] = stable(ls["id"],i)
                    ls["exercises"].append(item)
                u["lessons"].append(ls)
        if review["lessons"]: units.append(review)
    assert len(grammar_seen)==len(grammar) and len(vocabulary_seen)==len(vocab)
    lessons=[l for u in units for l in u["lessons"]]
    assert len({l["id"] for l in lessons})==len(lessons)
    quiz=[q for l in lessons for q in l["exercises"]]
    assert len({q["id"] for q in quiz})==len(quiz)
    assert len([q for q in quiz if "upstreamQuestionId" in q])==len(bank)
    assert sum(len(l["theory"]["examples"]) for l in lessons if l["sourceRef"]["kind"]=="vocabulary")==stats["words"]
    assert sum(len(l["theory"]["examples"]) for l in lessons if l["sourceRef"]["kind"]=="phrasebook")==stats["phrases"]
    return {"id":cid,"title":name+" · Imersão","language":name,"region":region,"locale":locale,"flag":flag,
            "nativeLanguage":"Imersão no idioma-alvo","level":"A1–C2","coverage":"immersion",
            "voiceSample":next(e["source"] for l in lessons for e in l["theory"]["examples"]),
            "description":"Currículo FreeLingo adaptado, com explicações no idioma-alvo, vocabulário, frases e prática offline.",
            "source":{"project":"FreeLingo","url":"https://github.com/ArtCC/freelingo","revision":REV,
                      "license":"AGPL-3.0","stats":stats},"units":units}


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as directory:
        unpack(Path(directory))
        courses = [build(k, v) for k, v in LANGS.items()]
        print(json.dumps(courses,ensure_ascii=False,separators=(",",":")))
