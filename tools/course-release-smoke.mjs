// Línguas abaixo de 75% de desenvolvimento ficam fora do catálogo, da busca de idiomas e da escolha inicial,
// sem sumir do app: os cursos e os packs continuam lá, e quem já estudava uma delas segue vendo essa língua.
import assert from 'node:assert/strict';
import {appSource} from './app-source.mjs';
import fs from 'node:fs';
import {RELEASE_MIN,DEVELOPMENT,isReleased} from '../src/course-release.js';
import {sampleCourses} from '../src/data.js';
const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
assert.equal(RELEASE_MIN,75);
for(const c of sampleCourses)assert.ok(c.id in DEVELOPMENT,'curso sem número na régua: '+c.id);
assert.deepEqual(sampleCourses.filter(c=>isReleased(c.id)).map(c=>c.id).sort(),['en-pt-a1','es-pt-a1','fr-pt-a1']);
assert.equal(isReleased('meu-curso-do-estudio'),true,'curso do estúdio aparece sempre');
assert.equal(isReleased('fl-ja-jp'),false);assert.ok(sampleCourses.some(c=>c.id==='fl-ja-jp'),'o curso continua no app');
const app=appSource();
assert.match(app,/function catalogCourses\(\)/);assert.match(app,/const all=catalogCourses\(\)/);assert.match(app,/<small>Em desenvolvimento<\/small>/);
assert.match(read('sw.js'),/\.\/src\/course-release\.js/);assert.match(read('README.md'),/course-release\.js/);
console.log(`PASS línguas liberadas: ${sampleCourses.filter(c=>isReleased(c.id)).length} de ${sampleCourses.length} (acima de ${RELEASE_MIN}%)`);
// O FreeLingo não aparece nas telas (crédito só no GitHub), e japonês, russo e mandarim continuam no app, ocultos até ficarem prontos.
{const fs=await import('node:fs');const set=fs.readFileSync(new URL('../src/screens/settings.js',import.meta.url),'utf8');
 const {sampleCourses}=await import('../src/data.js'),{isReleased}=await import('../src/course-release.js');
 if(set.includes('FreeLingo'))throw Error('rodapé não deve citar o FreeLingo');
 if(sampleCourses.some(c=>/FreeLingo/.test(c.description||'')))throw Error('descrição de curso não deve citar o FreeLingo');
 for(const id of ['fl-ja-jp','fl-ru-ru','fl-zh-cn']){if(!sampleCourses.some(c=>c.id===id))throw Error('curso deve continuar no app: '+id);if(isReleased(id))throw Error('curso deve seguir oculto: '+id);}
 console.log('PASS FreeLingo fora das telas; imersão no app, oculta');}
