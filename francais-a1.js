// Source authoral original do francês A1–C2. Apenas a ferramenta de build e os testes Node importam este módulo.
// No navegador, data.js usa os pacotes content/*.json e não executa este arquivo.
import {readFileSync} from 'node:fs';
import {mixTokens} from './sources/english-refine.js';
import {addLectures} from './sources/french-lectures.js';
import {addAssessments} from './sources/french-assessments.js';
import {applyNatural} from './sources/natural-speech.js';
import {NATURAL_FR_A1} from './sources/natural-fr-a1.js';
import {NATURAL_FR_A2B1} from './sources/natural-fr-a2b1.js';
import {NATURAL_FR_B2} from './sources/natural-fr-b2.js';
import {NATURAL_FR_C1C2} from './sources/natural-fr-c1c2.js';
export const frenchCourse=JSON.parse(readFileSync(new URL('./sources/fr-pt-a1.json',import.meta.url),'utf8'));
addLectures(frenchCourse.units);addAssessments(frenchCourse.units);mixTokens(frenchCourse.units);applyNatural(frenchCourse.units,{...NATURAL_FR_A1,...NATURAL_FR_A2B1,...NATURAL_FR_B2,...NATURAL_FR_C1C2}); // só as poucas frases que vinham invertidas
// Alias mantido para compatibilidade com ferramentas existentes. Não indica limitação a A1.
export const frenchPreview=frenchCourse;
