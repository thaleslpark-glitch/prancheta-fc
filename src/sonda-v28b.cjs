// v28: carrinho de frente (1 seta) e de lado (2 setas), mira com cone, regra de falta e tropeço com 3 saídas
const fs=require('fs'),T0=fs.readFileSync(__dirname+'/comandos.cjs','utf8'),cab=T0.slice(0,T0.indexOf('// 1. corrida padrão'));
const testes=`
const gr=a=>Math.round(a*57.3);
function prep(qx,qy,qyaw){const p=cena([],40),q=M.sd[1].pl[2];M.own=null;q.x=qx;q.y=qy;q.yaw=qyaw;Object.assign(M.b,{x:qx+Math.sin(qyaw)*.4,y:qy+Math.cos(qyaw)*.4,z:0,vx:0,vy:0,tv:null});give(q);q.act=null;q.cd=0;M.think=99;HUM.p=p;HUM.manual=9;p.cd=0;p.act=null;return[p,q]}
// 1 seta x 2 setas
{const[p]=prep(46,34,-Math.PI/2);tecla('ArrowRight',1);anda(.08);tecla('KeyA',1);anda(.04);tecla('KeyA',0);let t1=null,v1=0;anda(.3,()=>{if(p.tk&&!t1)t1=p.tk.tipo;v1=Math.max(v1,Math.hypot(p.vx,p.vy))});solta();
 const[p2]=prep(46,30,-Math.PI/2);tecla('ArrowRight',1);tecla('ArrowUp',1);anda(.08);tecla('KeyA',1);anda(.04);tecla('KeyA',0);let t2=null,v2=0;anda(.3,()=>{if(p2.tk&&!t2)t2=p2.tk.tipo;v2=Math.max(v2,Math.hypot(p2.vx,p2.vy))});solta();
 ok('1 seta = carrinho de frente, 2 setas = de lado',t1==='frente'&&t2==='lado',t1+' '+v1.toFixed(1)+' m/s | '+t2+' '+v2.toFixed(1)+' m/s');ok('de frente mais rápido que o de lado',v1>v2+1.5)}
// IA usa os dois
{const c={};for(const [dx,dy,y] of [[2,0,-Math.PI/2],[0,2,-Math.PI/2],[0,-2,-Math.PI/2],[-2,0,-Math.PI/2]]){const p=cena([],40),o=M.sd[0].pl[9],q=M.sd[1].pl[4];q.x=o.x+dx;q.y=o.y+dy;q.cd=0;o.yaw=Math.PI/2;HUM.on=false;let t=null;for(let i=0;i<40&&!t;i++){q.act=null;q.cd=0;tackle(q,o);if(q.tk&&q.tk.sl)t=q.tk.tipo;q.tk=null}c[t]=(c[t]||0)+1}
 ok('IA usa carrinho de frente e de lado conforme o ângulo',c.frente>0&&c.lado>0,JSON.stringify(c))}
// mira: rival a 3 m, seta 30 graus torta -> corrige; rival a 9 m -> vai na seta
{const[p,q]=prep(43,34,-Math.PI/2);const a0=Math.PI/2+.52;HUM.dx=Math.sin(a0);HUM.dy=Math.cos(a0);HUM.diag=false;carrinho(p);const e1=Math.abs(ang(p.yaw-Math.atan2(M.b.x-p.x,M.b.y-p.y)));
 const[p2,q2]=prep(49,34,-Math.PI/2);HUM.dx=Math.sin(a0);HUM.dy=Math.cos(a0);carrinho(p2);const e2=Math.abs(ang(p2.yaw-a0));
 const[p3,q3]=prep(43,34,-Math.PI/2);const a3=Math.PI/2+1.2;HUM.dx=Math.sin(a3);HUM.dy=Math.cos(a3);carrinho(p3);const e3=Math.abs(ang(p3.yaw-a3));
 ok('mira: perto corrige para a bola',e1<.12,'erro final '+gr(e1)+'°');ok('mira: longe vai na direção apertada',e2<.02,gr(e2)+'°');ok('mira: corrige no máximo 35 graus',Math.abs(e3-.61)<.03,'corrigiu '+gr(e3)+'°');solta()}
// regra da falta: contato forçado
function caso(nome,qx,qy,qvx,qvy,ovx,tipo){let f=0,d=0;const N=20;for(let i=0;i<N;i++){const[p,q]=prep(41,34,-Math.PI/2);q.vx=ovx;q.vy=0;p.x=qx;p.y=qy;go(p,'slide',{face:Math.atan2(qvx,qvy),lg:1,lado:tipo==='lado',d:1.3});p.vx=qvx;p.vy=qvy;p.tk={o:q,sl:true,tipo};Object.assign(M.b,{x:40.6,y:34});const f0=M.sd[0].st.fal||0;contact(p);if((M.sd[0].st.fal||0)>f0)f++;else if(M.own!==q)d++}return{f:Math.round(f/N*100),d:Math.round(d/N*100)}}
{const L=caso('lado',40.6,35.2,0,-8,-3,'lado'),T=caso('tras',38.8,34,0,0,0,'frente'),F=caso('forte',39.8,34,13,0,-6,'frente'),Fr=caso('fraco',39.9,34,5,0,-1,'frente');
 const Ttr=(()=>{let f=0;for(let i=0;i<20;i++){const[p,q]=prep(41,34,-Math.PI/2);p.x=41.85;p.y=34;go(p,'slide',{face:-Math.PI/2,lg:1,d:1.3});p.vx=-8;p.vy=0;p.tk={o:q,sl:true,tipo:'frente'};Object.assign(M.b,{x:40.6,y:34});const f0=M.sd[0].st.fal||0;contact(p);if((M.sd[0].st.fal||0)>f0)f++}return Math.round(f/20*100)})();
 ok('de lado na bola: limpo',L.f===0&&L.d>=90,JSON.stringify(L));ok('por trás: falta',Ttr===100,Ttr+'% falta');ok('de frente forte: falta',F.f===100,JSON.stringify(F));ok('de frente fraco na bola: limpo',Fr.f===0&&Fr.d>=90,JSON.stringify(Fr))}
// tropeço: tabela de limiares
{const tab={};for(const e of [2,5,8.5,13]){const c={};for(let i=0;i<60;i++){const p=cena([],40);p.act=null;const k=tropeca(p,e,null);c[k]=(c[k]||0)+1}tab[e]=c}
 ok('tropeço: leve cambaleia, médio cata cavaco, forte põe a mão, muito forte cai',tab[2].stum>40&&tab[5].cavaco>40&&tab[8.5].agach>40&&tab[13].fall===60,JSON.stringify(tab))}
console.log(falhas?falhas+' FALHA(S)':'V28B OK');process.exitCode=falhas?1:0;}\`;
eval(body);`;
eval(cab.replace(/__dirname/g,JSON.stringify(__dirname))+testes);
