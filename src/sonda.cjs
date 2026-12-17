// mede deslocamentos impossíveis (teletransporte) por tipo de lance
const fs=require('fs');const js=fs.readFileSync(__dirname+'/../prancheta-fc.html','utf8').split('<script>').pop().split('</script>')[0];
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='querySelectorAll'?()=>[]:k==='length'?0:el(),set:()=>true,apply:()=>el()});
global.document={querySelector:s=>s==='#app'?el():null,querySelectorAll:()=>[],addEventListener(){},createElement:()=>el()};global.window={};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
const body=js.replace(/\nstart\(\);\s*$/,'')+`
;home=()=>{};killG3=()=>{};mute=true;novo(6);const RQ={},N=+process.env.N||20;let fr=0;
for(let n=0;n<N;n++){const f=fxD()[n%38].find(x=>x.includes(S.my));M={f,cup:0,skip:true,rain:0,sd:[],half:1,t:0,sc:[0,0],b:{x:52.5,y:34,z:0,vx:0,vy:0,vz:0},own:null,tgt:null,wait:1,think:.5,spd:1,fx:[],ev:[],trail:[]};M.sd=f.map((t,s)=>mkSide(t,s));kick(0);let k=0;
 while(!M.done&&k++<60000){const ps=[...M.sd[0].pl,...M.sd[1].pl],o=ps.map(p=>[p.x,p.y]),w=M.wait;step(.04);if(w>0||M.wait>0)continue;ps.forEach((p,i)=>{if(p.off||p.troca)return;const v=Math.hypot(p.x-o[i][0],p.y-o[i][1])/.04;fr++;if(v>9.5){const key=(p.act?p.act.k:'-')+(p===M.own?'*':'');RQ[key]=RQ[key]||{n:0,max:0};RQ[key].n++;RQ[key].max=Math.max(RQ[key].max,+v.toFixed(1))}})}}
console.log('quadros-jogador',fr);console.log(Object.entries(RQ).sort((a,b)=>b[1].n-a[1].n).slice(0,25).map(([k,v])=>k+' '+v.n+' max '+v.max+'m/s').join('\\n'))`;
eval(body);
