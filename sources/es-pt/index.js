import {ptCourse} from '../pt-course.js';
export const spanish=ptCourse({dir:new URL('./',import.meta.url),courseId:'es-pt-a1',keyPattern:/^fl-es-es-(grammar-.+)-[0-9a-f]{12}$/,lang:'es',languageName:'espanhol',
 // Itens do material original que marcavam como erro uma frase correta.
 wrongItems:['Vamos a la playa mañana.','Tú tienes razón, más yo no.','Si yo fuera tú, estudiaba más.']});
