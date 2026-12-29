import subprocess, concurrent.futures, pathlib, time
root=pathlib.Path(__file__).resolve().parent.parent
files=sorted((root/'tools').glob('*smoke.mjs'))
# Smokes que medem tempo rodam sozinhos depois dos outros, para a máquina ocupada não pesar na medida.
TIMED={'incremental-store-smoke.mjs'}
def run(f):
 try:
  p=subprocess.run(['node',str(f)], cwd=root, capture_output=True,text=True,timeout=28)
  return (f.name,p.returncode,(' '.join((p.stdout+p.stderr).split()))[-350:])
 except subprocess.TimeoutExpired: return (f.name,124,'Timeout 28 seconds')
with concurrent.futures.ThreadPoolExecutor(max_workers=7) as ex:
 results=list(ex.map(run,[f for f in files if f.name not in TIMED]))
results=sorted(results+[run(f) for f in files if f.name in TIMED])
for f,status,info in results:print(('PASS' if status==0 else 'FAIL'),f, info if status!=0 else '')
print(f'RESULT {sum(s==0 for _,s,_ in results)}/{len(results)}')
import sys;sys.exit(0 if all(s==0 for _,s,_ in results) else 1)
