import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {fichasCantabriaFinal} from '../src/ampliacion-cantabria-final.mjs';
const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const municipalities=read('data/municipios.json').filter(x=>x[0].startsWith('39'));
const routes=read('data/rutas-cantabria-final.json');
const slug=s=>s.toLowerCase().normalize('NFD').replace(/\p{Mark}/gu,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const html=path=>readFileSync(new URL('../dist'+path+'index.html',import.meta.url),'utf8');
assert.equal(municipalities.length,102);
assert.equal(fichasCantabriaFinal.length,59);
assert.equal(new Set(fichasCantabriaFinal.map(x=>x[3])).size,59,'Encabezados individuales');
assert.equal(new Set(fichasCantabriaFinal.map(x=>x[4])).size,59,'Introducciones individuales');
assert.deepEqual(new Set(routes.map(x=>x.code)),new Set(fichasCantabriaFinal.map(x=>x[0])));
for(const r of routes) {
 assert(r.sourceRoadKm>0 && r.sourceDrivingMinutes>0 && r.sourceProvider==='OSRM / OpenStreetMap' && r.sourceUrl.startsWith('https://router.project-osrm.org/table/'));
}
const sitemap=readFileSync(new URL('../dist/sitemap.xml',import.meta.url),'utf8');
const locs=[...sitemap.matchAll(/<loc>https:\/\/instalacionvideoportero\.com\/cantabria\/([^<]+)<\/loc>/g)];
assert.equal(locs.length,102,'Cantabria: 102 fichas independientes incluidas en sitemap');
for(const f of fichasCantabriaFinal){
 const path='/cantabria/'+slug(f[1])+'/'; const body=html(path);
 assert(sitemap.includes('https://instalacionvideoportero.com'+path));
 assert(body.includes(f[3].replace(/&/g,'&amp;')),'Encabezado propio de '+f[1]);
 assert(body.includes('Desplazamiento desde Bilbao'),'Desplazamiento: '+f[1]);
 assert(body.includes('≈ '),'Distancia: '+f[1]);
 assert(body.includes('641 49 05 36'),'Contacto norte: '+f[1]);
 assert(body.includes('id="antenas"'),'Servicio de antenas: '+f[1]);
}
const val=html('/cantabria/val-de-san-vicente/');
const pic='val-de-san-vicente-fermax-duox-wifi.webp';
for(const path of ['/','/cantabria/','/trabajos/','/cantabria/val-de-san-vicente/'])assert(html(path).includes(pic),'Foto publicada: '+path);
assert(existsSync(new URL('../dist/fotos-trabajos/porteros/'+pic,import.meta.url)));
const close=['san-vicente-de-la-barquera','herrerias','valdaliga','lamason','rionansa','penarrubia','comillas','ruiloba','udias','tresviso'];
for(const name of close){
 const body=html('/cantabria/'+name+'/');
 assert(body.includes('id="trabajo-cercano-fermax"') && body.includes(pic) && body.includes('Trabajo realizado en Val de San Vicente.'),'Trabajo próximo correctamente atribuido: '+name);
}
assert(!html('/cantabria/castro-urdiales/').includes('id="trabajo-cercano-fermax"'),'Sin caso falso de proximidad en Castro Urdiales');
assert(!val.includes('Calle Nazario Calonge'),'Sin datos de rótulos originales');
console.log('Cantabria completa: 102 fichas únicas, 59 recorridos verificados y trabajo Fermax en 10 municipios próximos.');
