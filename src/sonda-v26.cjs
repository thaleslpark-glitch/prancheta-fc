// mede o pedido da v26: carrinho 50% mais longe, desarme do técnico mais fácil, pedalada com bola embaixo do corpo e passo rápido
// node sonda-v26.cjs [html]
const fs=require('fs'),T0=fs.readFileSync(__dirname+'/comandos.cjs','utf8'),cab=T0.slice(0,T0.indexOf('// 1. corrida padrão'));
const testes=`
const med=a=>{a=[...a].sort((x,y)=>x-y);return a[a.length>>1]};
{const D1=[];for(let i=0;i<15;i++){const p=cena([],40);M.own=null;Object.assign(M.b,{x:95,y:60,vx:0,vy:0,tv:null});M.t+=1;HUM.manual=9;p.yaw=Math.PI/2;tecla('ArrowRight',1);anda(.05);tecla('KeyA',1);anda(.04);tecla('KeyA',0);let x0=null,x1=0;anda(1.6,()=>{if(p.act?.k==='slide'){x0??=p.x;x1=p.x}});D1.push(x1-x0);solta()}
 ok('carrinho 50% mais longe que os 3,8 m da v25',med(D1)>5.4&&med(D1)<6.3,med(D1).toFixed(2)+' m')}
{let n=0,f=0;const N=200;for(let i=0;i<N;i++){const p=cena([[1.5,(i%5-2)*.3]],40),q=M.sd[1].pl[2];M.own=null;Object.assign(M.b,{x:q.x-.35,y:q.y,z:0,vx:0,vy:0,tv:null});give(q);q.act=null;q.cd=0;M.think=99;HUM.p=p;HUM.manual=9;p.cd=0;tecla('KeyD',1);anda(.08);tecla('KeyD',0);anda(.6);if(M.own===p||M.own&&M.own.s===0)n++;if(M.sd[0].st.fal)f++;solta()}
 ok('D: desarme do técnico mais fácil',n/N>.5,Math.round(n/N*100)+'% ganha a bola, '+Math.round(f/N*100)+'% falta')}
{const p=cena([],30);tecla('ArrowRight',1);anda(.4);for(let i=0;i<3;i++)toque('KeyX');anda(.1);let v=[],dd=[];for(let i=0;i<8;i++){toque('KeyX',80,190);v.push(val(p));const b=M.b;dd.push((b.x-p.x)*Math.sin(p.yaw)+(b.y-p.y)*Math.cos(p.yaw))}
 ok('pedalando mantém passo de andar rápido',med(v)>4.6&&med(v)<6.6,med(v).toFixed(1)+' m/s');ok('bola embaixo do corpo na pedalada',Math.max(...dd.map(Math.abs))<.45,'à frente: '+dd.map(x=>x.toFixed(2)).join(' '));ok('não perde a bola pedalando sozinho',M.own===p);solta()}
console.log(falhas?falhas+' FALHA(S)':'V26 OK');process.exitCode=falhas?1:0;}\`;
eval(body);`;
eval(cab.replace(/__dirname/g,JSON.stringify(__dirname))+testes);
