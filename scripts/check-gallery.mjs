import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { resolve, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { imageDimensions } from '../src/photo-gallery.mjs';

const dist = resolve(dirname(fileURLToPath(import.meta.url)), '../dist');
const walk = dir => readdirSync(dir,{withFileTypes:true}).flatMap(entry => {
  const path=join(dir,entry.name);
  return entry.isDirectory() ? walk(path) : [path];
});
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w-]+)(?:="([^"]*)")?/g)].map(m=>[m[1],m[2]??'']));
let photos=0, jobPhotos=0, pageCount=0;
const files=new Set();
for (const path of walk(dist).filter(path=>path.endsWith('.html'))) {
  const html=readFileSync(path,'utf8');
  const links=[...html.matchAll(/<a\b([^>]*\bdata-photo-viewer\b[^>]*)>(<img\b[^>]*>)[\s\S]*?<\/a>/g)];
  const jobs=[...html.matchAll(/<img\b[^>]*\bsrc="\/fotos-trabajos\/[^"]+"[^>]*>/g)];
  const route=relative(dist,path);
  if (links.length) {
    pageCount++;
    assert.ok(html.includes('src="/assets/gallery.js"'),route);
    assert.ok(html.includes('href="/assets/gallery.css"'),route);
  }
  assert.equal(links.filter(x=>attrs(x[1]).href.startsWith('/fotos-trabajos/')).length,jobs.length,`Trabajo sin visor en ${route}`);
  for (const [,link,thumb] of links) {
    const a=attrs(link), img=attrs(thumb);
    assert.ok(a['aria-label']?.startsWith('Ampliar fotografía: '),route);
    assert.ok(img.alt?.trim(),route);
    assert.equal(a.href,img.src,route);
    assert.match(img.src,/^\/(?:assets\/fotos-servicio|fotos-trabajos)\//);
    const source=join(dist,img.src);
    assert.ok(existsSync(source),img.src);
    assert.deepEqual([Number(img.width),Number(img.height)],imageDimensions(readFileSync(source)),img.src);
    photos++;
    if (img.src.startsWith('/fotos-trabajos/')) jobPhotos++;
    files.add(img.src);
  }
}
assert.ok(photos>0);
assert.ok(jobPhotos>=190,'No debe perderse la galería previa');
console.log(`Galería: ${photos} fotografías ampliables en ${pageCount} páginas; ${jobPhotos} imágenes de trabajos; ${files.size} archivos con dimensiones verificadas.`);
