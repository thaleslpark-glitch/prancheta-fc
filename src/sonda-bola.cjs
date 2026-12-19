// mede a bola durante a posse: distância do pé por velocidade, tranco (mudança de velocidade por quadro) e tensão
// uso: node src/sonda-bola.cjs [arquivo.html]   (N=partidas)
const fs=require('fs');const js=fs.readFileSync(process.argv[2]||__dirname+'/../prancheta-fc.html','utf8').split('<script>').pop().split('</script>')[0];
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='querySelectorAll'?()=>[]:k==='length'?0:el(),set:()=>true,apply:()=>el()});
global.document={querySelector:s=>s==='#app'?el():null,querySelectorAll:()=>[],addEventListener(){},createElement:()=>el()};global.window={};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
const body=js.replace(/\nstart\(\);\s*$/,'')+`
;home=()=>{};killG3=()=>{};mute=true;novo(6);const N=+process.env.N||12,fx={},tr=[],ten=[],vis={},mal={};let salto=0,qd=0,bri=0,red=0;
for(let n=0;n<N;n++){const f=fxD()[n%38].find(x=>x.includes(S.my));M={f,cup:0,skip:true,rain:0,sd:[],half:1,t:0,sc:[0,0],b:{x:52.5,y:34,z:0,vx:0,vy:0,vz:0},own:null,tgt:null,wait:1,think:.5,spd:1,fx:[],ev:[],trail:[]};M.sd=f.map((t,s)=>mkSide(t,s));kick(0);let k=0,mx=0;
 let a=null;while(!M.done&&k++<60000){const o=M.own,p=[M.b.x,M.b.y];if(process.env.TENSO)M.ten=[95,95];step(.04);const v=[(M.b.x-p[0])/.04,(M.b.y-p[1])/.04];
  if(o&&o===M.own&&o.slot!=='G'&&!M.pend&&!(M.wait>0)){if(a){qd++;const d=Math.hypot(v[0]-a[0],v[1]-a[1]);tr.push(d);if(Math.hypot(...v)>16)salto++}a=v;const s=Math.hypot(o.vx,o.vy),c=s<3?'0-3':s<5.5?'3-5.5':s<7.2?'5.5-7.2':'7.2+';(fx[c]=fx[c]||[]).push(Math.hypot(M.b.x-o.x,M.b.y-o.y))}else a=null;if(M.ten)mx=Math.max(mx,...M.ten)}
 ten.push(Math.round(mx));bri+=M.brigou||0;red+=M.sd[0].st.ver|0;red+=M.sd[1].st.ver|0;for(const q in M.vis||{})vis[q]=(vis[q]||0)+M.vis[q];for(const q in M.mal||{})mal[q]=(mal[q]||0)+M.mal[q];for(const s of M.sd)s.t.ps.forEach(p=>{p.e=100;p.inj=p.s=0})}
const q=(L,p)=>{L=[...L].sort((a,b)=>a-b);return L.length?+L[Math.floor((L.length-1)*p)].toFixed(2):0};
console.log('tranco por quadro (m/s) mediana/p95/p99/max',q(tr,.5),q(tr,.95),q(tr,.99),q(tr,1),'| saltos >16 m/s',salto,'de',qd);
for(const c of Object.keys(fx).sort())console.log('distância do pé a',c,'m/s: mediana',q(fx[c],.5),'p90',q(fx[c],.9),'max',q(fx[c],1),'n',fx[c].length);
console.log('tensão máxima por jogo',ten.sort((a,b)=>a-b).join(' '),'| brigas',bri/N,'| vermelhos',red/N,'| maldades',JSON.stringify(mal));
console.log(['Bola adiantada','Adiantou demais','Pedalada','Carrinho desnecessário','Empurrão','Agressão','Bate-boca em campo'].map(k=>k+': '+((vis[k]||0)/N).toFixed(2)).join(' · '))`;
eval(body);
