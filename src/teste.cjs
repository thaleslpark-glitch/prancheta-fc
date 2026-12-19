// simula partidas sem tela e mostra as médias
const fs=require('fs');const js=fs.readFileSync(__dirname+'/../prancheta-fc.html','utf8').split('<script>').pop().split('</script>')[0];
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='querySelectorAll'?()=>[]:k==='length'?0:el(),set:()=>true,apply:()=>el()});
global.document={querySelector:s=>s==='#app'?el():null,querySelectorAll:()=>[],addEventListener(){},createElement:()=>el()};global.window={};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
const body=js.replace(/\nstart\(\);\s*$/,'')+`
;home=()=>{};killG3=()=>{};mute=true;novo(6);const tot={},N=+process.env.N||114,kinds={};let g=0,sh=0,red=0,stuck=0,nan=0;
for(let n=0;n<N;n++){const f=fxD()[n%38].find(x=>x.includes(S.my));M={f,cup:0,skip:true,rain:n%5===0,sd:[],half:1,t:0,sc:[0,0],b:{x:52.5,y:34,z:0,vx:0,vy:0,vz:0},own:null,tgt:null,wait:1,think:.5,spd:1,fx:[],ev:[],trail:[]};M.sd=f.map((t,s)=>mkSide(t,s));kick(0);let k=0;while(!M.done&&k++<60000)step(.04);if(!M.done)stuck++;if(!isFinite(M.b.x+M.b.z+M.sd[0].pl[5].x))nan++;g+=M.sc[0]+M.sc[1];
for(const s of M.sd){sh+=s.sh;for(const q in s.st)tot[q]=(tot[q]||0)+s.st[q];red+=s.pl.filter(p=>p.off).length;s.t.ps.forEach(p=>{p.e=100;p.inj=p.s=0})}
for(const e of M.ev)for(const[a,r]of[['golCab',/GOL.*cabeça/],['golBic',/GOL.*bicicleta/],['golPen',/GOL.*pênalti/],['golFalta',/GOL.*de falta/],['golVol',/GOL.*(voleio|peixinho)/],['pen',/PÊNALTI/],['def',/rebote|espalma|segura/],['trave',/TRAVE/],['sai',/sai do gol/],['trava',/trava o/],['les',/machuca/],['calc',/calcanhar/],['golDesv',/GOL.*desvio/],['bico',/de bico/],['triv',/trivela/],['cavad',/cavadinha/],['curva',/com curva/],['chapa',/de chapa/],['peito',/peito de pé|de longe/],['troca',/Troca no/],['ast',/passe de/]])if(r.test(e[1]))kinds[a]=(kinds[a]||0)+1}
const d=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,+(v/N).toFixed(2)]));console.log({gols:g/N,chutes:sh/N,red:red/N,stuck,nan},d(tot),d(kinds));`;
new Function(body)();
