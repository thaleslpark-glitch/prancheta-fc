// mede o pedido da v27: carrinho certeiro rouba a posse (de frente e de lado), domínio ao chegar perto, corpo virado para onde passa/chuta
// node sonda-v27.cjs [html]
const fs=require('fs'),T0=fs.readFileSync(__dirname+'/comandos.cjs','utf8'),cab=T0.slice(0,T0.indexOf('// 1. corrida padrão'));
const testes=`
const pct=(a,n)=>Math.round(a/n*100);
// rival parado com a bola; o técnico dá carrinho com a seta mirando torto (até 25 graus de erro)
function carr(lado,N){let toc=0,pos=0,fal=0,alto=0;for(let i=0;i<N;i++){const e=((i%11)-5)/5*.44,p=cena([],40),q=M.sd[1].pl[2];M.own=null;
  if(lado){q.x=44;q.y=31;q.yaw=Math.PI/2}else{q.x=45;q.y=34+((i%3)-1)*.4;q.yaw=-Math.PI/2}Object.assign(M.b,{x:q.x+Math.sin(q.yaw)*.4,y:q.y+Math.cos(q.yaw)*.4,z:0,vx:0,vy:0,tv:null});give(q);q.act=null;q.cd=0;M.think=99;HUM.p=p;HUM.manual=9;p.cd=0;p.act=null;
  const a0=Math.atan2(q.x-p.x,q.y-p.y)+e;p.yaw=a0;const dx=Math.sin(a0),dy=Math.cos(a0);const k1=dx>.38?'ArrowRight':dx<-.38?'ArrowLeft':null,k2=dy>.38?'ArrowDown':dy<-.38?'ArrowUp':null;
  HUM.dx=dx;HUM.dy=dy;tecla('KeyA',1);anda(.04);tecla('KeyA',0);let z=0;anda(1.6,()=>{z=Math.max(z,M.b.z)});if(M.own!==q)toc++;if(M.own&&M.own.s===0)pos++;if(M.sd[0].st.fal)fal++;if(z>1.2)alto++;solta()}
 return {toc:pct(toc,N),pos:pct(pos,N),fal:pct(fal,N),alto:pct(alto,N)}}
{const r=carr(0,44);ok('carrinho de frente acerta a bola',r.toc>=70,JSON.stringify(r));ok('carrinho de frente certeiro rouba a posse',r.pos>=45,JSON.stringify(r))}
{const r=carr(1,44);ok('carrinho de lado acerta a bola',r.toc>=70,JSON.stringify(r));ok('carrinho de lado rouba ou tira para o lado',r.toc>=70&&r.fal<=20,JSON.stringify(r))}
// trombada forte de frente: a bola sai num passe para um companheiro à frente ou sobe
{const R3={};for(let i=0;i<30;i++){const p=cena([],40),q=M.sd[1].pl[2];q.x=41;q.y=34;q.yaw=-Math.PI/2;q.vx=-6;q.vy=0;Object.assign(M.b,{x:40.6,y:34,z:0,vx:-6,vy:0,tv:null});give(q);const c=M.sd[0].pl[8];c.x=40+14;c.y=34+(i%5-2);go(p,'slide',{face:Math.PI/2,lg:1,d:1.3});p.vx=11;p.vy=0;p.x=40;p.y=34;const r=carrSai(p,q,.6);R3[r]=(R3[r]||0)+1}
 ok('trombada forte de frente vira passe ou bola alta',(R3.passe||0)+(R3.alto||0)===30&&R3.passe>5&&R3.alto>5,JSON.stringify(R3))}
// passe rasteiro chegando a 11 m/s, passando a até 1,4 m do pé
{const L=[];for(const off of [0,.6,1,1.4]){let ok1=0,er=0;const N=12;for(let i=0;i<N;i++){const p=cena([],40);M.own=null;p.yaw=-Math.PI/2;Object.assign(M.b,{x:32,y:34+off+(i%3-1)*.1,z:0,vx:11,vy:0,tv:null});M.lastS=0;M.lastT=0;M.tgt=p;M.ft=0;M.fd=1.1;M.tried=new Set();anda(1.6);if(M.own===p)ok1++;if(M.sd[0].st.domE)er++}L.push(off+' m: '+pct(ok1,N)+'% domina, '+pct(er,N)+'% erra')}
 ok('domina o passe só de chegar perto',!L.some(x=>/: ([0-9]|[1-7][0-9])% domina/.test(x)),L.join(' | '))}
// passe para trás e para o lado: corpo virado para onde a bola vai no momento do toque
{const R2=[];for(const [x,y] of [[28,34],[40,22],[52,40]]){const p=cena([],40),c=M.sd[0].pl[8];c.x=x;c.y=y;c.cd=0;p.yaw=Math.PI/2;let d=null;tecla('KeyS',1);anda(.08);tecla('KeyS',0);anda(1,()=>{if(d==null&&M.own!==p&&Math.hypot(M.b.vx,M.b.vy)>3){const a=Math.atan2(M.b.vx,M.b.vy);d=Math.abs(Math.atan2(Math.sin(a-p.yaw),Math.cos(a-p.yaw)))*57.3}});R2.push(d==null?'sem passe':Math.round(d)+'°');solta()}
 ok('vira o corpo para onde passa',R2.every(x=>parseInt(x)<35),R2.join(' '))}
console.log(falhas?falhas+' FALHA(S)':'V27 OK');process.exitCode=falhas?1:0;}\`;
eval(body);`;
eval(cab.replace(/__dirname/g,JSON.stringify(__dirname))+testes);
