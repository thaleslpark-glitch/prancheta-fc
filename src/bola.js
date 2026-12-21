// ===== BOLA: um corpo só, com a mesma rolagem no passe, solta ou conduzida =====
// freio do gramado: parte constante (atrito) + parte que cresce com a velocidade; na chuva a bola corre mais
const ROL=()=>M.rain?{k:.38,a:.8}:{k:.5,a:1.2};
function rola(b,dt){const{k,a}=ROL(),v=hyp(b.vx,b.vy);if(v<.03){b.vx=b.vy=0;return}const n=Math.max(0,(v+a/k)*Math.exp(-k*dt)-a/k)/v;b.vx*=n;b.vy*=n}
// velocidade de saída para a bola percorrer d metros em T segundos rolando
const velRol=(d,T)=>{const{k,a}=ROL();return Math.max(0,(d+a*T/k)*k/(1-Math.exp(-k*T))-a/k)};

// ===== CONDUÇÃO: toquinhos para a frente; quanto mais rápido, mais longe a bola vai e mais tempo fica exposta =====
const ALC=.88; // alcance do pé
// tempo entre um toque e o próximo: andando 0,45 s · correndo 0,8 s · em disparada 1,2 s (quem dribla bem toca mais curto)
function tempoToque(o,v){if(HUM.on&&o===HUM.p)v/=HVEL;const P=[[0,.4],[2.7,.45],[6.6,.78],[8.6,1.2],[10,1.3]];let i=0;while(i<3&&v>P[i+1][0])i++;const[a,c]=[P[i],P[i+1]];let T=a[1]+(c[1]-a[1])*cl((v-a[0])/(c[0]-a[0]),0,1);T*=cl(1.1-(atr(o,'dri')-66)*.006,.88,1.18)*(.94+R()*.12);if(!(HUM.on&&o===HUM.p)&&free(o.x,o.y,o.s)<3)T*=.8;return T}
const rumoDe=o=>o.rumo||{x:Math.sin(o.yaw||0),y:Math.cos(o.yaw||0),v:hyp(o.vx,o.vy)};
// para onde o dono da bola corre: segue o rumo com a bola no pé; com ela adiantada, vai buscá-la
function cond(p){const b=M.b,r=p.rumo,dx=b.x-p.x,dy=b.y-p.y,d=hyp(dx,dy),fr=dx*r.x+dy*r.y;
 if(r.v<.5){if(d>.7)return[p.x+(dx+b.vx*.3)*3,p.y+(dy+b.vy*.3)*3,Math.max(5.2,Math.min(8.2,hyp(b.vx,b.vy)+.8)),false];return[p.x+Math.sin(p.yaw||0)*.3,p.y+Math.cos(p.yaw||0)*.3,.6,false]}
 let ux,uy;if(d>ALC||fr<-.1){const t=cl(d/Math.max(4,r.v),.08,.45);ux=dx+b.vx*t-p.vx*t*.35;uy=dy+b.vy*t-p.vy*t*.35}else{ux=r.x+(dx-r.x*fr)*.9;uy=r.y+(dy-r.y*fr)*.9}
 const l=hyp(ux,uy)||1;return[p.x+ux/l*4,p.y+uy/l*4,d>ALC?Math.max(r.v,5.5):r.v,false]}
// espera a bola chegar ao pé antes de passar, chutar ou driblar; devolve true se ficou para depois
function espera(o,f){const b=M.b;if(M.own!==o||o.slot==='G'||hyp(b.vx,b.vy)<1||dist(o,b.x,b.y)<=ALC+.04)return false;M.prox={o,t:1.3,f};M.think=9;return true}
// v28: pisão na bola em disparada: tropeça e a bola escapa
function pisao(o,dt){const b=M.b,v=hyp(o.vx,o.vy);if(v<7.2||o.act||b.z>.2||o.slot==='G'||M.ped||R()>=dt*.012*(HUM.on&&o===HUM.p?.3:1)*(1.3-atr(o,'dri')*.006))return false;lance('Pisa na bola',o);release(o);loose(o.s,o.vx*.7,o.vy*.7,0);tropeca(o,4+v*.45,null);if(R()<.6)say(`${o.p.n} pisa na bola na corrida e tropeça.`);return true}
function conduz(o,dt){if(pisao(o,dt))return;const b=M.b,hu=HUM.on&&o===HUM.p;
 b.vz=(b.vz||0)-GR*dt;b.z+=b.vz*dt;if(b.z<=0){b.z=0;b.vz=b.vz<-2.2?-b.vz*.3:0}
 // o pé fica em contato por 3 quadros: a bola muda de velocidade aos poucos, sem tranco
 const e=b.tv;if(e){if(e.o!==o)b.tv=null;else{const w=Math.min(1,dt/e.t);b.vx+=(e.x-b.vx)*w;b.vy+=(e.y-b.vy)*w;if((e.t-=dt)<=.001)b.tv=null}}
 b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.z<.02&&!b.tv)rola(b,dt);
 if(!hu){if(b.x<.2||b.x>W-.2){b.x=cl(b.x,.2,W-.2);b.vx=0}if(b.y<.2||b.y>H-.2){b.y=cl(b.y,.2,H-.2);b.vy=0}}
 const r=rumoDe(o),dx=b.x-o.x,dy=b.y-o.y,d=hyp(dx,dy);
 // o técnico soltou as setas com a bola adiantada: ela amacia, para o jogador alcançar e parar logo
 if(hu&&r.v<.5&&d>ALC&&b.z<.02){const q=1-Math.min(1,dt*2.6);b.vx*=q;b.vy*=q}
 // saiu de campo ou fugiu do controle: vira bola solta, com a velocidade que tinha
 if(hu&&(b.x<0||b.x>W||b.y<0||b.y>H)||d>3.4){const vx=b.vx,vy=b.vy;M.prox=M.ped=null;loose(o.s,vx,vy,0);M.lastT=o.s;M.ult=o;M.fd=0;if(d>3.4)lance('Adiantou demais',o);return}
 o.tq=(o.tq||0)-dt;
 if(M.prox){const q=M.prox;if(q.o!==o||(q.t-=dt)<=0){M.prox=null;M.think=Math.min(M.think,.15)}else if(d<=ALC){M.prox=null;q.f();return}}
 // pedalando: a bola fica embaixo do corpo e acompanha o passo, para a perna passar por cima dela
 const Pd=M.ped;if(Pd&&Pd.o===o&&Pd.n&&b.z<.3&&o.slot!=='G'){const T=.14,f=o.yaw||0,tx=o.x+o.vx*T+Math.sin(f)*PEDL,ty=o.y+o.vy*T+Math.cos(f)*PEDL;b.tv={o,x:cl((tx-b.x)/T,-11,11),y:cl((ty-b.y)/T,-11,11),t:.08};return}
 if(o.tq>0||b.tv||b.z>.5||o.slot==='G')return;
 const v=hyp(o.vx,o.vy),vb=hyp(b.vx,b.vy),al=vb>.6?(b.vx*r.x+b.vy*r.y)/vb:1;
 // para frear ou virar, o jogador estica a perna e alcança um pouco mais longe
 if(d>(vb>2&&(r.v<.5||al<.8||r.v<5&&vb>r.v+2)?1.35:ALC))return;
 if(r.v<.5){if(vb>.5||d>.62||d<.25){const T=Math.max(.3,v/15),tx=o.x+o.vx*T*.5+Math.sin(o.yaw||0)*.45,ty=o.y+o.vy*T*.5+Math.cos(o.yaw||0)*.45;b.tv={o,x:cl((tx-b.x)/T,-6,6),y:cl((ty-b.y)/T,-6,6),t:.12};o.tq=.3;o.tqT=M.t}return}
 const L=M.ped&&M.ped.n?PEDL:.42+Math.min(v,9)*.02,fr=dx*r.x+dy*r.y,la=Math.abs(dx*r.y-dy*r.x),fecha=(o.vx-b.vx)*r.x+(o.vy-b.vy)*r.y>-.15||r.v<5&&vb>r.v+2;
 if((fr<L||r.v<5&&vb>r.v+2)&&fecha||al<.86||la>.5&&fecha){const ve=Math.min(r.v,v+2.6),dv=hyp(o.vx-r.x*ve,o.vy-r.y*ve),T=Math.max(M.ped?.36:tempoToque(o,ve),dv/16),g=cl(dv/30,.1,.45),px1=r.x*ve*T+(o.vx-r.x*ve)*g,py1=r.y*ve*T+(o.vy-r.y*ve)*g,tx=o.x+px1+r.x*L-b.x,ty=o.y+py1+r.y*L-b.y,l=hyp(tx,ty)||1,s=Math.min(hu?16:13,velRol(l,T));
  b.tv={o,x:tx/l*s,y:ty/l*s,t:.12};o.tq=.2;o.tqT=M.t;o.nt=(o.nt||0)+1}}
// bola longe do pé: quem chegar antes leva, sem falta
function exposta(o){const b=M.b,da=dist(o,b.x,b.y);if(o.slot==='G'||da<1.02||b.z>.6||M.ped)return false;
 for(const q of act11(1-o.s)){const bote=da>1.15&&q.act?.k==='stand'&&q.act.t<.35;if(!bote&&(q.cd>0||q.act||q.tk))continue;const g=q.slot==='G'&&prog(q.s,q.x)<.16,d=dist(q,b.x,b.y);if(d>(g?1.3:cl(.78+(da-.95)*.9,.78,1.35))||d>da-.12)continue;M.prox=null;q.tk=null;st(q.s,'des');nota(q,.1);M.lastT=q.s;o.cd=.35;if(g)go(q,'agacha',{bt:[b.x,b.y,b.z],ct:.04,face:Math.atan2(b.x-q.x,b.y-q.y)});give(q);q.hold=g;lance('Bola adiantada',q);if(R()<.35)say(`${o.p.n} adianta demais e ${q.p.n} fica com a bola.`);return true}return false}

// ===== PEDALADA: 3º toque em X começa; cada X a mais é outra pedalada e corta um marcador =====
// v26: a bola fica embaixo do corpo (PEDL m à frente) e o jogador mantém passo de andar rápido (PEDV m/s)
const PEDT=.34,PEDC=[.95,.9,.6,.22],PEDL=.18,PEDV=4.8;
function pedala(o){if(M.own!==o||M.pend||M.prox&&M.prox.o!==o)return;let P=M.ped;if(!P||P.o!==o)P=M.ped={o,n:0,c:0,fila:0,t:0,ja:new Set(),x:0,y:0,lt:0};P.fila=Math.min(3,P.fila+1);if(P.fila>1&&P.t>.16)P.t=.16}
function fimPed(arranca){const P=M.ped;if(!P)return;M.ped=null;if(P.o.act?.k==='ped1')P.o.act=null;if(arranca)HUM.arr=M.t}
function pedalPasso(o,dt){const P=M.ped;if(!P)return;if(P.o!==o){M.ped=null;return}P.t-=dt;P.lt-=dt;if(P.t>0)return;
 if(P.fila<=0){if(P.t<-.26)fimPed(false);return}
 // a bola ainda está longe do pé: espera chegar nela para começar
 if(!P.n&&dist(o,M.b.x,M.b.y)>1.2&&P.t>-1)return;
 P.fila--;P.n++;P.t=P.fila?.18:PEDT;P.lado=-(P.lado||1);go(o,'ped1',{m:P.lado});o.prov=M.rel+6;tensao(1-o.s,1.2);if(P.n===1){lance('Pedalada',o);perfil('drible_pedalada')}corta(o,P)}
function corta(o,P){const r=rumoDe(o),f=act11(1-o.s).filter(q=>q.slot!=='G'&&!q.act&&!P.ja.has(q)&&dist(q,o.x,o.y)<2.5&&(q.x-o.x)*r.x+(q.y-o.y)*r.y>-.5).sort((a,c)=>dist(a,o.x,o.y)-dist(c,o.x,o.y))[0];if(!f)return;
 const n=tenso(f.s),k=P.c;P.ja.add(f);tensao(f.s,4);
 // a pedalada soa como provocação: às vezes a resposta é falta
 if(R()<.07+.05*k+.3*n){say(`${f.p.n} não gosta da pedalada e derruba ${o.p.n}.`);lance('Falta na pedalada',f);M.ped=null;o.act=null;foul(f,o,R()<.25+n*.4,{grav:.3+n*.4,tras:false});return}
 if(R()<cl((PEDC[k]??.1)+(atr(o,'dri')-atr(f,'des'))*.003-Math.max(0,P.n-7)*.08,.05,.97)){P.c++;const la=(f.x-o.x)*r.y-(f.y-o.y)*r.x,g=Math.abs(la)>.15?-Math.sign(la):o.y>34?(r.x>0?1:-1):(r.x>0?-1:1);P.x=r.y*g;P.y=-r.x*g;P.lt=.32;go(f,R()<.3?'stum':'perdido',{m:g});f.cd=1.6;f.tk=null;f.vx*=.3;f.vy*=.3;contaR('pedalada',o);nota(o,.1);lance(P.c>1?`Pedalada: ${P.c} cortados`:'Pedalada corta o marcador',o);if(P.c===3){snd('uh');say(`${o.p.n} pedala e deixa TRÊS para trás!`)}else if(R()<.5)say(`${o.p.n} pedala para cima de ${f.p.n} e passa.`);return}
 M.ped=null;o.act=null;say(`${f.p.n} não cai na pedalada de ${o.p.n} e toma a bola.`);go(f,'stand');o.cd=.8;go(o,'stum');st(f.s,'des');M.lastT=f.s;give(f)}

// ===== CARRINHO DO TÉCNICO: vai para onde a seta aponta, inclusive na diagonal =====
// v26: 50% mais longe que na v25 (mais velocidade, freia menos e dura mais)
const CARR={v:12.4,k:1.55,d:1.3,t:1.1};
// v28: carrinho de lado (2 setas): mais curto e mais preciso, menos falta. De frente (1 seta): mais força e velocidade.
// mira: adversário com a bola a até CMIRA.d m -> corrige até CMIRA.cone rad para a bola. Falta: pega a perna antes da bola.
const CARL={v:9.6,k:1.9,d:1.1,t:.95},CMIRA={d:5,cone:.61},CFALTA={tras:2.09,forte:17};
// v27: mira onde a bola vai estar (interceptação), aceitando a seta até ~50 graus torta
function carrMira(p){const b=M.b,o=M.own,vx=o?o.vx:b.vx,vy=o?o.vy:b.vy;let ix=b.x,iy=b.y;for(let i=0;i<3;i++){const t=Math.min(.9,dist(p,ix,iy)/8);ix=b.x+vx*t;iy=b.y+vy*t}return[ix-p.x,iy-p.y]}
function carrinho(p){const lado=!!HUM.diag,C=lado?CARL:CARR,b=M.b,o=M.own,m=hyp(HUM.dx,HUM.dy),[dx,dy]=carrMira(p),d=hyp(dx,dy)||1;let a=m>.3?Math.atan2(HUM.dx,HUM.dy):p.yaw||0;
 if(o&&o.s!==p.s&&b.z<.8&&dist(p,o.x,o.y)<CMIRA.d){const da=ang(Math.atan2(dx,dy)-a);if(m<=.3)a+=da;else if(Math.abs(da)<1.6)a+=cl(da,-CMIRA.cone,CMIRA.cone)}else if(!o&&m<=.3&&d<8)a=Math.atan2(dx,dy);
 const x=Math.sin(a),y=Math.cos(a),sd=Math.sign(dx*y-dy*x)||1;
 go(p,'slide',{face:lado?a+sd*.55:a,lg:1,lado,d:C.d});p.yaw=a;p.vx=x*C.v;p.vy=y*C.v;p.cd=1.6;p.tk={t:C.t,o,sl:true,livre:1,tipo:lado?'lado':'frente'};perfil(lado?'carrinho_lado':'carrinho')}
// regra da falta do carrinho: chega por trás (perna antes da bola) ou de frente forte demais
function carrRegra(q,o,tipo){const tr=Math.abs(ang(Math.atan2(q.x-o.x,q.y-o.y)-(o.yaw||0)))>CFALTA.tras,rv=hyp(q.vx-o.vx,q.vy-o.vy);return tr?'tras':tipo==='frente'&&rv>CFALTA.forte?'forte':'limpo'}
// v28: tropeço com 3 saídas pela energia do contato (velocidade relativa x peso do lance)
const TROP=[[3.5,'stum'],[7,'cavaco'],[10.5,'agach'],[99,'fall']];
function tropeca(p,e,de){if(!p||p.off||p.act&&LOCK[p.act.k])return null;const x=e+(R()-.5)*1.6,k=TROP.find(t=>x<t[0])[1];if(k==='fall'&&de)tomba(p,de,'fall',1.4+e*.08);else go(p,k,{face:p.yaw,m:pe(p.p)});
 if(k!=='stum')lance({cavaco:'Catando cavaco',agach:'Tropeça e põe a mão no chão',fall:'Tropeça e cai'}[k],p);p.cd=Math.max(p.cd,{stum:.35,cavaco:.75,agach:.95,fall:1.3}[k]);(M.trop=M.trop||{})[k]=(M.trop[k]||0)+1;return k}
// v27: carrinho que acerta a bola. Certeiro rouba a posse (crava). De frente e forte: a bola sai em passe ou alta.
// De lado: crava ou tira para o lado, para um companheiro se houver.
function carrSai(q,o,d){const b=M.b,vq=hyp(q.vx,q.vy),f=vq>1?Math.atan2(q.vx,q.vy):q.act?.face??q.yaw??0,fx=Math.sin(f),fy=Math.cos(f),c=Math.cos(f-(o.yaw||0)),rv=hyp(q.vx-o.vx,q.vy-o.vy),nm=q.p.n;M.lastT=q.s;M.lastS=q.s;M.ult=q;
 const crava=()=>{give(q);q.cd=0;q.tq=0;if(q.act&&q.act.k==='slide')q.act.d=Math.min(q.act.d,q.act.t+.32);q.vx*=.3;q.vy*=.3;Object.assign(b,{x:q.x+fx*.45,y:q.y+fy*.45,z:0,vx:q.vx,vy:q.vy,tv:null});st(q.s,'carrP');lance('Carrinho certeiro',q);if(R()<.5)say(`${nm} crava o carrinho e sai com a bola.`);return'crava'};
 const toca=(alto,forte)=>{const mt=act11(q.s).filter(z=>z!==q&&z.slot!=='G').map(z=>{const dx=z.x-q.x,dy=z.y-q.y,l=hyp(dx,dy)||1;return{z,l,c:(dx*fx+dy*fy)/l}}).filter(m=>m.c>.75&&m.l>5&&m.l<(alto?42:28)).sort((a,b)=>a.l-b.l)[0];
  loose(q.s,0,0);M.lastT=q.s;
  if(alto||forte&&!mt){const L=mt?mt.l:24+R()*10;fly(cl(q.x+fx*L,2,W-2),cl(q.y+fy*L,2,H-2),1.05+L*.018,0);M.tgt=mt?.z||null;M.ft=0;say(`${nm} chega forte no carrinho e a bola sobe!`);return'alto'}
  if(mt){roll(mt.z.x,mt.z.y);M.tgt=mt.z;if(R()<.5)say(`${nm} dá o carrinho e a bola sai para ${mt.z.p.n}.`);return'passe'}
  const v=7.5+R()*2;loose(q.s,fx*v,fy*v,.25);M.lastT=q.s;return'lado'};
 const lat=Math.abs((b.x-q.x)*fy-(b.y-q.y)*fx);if(lat>.8||d>1.6){const v=5+R()*2;loose(q.s,fx*v+(R()-.5)*3,fy*v+(R()-.5)*3,.3);M.lastT=q.s;return'toque'}
 if(c<-.45)return rv<13.5?crava():toca(R()<.5,true);
 return R()<.62?crava():toca(false)}
// v27: quem domina puxa a bola para o pé, mesmo chegando a ~1,5 m dela
function puxa(p){const b=M.b,dd=dist(p,b.x,b.y);if(dd<.55||b.z>.6||p.slot==='G')return;const f=Math.atan2(b.x-p.x,b.y-p.y),T=.16,tx=p.x+p.vx*T+Math.sin(f)*.42,ty=p.y+p.vy*T+Math.cos(f)*.42;b.tv={o:p,x:cl((tx-b.x)/T,-12,12),y:cl((ty-b.y)/T,-12,12),t:T};if(!p.act)p.yaw=f}
// v27: sem seta, o jogador controlado vai ao encontro do passe (ou da bola que vem na direção dele)
function encontro(p){const b=M.b;if(M.own||M.pend||M.shot||M.wait>0)return null;if(M.hi&&M.land){const cp=pontoCab();if(cp&&(M.tgt===p||dist(p,cp[0],cp[1])<7))return[cp[0],cp[1],6.5,true]}if(b.z>1.4)return null;const v=hyp(b.vx,b.vy);if(M.tgt!==p){if(v<2||dist(p,b.x,b.y)>10)return null;const t=((p.x-b.x)*b.vx+(p.y-b.y)*b.vy)/(v*v);if(t<0||dist(p,b.x+b.vx*t,b.y+b.vy*t)>2.5)return null}
 for(let t=0;t<=2.01;t+=.1){const e=(1-Math.exp(-.4*t))/.4,x=b.x+b.vx*e,y=b.y+b.vy*e;if(dist(p,x,y)<=6.5*t+.6||t>2)return[cl(x,.5,W-.5),cl(y,.5,H-.5),6.5,true]}return null}
function desliza(p,dt){const b=M.b,k=p.tk,o=M.own,d=dist(p,b.x,b.y);if((k.t-=dt)<=0){p.tk=null;return}if(M.pend||M.shot)return;
 {const vv=hyp(p.vx,p.vy);if(vv>2&&d<4.5&&b.z<.6&&(!o||o.s!==p.s)){const f0=Math.atan2(p.vx,p.vy),da=ang(Math.atan2(b.x-p.x,b.y-p.y)-f0);if(Math.abs(da)<CMIRA.cone){const f1=f0+cl(da,-dt*3,dt*3);p.vx=Math.sin(f1)*vv;p.vy=Math.cos(f1)*vv;p.yaw=f1;if(p.act)p.act.face=f1}}}
 if(o&&o.s!==p.s){if(d<(k.tipo==='lado'?1.5:1.3)&&b.z<.5){k.o=o;M.ped=M.prox=null;contact(p)}else if(dist(p,o.x,o.y)<.72){p.tk=null;M.ped=M.prox=null;foul(p,o,true)}}
 else if(!o&&d<1.35&&b.z<.6){p.tk=null;const f=p.act?.face??p.yaw,v=Math.max(7,hyp(p.vx,p.vy));loose(p.s,Math.sin(f)*v,Math.cos(f)*v,.8);M.lastT=p.s;M.tried.add(p);lance('Corta de carrinho',p)}}

// ===== TENSÃO: sobe com o placar contra, as faltas sofridas e as provocações; no alto, o time perde a cabeça =====
const tenso=s=>cl(((M.ten?M.ten[s]:0)-45)/45,0,1);
function tensao(s,v){if(!M||M.dis)return;const T=M.ten||(M.ten=[8,8]);T[s]=cl(T[s]+v,0,100)}
function tensaoPasso(dt){const T=M.ten||(M.ten=[8,8]);M.rel=(M.rel||0)+dt;for(const s of[0,1]){const df=M.sc[1-s]-M.sc[s],base=Math.min(72,8+Math.max(0,df)*13+(M.der?10:0)+(M.half===2&&Math.abs(df)<=1?M.t/HALF*12:0));T[s]+=(base-T[s])*dt*(T[s]>base?.012:.05);
  const n=T[s]>=80?2:T[s]>=60?1:0,A=M.tAv||(M.tAv=[0,0]);if(n>A[s]){A[s]=n;lance(n===2?'Tensão no limite: '+M.sd[s].t.ab:'O clima esquenta: '+M.sd[s].t.ab);say(n===2?`🔥 O ${M.sd[s].t.n} está a ponto de explodir.`:`O ${M.sd[s].t.n} começa a perder a cabeça.`)}}}
const olhaP=(a,b)=>Math.atan2(b.x-a.x,b.y-a.y);
// jogadas maldosas com a bola rolando: só times tensos; o juiz nem sempre vê
function maldade(dt){if(M.dis||M.cena||M.go||M.rit)return;rixa(dt);const h=M.malv;
 if(h){h.t-=dt;if(h.q.off||h.o.off||h.q.act?.k!=='slide'){M.malv=null}else if(dist(h.q,h.o.x,h.o.y)<.95){M.malv=null;dano(h.o,11,'perna');tensao(h.o.s,8);if(M.own===h.o)M.ped=M.prox=null;if(R()<.85)foul(h.q,h.o,true,{grav:.65,nome:'Carrinho desnecessário'});else{if(M.own===h.o)loose(h.q.s,h.q.vx*.5,h.q.vy*.5,.5);tomba(h.o,h.q,'fall',2);say(`Carrinho maldoso de ${h.q.p.n}. O juiz manda seguir!`)}return}else if(h.t<=0)M.malv=null}
 if(M.pend||M.shot||M.malv||M.rixa)return;
 for(const s of[0,1]){const n=tenso(s);if(!n||R()>dt*.045*n)continue;let Q=null,O=null,m=2.6;for(const q of act11(s)){if(q.slot==='G'||q.act||q.cd>0||q.tk||HUM.on&&q===HUM.p||q===M.own)continue;for(const o of act11(1-s)){if(o.slot==='G'||o.act)continue;const d=dist(q,o.x,o.y)-(o.prov>M.rel?1.2:0);if(d<m){m=d;Q=q;O=o}}}if(!Q)continue;maltrata(Q,O,n);return}}
function maltrata(q,o,n,k){const r=R();k=k||(n<.3||r<.4?'empurra':r<.72?'carrinho':r<.88||n<.55?'rixa':'agride');const f=olhaP(q,o);(M.mal=M.mal||{})[k]=(M.mal[k]||0)+1;q.cd=1.4;
 if(k==='carrinho'){go(q,'slide',{face:f});q.yaw=f;q.vx=Math.sin(f)*8.3;q.vy=Math.cos(f)*8.3;q.cd=1.6;M.malv={q,o,t:.6};lance('Carrinho desnecessário',q);return}
 if(k==='rixa'){M.rixa={a:q,b:o,t:3.2,n:0,g:0};lance('Bate-boca em campo',q);say(`${q.p.n} e ${o.p.n} se estranham com a bola rolando.`);tensao(0,5);tensao(1,5);return}
 const dono=M.own===o;if(dono)M.ped=M.prox=null;
 if(k==='agride'){go(q,R()<.6?'soco':'cotov',{face:f,m:1});dano(o,10,'cabeca');tensao(o.s,16);snd('uh');lance('Agressão',q);if(R()<.75){foul(q,o,false,{grav:.95,nome:'Agressão',cor:2,tras:false});return}if(dono)loose(q.s,(R()-.5)*3,(R()-.5)*3,0);tomba(o,q,'qcost',1.5);say(`${q.p.n} agride ${o.p.n} e o juiz não viu! Segue o jogo.`);return}
 go(q,'empurra',{face:f});tensao(o.s,7);lance('Empurrão',q);if(R()<.42){foul(q,o,false,{grav:.4,nome:'Empurrão',tras:false});return}if(dono)loose(q.s,(R()-.5)*3,(R()-.5)*3,0);tomba(o,q,R()<.45?'fall':'stum',2.2);say(`${q.p.n} empurra ${o.p.n} e o juiz manda seguir.`)}
// dois se encaram enquanto os outros seguem jogando
function rixa(dt){const x=M.rixa;if(!x)return;const{a,b}=x;x.t-=dt;if(a.off||b.off||M.own===a||M.own===b||a.les||b.les||a.act&&LOCK[a.act.k]||b.act&&LOCK[b.act.k]){M.rixa=null;return}
 if(dist(a,b.x,b.y)<1.2&&!a.act&&!b.act&&(x.g-=dt)<=0){x.g=.25;x.n++;const[p,q]=R()<.5?[a,b]:[b,a],k=x.n>2&&R()<.5?'empurra':R()<.5?'peitada':'provoca';go(p,k,{face:olhaP(p,q)});go(q,k==='empurra'?'stum':k==='peitada'?'peitada':'reclama',{face:olhaP(q,p)})}
 if(x.t<=0){M.rixa=null;if(M.pend||M.shot)return;const n=Math.max(tenso(0),tenso(1));if(n>.5&&!M.brigou&&R()<.5)foul(a,b,false,{grav:.5,nome:'Confusão',cor:1,briga:1,tras:false});else if(R()<.5){say('O juiz para o jogo e chama os dois.');foul(a,b,false,{grav:.3,nome:'Bate-boca',cor:1,dois:1,tras:false})}else{say('Os companheiros separam e o jogo segue.');a.cd=b.cd=.4}}}
const ehRixa=p=>M.rixa&&(M.rixa.a===p?M.rixa.b:M.rixa.b===p?M.rixa.a:null);
// barras de tensão embaixo do placar
const barTen=()=>{const T=M.ten||[8,8],c=v=>v>=80?'#ff3b2f':v>=60?'#ff9a2e':v>=40?'#ffd84a':'#6be36b',i=s=>`<s title="Tensão ${Math.round(T[s])}%"><u style="width:${Math.round(T[s])}%;background:${c(T[s])}"></u></s>`;return`<div class="ten">${i(0)}<small>TENSÃO</small>${i(1)}</div>`};
