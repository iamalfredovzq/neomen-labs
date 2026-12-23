#!/bin/bash
set -eu
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
cp NEOMEN-LABS.html "$dir/check.html"
cat >> "$dir/check.html" <<'HTML'
<script>
try {
const check=(x,s)=>{if(!x)throw Error(s)};
for(let i=0;i<6;i++){
 document.querySelectorAll('nav button')[i].click();
 check(document.querySelector('h1').textContent.includes(mods[i])&&$('view').children.length>0,'tab '+i);
}
go(0);$('p5').value=100;saveSignal();check(db.signals[0].values[5]===100,'signal');
go(1);$('filter').value='noche';cards();check($('cards').children.length===1,'search');
addPage();check(db.pages.length===3&&tab===2,'transfer');
move(-1);check(idx[2]===1,'move');
check(!magazine(db.pages).includes(db.deal.brand),'privacy');
go(3);$('a1').value='90';polygon();savePerson();check(db.people[0].v[1]===90,'person');
go(4);quote(1);check($('whatsapp').textContent.includes('37,400'),'quote');
register();check(tab===5&&$('path').textContent.includes('Noa'),'map');
replace(empty());for(let i=0;i<6;i++){go(i);check($('view').children.length>0,'empty '+i)}
go(0,-1);$('tema').value='Tema';$('cat').value='Moda';$('src').value='Demo';saveSignal();check(db.signals.length===1,'new');
document.body.setAttribute('data-verified','passed');
} catch(e){document.body.setAttribute('data-test-error',e.message)}
</script>
HTML
for width in 390 1440; do
 google-chrome --headless --disable-gpu --window-size="$width,950" --virtual-time-budget=4000 --dump-dom "file://$dir/check.html" > "$dir/$width.html"
 grep -o '<body[^>]*>' "$dir/$width.html" | head -1
 grep -q '<body data-verified="passed"' "$dir/$width.html"
 echo "Chrome $width passed"
done
