// ===== POSIÇÕES: como cada função joga, com e sem a bola =====
// ---- GOLEIRO: toda bola que vai para o gol é dele, seja chute, passe, desvio ou bola solta ----
// caminho da bola nos próximos segundos, com a mesma física do jogo
function caminho(T=2.8){const B=M.b,q=M.b={...B},L=[];for(let t=.04;t<=T;t+=.04){physics(.04);L.push({x:q.x,y:q.y,z:q.z,t});if(q.x<0||q.x>W||q.y<0||q.y>H)break}M.b=B;return L}
// onde ele fica esperando: na linha entre a bola e o meio do gol, para fechar o ângulo
function anguloGol(s,tx){const b=M.b,g=px(s,0),pr=Math.abs(tx-g),dx=Math.max(Math.abs(b.x-g),pr+1);return 34+cl((b.y-34)*pr/dx,-3,3)}
// devolve para onde ir, ou null quando a bola solta não é assunto dele
function goleiroLivre(p,s){const b=M.b,D=dir(s),g=px(s,0);if(M.own||M.pend||M.shot||M.wait>0||prog(s,b.x)>.45)return null;
 if(p.peg){if(M.t<p.peg.t+.06)return[p.x,p.y,1];p.peg=null}
 if(p.act&&LOCK[p.act.k]||p.cd>0)return null;
 const rea=cl(.17-(ha(p,'ref')-76)*.004,.08,.26);if((M.ft||0)<rea)return null;
 const L=caminho(),f=L[L.length-1],perigo=f&&(f.x-g)*D<=0&&Math.abs(f.y-34)<3.85&&f.z<2.55,V=5.4+(atr(p,'vel')-60)*.02,chega=q=>Math.max(0,dist(p,q.x,q.y)-.5)/V+.1,meu=q=>(q.x-g)*D>.3&&area(s,q.x,q.y)&&q.z<2.15;
 let a=null,m=99;if(perigo){for(const q of L){if(!meu(q)||chega(q)>q.t)continue;const d=dist(p,q.x,q.y)+(q.z>.5&&q.z<1.7?0:.15);if(d<m){m=d;a=q}}
  if(!a)for(const q of L){if(!meu(q))continue;const d=dist(p,q.x,q.y)-q.t*7;if(d<m){m=d;a=q}}}
 else if(M.lastS!==s){ // v28: corrida de tempo (como o helios): vai na bola quando chega junto ou antes do atacante; fora da área só ganhando com folga (líbero)
  const op=act11(1-s),mg=.18+(ha(p,'sai')-76)*.006,lib=q=>(q.x-g)*D>.3&&prog(s,q.x)<.25&&Math.abs(q.y-34)<24&&q.z<1.2;
  for(const q of L){const dentro=meu(q);if(!dentro&&!lib(q)||q.z>1.9||chega(q)>q.t+.5&&hyp(b.vx,b.vy)>1.5)continue;let e=9;for(const o of op)e=Math.min(e,(dist(o,q.x,q.y)-.7)/7.4);const ck=chega(q);if(ck>q.t&&hyp(b.vx,b.vy)>1.5)continue;if(dentro?ck<e+mg:ck<e-.3){a=q;break}}}
 if(!a)return null;p.saiu=M.t;
 const d=dist(p,a.x,a.y),lado=Math.abs(a.y-p.y),fc=Math.atan2(b.x-a.x,b.y-a.y);
 // bola ao alcance do corpo: pega em pé ou agachado. Só voa quando não dá tempo de chegar andando
 if(a.t<=.17&&d<1.35){toque(p,a.z<.6?'agacha':'catch',a.t,a.x,a.y,a.z,fc);p.peg={t:M.t+a.t}}
 else if(a.t<=.37&&d>1.35+(a.t-.1)*4){toque(p,'dive',a.t,a.x,a.y,a.z,Math.atan2(D,0));const k=p.act,l=Math.sign(a.y-p.y)||1;k.hi=a.z>1;k.side=Math.sign(-Math.sin(k.face)*l)||1;k.ry=lado>1.1?a.y-l*1.1:p.y;k.rx=a.x-D*.2;p.peg={t:M.t+a.t,voo:1}}
 return[a.x,a.y,7.4]}
// v28: abafa nos pés do atacante no 1x1: perto da bola e toque longo (ou no tempo certo), mergulha nela
function abafa(k,a,dt){const b=M.b,d=dist(k,b.x,b.y);if(k.act||k.cd>0||d>2.3||M.pend)return;const solto=dist(a,b.x,b.y)>.75;if(!solto&&R()>dt*(d<1.5?2.2:.8))return;
 const f=Math.atan2(b.x-k.x,b.y-k.y);go(k,'fish',{face:f});k.yaw=f;k.vx=Math.sin(f)*7;k.vy=Math.cos(f)*7;k.cd=1.2;const pr=cl(.5+(ha(k,'sai')-atr(a,'dri'))*.012+(solto?.2:0),.2,.88),r=R();
 if(r<pr){M.own=null;give(k);k.hold=true;M.think=1;lance('Goleiro abafa',k);say(`${k.p.n} sai nos pés de ${a.p.n} e abafa!`);tropeca(a,5.5,k)}else if(r<pr+.07&&area(k.s,a.x,a.y)){foul(k,a,true,{grav:.2})}else{lance('Goleiro sai e leva o drible',k);a.vx*=1.1;a.vy*=1.1}}
// instante em que a mão encontra a bola fora de um chute
function pegaBola(){for(const s of[0,1]){const k=keeper(s),g=k.peg;if(!g||k.off||M.t<g.t-.021)continue;k.peg=null;if(M.own||M.pend||M.shot)continue;const b=M.b,d=dist(k,b.x,b.y),v=hyp(b.vx,b.vy),mf=(ha(k,'mao')-76)*.004;if(d>(g.voo?1.25+(ha(k,'ela')-76)*.012+R()*.4:1.2)||b.z>2.5)continue;
  M.lastT=s;M.dv=k;M.hi=false;
  if(g.voo?v>15||R()<.35-mf*2:R()<cl((v-20)*.012-mf,.004,.1)){k.cd=.9;nota(k,.15);const l=b.y>34?1:-1;say(`${k.p.n} ${g.voo?'voa e espalma':'não segura'} a bola.`);loose(1-s,dir(s)*(3+R()*4),l*(6+R()*5),1+R()*2.5);M.lastT=s;return true}
  if(M.offs&&M.lastS!==s)M.offs=false;if(M.lastS!==s)st(s,'int');if(R()<.5)say(`${k.p.n} ${g.voo?'se estica e fica com a bola':'se posiciona e encaixa a bola'}.`);give(k);k.hold=true;M.think=g.voo?1.9:1.3;return true}return false}

// ---- JOGADORES DE LINHA: lugar e gosto de cada função (números treinados por src/treino-pos.cjs) ----
const PAPEL={volT:.15,volY:.35,alaD:.45,zagC:.045,armF:.08,pontaY:.12,pivoY:.2,conE:.52,chuA:1.1,chuD:1,driP:.035,driD:-.035,enfA:.028,segV:.01};
const papel=s=>{const q=M.sd[s].pap;return q===undefined?PAPEL:q};
// onde fica livre: compara três faixas e escolhe a mais longe dos marcadores
function vao(s,x,ys){let b=ys[0],m=-9;ys.forEach((y,i)=>{const f=Math.min(free(x,y,s),9)-i*.6;if(f>m){m=f;b=y}});return b}
function posto(p,s,has,bp,line,ow,dl,tx,ty,sp){const K=papel(s);if(!K||p.slot==='G'||p.prs===M.t||p.cob===M.t||M.run&&M.run.p===p)return[tx,ty,sp];const b=M.b,f=p.fn,lat=p.by<.5?-1:1,bl=b.y<34?-1:1,aberta=Math.abs(b.y-34)>13;
 if(has){if(ow&&p.slot==='M'&&apoio(s,ow).includes(p))return[tx,ty,sp];
  // cruzamento à vista: cada um ataca um lugar da área
  if(bp>.76&&aberta&&(p.slot==='A'||f==='inf'||f==='arm')){const mx=Math.max(line-.004,bp-.01);
   if(f==='arm')return[px(s,.82),34+bl*3,7];if(f==='pivo')return[px(s,Math.min(mx,.9)),34-bl*1,7.4];if(f==='inf')return[px(s,Math.min(mx,.87)),34+bl*5,7.4];
   if(f==='ponta'&&lat===bl)return[tx,ty,sp];return lat===bl?[px(s,Math.min(mx,.945)),34+bl*3.5,7.6]:[px(s,Math.min(mx,.93)),34-bl*6,7.4]}
  if(p.slot==='D'){const far=act11(1-s).reduce((m,q)=>q.slot==='G'?m:Math.min(m,prog(s,q.x)),1);
   if(f!=='ala'||lat!==bl){ // zagueiro e lateral do lado oposto: ninguém fica sozinho atrás deles
    const u=Math.min(prog(s,tx),Math.max(.1,far-K.zagC));tx=px(s,u);if(f==='ala')ty+=(34+lat*12-ty)*K.alaD}}
  else if(f==='vol'){tx=px(s,cl(bp-K.volT,.14,.62));ty=34+(b.y-34)*K.volY;sp=Math.max(sp,6.2)}
  else if(f==='arm'){const u=cl(Math.min(bp+K.armF,line-.05),.3,.8);tx=px(s,u);ty=vao(s,tx,[b.y*.5+17,b.y*.6+(34-bl*9)*.4,34+bl*12])}
  else if(f==='ponta'&&bp>.3){const c=H*K.pontaY;ty=lat<0?c:H-c}
  else if(f==='pivo'&&bp>.35)ty=34+(ty-34)*K.pivoY;
  return[tx,ty,sp]}
 // sem a bola
 if(f==='vol'&&p.ds==='M'){tx=px(s,cl(Math.min(dl+.085,bp-.05),.09,.5));ty=34+(b.y-34)*.5}
 else if(f==='pivo'&&bp<.45){tx=px(s,Math.max(prog(s,tx),K.conE-.06));ty=34+(b.y-34)*.25}
 else if(f==='ponta'&&bp<.5){ty=34+lat*21}
 return[tx,ty,sp]}
// gosto de cada função com a bola no pé: chutar, driblar, enfiar ou tocar seguro
const gostoChute=o=>{const K=papel(o.s);return!K?1:o.slot==='A'?K.chuA:o.slot==='D'||o.fn==='vol'?K.chuD:1},gostoDrible=o=>{const K=papel(o.s);return!K?0:o.fn==='ponta'?K.driP:o.slot==='D'&&o.fn!=='ala'||o.fn==='vol'?K.driD:0},gostoPasse=(o,sp,P,l)=>{const K=papel(o.s);return!K?0:o.fn==='arm'&&sp?K.enfA:(o.fn==='vol'||o.fn==='fica')&&P>.8&&l<20?K.segV:0};
