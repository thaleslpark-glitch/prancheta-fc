// ===== CÉREBRO: cada jogador compara chute, passe, profundidade, drible e cruzamento =====
const SHK=2.3;
// quanto vale ter a bola neste ponto (perto do gol e de frente vale muito mais)
const val=(s,x,y)=>{const g=prog(s,x),d=toGoal(s,x,y);return .015+.09*g*g+.5*Math.exp(-d/9)*(1-Math.abs(y-34)/60)};
// chance de a bola passar sem ser cortada: compara o tempo da bola com o de cada marcador
function lane(s,x0,y0,x1,y1,v=14,hi=0){const dx=x1-x0,dy=y1-y0,L=hyp(dx,dy)||1;let m=-9;for(const q of act11(1-s)){const u=cl(((q.x-x0)*dx+(q.y-y0)*dy)/(L*L),hi?.88:.08,1),d=hyp(x0+dx*u-q.x,y0+dy*u-q.y);m=Math.max(m,u*L/v-Math.max(0,d-1.1)/6.6-.22)}return 1/(1+Math.exp(m*5+.3))}
function xgOf(o,kind='chute'){const s=o.s,b=M.b,dg=toGoal(s,b.x,b.y),k=keeper(1-s),gk=gkN(k,kind,dg),at=(kind==='penalti'?atr(o,'fin')*.3+ha(o,'fri')*.4+ha(o,'par')*.3:kind==='falta'?ha(o,'par'):atr(o,kind==='cabeca'||kind==='peixinho'?'cab':'fin')+hab(o.p,'fri')*.15)+2;
 const fz=HUM.on&&o.s===HUM.s&&kind==='chute'?1-iaAjuste().fecha*.35:1;
 return kind==='penalti'?cl(.77+(at-gk)*.008,.55,.9):kind==='falta'?cl(.09+(at-gk)*.005,.03,.2):cl((1*Math.exp(-dg/13)-.012)*KIND[kind][0]*(1-Math.abs(b.y-34)/52)*(1+(at-gk)*.012)*(free(o.x,o.y,s)<2?.75:1.15)*fz*(M.sd[s].sty==='alas'&&M.alvoC===o&&kind!=='chute'?1.8:1),.015,.6)}
function opts(o,opt){const s=o.s,sd=M.sd[s],ln=offLine(s),b=M.b,D=dir(s),L=[],op=act11(1-s),pa=atr(o,'pas'),g0=prog(s,o.x),fech=op.filter(z=>dist(z,b.x,b.y)<12).length>=3;
 for(const q of act11(s)){if(q===o||(q.slot==='G'&&(o.slot!=='D'||g0>.35)))continue;const d=dist(q,o.x,o.y);if(d<3.5||d>60)continue;const of=!opt.free&&prog(s,q.x)>ln+.006;
  const add=(x,y,hi,sp)=>{x=cl(x,1.5,W-1.5);y=cl(y,1.5,H-1.5);const l=hyp(x-b.x,y-b.y);let P=lane(s,b.x,b.y,x,y,hi?13:14,hi);
   if(sp){const a=hyp(q.x-x,q.y-y)/7.4;let e=9;for(const z of op)e=Math.min(e,(dist(z,x,y)-.8)/(z.slot==='G'?6:6.8));P*=cl(.55+(e-a)*.9,0,1)}
   if(of)P*=R()<.1?.9:.05;P*=cl(1.06-l*.006-(hi?.1:0)-(92-pa)*.004,.2,1);
   const gain=prog(s,x)-g0,bon=gain*(.2+.03*sd.tac)+(({toque:l<15?.007:-.004,longo:hi?.014:0,alas:Math.abs(y-34)>19?.01:0,contra:gain>.06?.012:0,meio:l<16&&Math.abs(y-34)<16&&gain>0?.01:0})[sd.sty]||0)+(M.tr>0&&gain>.08?.015:0)+(M.run&&M.run.p===q?.045:0)+(M.ast===q&&!(M.run&&M.run.p===q)?-.012:0)+(q.slot==='D'&&Math.abs(y-34)>22&&gain>.04&&prog(s,x)>.6?.018:0)+(P>.68&&g0>.3&&g0<.8&&Math.abs(y-34)>15&&Math.abs(b.y-34)<14?(sd.sty==='alas'?.03:sd.sty==='meio'?0:.014):0)+(sd.sty==='alas'&&P>.6&&Math.abs(y-34)>15&&gain>-.02&&g0>.15?.02+(prog(s,x)>.5?.025:0):0)+(sd.sty==='meio'&&Math.abs(y-34)<15&&l<20&&P>.6&&gain>-.01?.012:0)+(P>.72&&fech&&(y-34)*(b.y-34)<0&&Math.abs(y-b.y)>22&&Math.abs(y-34)>12?.02:0)+(q.fn==='arm'?.008:0)+(q.fn==='pivo'&&!sp?.008:0)+(Math.abs(px(s,1)-x)<16.5&&Math.abs(y-34)<18?.045:0)+gostoPasse(o,sp,P,l);
   L.push({q,d:l,of,x,y,hi,sp,P,v:P*val(s,x,y)*(1+Math.min(free(x,y,s),8)*.05)-(1-P)*(.05+val(1-s,x,y)*.55)+bon+R()*.014})};
  const T=d/(13.5+d*.22),Th=.75+d*.034;if(!opt.hi)add(q.x+q.vx*T,q.y+q.vy*T,0,0);if(d>17||opt.hi)add(q.x+q.vx*Th*.85,q.y+q.vy*Th*.85,1,0);
  if(q.slot!=='D'&&!opt.free&&prog(s,q.x)>g0-.03&&g0>.3){const z=7+R()*6;add(q.x+D*z,q.y+(34-q.y)*(g0>.6?.28:.1),0,1);if(d>15)add(q.x+D*(z+3),q.y+(34-q.y)*.15,1,1)}}
 return L.sort((a,c)=>c.v-a.v)}
function pass(o,cross,opt={}){const s=o.s,sd=M.sd[s],ln=offLine(s);let c=opt.c;
 if(cross){const q=act11(s).filter(q=>q!==o&&q.slot!=='G').map(q=>({q,v:(inBox(s,q.x,q.y)?16:-6)+prog(s,q.x)*12+Math.min(free(q.x,q.y,s),6)*1.4+atr(q,'cab')*.12-(!opt.free&&prog(s,q.x)>ln+.006&&R()>.2?26:0)+R()*6})).sort((a,b)=>b.v-a.v)[0].q;c={q,d:dist(q,o.x,o.y),hi:1,of:!opt.free&&prog(s,q.x)>ln+.006};
  // v28: o cruzamento vai para um ponto da área (entre a marca do pênalti e a pequena área), e quem ataca a bola corre para lá
  if(!opt.c){const gx=px(s,1),pp=M.sd[s].sty==='alas'&&R()<.6,X0=gx-dir(s)*(pp?6+R()*3:9+R()*4),Y0=pp?34+(o.y<34?-1:1)*(1.5+R()*2.5):34+(o.y<34?1:-1)*(R()*7-2),q2=act11(s).filter(p=>p!==o&&p.slot!=='G'&&p.slot!=='D'&&!(HUM.on&&p===HUM.p)&&!(prog(s,p.x)>ln+.006&&!opt.free)).map(p=>({p,v:-dist(p,X0,Y0)+atr(p,'cab')*.08+R()*3})).sort((a,b)=>b.v-a.v)[0];
   // o ponto fica no caminho do atacante até a área, só até onde ele chega enquanto a bola voa
   if(q2){const p=q2.p,dd=dist(p,X0,Y0),T=.62+dist(o,X0,Y0)*.034,k=dd>0?Math.min(1,T*6.2/dd):1,X=p.x+(X0-p.x)*k,Y=p.y+(Y0-p.y)*k;if(inBox(s,X,Y)){c.q=p;c.x=X;c.y=Y;c.of=false;c.d=dist(o,X,Y)}}}}
 if(!c)c=opts(o,opt)[0];if(!c){const q=closest(s,o.x,o.y).filter(q=>q!==o)[0];c={q,d:dist(q,o.x,o.y),x:q.x,y:q.y,hi:1}}
 const er=(97-(o.slot==='G'?ha(o,'rep')-6:cross?atr(o,'cru'):atr(o,'pas')))*.03*(M.rain?1.2:1)*(M.sd[1-s].press===2?({toque:1.25,longo:.85})[sd.sty]||1:1);
 // quem arranca no limite da linha às vezes sai um passo antes
 if(!opt.free&&!cross&&c.q.slot==='A'&&prog(s,c.q.x)>Math.max(.58,ln-.03)&&prog(s,c.q.x)>prog(s,o.x)+.04&&R()<.16)c.of=true;
 M.ast=o;const X=c.x??c.q.x,Y=c.y??c.q.y,dv=Math.abs(ang(Math.atan2(X-M.b.x,Y-M.b.y)-(o.yaw||0))),tp=o.slot==='G'&&o.punt===2?'mao':o.slot==='G'&&o.punt?'punt':cross||c.hi?'longo':dv>2.1&&calcOk(o,c,s)&&R()<(HUM.on&&o===HUM.p?0:.35)?'calc':atr(o,'dri')>80&&R()<.12?'trivela':c.d>22?'peito':'chapa';o.punt=0;if(tp==='calc'&&prog(s,o.x)>.6&&R()<.4)say(`${o.p.n} toca de calcanhar.`);bate(o,tp,tp==='calc'?c.q.x:X,tp==='calc'?c.q.y:Y,()=>{if(tp==='chapa'&&atr(o,'dri')>70&&c.d<22&&R()<(novo1('Passe sem olhar')?.6:.1)){o.nl=performance.now()+650;lance('Passe sem olhar',o);if(R()<.5)say(`${o.p.n} toca olhando para o outro lado.`)}const tb=M.run&&M.run.p===c.q&&M.ast0===c.q;if(tb){st(s,'tab');lance('Tabela',c.q);if(R()<.4)say(`Tabela entre ${c.q.p.n} e ${o.p.n}!`)}else if(tp==='calc')lance('Passe de calcanhar',o);else if(tp==='trivela')lance('Passe de trivela',o);M.ast0=o;release(o);M.offs=c.of;M.tgt=c.q;M.pp=s;st(s,'pas');M.cross=!!cross;M.alvoC=cross?c.q:null;
  if(cross){const T=.62+c.d*.034;fly(cl((c.x??c.q.x+c.q.vx*T*.35)+(R()-.5)*er*2.2,.5,W-.5),cl((c.y??c.q.y+c.q.vy*T*.35)+(R()-.5)*er*2.2,.5,H-.5),T,1.75);M.b.sw=0}
  else{const x=cl(c.x+(R()-.5)*er*(c.hi?2.2:1),.5,W-.5),y=cl(c.y+(R()-.5)*er*(c.hi?2.2:1),.5,H-.5);if(c.hi)fly(x,y,.75+c.d*.034,c.sp?.1:R()<.7?.75+R()*.6:.1);else roll(x,y);
   if(c.sp&&prog(s,c.x)>.7&&R()<.35)say(`${o.p.n} enfia a bola para ${c.q.p.n}.`);
   // tabela: quem toca curto já sai para receber na frente
   if(o.slot!=='G'&&c.d<17&&prog(s,o.x)>(sd.sty==='meio'?.3:.38)&&R()<(o.slot==='D'?.25:sd.sty==='meio'?.9:.62))M.run={p:o,t:2.1,y:cl(o.y+(34-o.y)*.15+(R()-.5)*8,3,H-3)};
   /* v28: saída de bola com tabela: no próprio campo, quem toca curto sob marcação já dá o passo à frente para receber de volta */
   else if(o.slot!=='G'&&c.d<14&&prog(s,o.x)<=.38&&free(o.x,o.y,s)<5.5&&R()<(o.slot==='D'?.3:.55)+(sd.sty==='toque'||sd.sty==='meio'?.2:0)){M.run={p:o,t:1.8,y:cl(o.y+(R()-.5)*7,3,H-3)};if(R()<.25)say(`${o.p.n} toca e já pede de volta.`)}}})}
function decide(o){if(M.lanca&&M.lanca.de===o){const L=M.lanca,ru=L.para;M.lanca=null;if(M.t<L.ate&&!ru.off){const D=dir(o.s),tx=cl(ru.x+D*9,3,W-3);return pass(o,false,{c:{q:ru,x:tx,y:ru.y,d:dist(ru,o.x,o.y),hi:true,sp:true}})}}const s=o.s,D=dir(s),dg=toGoal(s,o.x,o.y),pg=prog(s,o.x),wide=Math.abs(o.y-34),fr=free(o.x,o.y,s);if(o.slot==='G'&&M.sai===s&&(o.esp||0)<4&&act11(1-s).some(q=>q.slot!=='G'&&area(s,q.x,q.y))){o.esp=(o.esp||0)+.25;M.think=.25;return}const mao=o.hold;o.hold=false;
 if(o.slot==='G'){const hi=R()<(M.sd[s].sty==='toque'?.2:.4);if(mao)o.punt=hi?1:2;else M.b.z=0;return pass(o,false,{hi})}
 if(fr>4.6&&pg>.22&&pg<.75&&atr(o,'dri')>70&&R()<(novo1('Embaixadinhas')||novo1('Volta ao mundo')?.5:.05))return embaixada(o);if(fr<2.6&&(o.y<5||o.y>H-5||pg>.9)&&R()<(novo1('Cava o lateral')||novo1('Cava o escanteio')?.8:.3)&&ganhaBola(o))return;
 const c=opts(o,{})[0],nx=o.x+D*5,ny=o.y+(34-o.y)*(M.sd[s].sty==='meio'&&pg>.55?.18:wide>11&&pg>.5&&pg<.86&&o.slot!=='D'?0:.12),ah=free(nx,ny,s),Pd=cl(.3+ah*.11+(atr(o,'dri')-78)*.009,.08,.97),dv=Pd*val(s,nx,ny)-(1-Pd)*.05+gostoDrible(o)+(Math.abs(px(s,1)-nx)<16.5&&Math.abs(ny-34)<18&&Math.abs(px(s,1)-o.x)>=16.5?Pd*.06:0)+(wide>11&&pg>.5&&pg<.86&&o.slot!=='D'&&M.sd[s].sty!=='meio'?Pd*(M.sd[s].sty==='alas'?.06:.035):0)+(M.sd[s].sty==='meio'&&pg>.55&&wide<16?Pd*.03:0)+(pg<.42&&fr<2.6&&fr>.9&&atr(o,'dri')>72&&o.slot!=='D'?Pd*.05:0)/* v28: na saída, o habilidoso pressionado por um só tenta passar no drible */,best=Math.max(c?c.v:0,dv);
 if(M.sd[s].sty==='alas'&&pg>.58&&wide>9&&!(dg<21&&fr>2.8)&&R()<.55)return pass(o,true); // v28: o alas cruza mais
if(!(dg<21&&fr>2.8)&&(M.sd[s].sty!=='meio'||R()<.35)&&(pg>.74&&wide>10||pg>(M.sd[s].sty==='alas'?.56:.62)&&wide>9.5&&act11(s).some(q=>q!==o&&q.slot!=='D'&&prog(s,q.x)>.76&&Math.abs(q.y-34)<20))&&R()<(M.sd[s].sty==='alas'?.92:.8))return pass(o,true);
 if(dg<33&&wide<22){const x=xgOf(o);if(x*SHK*gostoChute(o)*(o.obj==='chute'?1.3:o.obj==='toque curto'||o.obj==='segurar a bola'?.8:1)*(.75+R()*.6)*(Math.abs(px(s,1)-o.x)>16.5||wide>20.2?(o.obj==='chute'?.9:fr>5?1.05:.62):1.7)>best){tiro(o);return}}
 if(pg<.2&&fr<2.6&&(!c||c.P<.62)){say(`${o.p.n} afasta o perigo.`);M.think=9;const X=cl(o.x+D*(30+R()*14),2,W-2),Y=cl(o.y+(R()-.5)*30,1,H-1);bate(o,'longo',X,Y,()=>{release(o);M.tgt=null;fly(X,Y,1.6,0)});return}
 if(c&&(c.v>dv||(fr<2.2&&c.P>.6)))return pass(o,false,{c});M.think=.22+R()*.35}

// v28: calcanhar só para companheiro atrás, perto, livre e sem rival no caminho (mira no pé dele)
function calcOk(o,c,s){const q=c.q;if(!q||c.d>12||c.d<2.5||free(q.x,q.y,s)<2)return false;for(const z of act11(1-s)){for(const f of[.35,.65]){if(dist(z,o.x+(q.x-o.x)*f,o.y+(q.y-o.y)*f)<1.8)return false}}return true}
