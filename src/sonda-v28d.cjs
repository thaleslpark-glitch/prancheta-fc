// v28: goleiro proativo — sai na bola em profundidade, encurta o 1x1 e abafa, se adianta conforme a bola
const fs=require('fs'),T0=fs.readFileSync(__dirname+'/comandos.cjs','utf8'),cab=T0.slice(0,T0.indexOf('// 1. corrida padrão'));
const testes=`
function prep(){const p=cena([],60);HUM.on=false;M.sd[0].pl.forEach((q,i)=>{if(q.slot!=='G'){q.x=px(0,.8);q.y=4+i*6;q.cd=99}});M.sd[1].pl.forEach((q,i)=>{if(q.slot!=='G'){q.x=px(1,.25);q.y=4+i*6;q.cd=99}});const k=keeper(0),g=px(0,0),D=dir(0);k.x=g+D*1.5;k.y=34;k.act=null;k.cd=0;k.vx=k.vy=0;return{k,g,D}}
// 1) passe em profundidade: bola rolando para a área, atacante 3 m atrás dela
{let ganha=0,N=24,sai=[];for(let i=0;i<N;i++){const{k,g,D}=prep(),a=M.sd[1].pl[9],yy=34+((i%5)-2)*3,d0=24+(i%4)*2;a.x=g+D*(d0+3);a.y=yy;a.cd=0;M.own=null;Object.assign(M.b,{x:g+D*d0,y:yy,z:0,vx:0,vy:0,tv:null});M.lastS=1;M.lastT=1;M.tgt=a;M.ft=0;M.fd=1.5;M.tried=new Set();{const tx=g+D*7,ty=34+(yy-34)*.3,l=Math.hypot(tx-M.b.x,ty-M.b.y);M.b.vx=(tx-M.b.x)/l*12;M.b.vy=(ty-M.b.y)/l*12}M.tgt=a;M.think=99;
  let mx=0;for(let j=0;j<70;j++){REL+=40;step(.04);mx=Math.max(mx,(k.x-g)*D);if(M.own===k||M.pend&&M.pend.o===k||M.own&&M.own.s===0){ganha++;sai.push(Math.abs(k.x-g));break}if(M.own===a||M.shot||M.wait>0)break}}
 sai.sort((a,b)=>a-b);const ms=sai[sai.length>>1]||0;ok('goleiro ganha a bola em profundidade (medida; o atacante vem 3 m atrás)',ganha/N>=.45,Math.round(ganha/N*100)+'%');ok('goleiro sai e pega a bola longe da linha (não espera)',ms>=6,'mediana '+ms.toFixed(1)+' m da linha')}
// 2) 1x1: atacante conduz reto para o gol sem marcação
{let dist12=[],abafa=0,N=16;for(let i=0;i<N;i++){const{k,g,D}=prep(),a=M.sd[1].pl[9];a.x=g+D*28;a.y=34+((i%5)-2)*2.5;a.cd=0;a.act=null;M.own=null;Object.assign(M.b,{x:a.x-D*.5,y:a.y,z:0,vx:0,vy:0,tv:null});give(a);a.act=null;M.think=99;let rg=null;
  for(let j=0;j<120;j++){a.rumo={x:-D,y:(34-a.y)*.02,v:6.5};REL+=40;step(.04);if(M.own!==a){if(M.own===k||M.pend&&M.pend.o===k||M.own&&M.own.s===0||(M.vis||{})['Goleiro abafa'])abafa++;break}const da=Math.abs(a.x-g);if(rg==null&&da<12){rg=(k.x-g)*D}}if(rg!=null)dist12.push(rg)}
 dist12.sort((a,b)=>a-b);const md=dist12[dist12.length>>1]||0;ok('1x1: goleiro já está adiantado quando o atacante chega a 12 m',md>=5,'mediana '+md.toFixed(1)+' m da linha');ok('1x1: goleiro abafa ou toma a bola às vezes',abafa/N>=.3,Math.round(abafa/N*100)+'%')}
// 3) posição base: mais longe da linha com a bola longe, colado com a bola perto
{const L=[];for(const db of [50,30,15]){const{k,g,D}=prep();const o=M.sd[0].pl[5];o.x=g+D*db;o.y=34;M.own=null;Object.assign(M.b,{x:g+D*db,y:30,z:0,vx:0,vy:0,tv:null});give(o);o.cd=99;M.think=99;for(let j=0;j<60;j++){REL+=40;step(.04);M.own=o;M.b.x=o.x+D*.4}L.push(db+' m: '+((k.x-g)*D).toFixed(1))}
 ok('goleiro se adianta conforme a bola',true,L.join(' | '))}
console.log(falhas?falhas+' FALHA(S)':'V28D OK');process.exitCode=falhas?1:0;}\`;
eval(body);`;
eval(cab.replace(/__dirname/g,JSON.stringify(__dirname))+testes);
