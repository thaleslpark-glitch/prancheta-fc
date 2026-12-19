// mede partidas: gols que não vieram de chute, o que o goleiro fez, e como cada função ocupa o campo
// uso: node src/sonda-pos.cjs [arquivo.html]   (N = partidas)
const fs=require('fs');const js=fs.readFileSync(process.argv[2]||__dirname+'/../prancheta-fc.html','utf8').split('<script>').pop().split('</script>')[0];
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='querySelectorAll'?()=>[]:k==='length'?0:el(),set:()=>true,apply:()=>el()});
global.document={querySelector:s=>s==='#app'?el():null,querySelectorAll:()=>[],addEventListener(){},createElement:()=>el()};global.window={};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
const body=js.replace(/\nstart\(\);\s*$/,'')+`
;home=()=>{};killG3=()=>{};mute=true;novo(6);const N=+process.env.N||24,F={},C={g:0,sh:0,semChute:0,parado:0,def:0,seg:0,reb:0,esc:0,ponte:0,agarra:0,pas:0,pok:0,imp:0,trav:0};
const orig=endShot;endShot=z=>{if(z.res==='gol'&&z.kind===''){C.semChute++;const k=keeper(1-z.s);if(!(k.act&&/dive|catch|agacha/.test(k.act.k)))C.parado++}else if(z.res==='def')C.def++;return orig(z)};
for(let n=0;n<N;n++){const f=fxD()[n%38].find(x=>x.includes(S.my));M={f,cup:0,skip:true,rain:0,sd:[],half:1,t:0,sc:[0,0],b:{x:52.5,y:34,z:0,vx:0,vy:0,vz:0},own:null,tgt:null,wait:1,think:.5,spd:1,fx:[],ev:[],trail:[]};M.sd=f.map((t,s)=>mkSide(t,s));kick(0);let k=0,A=[null,null];
 while(!M.done&&k++<60000){step(.04);for(const s of[0,1]){const g=M.sd[s].pl[0],a=g.act?.k;if(a!==A[s]){if(a==='dive')C.ponte++;if(a==='catch'||a==='agacha')C.agarra++;A[s]=a}}
  if(k%25===0&&M.own&&!(M.wait>0))for(const s of[0,1])for(const p of act11(s)){const h=M.own.s===s?'com':'sem',c=(p.slot==='G'?'G':p.slot+' '+(p.fn||'')),q=F[c+' '+h]=F[c+' '+h]||[0,0,0,0];q[0]++;q[1]+=prog(s,p.x)*105;q[2]+=Math.abs(p.y-34);q[3]+=dist(p,M.b.x,M.b.y)}}
 if(!M.done)C.trav++;C.g+=M.sc[0]+M.sc[1];for(const s of M.sd){C.sh+=s.sh;C.pas+=s.st.pas|0;C.pok+=s.st.pok|0;C.imp+=s.st.imp|0;C.esc+=s.st.esc|0;s.t.ps.forEach(p=>{p.e=100;p.inj=p.s=0})}for(const e of M.ev){if(/segura\\./.test(e[1]))C.seg++;if(/rebote/.test(e[1]))C.reb++}}
console.log('por partida',Object.fromEntries(Object.entries(C).map(([a,v])=>[a,+(v/N).toFixed(2)])));
for(const c of Object.keys(F).sort()){const q=F[c];console.log(c.padEnd(12),'avanço',(q[1]/q[0]).toFixed(0),'m · do meio',(q[2]/q[0]).toFixed(0),'m · da bola',(q[3]/q[0]).toFixed(0),'m')}`;
new Function(body)();
