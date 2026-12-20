// treina os números das posições (PAPEL): o time com o candidato joga contra o time SEM regras de posição
// uso: node src/treino-pos.cjs avalia '<json ou vazio>' inicio n   → imprime o saldo médio por partida
//      node src/treino-pos.cjs sorteia semente segundos          → joga com números sorteados, uma linha por partida
const fs=require('fs');const js=fs.readFileSync(__dirname+'/../prancheta-fc.html','utf8').split('<script>').pop().split('</script>')[0];
let semente=1;Math.random=()=>{semente|=0;semente=semente+0x6D2B79F5|0;let t=Math.imul(semente^semente>>>15,1|semente);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='querySelectorAll'?()=>[]:k==='length'?0:el(),set:()=>true,apply:()=>el()});
global.document={querySelector:s=>s==='#app'?el():null,querySelectorAll:()=>[],addEventListener(){},createElement:()=>el()};global.window={};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.navigator={};
const body=js.replace(/\nstart\(\);\s*$/,'')+`
;home=()=>{};killG3=()=>{};mute=true;novo(6);
// cada par repete o mesmo jogo com os lados trocados: a diferença de elenco se cancela
function joga(K,n){sem(n>>1);const f=fxD()[(n>>1)%38].find(x=>x.includes(S.my)),c=n&1;M={f,cup:0,skip:true,rain:0,sd:[],half:1,t:0,sc:[0,0],b:{x:52.5,y:34,z:0,vx:0,vy:0,vz:0},own:null,tgt:null,wait:1,think:.5,spd:1,fx:[],ev:[],trail:[]};M.sd=f.map((t,s)=>mkSide(t,s));M.sd[c].pap=K;M.sd[1-c].pap=null;kick(0);let k=0;while(!M.done&&k++<60000)step(.04);for(const s of M.sd)s.t.ps.forEach(p=>{p.e=100;p.inj=p.s=0});
 return[(M.sd[c].xg||0)-(M.sd[1-c].xg||0),M.sc[c]-M.sc[1-c],M.sd[c].sh-M.sd[1-c].sh]}
function avalia(K,ini,n){const r=[];for(let i=0;i<n;i++)r.push(joga(K,ini+i));const m=j=>r.reduce((a,q)=>a+q[j],0)/n,x=m(0);return{xg:+x.toFixed(3),erro:+Math.sqrt(r.reduce((a,q)=>a+(q[0]-x)**2,0)/n/(n-1)).toFixed(3),gols:+m(1).toFixed(2),chutes:+m(2).toFixed(2)}}
const LIM={volT:[.07,.22],volY:[.1,.8],alaD:[0,.8],zagC:[0,.08],armF:[0,.16],pontaY:[.05,.22],pivoY:[.1,1],conE:[.42,.58],chuA:[.8,1.5],chuD:[.4,1.1],driP:[-.01,.05],driD:[-.07,.01],enfA:[0,.04],segV:[0,.03]};
if(A[0]==='avalia')console.log(A[1]||'atual',JSON.stringify(avalia(A[1]?{...PAPEL,...JSON.parse(A[1])}:PAPEL,+A[2],+A[3])));
else{const sd=+A[1],fim=Date.now()+A[2]*1000;for(let i=0;Date.now()<fim;i++){sem(sd*1000+i);const K={};for(const k in LIM){const[a,z]=LIM[k];K[k]=+(a+Math.random()*(z-a)).toFixed(4)}console.log(JSON.stringify({K,r:joga(K,sd*1000+i).map(v=>+v.toFixed(3))}))}}`;
new Function('A','sem',body)(process.argv.slice(2),v=>{semente=v*7919+13});
