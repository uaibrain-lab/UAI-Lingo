// Texto de src/app.js junto com as telas de src/screens/, para os testes que procuram trechos do código do app.
import fs from 'node:fs';
export function appSource(){
 const root=new URL('../src/',import.meta.url),dir=new URL('screens/',root);
 return [fs.readFileSync(new URL('app.js',root),'utf8'),...fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort().map(f=>fs.readFileSync(new URL(f,dir),'utf8'))].join('\n');
}
