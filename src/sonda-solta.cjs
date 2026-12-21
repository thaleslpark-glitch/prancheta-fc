// mede a bola sem dono: tempo solta, tempo dividida (dos dois times perto), toques e pingue-pongue (dono diferente em menos de 1 s)
// node sonda-solta.cjs [arquivo.html]  (N=2 partidas, SEMENTE=n fixa a sorte, SEED=n troca o jogo)  -> imprime JSON numa linha começando com BOLA
const fs=require('fs'),T=fs.readFileSync(__dirname+'/comandos.cjs','utf8'),cab=T.slice(0,T.indexOf('// 1. corrida padrão')),N=+process.env.N||2;
eval(cab.replace(/__dirname/g,JSON.stringify(__dirname))+`{
const m={seg:0,solta:0,dividida:0,toques:0,pingue:0,pingueRival:0,trocaPosse:0,episodios:0,longos:0,maxEp:0},ORIG={},EP=[];let ult=null,ep=null,jogo=false;
const toque=(p,o)=>{if(!jogo||!p)return;m.toques++;if(ult&&ult.p!==p&&M.t-ult.t<1&&M.t>=ult.t){m.pingue++;if(ult.p.s!==p.s)m.pingueRival++}ult={p,t:M.t};ORIG[o]=(ORIG[o]||0)+1};
const g0=give;give=function(p){const r=g0.apply(this,arguments);toque(p,'domina');return r};
const l0=loose;loose=function(s,vx,vy,vz){const b=M.b,q=closest(s,b.x,b.y,1)[0],st=(new Error().stack.split(String.fromCharCode(10))[2]||'').trim().split(' ')[1]||'?';const r=l0.apply(this,arguments);if(q&&dist(q,b.x,b.y)<3)toque(q,'solta:'+st);return r};
for(let n=0;n<${N};n++){cena();M.peso=null;M.plano=null;{const k=(n+${+process.env.SEED||0})%8;M.der=k===1?'Clássico':'';M.cup=k===5?1:0}M.sd[1].pl.forEach(q=>q.cd=0);HUM.on=false;HUM.p=null;M.skip=false;M.half=1;M.t=0;M.think=.5;let k=0;ult=null;ep=null;
 while(!M.done&&k++<60000){REL+=40;const W0=M.wait>0||M.after;jogo=!W0;const dono0=M.own;step(.04);if(W0||M.wait>0){ep=null;continue}const b=M.b,dt=.04;m.seg+=dt;
  if(dono0&&M.own&&dono0!==M.own&&dono0.s!==M.own.s)m.trocaPosse++;
  const solta=!M.own&&!M.tgt&&!M.shot&&!(M.pend&&M.pend.o)&&b.z<2.2;
  if(solta){m.solta+=dt;const a=act11(0).some(p=>dist(p,b.x,b.y)<3),c=act11(1).some(p=>dist(p,b.x,b.y)<3);if(a&&c)m.dividida+=dt;if(!ep){ep={t:M.t};m.episodios++}}
  else if(ep){const d=M.t-ep.t;if(d>2)m.longos++;m.maxEp=Math.max(m.maxEp,d);EP.push(d);ep=null}}
 console.log('partida',n,M.sc.join('x'))}
const f=x=>+x.toFixed(2),P=${N},min=m.seg/60;
console.log('BOLA '+JSON.stringify({partidas:P,minutos:f(min),soltaPct:f(100*m.solta/m.seg),divididaPct:f(100*m.dividida/m.seg),soltaSegPartida:f(m.solta/P),divididaSegPartida:f(m.dividida/P),toquesSeg:f(m.toques/m.seg),pingueMin:f(m.pingue/min),pingueRivalMin:f(m.pingueRival/min),episodiosPartida:f(m.episodios/P),longosPartida:f(m.longos/P),maxEp:f(m.maxEp),mediaEp:f(EP.reduce((a,b)=>a+b,0)/(EP.length||1)),origem:ORIG}))}}\`;eval(body);`);
