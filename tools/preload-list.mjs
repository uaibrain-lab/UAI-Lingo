// Mantém os <link rel="modulepreload"> do index.html iguais aos módulos estáticos do app. Uso: node tools/preload-list.mjs [--check]
import fs from 'node:fs';
import path from 'node:path';
const root=new URL('../',import.meta.url),seen=[];
// Os módulos ficam em src/ (e as telas em src/screens/); cada import é relativo ao arquivo que o faz.
const visit=f=>{if(seen.includes(f))return;seen.push(f);const s=fs.readFileSync(new URL(f,root),'utf8');for(const m of s.matchAll(/(?:^|[;\n])\s*(?:import|export)\s*(?:[^;'"]*?from\s*)?['"]\.\/([^'"]+)['"]/g))visit(path.posix.join(path.posix.dirname(f),m[1]));};
visit('src/app.js');
const file=new URL('index.html',root),html=fs.readFileSync(file,'utf8'),links=seen.map(f=>`<link rel="modulepreload" href="./${f}">`).join('');
const next=html.replace(/(?:<link rel="modulepreload" href="[^"]+">)+/,links);
if(process.argv.includes('--check')){if(next!==html){console.error('index.html desatualizado: rode node tools/preload-list.mjs');process.exit(1);}console.log(`preload ok: ${seen.length} módulos`);}else fs.writeFileSync(file,next);
