import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
const root = new URL('../',import.meta.url);
const map = JSON.parse(readFileSync(new URL('data/footer-map.json',root),'utf8'));
const municipalities = JSON.parse(readFileSync(new URL('data/municipios.json',root),'utf8'));
const provinceCodes = {
 bizkaia:'48',gipuzkoa:'20',alava:'01',madrid:'28',cantabria:'39',
 navarra:'31',burgos:'09',asturias:'33',segovia:'40',zaragoza:'50',
 'la-rioja':'26',leon:'24',palencia:'34',valladolid:'47',
};
const dist = new URL('dist/',root);
const pages = [];
function walk(current) {
 for (const item of readdirSync(current,{withFileTypes:true})) {
  const path = join(current,item.name);
  if(item.isDirectory())walk(path);
  else if(item.name==='index.html')pages.push(path);
 }
}
assert.equal(new Set(map.provinces.map(p=>p.slug)).size,Object.keys(provinceCodes).length);
const limited = map.provinces.filter(p=>{
 const count = municipalities.filter(row=>row[0].startsWith(provinceCodes[p.slug])).length;
 const published = readdirSync(new URL(p.slug+'/',dist),{withFileTypes:true}).filter(item=>item.isDirectory()).length;
 return p.slug==='zaragoza'||published<count;
}).length;
walk(dist.pathname);
for(const path of pages){
 const source=readFileSync(path,'utf8');
 const footer=source.match(/<footer class="site-footer"[\s\S]*?<\/footer>/)?.[0];
 assert.ok(footer,path+' missing footer');
 for(const {slug} of map.provinces){
  assert.ok(footer.includes('href="/'+slug+'/"><span>'),path+' missing footer province '+slug);
  assert.ok(footer.includes('coverage-label-'+slug+'"'),path+' missing map label '+slug);
 }
 assert.equal((footer.match(/class="coverage-province coverage-province-limited"/g)||[]).length,limited,path+' wrong limited province count');
 assert.equal((footer.match(/class="coverage-province(?: coverage-province-limited)?"/g)||[]).length,map.provinces.length,path+' missing map province');
 for(const telephone of ['tel:+34641490536','tel:+34614789945'])assert.ok(footer.includes(telephone),path+' missing regional contact');
}
console.log('Footer: '+pages.length+' pages, '+map.provinces.length+' provinces, '+limited+' limited-coverage provinces.');
