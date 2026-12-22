// ===== CONTROLE ESTILO WINNING ELEVEN: o técnico assume o jogador mais perto da bola =====
// Setas: já corre · X segurado: disparada · X 3× rápido: pedalada; cada X a mais, outra pedalada; segurar X sai em disparada
// S: passe · sem a bola, troca para o jogador mais perto da bola (segurado, ele pressiona)
// A: lançamento/cruzamento; com marcador colado na frente, chapéu (bola alta) · sem a bola, carrinho
// D: chuta a gol (segure para mais força) · sem a bola, desarme em pé · A+S juntos: chapéuzinho coca-cola; com a bola no ar, bicicleta
// C: rabo de vaca · Z: outros dribles conforme a seta (frente caneta, lado elástico, trás cruyff, parado meia-lua)
// W enfiada · Q troca de jogador · 1–8 dribles direto
// Controle: analógico move · A(0)=S · Y(3)=A · B(1)=D · X(2) corre/pedala · RB=C · RT=Z · LB troca
const HUM={on:false,s:0,p:null,dx:0,dy:0,corre:false,fila:[],forca:0,segura:null,troca:0,manual:0,perfil:null,pc:null,x:{ini:-9999,dur:9999,n:0,b:0},carr:null,ladoDr:null,bike:-9,arr:-9,ux:0,uy:0};
const DRK=['pedalada','coca','vaca','elastico','caneta','lencol','cruyff','meialua'];
const HVEL=1.15; // quem o técnico controla corre 15% mais
const teclas=new Set(),agora=()=>performance.now();
// S e A esperam 150 ms: se o outro vier junto, vira o combo A+S
// v28: bola alta perto do jogador: A, S, D ou C cabeceiam (cada tecla para um lado)
function cabTecla(k){const p=HUM.p,b=M.b;if(!HUM.on||!p||M.own||M.wait>0||M.mira||!['KeyA','KeyS','KeyD','KeyC'].includes(k))return false;const kk={KeyA:'a',KeyS:'s',KeyD:'d',KeyC:'c'}[k],c=HUM.cab;
 if(c&&c.k===kk&&!c.pulo&&M.t-c.t<.45&&cabH()){c.pulo=1;return true} // 2º toque na mesma tecla: pula
 const T=chegaCab(p);if(T==null)return false;
 if(kk==='a'&&T>.5&&act11(1-p.s).some(o=>o.slot!=='G'&&dist(o,p.x,p.y)<2))return false; // bola ainda longe e marcador colado: A é carrinho
 HUM.cab={t:M.t,k:kk,pulo:0,T};return true}
// em quanto tempo a bola alta chega à altura da cabeça perto do jogador (null = não dá para cabecear)
function chegaCab(p){const B=M.b;if(B.z>.8&&B.z<2.6&&dist(p,B.x,B.y)<1.7)return 0;if(!M.hi||B.z<.3&&B.vz<=0)return null;const q=M.b={...B};let t=0,r=null;try{while(t<1.5){physics(.04);t+=.04;if(q.z>1&&q.z<2.6&&(dist(p,q.x,q.y)-1.3)/7<=t+.1){r=t;break}if(q.z<.2&&q.vz<=0)break}}finally{M.b=B}return r}
function humAS(k){const t=agora();if(HUM.pc&&HUM.pc.k!==k&&t-HUM.pc.t<150){HUM.pc=null;HUM.fila.push('combo')}else HUM.pc={k,t}}
// X tem duas funções, separadas pelo tempo (ms): toque curto = pedalada; segurado = disparada
// toque: solta antes de 180 · sequência: até 320 entre um toque e outro · corre: segurado por 120 · sai: no meio das pedaladas, segurado por 200
const XT={toque:180,gap:320,corre:120,sai:200};
function humX(baixo,t=agora()){const x=HUM.x;if(baixo){x.n=t-x.ini<=XT.gap&&x.dur<XT.toque?x.n+1:1;x.ini=t;x.dur=9999;x.b=1;if(x.n>=3)HUM.fila.push('pedala')}else if(x.b){x.b=0;x.dur=t-x.ini}}
function humCorre(t=agora()){const x=HUM.x;if(!x.b||t-x.ini<(x.n>=3?XT.sai:XT.corre))return false;if(M.ped&&M.ped.o===HUM.p){HUM.fila=HUM.fila.filter(a=>a!=='pedala');fimPed(true)}if(t-x.ini>=XT.toque)x.n=0;return true}
function humTeclado(e,baixo){if(!HUM.on||!M||M.done)return;if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
 const k=e.code;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(k)||/^Key[XSADCZWQ]$/.test(k))e.preventDefault();
 if(baixo){if(teclas.has(k))return;teclas.add(k);if(miraTecla(k,1))return;
  if(cabTecla(k)){}else if(k==='KeyS'||k==='KeyA')humAS(k);else if(k==='KeyX')humX(1,e.timeStamp||agora());else if(k==='KeyD'){if(M.own&&M.own.s!==HUM.s)HUM.fila.push('bote');else HUM.segura={a:'chute',t:agora()}}
  else if(k==='KeyC')HUM.fila.push('vaca');else if(k==='KeyZ')HUM.fila.push('z');else if(k==='KeyW')HUM.fila.push('enfia');else if(k==='KeyQ')HUM.fila.push('troca');
  else if(/^Digit[1-8]$/.test(k))HUM.fila.push('dr:'+DRK[+k.slice(5)-1])}
 else{teclas.delete(k);if(miraTecla(k,0))return;if(k==='KeyX')humX(0,e.timeStamp||agora());if(k==='KeyD'&&HUM.segura){HUM.forca=Math.min(1,(agora()-HUM.segura.t)/900);HUM.fila.push('chute');HUM.segura=null}}}
document.addEventListener('keydown',e=>humTeclado(e,1),true);document.addEventListener('keyup',e=>humTeclado(e,0),true);
if(window.addEventListener)window.addEventListener('blur',()=>{teclas.clear();HUM.x.b=0});
let gpAnt=[];
function lerEntrada(){let x=0,y=0;const t=c=>teclas.has(c);if(t('ArrowRight'))x+=1;if(t('ArrowLeft'))x-=1;if(t('ArrowUp'))y+=1;if(t('ArrowDown'))y-=1;
 let cr=t('ShiftLeft')||t('ShiftRight');
 const gp=navigator.getGamepads?[...navigator.getGamepads()].find(g=>g):null;
 if(gp){const ax=gp.axes[0]||0,ay=gp.axes[1]||0;if(Math.hypot(ax,ay)>.25){x=ax;y=-ay}const b=i=>gp.buttons[i]&&gp.buttons[i].pressed,nv=i=>b(i)&&!gpAnt[i];if(M.mira){for(const[i,c]of[[0,'KeyS'],[3,'KeyA'],[1,'KeyD'],[5,'KeyC']]){if(nv(i))miraTecla(c,1);if(!b(i)&&gpAnt[i])miraTecla(c,0)}gpAnt=gp.buttons.map(q=>q.pressed)}else{if(nv(2))humX(1);if(!b(2)&&gpAnt[2])humX(0);
  if(nv(0)&&!cabTecla('KeyS'))humAS('KeyS');if(nv(3)&&!cabTecla('KeyA'))humAS('KeyA');if(nv(5)&&!cabTecla('KeyC'))HUM.fila.push('vaca');if(nv(1)&&cabTecla('KeyD'))gpAnt[1]=true;if(nv(7))HUM.fila.push('z');if(nv(4))HUM.fila.push('troca');
  if(nv(1)){if(M.own&&M.own.s!==HUM.s)HUM.fila.push('bote');else HUM.segura={a:'chute',t:agora()}}if(!b(1)&&gpAnt[1]&&HUM.segura){HUM.forca=Math.min(1,(agora()-HUM.segura.t)/900);HUM.fila.push('chute');HUM.segura=null}
  [12,13,14,15].forEach((i,j)=>{if(nv(i))HUM.fila.push('dr:'+DRK[j])});gpAnt=gp.buttons.map(q=>q.pressed)}}
 HUM.diag=Math.abs(x)>.38&&Math.abs(y)>.38; // v28: 2 setas juntas = carrinho de lado
 HUM.corre=humCorre()||cr;
 if(HUM.pc&&agora()-HUM.pc.t>=150){HUM.fila.push(HUM.pc.k==='KeyS'?'s':'a');HUM.pc=null}
 // direção da tela -> campo, conforme a câmera
 let fx=0,fy=-1,rx=1,ry=0;const C3=window.CAM3;if(C3&&typeof G3!=='undefined'&&G3&&gfx!=='2d'){const e=C3.matrixWorld.elements,v={x:-e[8],z:-e[10]};const l=Math.hypot(v.x,v.z)||1;fx=v.x/l;fy=v.z/l;rx=-fy;ry=fx}
 const L=Math.hypot(x,y);if(L>1){x/=L;y/=L}HUM.ux=x;HUM.uy=y;HUM.dx=rx*x+fx*y;HUM.dy=ry*x+fy*y}
// escolhe quem o técnico controla
function humEscolhe(){const s=HUM.s,b=M.b,own=M.own;HUM.troca-=.04;if(M.mira){HUM.p=M.mira.o;return}
 if(own&&own.s===s){if(own.slot!=='G'||!HUM.bot)HUM.p=own;return}
 if(HUM.manual>0){HUM.manual-=.04;if(HUM.p&&!HUM.p.off&&HUM.p.slot!=='G')return}
 const alvo=M.tgt&&M.tgt.s===s?M.tgt:null;if(alvo){HUM.p=alvo;return}
 const L=act11(s).filter(p=>p.slot!=='G').sort((a,c)=>dist(a,b.x,b.y)-dist(c,b.x,b.y));if(!L.length)return;
 if(!HUM.p||HUM.p.off||HUM.p.slot==='G'||HUM.p.s!==s||HUM.troca<=0&&dist(HUM.p,b.x,b.y)>dist(L[0],b.x,b.y)+2.5){HUM.p=L[0];HUM.troca=.6}}
// S ou Q sem a bola: vai para o mais perto da bola; apertando de novo, passa pelos 4 mais próximos
function humTrocaManual(){const s=HUM.s,b=M.b,L=act11(s).filter(p=>p.slot!=='G').sort((a,c)=>dist(a,b.x,b.y)-dist(c,b.x,b.y)).slice(0,4),t=agora();if(!L.length)return;let i=t-(HUM.tr||-9e3)<1500?(HUM.ti||0)+1:0;if(L[i%L.length]===HUM.p)i++;HUM.ti=i%L.length;HUM.tr=t;HUM.p=L[HUM.ti];HUM.manual=2}
// alvo de movimento do jogador controlado (chamado antes do move de cada jogador)
// corrida padrão: seta apertada já corre (7,0 m/s); X segurado é a mais rápida (8,6 m/s)
const VCOR=7,VDIS=8.6;
function humAlvo(p,tx,ty,sp,look){if(!HUM.on||p!==HUM.p||M.wait>0||M.go||M.rit||p.tk&&p.tk.livre)return[tx,ty,sp,look];if(M.pend&&M.pend.o===p)return[tx,ty,sp,look];
 const m=Math.hypot(HUM.dx,HUM.dy),arr=M.t-HUM.arr<.8&&M.t>=HUM.arr,v=HVEL*((HUM.corre||arr?VDIS:VCOR)*(arr?1.05:1)*(.86+.14*p.p.e/100)+(atr(p,'vel')-76)*.006)*(m<.55?.42:1),P=M.ped;
 if(M.own===p){if(p.slot==='G')return[p.x,p.y,0,true];if(P&&P.o===p){const x=m>.15?HUM.dx/m:Math.sin(p.yaw||0),y=m>.15?HUM.dy/m:Math.cos(p.yaw||0),l=P.lt>0?.8:0,k=hyp(x+P.x*l,y+P.y*l)||1;p.rumo={x:(x+P.x*l)/k,y:(y+P.y*l)/k,v:P.n?(l?PEDV+.5:PEDV)*HVEL:v};return cond(p)}
  p.rumo=m<.15?{x:Math.sin(p.yaw||0),y:Math.cos(p.yaw||0),v:0}:{x:HUM.dx/m,y:HUM.dy/m,v};return cond(p)}
 if(cabH()&&M.hi&&M.land){const cp=pontoCab()||[M.land.x,M.land.y];return[cp[0],cp[1],7,true]} // com o cabeceio pedido, vai na bola: a seta só mira
 if(m<.15)return encontro(p)||[p.x,p.y,0,true];if(M.tgt===p&&!M.own&&M.ft<M.fd+.4){const e=encontro(p);if(e)return[e[0]+HUM.dx/m*1.5,e[1]+HUM.dy/m*1.5,Math.max(e[2],v),e[3]]}return[p.x+HUM.dx/m*4,p.y+HUM.dy/m*4,v,false]}
// cone de passe: o melhor companheiro na direção apontada
function humPasse(o,tipo){const ops=opts(o,{hi:tipo==='lanca'});const ux=HUM.dx,uy=HUM.dy,m=Math.hypot(ux,uy);const fx=m>.2?ux/m:Math.sin(o.yaw||0),fy=m>.2?uy/m:Math.cos(o.yaw||0);
 let best=null,bv=-9;for(const lim of[.82,.55]){if(best)break;for(const c of ops){const dx=c.x-o.x,dy=c.y-o.y,d=Math.hypot(dx,dy)||1,cs=(dx*fx+dy*fy)/d;if(cs<lim)continue;if(tipo==='enfia'&&!c.sp)continue;if(tipo==='passe'&&(c.sp||c.hi))continue;
  const v=cs*2+c.P-(tipo==='passe'?d*.02:0);if(v>bv){bv=v;best=c}}}
 if(!best&&tipo==='enfia')return humPasse(o,'passe');
 if(!best){const q=act11(o.s).filter(q=>q!==o&&q.slot!=='G').map(q=>{const dx=q.x-o.x,dy=q.y-o.y,d=Math.hypot(dx,dy)||1;return{q,d,v:(dx*fx+dy*fy)/d-d*.01}}).sort((a,c)=>c.v-a.v)[0];if(!q)return;best={q:q.q,d:q.d,x:q.q.x,y:q.q.y,hi:tipo==='lanca'?1:0}}
 perfil('passe_'+tipo);if(tipo==='passe'&&best.q)M.tab={de:o,para:best.q,t:M.t,ok:0};pass(o,false,{c:best})}
function humChute(o){perfil('chute');const f=HUM.forca;M.humForca=f;tiro(o)}
// ações com a bola ou sem ela
const marcador=p=>act11(1-p.s).filter(q=>q.slot!=='G'&&!q.off).sort((a,c)=>dist(a,p.x,p.y)-dist(c,p.x,p.y))[0];
// para que lado o técnico aponta em relação ao marcador: 1/-1 = lado do drible, 0 = frente, -2 = para trás
function humLado(p,f){const m=Math.hypot(HUM.dx,HUM.dy);if(m<.3)return null;const th=Math.atan2(f.x-p.x,f.y-p.y),fr=(HUM.dx*Math.sin(th)+HUM.dy*Math.cos(th))/m,la=(HUM.dx*Math.cos(th)-HUM.dy*Math.sin(th))/m;
 return fr<-.45?-2:Math.abs(la)>.5?Math.sign(la):0}
function humDrible(p,k,lado){if(RUA[k]&&espera(p,()=>humDrible(p,k,lado)))return true;const f=marcador(p);if(!f||!RUA[k])return false;HUM.ladoDr=lado===1||lado===-1?lado:null;const ok=dribla(p,f,k);HUM.ladoDr=null;if(ok)perfil('drible_'+k);return ok}
function humAcoes(){const p=HUM.p;if(!p)return;while(HUM.fila.length){const a=HUM.fila.shift();
 if(a==='troca'||a==='s'&&!HUM.bot&&!(M.own&&M.own.s===p.s)&&!(M.tgt&&M.tgt.s===p.s)&&!(M.wait>0)){if(!(M.own&&M.own===p)){humTrocaManual();return}continue}
 // A+S com a bola no ar perto do jogador: bicicleta (o lance aéreo usa esta marca)
 if(a==='combo'&&M.own!==p&&M.b.z>.6&&dist(p,M.b.x,M.b.y)<7){HUM.bike=M.t;continue}
 if(a==='pedala'||a==='dr:pedalada'){if(M.own===p&&!(M.wait>0))pedala(p);continue}
 if(M.ped&&M.ped.o===p)fimPed(false);
 if(a==='a'&&M.own!==p&&!(M.own&&M.own.s===p.s)&&!(M.wait>0)&&!M.go&&!M.rit){if(!p.act&&!(p.cd>0))carrinho(p);continue}
 if(M.wait>0||M.go||M.rit||M.pend||M.own===p&&p.act){const t=agora();HUM.esp=HUM.esp||t;if(t-HUM.esp<700){HUM.fila.unshift(a);break}HUM.esp=0;continue}HUM.esp=0;
 if(M.own===p){const f=marcador(p),fd=f?dist(f,p.x,p.y):99,lado=f?humLado(p,f):null;
  if(a==='s'||a==='passe')humPasse(p,'passe');else if(a==='enfia')humPasse(p,'enfia');
  else if(a==='a'||a==='lanca'){const th=f?Math.atan2(f.x-p.x,f.y-p.y):0,frente=f&&Math.cos(th-(p.yaw||0))>.5;
   if(a==='a'&&f&&fd<3.1&&frente&&humDrible(p,'lencol'))continue;const pg=prog(p.s,p.x);if(pg>.72&&Math.abs(p.y-34)>13){perfil('cruza');pass(p,true)}else humPasse(p,'lanca')}
  else if(a==='chute')humChute(p);
  else if(a==='combo')humDrible(p,'coca');
  else if(a==='vaca')humDrible(p,'vaca',lado);
  else if(a==='z')humDrible(p,lado===-2?'cruyff':lado===0?'caneta':lado==null?'meialua':'elastico',lado);
  else if(a.startsWith('dr:'))humDrible(p,a.slice(3))}
 else if(M.own&&M.own.s!==p.s){const o=M.own,d=dist(p,M.b.x,M.b.y);if(p.act||p.cd>0)continue;
  if((a==='s'||a==='bote'||a==='chute'&&HUM.bot)&&d<2.8){perfil('bote');HUM.carr=false;tackle(p,o);HUM.carr=null}}}}
// a cada passo da simulação
// tabela (estilo ISS): segurando S depois do passe, quem passou dispara e recebe de primeira
function humTabela(){const T=M.tab;if(!T)return;if(M.t-T.t>3.5||T.de.off){M.tab=null;return}const de=T.de,D=dir(de.s);
 if(!T.ok&&M.t-T.t>.3){if(teclas.has('KeyS')){T.ok=1;const x=cl(de.x+D*13,3,W-3),y=cl(de.y+(34-de.y)*.25,4,H-4);de.tabC={x,y,t:M.t+3};lance('Tabela',de)}else{M.tab=null;return}}
 if(T.ok&&M.own===T.para&&!M.pend&&!T.para.act){M.tab=null;const q=T.para,x=de.tabC?de.tabC.x:de.x+D*6,y=de.tabC?de.tabC.y:de.y;const lx=de.x+(x-de.x)*.45,ly=de.y+(y-de.y)*.45;pass(q,false,{c:{q:de,x:lx,y:ly,d:dist(q,lx,ly),hi:0,sp:1,P:1}});HUM.p=de;HUM.manual=.6}}
function humPasso(){if(!HUM.on||!M||M.done)return;humTabela();if(HUM.bot)HUM.bot();else{lerEntrada();defendePen();miraGoleiro();miraPasso(.04)}humEscolhe();if(M.mira)HUM.fila=[];else humAcoes();if(M.own&&M.own===HUM.p)M.think=9;
 // pressão com a tecla de passe segurada: corre atrás da bola
 if(HUM.p&&M.own&&M.own.s!==HUM.s&&teclas.has('KeyS')&&Math.hypot(HUM.dx,HUM.dy)<.15){HUM.dx=(M.b.x-HUM.p.x);HUM.dy=(M.b.y-HUM.p.y);const l=Math.hypot(HUM.dx,HUM.dy)||1;HUM.dx/=l;HUM.dy/=l;HUM.corre=true}}
// ===== A IA APRENDE COM O TÉCNICO =====
// conta o que o técnico faz e quanto dá certo; a defesa adversária se ajusta (mais pressão, mais distância no drible, fecha o chute de longe)
function perfil(k){const P=humPerfil();P[k]=(P[k]||0)+1;P.n=(P.n||0)+1;try{localStorage.setItem('prancheta_perfil',JSON.stringify(P))}catch(e){}}
function humPerfil(){if(!HUM.perfil){try{HUM.perfil=JSON.parse(localStorage.getItem('prancheta_perfil')||'{}')}catch(e){HUM.perfil={}}}return HUM.perfil}
function iaAjuste(){const P=humPerfil(),n=Math.max(20,P.n||0),f=k=>(P[k]||0)/n,dr=Object.keys(P).filter(k=>k.startsWith('drible_')).reduce((a,k)=>a+P[k],0)/n;
 return{press:cl(f('passe_passe')*1.2-f('passe_lanca'),-.3,.4),dist:cl(dr*1.5,0,.6),fecha:cl(f('chute')*2,0,.5)}}
// ===== JOGADOR ROBÔ: aperta os mesmos botões que o técnico; seus parâmetros são treinados em partidas simuladas =====
// th = [distância de chute, raio de pressão, chance de drible, puxada para o meio, raio do bote, chance de enfiada, chance de lançamento]
const TH_ORIG=[22,2.6,.35,.25,2.2,.3,.12];
// parâmetros aprendidos em partidas simuladas (node src/treino.cjs)
// aprendidos em partidas simuladas (node src/treino.cjs): validação em 24 partidas novas, saldo +0.24 contra -0.39 do original
const TH0=[21.967,2.648,0.249,0.255,2.056,0.268,0.065];
function robo(th=TH0){return function(){const p=HUM.p;HUM.dx=HUM.dy=0;HUM.corre=false;if(!p)return;const s=HUM.s,D=dir(s),b=M.b;HUM.tq=(HUM.tq||0)-.04;
 if(M.own===p){const dg=toGoal(s,p.x,p.y),op=act11(1-s).filter(q=>q.slot!=='G'),f=op.sort((a,c)=>dist(a,p.x,p.y)-dist(c,p.x,p.y))[0],fd=f?dist(f,p.x,p.y):99;
   let gx=D,gy=(34-p.y)/40*th[3]*3;const l=Math.hypot(gx,gy);HUM.dx=gx/l;HUM.dy=gy/l;HUM.corre=fd>4;
   if(HUM.tq>0)return;
   if(dg<th[0]&&Math.abs(p.y-34)<20){HUM.fila.push('chute');HUM.forca=.5+Math.random()*.4;HUM.tq=1;return}
   if(fd<th[1]){HUM.tq=.8;const r=Math.random();if(r<th[2]){HUM.fila.push('dr:'+DRK[Math.floor(Math.random()*5)])}else if(r<th[2]+th[5]*(1-th[2]))HUM.fila.push('enfia');else if(r<th[2]+(th[5]+th[6])*(1-th[2]))HUM.fila.push('lanca');else HUM.fila.push('passe')}}
 else if(M.own&&M.own.s!==s){const dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy)||1;HUM.dx=dx/d;HUM.dy=dy/d;HUM.corre=d>3;if(d<th[4]&&HUM.tq<=0){HUM.fila.push('s');HUM.tq=1}}
 else{const dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy)||1;if(!M.tgt||M.tgt.s!==s){HUM.dx=dx/d;HUM.dy=dy/d;HUM.corre=true}}}}
