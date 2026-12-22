// ===== CONTATO: corpos sólidos, desvio de rota, divididas no chão e no alto e a rara trombada fora do lance =====
const DV=()=>M.divs||(M.divs={ch:0,al:0,qc:0,qa:0,tr:0}),CHAO={fall:1,queda:1,slide:1,fish:1,dive:1,bike:1};
// quem está com o gesto marcado (cabeceio, chute, defesa) não é empurrado até tocar na bola
const firme=p=>{const a=p.act;return a&&a.rx!=null&&a.t<a.ct||M.pend&&M.pend.dr&&(M.pend.o===p||M.pend.dr.f===p)||M.pend&&M.pend.o===p&&(M.pend.k||M.pend.air)};
function solido(){const A=[...act11(0),...act11(1)],n=A.length;for(let v=0;v<3;v++)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=A[i],b=A[j];if(M.cab&&(M.cab.p===a||M.cab.q===a)&&(M.cab.p===b||M.cab.q===b))continue;let dx=b.x-a.x,dy=b.y-a.y;if(dx>.8||dx<-.8||dy>.8||dy<-.8)continue;const fa=firme(a),fb=firme(b),m=fa&&fb?.5:CHAO[a.act?.k]||CHAO[b.act?.k]?.66:fa||fb?.62:.74;let d=hyp(dx,dy);if(d>=m)continue;if(d<.01){dx=Math.sin(i*2.4+j);dy=Math.cos(i*2.4+j);d=1}
  dx/=d;dy/=d;const e=m-(d===1&&hyp(b.x-a.x,b.y-a.y)<.01?0:d),pa=fa?(fb?.5:0):fb?1:a===M.own?.25:b===M.own?.75:CHAO[a.act?.k]?.2:CHAO[b.act?.k]?.8:.5;a.x-=dx*e*pa;a.y-=dy*e*pa;b.x+=dx*e*(1-pa);b.y+=dy*e*(1-pa);
  if(!v){const r=(b.vx-a.vx)*dx+(b.vy-a.vy)*dy;if(r<0){if(r<-4.6&&choqueFrente(a,b,-r))continue;if(r<-2.6&&!(M.wait>0))for(const q of[a,b])if(!(q.ux>M.t&&q.ux<M.t+2)){q.ux=M.t+1.2;dano(q,Math.min(4,-r*.45),R()<.6?'tronco':'braco')}a.vx+=dx*r*pa;a.vy+=dy*r*pa;b.vx-=dx*r*(1-pa);b.vy-=dy*r*(1-pa)}}}}
// enxerga o choque antes e contorna: muda o destino para o lado livre
function contorna(p,tx,ty,A){const v=hyp(p.vx,p.vy);if(v<1.2||p.act)return[tx,ty];const naB=hyp(tx-M.b.x,ty-M.b.y)<1.3;for(const q of A){if(q===p||naB&&(q===M.own||dist(q,M.b.x,M.b.y)<1.6))continue;const dx=q.x-p.x,dy=q.y-p.y;if(dx>6||dx<-6||dy>6||dy<-6)continue;const rx=q.vx-p.vx,ry=q.vy-p.vy,w=rx*rx+ry*ry;if(w<.5)continue;const t=-(dx*rx+dy*ry)/w;if(t<=0||t>1.1)continue;const mx=dx+rx*t,my=dy+ry*t,m=hyp(mx,my);if(m>1.05)continue;const c=p.vx*my-p.vy*mx,s=m<.08?(p.i+p.s)%2?1:-1:c>0?-1:1,f=(1.05-m)*(1.3-t)*2.6;tx+=-p.vy/v*s*f;ty+=p.vx/v*s*f}return[tx,ty]}
const tomba=(p,de,k,f=2.4)=>{const a=Math.atan2(p.x-de.x,p.y-de.y);p.vx=p.vx*.4+Math.sin(a)*f;p.vy=p.vy*.4+Math.cos(a)*f;p.tk=null;p.lockYaw=false;go(p,k,{m:ang(a-(p.yaw||0))>0?-1:1});p.cd=k==='stum'?.6:1.5};
// trombada longe da bola: sorteada para cerca de 1 em cada 20 jogos
function trombada(dt){if(M.trp===undefined)M.trp=(M.vit||R()<.05)&&!M.dis?{h:R()<.5?1:2,t:R()*HALF*.8}:null;const c=M.trp;if(!c)return;if(!c.a){if(M.half<c.h||M.half===c.h&&M.t<c.t)return;let m=5;for(const p of act11(0))if(p.slot!=='G'&&!p.act&&p!==M.tgt&&dist(p,M.b.x,M.b.y)>13)for(const q of act11(1))if(q.slot!=='G'&&!q.act&&q!==M.tgt){const d=dist(p,q.x,q.y);if(d<m&&hyp(p.vx,p.vy)+hyp(q.vx,q.vy)>3){m=d;c.a=p;c.b=q}}c.e=0;return}
 c.e+=dt;const{a,b}=c;if(a.act||b.act||c.e>1.6||M.own===a||M.own===b){c.a=c.b=null;return}if(dist(a,b.x,b.y)<.95){DV().tr++;tomba(a,b,'fall',1.7);tomba(b,a,'queda',1.7);dano(a,12);dano(b,12);lance('Trombada fora do lance',a);snd('toque');say(`${a.p.n} e ${b.p.n} não se veem, trombam longe da bola e caem.`);M.trp=null}}
// ===== CONTATOS DO FUTEBOL DE VERDADE =====
// choque de frente em velocidade: os dois caem, cada um de um jeito (o mais forte às vezes só tropeça)
const QUEDAS=['fall','queda','qcost','qsent','qfrente','rola'];
const forcaC=p=>eff(p.p,p.slot)+hab(p.p,'imp')*.6+(p.p.id%7);
function choqueFrente(a,b,v){if(M.wait>0||M.cena||a.slot==='G'||b.slot==='G'||a.act||b.act||(a.ux>M.t)||(b.ux>M.t))return false;
 const ab=[b.x-a.x,b.y-a.y],l=hyp(ab[0],ab[1])||1,va=(a.vx*ab[0]+a.vy*ab[1])/l,vb=-(b.vx*ab[0]+b.vy*ab[1])/l;if(va<1.6||vb<1.6||R()>cl((v-4.6)*.24,0,.8))return false;
 const forte=forcaC(a)>=forcaC(b)?a:b,fraco=forte===a?b:a,k1=pick(QUEDAS);let k2=pick(QUEDAS);while(k2===k1)k2=pick(QUEDAS);
 const so=R()<.45;tomba(fraco,forte,k1,1.2+v*.28);tomba(forte,fraco,so?'stum':k2,so?1:1+v*.22);for(const q of[a,b]){q.ux=M.t+3;const l0=q.les;dano(q,so&&q===forte?2:4+v*.8,R()<.5?'tronco':'cabeca');if(R()<.5){if(!q.les)q.les={z:'cabeca',f:true,t:1.6};q.cd=9}else q.les=l0}/* v28: cada um tem 50% de sair machucado */
 if(M.own===a||M.own===b){const o=M.own;loose(1-o.s,(R()-.5)*6,(R()-.5)*6,R()*1.5)}
 const n=DV();n.qc++;lance('Choque de frente',fraco);snd('toque');say(pick([`${a.p.n} e ${b.p.n} se chocam de frente e vão ao chão!`,`Pancada! ${fraco.p.n} leva a pior no choque com ${forte.p.n}.`,`Os dois vinham com tudo: ${a.p.n} e ${b.p.n} trombam no meio do campo.`]));return true}
// disputas leves perto da bola: ombro a ombro, empurrão e puxão de camisa
function contatos(dt){if(M.wait>0||M.cena||M.go||M.rit)return;const b=M.b;
 for(const p of act11(0))for(const q of act11(1)){if(p.slot==='G'||q.slot==='G'||p.act||q.act)continue;const d=dist(p,q.x,q.y);if(d>1.3||d<.4)continue;
  const perto=M.own===p||M.own===q||(!M.own&&dist(p,b.x,b.y)<4&&dist(q,b.x,b.y)<4);if(!perto||p.ctt&&p.ctt.t>M.t||q.ctt&&q.ctt.t>M.t)continue;if(R()>dt*.55)continue;
  const vp=hyp(p.vx,p.vy),vq=hyp(q.vx,q.vy),par=vp>2.6&&vq>2.6&&(p.vx*q.vx+p.vy*q.vy)/(vp*vq)>.6;
  const dono=M.own===p?p:M.own===q?q:null,mar=dono?(dono===p?q:p):null;
  if(par){const f=forcaC(p)+R()*8>=forcaC(q)+R()*8?p:q,o=f===p?q:p,nx=(o.x-f.x)/d,ny=(o.y-f.y)/d;o.vx+=nx*1.7;o.vy+=ny*1.7;f.vx-=nx*.4;f.vy-=ny*.4;
   const lado=Math.sign((o.x-f.x)*Math.cos(f.yaw||0)-(o.y-f.y)*Math.sin(f.yaw||0))||1;f.ctt={k:'ombro',t:M.t+.5,lado};o.ctt={k:'ombro',t:M.t+.5,lado:-lado};
   if(o===M.own&&R()<.3+cl((forcaC(f)-forcaC(o))*.01,-.1,.15)){st(f.s,'des');lance('Ombrada tira a bola',f);say(`${f.p.n} ganha no corpo de ${o.p.n}.`);o.cd=.7;tropeca(o,hyp(f.vx-o.vx,f.vy-o.vy)*.6+(forcaC(f)-forcaC(o))*.05+2.5,f);const bb=M.b;M.own=null;loose(f.s,(f.vx+o.vx)*.5+nx*1.5,(f.vy+o.vy)*.5+ny*1.5,0);return}else if(o===M.own&&R()<.3){const bb=M.b;bb.vx+=nx*2;bb.vy+=ny*2}lance('Ombro a ombro',f);if(R()<.25)say(`${f.p.n} encosta o ombro em ${o.p.n} na corrida.`);return}
  if(dono&&porTras(mar,dono)&&R()<.55){mar.ctt={k:'puxa',t:M.t+.7};dono.ctt={k:'puxado',t:M.t+.7};dono.vx*=.55;dono.vy*=.55;lance('Puxão de camisa',mar);
   if(R()<.32){say(`${mar.p.n} puxa a camisa de ${dono.p.n}. Falta!`);foul(mar,dono,false)}else if(R()<.4)say(`${mar.p.n} segura ${dono.p.n} pela camisa.`);return}
  const em=dono?mar:R()<.5?p:q,vi=dono||(em===p?q:p),nx=(vi.x-em.x)/d,ny=(vi.y-em.y)/d;vi.vx+=nx*2.1;vi.vy+=ny*2.1;em.ctt={k:'empurra',t:M.t+.45};vi.ctt={k:'empurrado',t:M.t+.45};lance('Empurrão',em);
  if(R()<.22&&!vi.act)go(vi,'stum');if(R()<.12){say(`Empurrão de ${em.p.n} em ${vi.p.n}. O juiz marca.`);foul(em,vi,false)}else if(R()<.3)say(`${em.p.n} dá um empurrãozinho em ${vi.p.n}.`);return}}
