const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/NEOMEN-LABS.html','utf8').split('<script>')[1].split('</script>')[0];
const {sample,empty,trend,economics,route,related,magazine,validate,casting,checkGraph}=vm.runInNewContext(src.split('\ninit();')[0]+';({sample,empty,trend,economics,route,related,magazine,validate,casting,checkGraph})');
const d=validate(sample());validate(empty());checkGraph(d.links);
a.equal(trend([0,0,0,1,2,3]).pct,null);
a.equal(trend([2,2,2,3,3,3]).pct,50);
a.equal(trend([4,4,4,0,0,0]).pct,-100);
a.equal(related(d.signals[0],d.atlas)[0].i,0);
a.equal(route(d.links,'Luz Studio','Noa').length,4);
a.equal(route(d.links,'Noa','Otro').length,0);
a.throws(()=>checkGraph([...d.links,{a:'Noa',ta:'Marca',b:'Luz Studio',tb:'Marca'}]));
a.throws(()=>magazine([]));
d.pages[0].title='<script>error()</script>';
d.pages[0].tags='private-note';
const book=magazine(d.pages);
for(const key of ['<script>','private-note','Luz Studio','31500','Órbita','apuestas'])a.ok(!book.includes(key));
a.ok(book.includes('&lt;script&gt;'));
a.throws(()=>validate({...d,atlas:[{...d.atlas[0],img:'https://example.org/image.png'}]}));
const cast=casting({brand:'test',brief:'test',category:'alcohol',rows:[['A',100,60,40,50,60,70,'Excluir',''],['B',300,50,10,10,10,10,'Evaluar','alcohol'],['C',500,80,10,20,30,40,'Evaluar','']]});
a.equal(cast.deal.name,'C');a.equal(cast.deal.offer,500);
a.throws(()=>casting({rows:[[]],brand:'test',brief:'test'}));
const [offer,discount,floor]=economics(d.deal);
a.equal(offer.total,42500);a.equal(offer.net,29500);a.equal(discount.net,25420);a.equal(floor.total,41875);
for(const commission of [0,5,17.5,20,33.33,99])for(const target of [0,1,1250.75,30000,55555.55]){
const q={...d.deal,commission,target};const m=economics(q)[2];
a.ok(m.net>=target);a.ok(economics({...q,offer:m.total-1,usage:0,exclusive:0})[0].net<target)}
console.log('All regression checks passed, including 30 pricing scenarios.');
