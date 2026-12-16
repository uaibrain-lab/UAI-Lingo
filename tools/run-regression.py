"""Isolated Node smoke suites; prevents a stuck suite from hanging entire regression."""
import subprocess, pathlib, concurrent.futures, json, time
root=pathlib.Path(__file__).resolve().parents[1]
tests=sorted((root/'tools').glob('*smoke.mjs'))
def job(path):
 try:
  p=subprocess.run(['node',str(path)],cwd=root,capture_output=True,text=True,timeout=25)
  return dict(test=path.name,status='PASS' if p.returncode==0 else 'FAIL',returncode=p.returncode,detail=(p.stdout+'\n'+p.stderr)[-850:])
 except subprocess.TimeoutExpired as e:
  return dict(test=path.name,status='TIMEOUT',detail=str(e))
start=time.monotonic()
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
 results=list(ex.map(job,tests))
for r in results:
 print(r['status'],r['test'],flush=True)
 if r['status']!='PASS':print(r['detail'][-850:],flush=True)
path=pathlib.Path('/mnt/data/v30-test-results.json');path.write_text(json.dumps(results,indent=2,ensure_ascii=False))
print('SUMMARY',len(results),sum(x['status']=='PASS' for x in results),'passed',sum(x['status']!='PASS' for x in results),'non-passes','seconds',round(time.monotonic()-start,1),flush=True)
if any(x['status']!='PASS' for x in results):raise SystemExit(1)
