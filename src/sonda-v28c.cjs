// v28: cabeceio num pulo só, corpo virado para o alvo, teclas A/S/D/C do técnico
const fs=require('fs'),T0=fs.readFileSync(__dirname+'/comandos.cjs','utf8'),cab=T0.slice(0,T0.indexOf('// 1. corrida padrão'));
const testes=`
function cruz(w,ox,oy,ataque){M.own=null;const D=dir(0);Object.assign(M.b,{x:w.x-D*14,y:w.y-16,z:.2,vx:0,vy:0,vz:0,tv:null});M.lastS=0;M.lastT=0;M.tgt=w;M.ft=0;M.tried=new Set();fly(w.x+ox,w.y+oy,1.05,1.85);M.hi=true}
function prep(i,hum){const p=cena([],70),D=dir(0);HUM.on=hum;const w=M.sd[0].pl[9],m=M.sd[0].pl[8];w.x=hum?px(0,.82):px(0,.6);w.y=34;w.yaw=Math.PI/2*D;w.act=null;w.cd=0;w.vx=w.vy=0;m.x=w.x+D*6;m.y=40;m.cd=0;M.sd[0].pl[7].x=w.x-D*9;M.sd[0].pl[7].y=28;if(hum){HUM.p=w;HUM.manual=9}return w}
{let n=0,duas=0,mx=0,dsl=0,ang0=[],dirs={};for(let i=0;i<40;i++){const w=prep(i,false);const ox=((i%5)-2)*.7,oy=((i/5|0)%4-1.5)*.7;cruz(w,ox,oy);let x0=null,f=null,c0=M.sd[0].st.cab||0,A=null;
  for(let k=0;k<60;k++){REL+=40;step(.04);if(w.act&&w.act.k==='header'&&x0==null){x0=[w.x,w.y];A=w.act}if((M.sd[0].st.cab||0)>c0){if(x0&&A){const f=A.face,dx=w.x-x0[0],dy=w.y-x0[1],fw=dx*Math.sin(f)+dy*Math.cos(f),la=dx*Math.cos(f)-dy*Math.sin(f);n++;if(Math.abs(fw)>.15&&Math.abs(la)>.15)duas++;mx=Math.max(mx,Math.hypot(dx,dy));dirs[A.dir]=(dirs[A.dir]||0)+1;
     REL+=40;step(.04);const v=Math.hypot(M.b.vx,M.b.vy);if(v>3&&!M.shot){ang0.push(Math.abs(ang(Math.atan2(M.b.vx,M.b.vy)-f))*57.3)}}break}}}
 ang0.sort((a,b)=>a-b);const med=ang0[ang0.length>>1]||0;
 ok('cabeceio: pulo numa direção só',n>=15&&duas===0,n+' cabeceios, '+duas+' em duas direções, maior deslocamento '+mx.toFixed(2)+' m, '+JSON.stringify(dirs));ok('cabeceio: no máximo 1 m de deslocamento',mx<=1.05);
 ok('cabeceio: a bola sai para onde o corpo está virado',med<40,'desvio mediano '+Math.round(med)+'° em '+ang0.length)}
// técnico: S passa para companheiro, D chuta perto do gol, C prolonga
{const R={};for(const k of ['KeyS','KeyD','KeyC']){let pas=0,chu=0,pro=0;for(let i=0;i<10;i++){const w=prep(i,true),vb0=[0,0];cruz(w,(i%3-1)*.4,.3);let ap=0,c0=M.sd[0].st.cab||0;for(let j=0;j<60;j++){REL+=40;step(.04);if(!ap&&M.b.z>.7&&dist(w,M.b.x,M.b.y)<4.5){vb0[0]=M.b.vx;vb0[1]=M.b.vy;tecla(k,1);REL+=40;step(.04);tecla(k,0);ap=1}if((M.sd[0].st.cab||0)>c0){REL+=40;step(.04);if(M.shot)chu++;else if(M.tgt&&M.tgt.s===0&&M.tgt!==w)pas++;const a=Math.atan2(M.b.vx,M.b.vy),a0=Math.atan2(vb0[0],vb0[1]);if(Math.abs(ang(a-a0))<.8)pro++;break}}solta()}R[k]={pas,chu,pro}}
 ok('técnico: S cabeceia para um companheiro',R.KeyS.pas>=7,JSON.stringify(R.KeyS));ok('técnico: D perto do gol cabeceia para o gol',R.KeyD.chu>=7,JSON.stringify(R.KeyD));ok('técnico: C ajeita na direção que a bola vinha',R.KeyC.pro>=7,JSON.stringify(R.KeyC))}
console.log(falhas?falhas+' FALHA(S)':'V28C OK');process.exitCode=falhas?1:0;}\`;
eval(body);`;
eval(cab.replace(/__dirname/g,JSON.stringify(__dirname))+testes);
