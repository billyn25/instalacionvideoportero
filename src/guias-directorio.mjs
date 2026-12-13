import { articulosBlog } from './blog.mjs';

// Una sola clasificación por guía. Las URL de las guías existentes no cambian.
export const guideFamilies = [
 {id:'porteros', name:'Averías de porteros y videoporteros', label:'Averías', intro:'Empieza por lo que falla: llamada, audio, imagen, alimentación o apertura.',
  ids:['portero-no-suena-no-se-oye','portero-llama-al-piso-equivocado','portero-llama-pero-no-abre-puerta','videoportero-sin-imagen-oscura','videoportero-no-enciende-fuente-alimentacion','repuesto-telefonillo-comunidad']},
 {id:'instalacion', name:'Instalación y renovación', label:'Instalación', intro:'Para pasar a vídeo, elegir un equipo fácil de usar o llevar la llamada hasta casa desde una cancela.',
  ids:['cambiar-telefonillo-videoportero','videoportero-chalet-porton-lejos','videoportero-facil-de-usar']},
 {id:'comunidades', name:'Comunidades y presupuestos', label:'Comunidades', intro:'Compara propuestas para el mismo edificio, con sus entradas, viviendas y pruebas de entrega.',
  ids:['presupuesto-videoportero-comunidad','reparar-o-cambiar-portero','videoportero-dos-entradas-comunidad']},
 {id:'wifi', name:'Wi-Fi, móvil y sistemas IP', label:'Wi-Fi y móvil', intro:'Distingue lo que hace el monitor de lo que depende del router, la app o la red del edificio.',
  ids:['videoportero-wifi-movil','videoportero-dos-hilos-ip-wifi']},
 {id:'accesos', name:'Control de accesos y llaveros', label:'Llaveros', intro:'Para decidir qué puertas debe abrir cada llavero y si se puede conservar la placa del portal.',ids:['llaveros-portal']},
 {id:'television', name:'Antena colectiva, TDT y parabólicas', label:'Antenas y TV', intro:'Diferencia un fallo del televisor, de una toma o de la instalación que comparten los vecinos.',
  ids:['tdt-pixelada-pierde-canales','averia-television-comunidad','parabolica-sin-senal']}
];
export const caseGuidePath = article => '/guias/casos/'+article.slug+'/';
const formerBlogRoutes = [['/blog/','/guias/'], ...articulosBlog.map(a=>['/blog/'+a.slug+'/',caseGuidePath(a)])];
export const retiredBlogRedirects = formerBlogRoutes.flatMap(([from,to])=>[[from+'index.html',to],[from,to],[from.slice(0,-1),to]]);
