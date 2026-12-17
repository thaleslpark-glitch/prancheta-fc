const fs=require('fs');const js=fs.readFileSync(__dirname+'/../prancheta-fc.html','utf8').split('<script>').pop().split('</script>')[0];
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='querySelectorAll'?()=>[]:k==='length'?0:el(),set:()=>true,apply:()=>el()});
global.document={querySelector:s=>s==='#app'?el():null,querySelectorAll:()=>[],addEventListener(){},createElement:()=>el()};global.window={};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.navigator={};
eval(js.replace(/\nstart\(\);\s*$/,'')+`
;home=()=>{};killG3=()=>{};mute=true;novo(6);const _say=say;let SAYS=[],ALL=[];say=function(t){SAYS.push(String(t));ALL.push(String(t));return _say.apply(this,arguments)};let fica=0,soca=0,omb=0,ntab=0,tabOk=0,volta=0;
for(let n=0;n<20;n++){const f=fxD()[n%38].find(x=>x.includes(S.my));M={f,cup:0,skip:true,rain:0,sd:[],half:1,t:0,sc:[0,0],b:{x:52.5,y:34,z:0,vx:0,vy:0,vz:0},own:null,tgt:null,wait:1,think:.5,spd:1,fx:[],ev:[],trail:[]};M.sd=f.map((t,s)=>mkSide(t,s));kick(0);let k=0;
 while(!M.done&&k++<60000){
  // tabela: a cada posse do time 0 no meio-campo, simula o tecnico tocando e segurando S
  if(n<10&&M.own&&M.own.s===0&&M.own.slot!=='G'&&!M.pend&&!M.own.act&&!M.tab&&M.wait<=0&&R()<.02){const o=M.own,ops=opts(o,{}).filter(c=>!c.sp&&!c.hi&&c.d<20);if(ops[0]){const c=ops[0];M.tab={de:o,para:c.q,t:M.t,ok:0};ntab++;pass(o,false,{c});teclas.add('KeyS')}}
  if(M.tab&&M.tab.ok&&!M.tab.c){M.tab.c=1;tabOk++}
  const T=M.tab;if(T)humTabela();if(T&&!M.tab&&T.ok)volta++;if(!M.tab)teclas.delete('KeyS');
  step(.04)}
 for(const x of SAYS.splice(0)){if(/socando/.test(x))soca++;if(/sai do gol e fica/.test(x))fica++;if(/no corpo/.test(x))omb++}}
const cnt={};for(const x of ALL){const w=x.split(" ").slice(1,4).join(" ");cnt[w]=(cnt[w]||0)+1}console.log(Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,40).map(a=>a.join(":")).join(" | "));console.log("goleiro fica",fica,"goleiro soca",soca,'ombrada tira a bola',omb,'tabelas tentadas',ntab,'armadas',tabOk,'devolvidas de primeira',volta)`);
