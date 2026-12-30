// Esboços didáticos dos objetos que inspiraram alguns pictogramas. NÃO são as formas históricas dos caracteres:
// servem só para ligar o desenho do objeto ao desenho do caractere. Autoria própria do Fale Fácil.
const S=(body)=>`<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const SUN=S('<circle cx="50" cy="50" r="22"/><circle cx="50" cy="50" r="4" fill="currentColor"/><path d="M50 10v10M50 80v10M10 50h10M80 50h10M22 22l7 7M71 71l7 7M78 22l-7 7M29 71l-7 7"/>');
const MOON=S('<path d="M64 12A40 40 0 1 0 64 88 32 32 0 1 1 64 12Z" fill="currentColor" fill-opacity=".25"/>');
const MOUNTAIN=S('<path d="M6 86 30 46 44 66 64 16 96 86"/><path d="M6 86H96"/>');
const RIVER=S('<path d="M24 12Q14 50 24 88M50 8Q40 50 50 92M76 12Q66 50 76 88"/>');
const TREE=S('<path d="M50 92V16M50 38 22 18M50 38 78 18M50 58 26 42M50 58 74 42M50 92 30 98M50 92 70 98"/>');
const PERSON=S('<circle cx="50" cy="16" r="8"/><path d="M50 28V58M50 36 30 52M50 36 68 50M50 58 34 90M50 58 66 90"/>');
const MOUTH=S('<path d="M14 50Q50 14 86 50Q50 86 14 50Z" fill="currentColor" fill-opacity=".2"/><path d="M14 50Q50 60 86 50"/>');
const EYE=S('<path d="M8 50Q50 10 92 50Q50 90 8 50Z"/><circle cx="50" cy="50" r="15"/><circle cx="50" cy="50" r="5" fill="currentColor"/>');
const FIELD=S('<path d="M16 16H84V84H16ZM50 16V84M16 50H84"/>');
const FIRE=S('<path d="M50 8C58 30 78 38 74 62 72 80 60 90 50 90 40 90 28 80 26 62 24 44 40 40 50 8Z" fill="currentColor" fill-opacity=".2"/><path d="M50 52C56 62 62 66 58 78 56 84 44 84 42 78 40 68 48 62 50 52Z"/>');
const WATER=S('<path d="M50 10V90M50 38C36 44 28 56 14 62M50 38C64 44 72 56 86 62M50 62C42 68 36 78 28 84M50 62C58 68 64 78 72 84"/>');
const GATE=S('<path d="M18 90V14H46V90M54 90V14H82V90M18 14H82"/><circle cx="41" cy="52" r="2.5" fill="currentColor"/><circle cx="59" cy="52" r="2.5" fill="currentColor"/>');
const FISH=S('<path d="M10 50Q38 20 68 50 38 80 10 50Z" fill="currentColor" fill-opacity=".2"/><path d="M68 50 92 28V72Z"/><circle cx="28" cy="46" r="3" fill="currentColor"/>');
const RAIN=S('<path d="M26 46Q12 46 12 33 12 20 28 22 34 8 50 12 66 8 72 22 88 20 88 34 88 46 74 46Z"/><path d="M32 58 28 74M50 58 46 74M68 58 64 74"/>');
const KNIFE=S('<path d="M70 10Q90 30 76 56L34 88 22 78 60 22Q64 14 70 10Z" fill="currentColor" fill-opacity=".2"/><path d="M34 88 14 94 18 74"/>');
const RICE=S('<path d="M50 8V92M16 50H84M50 50 24 24M50 50 76 24M50 50 24 76M50 50 76 76"/>');
const BOW=S('<path d="M30 10Q82 50 30 90"/><path d="M30 10V90"/><path d="M30 50H84M84 50 72 42M84 50 72 58"/>');
const BOAT=S('<path d="M8 56H92Q82 84 50 84 18 84 8 56Z" fill="currentColor" fill-opacity=".2"/><path d="M50 56V12L74 50"/>');
const DISH=S('<path d="M10 40H90L80 80H20Z" fill="currentColor" fill-opacity=".2"/><path d="M28 80V90M72 80V90M30 28Q50 12 70 28"/>');
const HEART=S('<path d="M50 86C14 60 10 34 28 24 40 18 50 28 50 34 50 28 60 18 72 24 90 34 86 60 50 86Z" fill="currentColor" fill-opacity=".2"/>');
const COW=S('<path d="M12 28Q14 50 34 52M88 28Q86 50 66 52"/><path d="M34 40H66V74Q66 90 50 90 34 90 34 74Z" fill="currentColor" fill-opacity=".2"/><circle cx="44" cy="60" r="2.5" fill="currentColor"/><circle cx="56" cy="60" r="2.5" fill="currentColor"/>');
const SHEEP=S('<path d="M30 12Q10 20 22 40 32 44 36 34M70 12Q90 20 78 40 68 44 64 34"/><path d="M36 34H64V70Q64 90 50 90 36 90 36 70Z" fill="currentColor" fill-opacity=".2"/><path d="M50 34V90"/>');
const BIRD=S('<path d="M20 50Q30 24 56 30 70 34 74 46L92 50 74 56Q70 80 44 82 24 82 20 50Z" fill="currentColor" fill-opacity=".2"/><circle cx="62" cy="42" r="3" fill="currentColor"/><path d="M42 82 38 94M54 82 54 94"/>');
const DOOR=S('<path d="M26 90V12H74V90M26 12H74"/><circle cx="62" cy="52" r="3" fill="currentColor"/>');
export const ART={'日':SUN,'月':MOON,'山':MOUNTAIN,'川':RIVER,'木':TREE,'人':PERSON,'口':MOUTH,'目':EYE,'田':FIELD,'火':FIRE,'水':WATER,'门':GATE,'鱼':FISH,'雨':RAIN,'門':GATE,'魚':FISH,'刀':KNIFE,'米':RICE,'弓':BOW,'舟':BOAT,'皿':DISH,'心':HEART,'牛':COW,'羊':SHEEP,'鳥':BIRD,'鸟':BIRD,'戸':DOOR,'户':DOOR};
