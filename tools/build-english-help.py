#!/usr/bin/env python3
"""Recupera do histórico do FreeLingo (AGPL-3.0) as traduções em inglês removidas em 15/06/2026 (commit 5a4d1d53)
e grava content/en/<curso>-<nivel>.json. Uso: pip install wordfreq; python3 tools/build-english-help.py <clone completo do freelingo>"""
import subprocess,ast,re,json,collections,sys,os,gzip,glob
from wordfreq import zipf_frequency as z
R=sys.argv[1];ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KEEP=('fl-de-de','fl-es-es','fl-it-it')
MERGED={'fl-de-de':'de-pt-a1','fl-es-es':'es-pt-a1','fl-it-it':'it-pt-a1'} # IDs dos cursos unificados
g=lambda *a:subprocess.run(['git','-C',R,*a],capture_output=True,text=True).stdout
L={'cs':'fl-cs-cz','da':'fl-da-dk','de':'fl-de-de','es':'fl-es-es','fi':'fl-fi-fi','fr':'fl-fr-fr','hr':'fl-hr-hr','it':'fl-it-it','ja':'fl-ja-jp','ko':'fl-ko-kr','nl':'fl-nl-nl','pl':'fl-pl-pl','pt':'fl-pt-pt','pt_BR':'fl-pt-br','ro':'fl-ro-ro','ru':'fl-ru-ru','sv':'fl-sv-se','zh':'fl-zh-cn'}
raw=g('log','--format=','--raw','--no-abbrev','--no-renames','--','backend/app/data','frontend/src/data')
blobs={}
for l in raw.splitlines():
    p=l.split();
    if len(p)>=6 and set(p[3])!={'0'}: blobs.setdefault((p[3],p[5]),None)
out=collections.defaultdict(lambda:collections.defaultdict(collections.Counter))
def rec(lang,d):
    t=d.get('text') or d.get('english');tr=d.get('translation') or d.get('spanish')
    if isinstance(t,str) and isinstance(tr,str) and tr.strip(): out[lang]['tr'][(t.strip(),tr.strip())]+=1
    if isinstance(d.get('word'),str) and isinstance(d.get('definition'),str): out[lang]['def'][(d['word'].strip(),d['definition'].strip())]+=1
    if isinstance(t,str) and isinstance(d.get('context'),str): out[lang]['ctx'][(t.strip(),d['context'].strip())]+=1
lit=lambda v:(ast.literal_eval(v) if isinstance(v,(ast.Constant,ast.JoinedStr)) else None)
S=r'"((?:[^"\\]|\\.)*)"|\'((?:[^\'\\]|\\.)*)\''
n=0
for (h,path) in blobs:
    m=re.match(r'(?:backend/app/data|frontend/src/data)/([A-Za-z_]+)/',path)
    if not m or m[1] not in L: continue
    src=g('cat-file','blob',h);n+=1;lang=L[m[1]]
    if path.endswith('.py'):
        try:tree=ast.parse(src)
        except SyntaxError:continue
        for x in ast.walk(tree):
            try:
                if isinstance(x,ast.Dict): rec(lang,{k.value:lit(v) for k,v in zip(x.keys,x.values) if isinstance(k,ast.Constant)})
                elif isinstance(x,ast.Call): rec(lang,{k.arg:lit(k.value) for k in x.keywords if k.arg})
            except ValueError: pass
    else:
        for o in re.findall(r'\{[^{}]*\}',src):
            d={k:(a or b).replace("\\'","'").replace('\\"','"') for k,a,b in re.findall(r'(\w+)\s*:\s*(?:'+S+')',o)};rec(lang,d)
M={l:{k:[[*p,c] for p,c in v.items()] for k,v in d.items()} for l,d in out.items() if l in KEEP}
T={}
def ok(e,lang,kind):
    ws=[w for w in re.findall(r"[^\W\d_]+(?:['’][^\W\d_]+)?",e)]
    if not ws:return False
    if re.search(r'[\u0400-\u04ff\u3040-\u30ff\u4e00-\u9fff]',e):return False
    if lang=='ko' or lang in('ja','zh'):return not re.search(r'[\uac00-\ud7af]',e) or kind=='tr'
    sc=[z(w.lower(),'en')-z(w.lower(),lang) for w in ws]
    q=re.sub(r"[\"“‘'«(].*?[\"”’'»)]",' ',e) # citações podem ter o termo original
    bad=sum(1 for w in re.findall(r"[^\W\d_]+",q) if z(w.lower(),lang)-z(w.lower(),'en')>1.3)
    return sum(sc)/len(sc)>(.4 if len(ws)>1 else .5) and bad==0 or (kind=='tr' and sum(sc)/len(sc)>.4)
for cid,d in M.items():
    lang=cid[3:5];pos=collections.defaultdict(set);cur=collections.defaultdict(set)
    for f in glob.glob(f'{ROOT}/content/{MERGED.get(cid,cid)}-??.json.gz'):
        o=json.loads(gzip.open(f).read())
        for u in o['units']:
            for l in u['lessons']:
                for x in l['theory'].get('examples',[]):
                    s=x['source'].strip();pos[(l['sourceRef']['kind'],s)].add(o['level'])
                    for k in('definition','context'):
                        if x.get(k):cur[s].add(x[k].strip())
    r={};KN={'tr':'grammar','def':'vocabulary','ctx':'phrasebook'}
    for kind in KN:
        best={}
        for t,e,c in d.get(kind,[]):
            if (KN[kind],t) not in pos or e in cur[t] or t==e or not ok(e,lang,kind):continue
            if t not in best or c>best[t][1]:best[t]=(e,c)
        r[kind]={t:[e,sorted(pos[(KN[kind],t)])] for t,(e,c) in best.items()}
    T[cid]=r
    lv=collections.Counter((l,k) for k in r for v in r[k].values() for l in v[1]);tot=collections.Counter((l,k) for (k,s),ls in pos.items() for l in ls)
    print(cid,{k:len(v) for k,v in r.items()},' '.join(f"{l}:{k}{lv[(l,k)]}/{tot[(l,KN[k])]}" for l in('A1','A2','B1','C2') for k in KN if tot[(l,KN[k])]))

MIXED=re.compile(r"^(?:Einleiten|Erklären|Sagen|Rat|Fragen)\b")
os.makedirs(f'{ROOT}/content/en',exist_ok=True)
for cid,r in T.items():
    for level in('A1','A2','B1','B2','C1','C2'):
        t={}
        for kind in('def','ctx','tr'):
            for s,(e,ls) in sorted(r[kind].items()):
                clean=re.sub(r"['\"‘“«(].*?['\"’”»)]",' ',e)
                if level not in ls or MIXED.match(e) or (kind=='ctx' and any(z(w.lower(),'en')<1.2 for w in re.findall(r"[^\W\d_]+",clean))):continue
                t[('@' if kind=='ctx' else '')+s]=e # "@frase" = situação de uso; sem prefixo = significado
        if t and MERGED.get(cid,cid) not in("es-pt-a1","it-pt-a1","de-pt-a1"):json.dump({'schemaVersion':1,'courseId':MERGED.get(cid,cid),'level':level,'lang':'en','t':t,'r':{},'w':{},'x':{}},open(f'{ROOT}/content/en/{MERGED.get(cid,cid)}-{level.lower()}.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
