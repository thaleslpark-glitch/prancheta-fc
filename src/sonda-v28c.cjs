// v28: cabeceio num pulo só, corpo virado para o alvo, teclas A/S/D/C do técnico
const fs=require('fs'),T0=fs.readFileSync(__dirname+'/comandos.cjs','utf8'),cab=T0.slice(0,T0.indexOf('// 1. corrida padrão'));
const testes=`
function cruz(w,ox,oy,ataque){M.own=null;const D=dir(0);Object.assign(M.b,{x:w.x-D*14,y:w.y-16,z:.2,vx:0,vy:0,vz:0,tv:null});M.lastS=0;M.lastT=0;M.tgt=w;M.ft=0;M.tried=new Set();fly(w.x+ox,w.y+oy,1.05,1.85);M.hi=true}
function prep(i,hum){HUM.cab=null;const p=cena([],70),D=dir(0);HUM.on=hum;const w=M.sd[0].pl[9],m=M.sd[0].pl[8];w.x=hum?px(0,.82):px(0,.6);w.y=34;w.yaw=Math.PI/2*D;w.act=null;w.cd=0;w.vx=w.vy=0;m.x=w.x+D*6;m.y=40;m.cd=0;M.sd[0].pl[7].x=w.x-D*9;M.sd[0].pl[7].y=28;if(hum){HUM.p=w;HUM.manual=9}return w}
{let n=0,duas=0,mx=0,dsl=0,ang0=[],dirs={};for(let i=0;i<40;i++){const w=prep(i,false);const ox=((i%5)-2)*.7,oy=((i/5|0)%4-1.5)*.7;cruz(w,ox,oy);let x0=null,f=null,c0=M.sd[0].st.cab||0,A=null;
  for(let k=0;k<60;k++){REL+=40;step(.04);if(w.act&&w.act.k==='header'&&x0==null){x0=[w.x,w.y];A=w.act}if((M.sd[0].st.cab||0)>c0){if(x0&&A){const f=A.face,dx=w.x-x0[0],dy=w.y-x0[1],fw=dx*Math.sin(f)+dy*Math.cos(f),la=dx*Math.cos(f)-dy*Math.sin(f);n++;if(Math.abs(fw)>.15&&Math.abs(la)>.15)duas++;mx=Math.max(mx,Math.hypot(dx,dy));dirs[A.dir]=(dirs[A.dir]||0)+1;
     REL+=40;step(.04);const v=Math.hypot(M.b.vx,M.b.vy);if(v>3&&!M.shot){ang0.push(Math.abs(ang(Math.atan2(M.b.vx,M.b.vy)-f))*57.3)}}break}}}
 ang0.sort((a,b)=>a-b);const med=ang0[ang0.length>>1]||0;
 ok('cabeceio: pulo numa direção só',n>=15&&duas===0,n+' cabeceios, '+duas+' em duas direções, maior deslocamento '+mx.toFixed(2)+' m, '+JSON.stringify(dirs));ok('cabeceio: no máximo 1 m de deslocamento',mx<=1.05);
 ok('cabeceio: a bola sai para onde o corpo está virado',med<40,'desvio mediano '+Math.round(med)+'° em '+ang0.length)}
// técnico: uma vez = sem pulo; duas = pula; S rasteiro, A balão, D no gol; seta para espaço vazio; A com marcador colado = carrinho
function lanceH(i,k,dois,seta,alvoY){const w=prep(i,true);if(seta){teclas.add(seta)}cruz(w,(i%3-1)*.4,.3);let ap=0,c0=M.sd[0].st.cab||0,r={};for(let j=0;j<70;j++){REL+=40;step(.04);
  if(!ap&&w.act==null&&chegaCab(w)!=null&&chegaCab(w)<.5){tecla(k,1);REL+=40;step(.04);tecla(k,0);if(dois){REL+=40;step(.04);tecla(k,1);REL+=40;step(.04);tecla(k,0)}ap=1}
  if(w.act&&w.act.k==='header'){r.sp=!!w.act.semPulo}
  if((M.sd[0].st.cab||0)>c0){REL+=40;step(.04);r.ok=1;r.shot=!!M.shot;r.tgt=M.tgt&&M.tgt.s===0&&M.tgt!==w?M.tgt:null;r.vz=M.b.vz;r.vy=M.b.vy;r.vx=M.b.vx;r.ty=M.shot?M.shot.ty:null;r.land=M.land?{...M.land}:null;r.dy=HUM.dy;break}}
 if(seta)teclas.delete(seta);solta();return r}
{let um=0,dois=0,n1=0,n2=0;for(let i=0;i<10;i++){const a=lanceH(i,'KeyS',false);if(a.ok){n1++;if(a.sp)um++}const b=lanceH(i,'KeyS',true);if(b.ok){n2++;if(!b.sp)dois++}}
 ok('um toque: cabeceia sem pular',n1>=7&&um===n1,um+' de '+n1);ok('dois toques: cabeceia pulando',n2>=7&&dois===n2,dois+' de '+n2)}
{let S=[],A=[],Dg=0,nd=0,cant=0;for(let i=0;i<10;i++){const s=lanceH(i,'KeyS',true);if(s.ok)S.push(s.vz);const a=lanceH(i,'KeyA',true);if(a.ok)A.push(a.vz);const d=lanceH(i,'KeyD',true);if(d.ok){nd++;if(d.shot)Dg++}}
 const md=v=>v.sort((a,b)=>a-b)[v.length>>1]||0;ok('A sobe em balão e S sai baixo',md(A)>md(S)+3,'subida mediana: A '+md(A).toFixed(1)+' m/s, S '+md(S).toFixed(1)+' m/s');ok('D perto da área vai para o gol',Dg>=nd*.8&&nd>=7,Dg+' de '+nd)}
{let cA=0,cB=0,n=0;for(let i=0;i<10;i++){const a=lanceH(i,'KeyD',true,'ArrowUp'),b=lanceH(i,'KeyD',true,'ArrowDown');if(a.ty!=null&&b.ty!=null){n++;if((a.ty-34)*a.dy>0)cA++;if((b.ty-34)*b.dy>0)cB++}}
 ok('D com a seta escolhe o canto',n>=6&&cA+cB>=n*1.6,'seta para cima: '+cA+'/'+n+', para baixo: '+cB+'/'+n)}
{let vaz=0,n=0;for(let i=0;i<10;i++){const r=lanceH(i,'KeyS',true,'ArrowDown');if(r.ok&&!r.shot){n++;if(!r.tgt&&r.vy*r.dy>2)vaz++}}ok('seta para onde não tem ninguém: a bola vai lá',n>=6&&vaz>=n*.8,vaz+' de '+n)}
{let carr=0,cab=0;for(let i=0;i<10;i++){const w=prep(i,true),o=M.sd[1].pl[5];o.x=w.x+dir(0)*1.2;o.y=w.y+.4;o.cd=99;o.act=null;cruz(w,0,.3);REL+=40;step(.04);tecla('KeyA',1);for(let j=0;j<8;j++){REL+=40;step(.04)}tecla('KeyA',0);if(w.act?.k==='slide')carr++;if(HUM.cab)cab++;solta()}
 ok('A com o marcador colado e a bola longe: carrinho',carr>=7,carr+' carrinhos, '+cab+' cabeceios')}
console.log(falhas?falhas+' FALHA(S)':'V28C OK');process.exitCode=falhas?1:0;}\`;
eval(body);`;
eval(cab.replace(/__dirname/g,JSON.stringify(__dirname))+testes);
