import subprocess, concurrent.futures, pathlib, time
root=pathlib.Path(__file__).resolve().parent.parent
files=sorted((root/'tools').glob('*smoke.mjs'))
def run(f):
 try:
  p=subprocess.run(['node',str(f)], cwd=root, capture_output=True,text=True,timeout=28)
  return (f.name,p.returncode,(' '.join((p.stdout+p.stderr).split()))[-350:])
 except subprocess.TimeoutExpired: return (f.name,124,'Timeout 28 seconds')
with concurrent.futures.ThreadPoolExecutor(max_workers=7) as ex:
 results=sorted(ex.map(run,files))
for f,status,info in results:print(('PASS' if status==0 else 'FAIL'),f, info if status!=0 else '')
print(f'RESULT {sum(s==0 for _,s,_ in results)}/{len(results)}')
import sys;sys.exit(0 if all(s==0 for _,s,_ in results) else 1)
