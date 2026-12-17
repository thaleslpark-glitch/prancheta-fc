// ===== MOTOR: bola em 3 dimensões, ações com tempo de contato e bolas paradas =====
const HALF=120,GR=12,DUR={chapa:.46,peito:.7,bico:.45,calc:.5,trivela:.6,curva:.68,cavad:.55,longo:.75,punt:.8,dom:.35,kick:.45,volley:.55,header:.75,fish:1.2,bike:1.35,slide:1.05,stand:.5,fall:1.4,stum:.55,dive:1.75,catch:.6,agacha:.75,mao:.75,throw:.8,feint:.4,chest:.4,pedal:.7,roul:.6,knee:1.8,divid:.6,queda:1.75,ajeita:1.25,pega:.7,ergue:2.5,respira:1.6,abre:1.3,aponta:1.3,braco:1.1,protege:6,empurra:.8};
const LOCK={queda:1,knee:1,slide:1,fall:1,dive:1,bike:1,fish:1,throw:1},go=(p,k,o)=>{p.act=Object.assign({k,t:0,d:DUR[k]},o)};
// instante em que o pé encosta na bola em cada tipo de chute
const CT={chapa:.2,peito:.25,bico:.18,calc:.2,trivela:.23,curva:.25,cavad:.22,longo:.28,punt:.32,volley:.17,mao:.34},ang=a=>Math.atan2(Math.sin(a),Math.cos(a)),pe=p=>hsh(p.id,31)<.24?-1:1;
function bate(o,k,tx,ty,fn){const b=M.b,al=Math.atan2(tx-b.x,ty-b.y),fc=k==='calc'?al+Math.PI:al,df=Math.abs(ang(fc-(o.yaw||0))),at=df>1.1?.13:df>.5?.06:0;go(o,k,{face:fc,m:pe(o.p)});o.act.t=-at;M.pend=k==='mao'?{t:CT[k]+at,o,hand:true,fn(){b.z=1.7;fn()}}:{t:CT[k]+at,o,fn,k}}
// gesto com ponto de contato marcado: o corpo chega no lugar certo no mesmo instante que a bola
const KT={domcalc:.2,domcoxa:.18,header:.28,fish:.28,bike:.28,volley:.17,chest:.14,catch:.15,agacha:.18},RC={domcalc:-.12,domcoxa:.34,header:.3,fish:.8,bike:.15,chest:.3,catch:.42,agacha:.4};
function toque(p,k,h,x,y,z,f,late=0){const m=pe(p.p),t=k==='dive'?Math.max(0,.36-h):KT[k]-h,a={t,ct:t+h-late,face:f,bt:[x,y,z],rx:x,ry:y,m:1};
 if(k==='volley'){a.m=m;a.bp=a.bt;a.bt=null;a.rx=x-Math.sin(f)*.45+Math.cos(f)*.12*m;a.ry=y-Math.cos(f)*.45-Math.sin(f)*.12*m}
 else if(k!=='dive'){a.rx=x-Math.sin(f)*RC[k];a.ry=y-Math.cos(f)*RC[k]}go(p,k,a)}
const meio=(a,b)=>{const x=Math.sin(a)+Math.sin(b),y=Math.cos(a)+Math.cos(b);return hyp(x,y)<.35?a:Math.atan2(x,y)};
// corrida até a bola antes de bater
function corre(o,fn){M.pend={t:1.3,o,corr:true,fn}}
// saída do goleiro: adversário espera fora da área até a bola sair
const area=(s,x,y,m=0)=>prog(s,x)<.158+m/W&&Math.abs(y-34)<20.2+m;
const act11=s=>M.sd[s].ac||(M.sd[s].ac=M.sd[s].pl.filter(p=>!p.off)),limpa=()=>{M.sd[0].ac=M.sd[1].ac=null},keeper=s=>M.sd[s].pl[0],dist=(p,x,y)=>hyp(p.x-x,p.y-y),toGoal=(s,x,y)=>hyp(px(s,1)-x,34-y);
const closest=(s,x,y,gk)=>act11(s).filter(p=>gk||p.slot!=='G').sort((a,b)=>dist(a,x,y)-dist(b,x,y));
const inBox=(s,x,y)=>prog(s,x)>.843&&Math.abs(y-34)<20.2; // área que o lado s ataca
const st=(s,k)=>{M.sd[s].st[k]=(M.sd[s].st[k]||0)+1};
function okp(s){if(M.pp===s)st(s,'pok');M.pp=null}
// ===== DOMÍNIO: quem recebe pode dominar mal; a bola bate na canela, no joelho ou no ombro e espirra =====
// chance de erro: bola forte, alta ou com marcador colado aumenta; o atributo Domínio diminui
function domErra(p){const b=M.b,vin=hyp(b.vx,b.vy);if(p.slot==='G'||vin<4.5||M.cena)return false;
 const pr=free(p.x,p.y,p.s),P=cl(-.01+(vin-9)*.011+(b.z>.25?.03:0)+(b.z>.9?.025:0)+(pr<1.4?.03:0)-(atr(p,'dom')-75)*.004+(M.rain?.02:0),.004,.25);if(R()>=P)return false;
 const parte=b.z<.18?'pe':b.z<.55?'canela':b.z<.95?'joelho':b.z<1.3?'peito':'ombro',nm={pe:'escapa do pé',canela:'bate na canela',joelho:'bate no joelho',peito:'bate no peito sem amortecer',ombro:'bate no ombro'}[parte];
 const a=Math.atan2(-b.vx,-b.vy)+(R()-.5)*2.2,v=2.5+vin*.35*R()+1.5;loose(p.s,Math.sin(a)*v,Math.cos(a)*v,parte==='pe'?0:1.2+R()*2.2);b.z=Math.max(b.z,.1);
 p.cd=Math.max(p.cd,.55);M.tried.add(p);st(p.s,'domE');lance('Domínio errado',p);if(R()<.6)say(`${p.p.n} erra o domínio: a bola ${nm} e espirra.`);if(HUM.on&&p===HUM.p)perfil('dom_erro');return true}
function give(p){p.esp=0;M.sv=.2;M.sp=[M.b.x,M.b.y,M.b.z];okp(p.s);(M.toq=M.toq||[])[p.s]=p;if(!p.act&&p.slot!=='G'&&hyp(M.b.vx,M.b.vy)>6&&M.b.z<.5&&R()<.7)go(p,'dom',{m:pe(p.p)});if(p.s!==M.poss){M.poss=p.s;M.tr=4.5;M.run=null}M.b.sw=0;M.own=p;p.tq=.12;M.tgt=M.shot=M.pend=null;M.land=null;M.offs=false;M.tried=new Set();M.think=free(p.x,p.y,p.s)<3&&R()<(atr(p,'pas')-60)*.018?.1:.4+R()*.8;M.lastS=p.s;M.sv=0;const kk=p.slot==='G'?0:.18;Object.assign(M.b,{vx:M.b.vx*kk+p.vx*.6,vy:M.b.vy*kk+p.vy*.6,vz:0,z:M.sp[2]>.3?M.sp[2]:0})}
// a bola anda sozinha entre um toque e outro; o toque só sai com o pé perto dela
function conduz(o,dt){const b=M.b,f=o.yaw||0,v=hyp(o.vx,o.vy),S=Math.sin(f),C=Math.cos(f);b.z=Math.max(0,b.z-dt*6);const fr=Math.exp(-dt*1.1);b.x+=b.vx*dt;b.y+=b.vy*dt;b.vx*=fr;b.vy*=fr;b.x=cl(b.x,.2,W-.2);b.y=cl(b.y,.2,H-.2);o.tq=(o.tq||0)-dt;
 const rx=b.x-o.x,ry=b.y-o.y,fw=rx*S+ry*C,lt=rx*C-ry*S,d=hyp(rx,ry);
 if(d<.84&&o.tq<=0&&(fw<.5+v*.06||Math.abs(lt)>.28||v<.5&&hyp(b.vx,b.vy)>1)){const T=.42,a=.36+v*.09+Math.max(0,v-2.5)*.22,tx=o.x+S*a+o.vx*T,ty=o.y+C*a+o.vy*T,g=1.1/(1-Math.exp(-1.1*T));b.vx=(tx-b.x)*g;b.vy=(ty-b.y)*g;o.tq=v>1?.22:.4;o.tqT=M.t}
 else if(d>3.6){const e=Math.min(1,dt*3);b.vx*=.6;b.vy*=.6;b.x+=(o.x+S*.6-b.x)*e;b.y+=(o.y+C*.6-b.y)*e}}
function free(x,y,s){let m=99;for(const q of act11(1-s))m=Math.min(m,dist(q,x,y));return m}
function offLine(s){const a=act11(1-s).map(q=>prog(s,q.x)).sort((a,b)=>b-a);return Math.max(.5,a[1]||1,prog(s,M.b.x))}
function kick(s){M.cel=null;M.inNet=false;M.go=null;M.sd.forEach(sd=>sd.pl.forEach(p=>{if(p.troca){trocaFim(p);p.off=false;p.troca=null;limpa()}p.act=null;p.x=px(sd.s,Math.min(p.bx,.47));p.y=p.by*H;p.vx=p.vy=0}));limpa();const q=act11(s).slice(-1)[0];q.x=52.5-dir(s)*.6;q.y=34;Object.assign(M.b,{x:52.5,y:34,z:0,vx:0,vy:0,vz:0});give(q);M.wait=1.3;M.think=.3;M.snap=1}
// lança a bola: T = tempo de voo; zt = altura na chegada
function fly(tx,ty,T,zt=0){const b=M.b;b.vx=(tx-b.x)/T;b.vy=(ty-b.y)/T;b.vz=(zt-b.z+GR*T*T/2)/T;M.hi=true;M.land={x:tx,y:ty};M.ft=0;M.fd=T}
function roll(tx,ty){const b=M.b,d=hyp(tx-b.x,ty-b.y)||1,T=d/(13.5+d*.22),k=.7,v=d*k/(1-Math.exp(-k*T));b.vx=(tx-b.x)/d*v;b.vy=(ty-b.y)/d*v;b.vz=0;M.hi=false;M.land={x:tx,y:ty};M.ft=0;M.fd=T}
function release(o){M.ult=o;M.sai=o.slot==='G'&&area(o.s,o.x,o.y)?o.s:null;M.para=M.maoB=null;(M.toq=M.toq||[])[o.s]=o;M.b.sw=0;M.pp=null;M.own=null;M.shot=null;M.lastS=o.s;M.lastT=o.s;M.tried=new Set([o]);o.cd=.35;snd('toque')}
const KIND={chute:[1,28,''],cabeca:[.85,18,' de cabeça'],peixinho:[.9,18,' de peixinho'],voleio:[.85,26,' de voleio'],bicicleta:[.62,22,' de bicicleta'],falta:[.5,25,' de falta'],penalti:[1,25,' de pênalti']};
function tipo(o){const s=o.s,b=M.b,gx=px(s,1),dg=toGoal(s,b.x,b.y),k=keeper(1-s),r=R(),fr=free(o.x,o.y,s),da=Math.abs(ang(Math.atan2(gx-b.x,34-b.y)-(o.yaw||0))),lado=b.y>34?1:-1;
 if(da>2.2&&dg<11)return{k:'calc',spd:17,txt:' de calcanhar'};if(dg<19&&Math.abs(k.x-gx)>2.6&&r<.22)return{k:'cavad',spd:13,chip:1,txt:' de cavadinha'};if(fr<1.8&&dg<17&&r<.42)return{k:'bico',spd:27,txt:' de bico'};
 if(atr(o,'dri')>82&&dg>12&&r<.3)return{k:'trivela',spd:24,sw:-lado*(7+R()*5),txt:' de trivela'};if(dg>14&&Math.abs(b.y-34)>5&&r<.62)return{k:'curva',spd:23,sw:lado*(9+R()*6),txt:' colocado, com curva'};
 if(da>1.1&&dg<20&&r<.5)return{k:'giro',spd:26,txt:' de giro'};if(atr(o,'dri')>78&&dg<18&&r>.9)return{k:'letra',spd:21,sw:lado*(5+R()*4),txt:' de letra'};if(dg>15&&r>.78)return{k:'folha',spd:25,sw:(R()<.5?-1:1)*(10+R()*7),txt:' de folha seca'};if(dg>16&&fr>2&&r<.75)return{k:'bomba',spd:33,txt:', uma bomba'};
 if(dg>20)return{k:'peito',spd:31,txt:' de longe'};return dg<12&&r<.75?{k:'chapa',spd:24,txt:' de chapa'}:{k:'peito',spd:28,txt:' de peito de pé'}}
function tiro(o,kind='chute'){if(kind==='penalti')fimEsc();const s=o.s,z=kind==='chute'?tipo(o):kind==='falta'?{k:R()<.7?'curva':'peito'}:{k:R()<.55?'chapa':'peito'};M.think=9;if(kind==='chute'&&/peito|bomba|curva|folha|trivela/.test(z.k)&&free(o.x+Math.sin(Math.atan2(px(s,1)-o.x,34-o.y))*2.4,o.y+Math.cos(Math.atan2(px(s,1)-o.x,34-o.y))*2.4,s)>1.9&&toGoal(s,o.x,o.y)>13&&R()<.45)return passada(o,z);bate(o,z.k,px(s,1),34,()=>{if(kind==='falta')M.barr?.forEach(p=>go(p,R()<.74?'pulaprot':'pulaaberto',{face:p.yaw}));shoot(o,kind,z)})}
function shoot(o,kind='chute',tz){const s=o.s,b=M.b,gx=px(s,1),dg=toGoal(s,b.x,b.y),k=keeper(1-s);let[,spd,txt]=KIND[kind],chip=0,sw=0;if(kind==='chute'){tz=tz||tipo(o);spd=tz.spd;txt=tz.txt;chip=tz.chip||0;sw=tz.sw||0}if(kind==='falta')sw=tz&&tz.k==='peito'?0:(R()<.5?-1:1)*(8+R()*6);
 if(!M.dis)M.sd[s].sh++;release(o);M.tgt=null;M.land=null;
 if(kind!=='penalti'&&free(o.x,o.y,s)<2.6&&R()<(kind==='chute'?.1:.07)){const q=closest(1-s,o.x,o.y)[0],a0=Math.atan2(gx-o.x,34-o.y),l=Math.max(.6,dist(q,o.x,o.y)-.3),hx=o.x+Math.sin(a0)*l,hy=o.y+Math.cos(a0)*l,T=Math.max(.05,l/22);go(q,'stand',{face:Math.atan2(o.x-q.x,o.y-q.y)});q.cd=.5;b.vx=(hx-b.x)/T;b.vy=(hy-b.y)/T;b.vz=(.25-b.z+GR*T*T/2)/T;M.pend={t:T,o:q,air:true,fn(){const k=Math.min(.4,dt0(q,hx,hy));q.x+=(hx-q.x)*k;q.y+=(hy-q.y)*k;b.x=hx;b.y=hy;b.z=.25;trava(o,q,s,dg,txt)}};return}
 if(0){const q=null;if(dg<20&&R()<.4){M.lastT=1-s;loose(s,dir(s)*(13+R()*6),(b.y>34?1:-1)*(7+R()*6),4);M.lastT=1-s;M.lastS=s;M.tried=new Set([...act11(0),...act11(1)]);M.fd=2;return}}
 const xg=xgOf(o,kind)*(kind==="penalti"?1:1.5),sd=M.sd[s];if(!M.dis)sd.xg=(sd.xg||0)+xg;
 let r=(R()-xg)/(1-xg),res=r<0?'gol':r<(kind==='penalti'?.72:.4)?'def':r<.48?'trave':'fora',sg=R()<.5?-1:1;
 let ty=res==='fora'?34+sg*(4.5+R()*3.6):res==='trave'?34+sg*3.66:res==='gol'?34+sg*(1.5+R()*1.8):34+sg*(R()*2.9),zh0=chip?(res==='fora'?2.9+R():1.5+R()*.7):res==='fora'?.6+R()*3.4:res==='trave'?.4+R()*1.6:.25+R()*1.8;
 let gy=null;if(kind==='penalti'){const q=penal(o,k,xg);res=q.res;ty=q.ty;zh0=q.zh;gy=q.gy;if(q.cav)spd=14}
 const T=Math.max(.16,dg/spd);let zh=zh0;
 // gol de verdade só fora do alcance do goleiro: canto oposto a ele e, se ainda alcançável, no alto
 if(res==='gol'&&kind!=='penalti'&&!k.off){const al=(.8+T*5.5)*(1+(ha(k,'ela')-76)*.008),lado=Math.abs(k.y-34)>.25?Math.sign(34-k.y):sg;if(Math.abs(ty-k.y)<al+.35){ty=34+lado*(2.6+R()*.85);if(Math.abs(ty-k.y)<al+.35&&!chip)zh=1.75+R()*.55}}
 if(res==='def'){const l=(.8+T*5.5)*(1+(ha(k,'ela')-76)*.008);ty=cl(k.y+cl(ty-k.y,-l,l),30.6,37.4)}b.vx=(gx-b.x)/T;b.sw=sw;b.vy=(ty-b.y)/T-sw*T/2;b.vz=(zh-b.z+GR*T*T/2)/T;M.hi=false;if(!M.dis)(M.shots=M.shots||[]).push([s,+prog(s,b.x).toFixed(3),+(dir(s)>0?b.y:H-b.y).toFixed(1),+xg.toFixed(2),res==='gol'?1:0]);
 M.shot={o,res,s,ty,gy,gx,zh,x0:b.x,kind,txt,T,t:0,late:res==='gol'?.35+R()*.3:1,ast:M.ast&&M.ast.s===s&&M.ast!==o&&kind!=='penalti'&&kind!=='falta'?M.ast:null};
 // defesa: prevê onde a bola cruza a frente do goleiro
 if(res==='def'&&!k.off){const D=dir(s),X=k.x-D*.4;if((X-b.x)*D>.8){const B=M.b,q=M.b={...B};let t=0;while((X-q.x)*D>0&&t<4){physics(.04);t+=.04}M.b=B;M.shot.c={x:q.x,y:q.y,z:q.z,t}}}}
const dt0=(q,x,y)=>Math.max(0,1-.55/Math.max(.55,dist(q,x,y)));
function trava(o,q,s,dg,txt){const b=M.b;say(`${q.p.n} trava o chute${txt} de ${o.p.n}.`);snd('toque');M.ult=q;if(inBox(s,q.x,q.y)&&R()<(novo1('Mão na bola')?.6:.09)){maoBola(q,1);return}if(dg<20&&R()<.4){loose(s,dir(s)*(13+R()*6),(b.y>34?1:-1)*(7+R()*6),4);M.lastT=1-s;M.lastS=s;M.tried=new Set([...act11(0),...act11(1)]);M.fd=2;return}loose(s,-dir(s)*(2+R()*6),(R()-.5)*16,2+R()*4);M.lastT=1-s}
function loose(s,vx,vy,vz=0){M.b.sw=0;M.pp=null;Object.assign(M.b,{vx,vy,vz});M.own=M.tgt=M.shot=M.pend=M.land=null;M.lastS=s;M.ft=0;M.fd=.3;M.hi=vz>0;M.tried=new Set()}

// Disputa de bola alta: escolhe quem sobe e qual jogada ele faz
function aerial(){const b=M.b,h=.28,fx=b.x+b.vx*h,fy=b.y+b.vy*h,fz=b.z+b.vz*h-GR*h*h/2;if(fz<.55||fz>2.75||b.vz>1.5)return false;const vem=Math.atan2(-b.vx,-b.vy);
 const near=[];for(const s of[0,1])for(const p of act11(s))if(!p.act&&p.cd<=0&&!M.tried.has(p)){const d=dist(p,fx,fy);if(d<(p===M.tgt?2.2:p.slot==='G'?cl(1.6+(ha(p,'sai')-76)*.04,1.1,2.2)+(p.saiu&&M.t-p.saiu<2.5?1.1:0):1.5))near.push({p,v:atr(p,'cab')*.065+(p.slot==='G'?ha(p,'sai')*.03:ha(p,'imp')*.045)+R()*5-d*1.6+(p===M.tgt?1.5:0)+(p.s!==M.lastS?.8:0)})}
 if(!near.length)return false;near.sort((a,b)=>b.v-a.v);const gk=near.find(n=>n.p.slot==='G');
 if(gk&&R()<cl(.6+(ha(gk.p,'sai')-76)*.02,.2,.92)){const k=gk.p,disp=act11(1-k.s).some(q=>dist(q,fx,fy)<2.6);if(disp&&R()<.45){toque(k,'catch',h,fx,fy,fz,vem);M.pend={t:h,o:k,air:true,fn(){b.x=fx;b.y=fy;b.z=fz;say(`${k.p.n} sai socando a bola!`);lance('Goleiro soca',k);k.cd=1;loose(k.s,dir(k.s)*(9+R()*7),(R()-.5)*16,5+R()*3);M.lastT=k.s}};return true}toque(k,'catch',h,fx,fy,fz,vem);M.pend={t:h,o:k,air:true,fn(){b.x=fx;b.y=fy;b.z=fz;say(`${k.p.n} sai do gol e fica com a bola.`);give(k);k.hold=true;M.think=1.3}};return true}if(fz>2.45)return false;
 const w=near.find(n=>n.p.slot!=='G')?.p;if(!w||fz>2.32+cl((ha(w,'imp')-74)*.013,-.15,.22))return false;okp(w.s);const s=w.s,dg=toGoal(s,fx,fy),pg=prog(s,fx),atk=dg<17&&pg>.8;near.forEach(n=>M.tried.add(n.p));
 if(fz>=1.55&&fz<2.1&&!atk&&R()<cl((atr(w,'dom')-68)*.025,0,.4)){toque(w,'header',h,fx,fy,fz,vem);M.pend={t:h,o:w,air:true,fn(){b.x=fx;b.y=fy;b.z=fz;if(offCheck(w))return;if(domErra(w))return;give(w);lance('Domínio de cabeça',w);st(s,'dom');if(R()<.5)say(`${w.p.n} amortece de cabeça e põe a bola no chão.`);b.z=Math.min(b.z,1.2);M.sv=.34;M.think=Math.max(M.think,.5)}};return true}
 if(fz<1.55&&!atk){ // domina no peito, na coxa ou de calcanhar
  const est=dominio(w,fz);toque(w,est,h,fx,fy,fz,est==='domcalc'?vem+Math.PI:vem);M.pend={t:h,o:w,air:true,fn(){b.x=fx;b.y=fy;b.z=fz;if(offCheck(w))return;if(domErra(w))return;give(w);lance({chest:'Matada no peito',domcalc:'Domínio de calcanhar',domcoxa:'Domínio na coxa'}[est],w);st(s,'dom');if(est==='domcalc'||R()<.25)say(`${w.p.n} ${({chest:'mata no peito',domcalc:'domina de calcanhar, sem olhar para a bola',domcoxa:'amortece na coxa'})[est]}.`);M.sv=.34;M.think=Math.max(M.think,.4)}};return true}
 if(M.offs&&w===M.tgt){offCheck(w);return true}
 let kind,an;if(atk){const back=(w.x-fx)*dir(s)>-.2,r=R();if(HUM.on&&w===HUM.p&&M.t-HUM.bike<1.2&&fz>1.05||fz>1.35&&r<(back?.34:.14)+(novo1('Jogo perigoso')?.4:0)){kind='bicicleta';an='bike'}else if(fz<1.4&&r<.5){kind='voleio';an='volley'}else if(fz<1.45){kind='peixinho';an='fish'}else{kind='cabeca';an='header'}}else an='header';
 const alvo=atk?Math.atan2(px(s,1)-fx,34-fy):Math.atan2(dir(s),0);toque(w,an,h,fx,fy,fz,an==='bike'?Math.atan2(-dir(s),0):an==='header'?meio(vem,alvo):alvo);if(an==='bike'){w.yaw=w.act.face;w.lockYaw=true}
 const rv=rival(w,fx,fy,fz,h);
 M.pend={t:h,o:w,air:true,fn(){b.x=fx;b.y=fy;b.z=Math.max(.3,fz);st(s,'cab');if(quedaAlta(w,rv)||acrobacia(w,an))return;if(w.act?.k!=='header'&&w.act?.k!==an)return release(w),loose(s,dir(s)*3,(R()-.5)*8,2);
  if(kind){if(kind==='bicicleta'){st(s,'bic');say(`${w.p.n} arrisca a BICICLETA!`)}shoot(w,kind);return}
  if(pg<.3){say(`${w.p.n} afasta de cabeça.`);release(w);M.tgt=null;fly(cl(fx+dir(s)*(14+R()*12),2,W-2),cl(fy+(R()-.5)*26,2,H-2),1.2,0);return}
  const t=closest(s,fx+dir(s)*4,fy).filter(q=>q!==w)[0];release(w);M.tgt=t;fly(cl(t.x+(R()-.5)*3,1,W-1),cl(t.y+(R()-.5)*3,1,H-1),.75,.1)}};return true}
function offCheck(p){if(!M.offs||p!==M.tgt)return false;M.offs=false;st(p.s,'imp');say(`Impedimento de ${p.p.n}.`);snd('apito');big('IMPEDIMENTO');const x=p.x,y=p.y;setPiece('livre',1-p.s,x,y);return true}

// Desarmes: em pé ou de carrinho, resolvidos no instante do contato
function tackle(q,o){const d=dist(q,M.b.x,M.b.y),pt=porTras(q,o),mata=pt&&prog(o.s,o.x)>.5&&act11(q.s).filter(z=>z.slot!=='G'&&prog(o.s,z.x)>prog(o.s,o.x)).length<=2,sl=HUM.on&&q===HUM.p&&HUM.carr!=null?HUM.carr:mata?R()<(novo1('Cartão vermelho')?.9:.022)&&!q.yc:d>1.35&&R()<(pt?.02:.3)+Math.max(0,M.sd[q.s].tac)*.1&&!(q.yc&&R()<.6);q.cd=sl?1.5:.95;go(q,sl?'slide':'stand');
 if(sl){const l=d||1;q.vx=(M.b.x-q.x)/l*9+o.vx*.5;q.vy=(M.b.y-q.y)/l*9+o.vy*.5}q.tk={t:sl?.24:.2,o,sl}}
function contact(q){const{o,sl}=q.tk;q.tk=null;if(M.own!==o||M.pend||M.shot)return;const d=dist(q,M.b.x,M.b.y);if(d>(sl?1.25:.95))return;
 const hd=M.sd[q.s].hard,tr=porTras(q,o),pr=(tr?sl?.25:.75:1)*cl((sl?.42:.34)+(hd-1)*.03+(atr(q,'des')-atr(o,'dri'))*.01,.12,.7),r=R();
 if(r<pr){st(q.s,'des');nota(q,.12);nota(o,-.04);o.cd=.9;dano(o,sl?6:3,sl?'perna':'pe');dano(q,1.5,'perna');if(sl){lance('Desarme de carrinho',q);go(o,R()<.6?'fall':'stum');if(R()<.25)say(`Carrinho limpo de ${q.p.n} em ${o.p.n}.`);loose(q.s,q.vx*.6+(R()-.5)*8,q.vy*.6+(R()-.5)*8,R()*2);M.lastT=q.s}else{{const n=DV();n.ch++;lance('Desarme em pé',q);if(R()<.22){n.qc++;tomba(o,q,'fall',1.8)}else go(o,'stum')}give(q)}}
 else if(R()<(sl?tr?.7:.3:tr?.22:.09)*[.7,1,1.4][hd]*(inBox(o.s,o.x,o.y)?.55:1))foul(q,o,sl);else if(!sl){q.cd=1.3;if(R()<.3)st(o.s,'drb')}}

// Bolas paradas: cada jogador caminha até o lugar e só então o juiz autoriza
function setPiece(k,s,x,y,quem){limpa();atende(1);M.rit=M.maoB=null;const b=M.b,G=new Map(),D=dir(s),gx=px(s,1);M.b.sw=0;M.pp=null;M.run=null;M.tr=0;M.own=M.tgt=M.shot=M.pend=M.land=null;M.offs=false;M.inNet=false;M.cel=null;Object.assign(b,{x,y,z:0,vx:0,vy:0,vz:0});M.go=G;M.lastS=s;
 for(const t of[0,1])for(const p of act11(t)){p.tk=null;const bp=prog(t,x),u=p.slot==='G'?.025:cl(p.bx+(bp-.5)*.5,.08,.9);G.set(p,[px(t,u),p.slot==='G'?34:p.by*H*.8+y*.2])}
 const mine=closest(s,x,y),best=[...mine].sort((a,c)=>eff(c.p,c.slot)+(c.slot==='D'?-9:0)-eff(a.p,a.slot)-(a.slot==='D'?-9:0))[0],k2=keeper(1-s);let o=mine[0],w=1.7,fn;
 const box=(t,n,u0,u1)=>act11(t).filter(p=>p.slot!=='G'&&p!==o).sort((a,c)=>(t===s?c.bx-a.bx:a.bx-c.bx)).slice(0,n).forEach((p,i)=>G.set(p,[gx-D*(u0+(i*37%10)/10*(u1-u0)),25.5+i*17/n+R()*1.5]));
 if(k==='escanteio'){o=cobr(s,'esc')||act11(s).filter(p=>p.slot==='M').sort((a,c)=>ha(c,'par')-ha(a,'par'))[0]||o;st(s,'esc');box(s,5,5,12);box(1-s,7,3,10);G.set(o,[x+D*1.1,y+(y<34?-1.2:1.2)]);w=2.4;fn=()=>corre(o,()=>pass(o,true,{free:1}))}
 else if(k==='lateral'){G.set(o,[x,y<34?-.4:H+.4]);w=1.1;fn=()=>{go(o,'throw');b.z=1.9;M.own=null;M.pend={t:.42,o,hand:true,fn(){const q=closest(s,x+D*5,y).filter(p=>p!==o)[0];release(o);b.z=2;M.tgt=q;fly(cl(q.x,1,W-1),cl(q.y,1,H-1),.5+dist(q,x,y)*.035,.8)}}}}
 else if(k==='meta'){o=keeper(s);if(o.off)o=mine[0];G.set(o,[x-D*3.1,y+(y<34?-1.3:1.3)]);w=1.7;fn=()=>corre(o,()=>pass(o,false,{hi:R()<.6}))}
 else if(k==='penalti'){o=quem||cobr(s,'pen')||[...mine].sort((a,c)=>ha(c,'fri')+ha(c,'par')+atr(c,'fin')-ha(a,'fri')-ha(a,'par')-atr(a,'fin'))[0];G.set(o,[x-D*3.4,y+pe(o.p)*D*1.1]);G.set(k2,[gx-D*.3,34]);for(const t of[0,1])act11(t).forEach((p,i)=>{if(p!==o&&p!==k2&&(t!==s||p.slot!=='G')&&prog(s,G.get(p)[0])>.8)G.set(p,[gx-D*(18+R()*2),16+i*3.2+t*1.5])});if(M.dis)for(const t of[0,1])act11(t).forEach((p,i)=>{if(p!==o&&p!==k2)G.set(p,p.slot==='G'?[gx-D*7,49]:[52.5-(t?1.6:-1.6),(t?35:20)+i*1.25])});w=2.8;fn=()=>corre(o,()=>tiro(o,'penalti'))}
 else if(k==='falta'){o=cobr(s,'fal')||[...mine].sort((a,c)=>ha(c,'par')*2+atr(c,'fin')-ha(a,'par')*2-atr(a,'fin'))[0];G.set(o,[x-D*3,y+pe(o.p)*D*1.5]);const l=toGoal(s,x,y),wx=x+(gx-x)/l*9,wy=y+(34-y)/l*9,nx=-(34-y)/l,ny=(gx-x)/l;closest(1-s,x,y).slice(0,4).forEach((p,i)=>G.set(p,[wx+nx*(i-1.5)*.75,wy+ny*(i-1.5)*.75]));act11(s).filter(p=>p!==o&&p.slot==='A').forEach((p,i)=>G.set(p,[gx-D*(10+i),27+i*7]));w=2.5;fn=()=>{M.barr=closest(1-s,wx,wy).slice(0,4);M.barr.forEach(p=>go(p,'protege',{t:.3,face:Math.atan2(x-p.x,y-p.y)}));corre(o,()=>tiro(o,'falta'))}}
 else{G.set(o,[x-D*1.9,y+.4]);w=1.2;fn=()=>corre(o,()=>pass(o,false,{free:1}))}
 M.sai=k==='meta'?s:null;if(k!=='penalti'&&k!=='falta'&&k!=='lateral')for(const p of act11(1-s)){const q=G.get(p);if(p.slot==='G')continue;if(k==='meta'&&area(s,q[0],q[1],2.5))q[0]=px(s,.158+(2.5+R()*5)/W);const d=hyp(q[0]-x,q[1]-y);if(d<9.6){const e=d||1;q[0]=cl(x+(q[0]-x)/e*9.8,1,W-1);q[1]=cl(y+(q[1]-y)/e*9.8,1,H-1)}}
 if(o.off)o=mine[0];M.cena=null;if(!M.skip&&RITW[k]){w=RITW[k];M.rit={k,s,o,x,y,e:0,p2:G.get(o),bar:k==='falta'?closest(1-s,x,y).slice(0,4):null};if(k!=='lateral')G.set(o,[x-D*.6,y+(k==='escanteio'?(y<34?-.5:.5):.2)]);if(k==='penalti')escolha(o,k2)}M.bate=o;M.sv=0;M.wait=w;let esp=0;M.after=function pronto(){const g=G.get(o);if(g&&dist(o,g[0],g[1])>.7&&esp++<(M.rit?16:30)){M.wait=.1;M.after=pronto;return}for(const[p,[a,c]]of G)if(dist(p,a,c)>4||p===o&&k==='lateral'){p.x=a;p.y=c}M.go=null;M.rit=null;M.para=k==='falta'||k==='penalti';for(const t of[0,1])for(const p of act11(t)){p.act=null;p.cd=Math.max(p.cd,p===o?0:.1)}if(k!=='falta'&&k!=='penalti'||!o.off){M.own=o;M.lastT=s;M.think=9;M.tried=new Set();fn()}}}

// cadência da passada (rad/s da fase; 1 ciclo = 2 passos): andar ~1,8 passo/s, corrida 2,6–3,3, sprint até ~4
function cad(v){if(v<.15)return 0;const P=[[.3,1.1],[1.1,1.6],[1.5,1.88],[1.85,1.97],[2.2,2.3],[2.84,2.5],[3.57,3.0],[7,3.9],[12,4.6]];let i=0;while(i<P.length-2&&v>P[i+1][0])i++;const[a,b]=[P[i],P[i+1]],f=a[1]+(b[1]-a[1])*Math.max(0,Math.min(1,(v-a[0])/(b[0]-a[0])));return Math.PI*f}
// os dois meias mais perto de quem tem a bola oferecem apoio: um na diagonal à frente, outro atrás
function apoio(s,ow){const c=M.apo||(M.apo={});if(c.t===M.t&&c.s===s)return c.l;c.t=M.t;c.s=s;c.l=act11(s).filter(q=>q.slot==='M'&&q!==ow).sort((a,b)=>dist(a,ow.x,ow.y)-dist(b,ow.x,ow.y)).slice(0,2);return c.l}
// ritmo de quem está longe do lance: parado, andando, trotando ou correndo conforme a distância até onde precisa estar
function ritmo(p,tx,ty,sp,dt=.04){const b=M.b;p.alv=null;if(p===M.own||p===M.tgt||p.act||p.slot==='G'||M.run&&M.run.p===p||M.trp){p.sx=null;return sp}
 const db=dist(p,b.x,b.y);if(p.prs===M.t||db<(M.own?5:8)&&!(M.wait>0)){p.sx=null;return sp}
 // o lugar tático anda devagar (~3,5 m/s): ninguém dispara a cada passe, o time desliza junto
 if(p.sx==null){p.sx=p.x;p.sy=p.y}{const ex=tx-p.sx,ey=ty-p.sy,e=hyp(ex,ey),vm=(M.wait>0?5.5:3.6)*dt;if(e>vm){p.sx+=ex/e*vm;p.sy+=ey/e*vm}else{p.sx=tx;p.sy=ty}}tx=p.sx;ty=p.sy;p.alv=[tx,ty];if(M.own&&M.own.s===p.s&&p.slot==='A'&&prog(p.s,b.x)>.55&&sp>6.5&&!(M.wait>0))return sp;
 const d=hyp(tx-p.x,ty-p.y),k=.9+hsh(p.p.id,3)*.25;
 if(p.parado){if(d<1.5)return 0;p.parado=false}
 if(d<.6){p.parado=true;return 0}
 if(d<4)return Math.min(sp,(1.1+d*.25)*k);
 if(d<10)return Math.min(sp,(2.1+(d-4)*.4)*k);if(d<18)return Math.min(sp,(4.5+(d-10)*.25)*k);return sp}
function move(p,tx,ty,sp,dt,look){if(p.tabC&&M.t<p.tabC.t&&p!==M.own&&!p.act){tx=p.tabC.x;ty=p.tabC.y;sp=Math.max(sp,7.4)}const a=p.act,dx=tx-p.x,dy=ty-p.y,d=hyp(dx,dy);if(a&&a.rx!=null&&a.t<a.ct-.001){const f=Math.min(1,dt/(a.ct-a.t)),nx=p.x+(a.rx-p.x)*f,ny=p.y+(a.ry-p.y)*f;p.vx=cl((nx-p.x)/dt,-8,8);p.vy=cl((ny-p.y)/dt,-8,8);p.x=nx;p.y=ny;p.ph=(p.ph||0)+cad(hyp(p.vx,p.vy))*dt/((p.est&&p.est.pass)||1);if(!p.lockYaw)p.yaw=(p.yaw||0)+ang(a.face-(p.yaw||0))*Math.min(1,dt*14);return}let v=Math.min(sp,d*3.2),k=Math.min(1,dt*6.5);
 if(a){if(LOCK[a.k]){v=0;k=dt*(a.k==='slide'?2.2:a.k==='dive'?(a.t<.45&&a.rx==null?0:7):4)}else v*=a.k==='feint'?1.15:.6}
 {let ax=((d?dx/d*v:0)-p.vx)*k,ay=((d?dy/d*v:0)-p.vy)*k;const A=hyp(ax,ay),v0=hyp(p.vx,p.vy),cg=v0>4.5&&d>.5?(p.vx*dx+p.vy*dy)/(v0*d):1,mx=(a&&LOCK[a.k]?99:(p===M.own?19:15)*(cg<0?.55:cg<.3?.8:1))*dt;if(A>mx){ax*=mx/A;ay*=mx/A}p.vx+=ax;p.vy+=ay}p.x=cl(p.x+p.vx*dt,-1.5,W+1.5);p.y=cl(p.y+p.vy*dt,-1.2,H+1.2);const s=hyp(p.vx,p.vy);p.ph=(p.ph||0)+cad(s)*dt;
 if(a&&a.face!=null&&!p.lockYaw){p.yaw=(p.yaw||0)+ang(a.face-(p.yaw||0))*Math.min(1,dt*18)}else if(a&&a.k==='roul'){p.yaw=(p.yaw||0)+dt*10.5}else if(!a||!LOCK[a.k]){const y=s>1.6&&!look?Math.atan2(p.vx,p.vy):Math.atan2(M.b.x-p.x,M.b.y-p.y);let q=y-(p.yaw||0);q=Math.atan2(Math.sin(q),Math.cos(q));p.yaw=(p.yaw||0)+q*Math.min(1,dt*9)}}
// placas de publicidade a 4,5 m da linha e arquibancada logo atrás: a bola bate e volta, não entra na torcida
function muro(b){for(const[k,c,L]of[['x',52.5,57],['y',34,38.5]]){const v=k==='x'?'vx':'vy',e=b[k]-c;if(Math.abs(e)<L)continue;const s=Math.sign(e),lim=b.z<1.2?L:L+2.5;if(Math.abs(e)>=lim&&b[v]*s>0){b[k]=c+s*(lim-.05);b[v]*=-(b.z<1.2?.45:.3);b.vx*=.85;b.vy*=.85;if(b.z>1.2&&b.vz>0)b.vz*=.2}}}
function physics(dt){const b=M.b;if(M.wait>0&&!M.inNet){const e=b.x<0?-b.x:b.x-W;if(e>.15&&e<2.2&&Math.abs(b.y-34)<3.75&&b.z<2.46){if(b.z>1.7){b.z=2.47;b.vz=Math.abs(b.vz)*.35+.6}else{b.y=34+(b.y>34?3.8:-3.8);b.vy*=-.3}}}if(b.sw)b.vy+=b.sw*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;muro(b);b.vz=(b.vz||0)-GR*dt;b.z+=b.vz*dt;if(b.z<=0){b.z=0;if(b.vz<-1.6){b.vz*=-.52;if(!M.shot){b.vx*=.8;b.vy*=.8}}else b.vz=0;const f=M.shot?1:Math.exp(-(M.rain?.5:.7)*dt);b.vx*=f;b.vy*=f}
 if(M.inNet){const g=b.x<52?-1.9:W+1.9;const l=g<0?-1:1,o=(b.x-g)*l;if(o>0){b.vx-=l*o*170*dt;b.vx*=Math.exp(-dt*7);b.vy*=Math.exp(-dt*5);b.vz*=Math.exp(-dt*2);b.x=g+l*Math.min(o,.95)}if(Math.abs(b.y-34)>3.5){const q=b.y>34?1:-1;b.vy-=q*(Math.abs(b.y-34)-3.5)*170*dt;b.vy*=Math.exp(-dt*7);b.y=34+q*Math.min(4.1,Math.abs(b.y-34))}if(b.z>2.2){b.z=2.2;b.vz=Math.min(0,b.vz)}}}
function tickActs(dt){limpa();for(const s of[0,1])for(const p of M.sd[s].pl){if(p.act&&(p.act.t+=dt)>=p.act.d){p.act=null;p.lockYaw=false}}}

// limite físico: ninguém se desloca mais rápido que um velocista (evita teletransporte em passes, botes e dribles)
function limVel(dt,W0){if(W0>0||M.wait>0)return;for(const s of M.sd)for(const p of s.pl){if(p.off||p.troca||p.ox==null)continue;const dx=p.x-p.ox,dy=p.y-p.oy,d=Math.hypot(dx,dy),a=p.act,mx=(a&&a.k==='dive'?7.5:a&&(a.k==='slide'||a.k==='fish')?8.5:9.3)*dt;if(d>mx){p.x=p.ox+dx/d*mx;p.y=p.oy+dy/d*mx;if(d>2*mx){p.vx*=.6;p.vy*=.6}}}}
function step(dt){const W0=M.wait;for(const s of M.sd)for(const p of s.pl){p.ox=p.x;p.oy=p.y}stepCore(dt);limVel(dt,W0)}
function stepCore(dt){humPasso();tickActs(dt);const b=M.b;
 if(M.wait>0){M.wait-=dt;if(M.rit)ritual(dt);if(M.cart)cartPasso(dt);if(M.brg)brigaPasso(dt);if(!M.own)physics(dt);for(const s of[0,1])for(const p of act11(s)){const rr=M.rit,ta=rr&&p===rr.o;let t=M.go?.get(p),v=rr?(ta&&rr.b?2.5:6.5):M.brg?5.2:8;if(!t)if(M.cel){if(p===M.cel){t=[px(s,.97),M.b.y>34?H-3:3];v=7;if(!p.kn&&p.p.id%3===0&&dist(p,t[0],t[1])<9&&hyp(p.vx,p.vy)>4){p.kn=1;go(p,'knee')}}else if(p.s===M.cel.s&&p.slot!=='G'){t=[M.cel.x-dir(s)*(1.5+p.i%3),M.cel.y+(p.i%4-1.5)*1.2];v=6.6}else{t=[px(s,Math.min(p.bx,.47)),p.by*H];v=2.4;if(!p.act&&p.slot!=='G'&&R()<dt*.22)go(p,'respira')}}else t=[p.x,p.y];move(p,t[0],t[1],v,dt,ta&&rr.b||rr&&p.slot==='G'&&dist(p,t[0],t[1])<2)}solido();
  if(M.own&&M.wait>0&&!M.go){b.x=M.own.x+dir(M.own.s)*.6}if(M.after&&M.wait<=0){const a=M.after;M.after=null;a()}return}
 M.t+=dt;M.tr-=dt;if(M.run&&(M.run.t-=dt)<=0)M.run=null;if(!M.dis)coach(dt);const atk=M.own?M.own.s:M.shot?M.shot.s:M.lastS;M.sd[atk].pos+=dt;
 if(M.t>=HALF&&M.ex==null&&!M.dis){M.ex=2.7*(1+(R()*4|0));say(`O árbitro dá ${Math.round(M.ex/2.67)} min de acréscimo.`)}
 if(!M.dis&&M.t>=HALF+(M.ex??99)&&!M.shot&&!M.pend&&(prog(atk,b.x)<.72||M.t>HALF+M.ex+6)){M.ex=null;snd(M.half===1?'apito2':'apito3');if(M.half===1){say('Fim do primeiro tempo.');big('INTERVALO');M.half=2;M.t=0;M.sd.forEach(s=>s.pl.forEach(p=>p.p.e=Math.min(100,p.p.e+6)));kick(1);M.wait=2.2;talk()}else if(M.cup&&M.sc[0]===M.sc[1])disputa();else{M.done=true;say('Fim de jogo!');big('FIM DE JOGO')}return}
 if(M.own&&!(M.pend&&M.pend.corr&&M.sai!=null))M.sai=M.own.slot==='G'&&area(M.own.s,M.own.x,M.own.y)?M.own.s:null;else if(!M.own&&M.sai!=null&&(M.lastT!==M.sai||M.ft>M.fd||!area(M.sai,b.x,b.y)))M.sai=null;
 trombada(dt);brigaTorc(dt);atende(0);const todos=[...act11(0),...act11(1)];const voo=M.land&&!M.own&&M.ft<M.fd,ox=voo?M.land.x:b.x,oy=voo?M.land.y:b.y,z=M.shot;
 for(const sd of M.sd){const s=sd.s,has=s===atk,bp=prog(s,b.x),ac=act11(s),near=closest(s,ox,oy),line=has?offLine(s):1,opp=has?null:act11(1-s).filter(q=>q.slot==='A'||prog(1-s,q.x)>.72),dl=cl(bp*.6-.02+sd.tac*.035+(sd.press-1)*.035,.09,.47),ow=M.own;
  for(const p of ac){p.cd-=dt;if(p.les)p.les.t-=dt;p.p.e=Math.max(15,p.p.e-dt*(p.slot==='G'?.02:(.12+sd.tac*.02+(sd.press-1)*.025+(p.fn==='ala'||p.fn==='inf'?.02:0))*(tra(p.p)==='pul'?.65:1)*(p.slot==='G'?1:1-hab(p.p,'res')*.014)));if(p.tk){if(!p.tk.sl){const d=dist(p,M.b.x,M.b.y);if(d>.55){const k=Math.min(d-.55,dt*7.5)/d;p.x+=(M.b.x-p.x)*k;p.y+=(M.b.y-p.y)*k}}if((p.tk.t-=dt)<=0)contact(p)}let tx,ty,sp=6,look=false;
   if(M.para&&p!==M.own&&M.pend){tx=p.x;ty=p.y;sp=1;look=true}else if(p===M.own&&M.pend&&M.pend.k){tx=p.x;ty=p.y;sp=1}
   else if(p===M.own&&M.pend&&M.pend.corr){const d=dist(p,b.x,b.y)||1;tx=b.x+(b.x-p.x)/d*2;ty=b.y+(b.y-p.y)/d*2;sp=5.6;if(d<.85)M.pend.t=0}
   else if(M.pend&&M.pend.dr&&(p===M.own||p===M.pend.dr.f)){tx=p.x;ty=p.y;sp=1;look=true}
   else if(p===M.own){tx=px(s,1);ty=34+(p.y-34)*(prog(s,p.x)>.76&&Math.abs(p.y-34)<20?.3:.95);let f=null,fd=6.5;for(const q of act11(1-s)){const d=dist(q,p.x,p.y);if(d<fd&&(q.x-p.x)*dir(s)>-1){fd=d;f=q}}
     if(f){ty+=(p.y>=f.y?1:-1)*15;tentaDr(p,f,fd);}
     sp=6.3;{const ux=tx-p.x,uy=ty-p.y,ul=hyp(ux,uy)||1,bx=b.x-p.x,by=b.y-p.y,db=hyp(bx,by),fb=(bx*ux+by*uy)/ul;if(db>.45&&fb<.1){tx=b.x+ux/ul*.4;ty=b.y+uy/ul*.4;sp=Math.min(sp,4.6+db)}}if(p.slot==='G'){tx=p.x;ty=p.y;look=true}}
   else if(p.slot==='G'){look=true;tx=px(s,.018+cl(bp-.3,0,.6)*cl(.11+(ha(p,'sai')-76)*.003,.07,.16));ty=34+cl((b.y-34)*.2,-3,3);if(ow&&ow.s!==s&&bp<.2&&Math.abs(b.y-34)<15&&!act11(s).some(q=>q!==p&&(q.x-b.x)*dir(s)<-.5&&Math.abs(q.y-b.y)<6)){tx=px(s,.018)+(b.x-px(s,.018))*.42;ty=34+(b.y-34)*.42;sp=6.8}
     // sai no cruzamento: bola alta caindo na área dele (até ~8 m da linha e no meio do gol)
     if(!z&&M.land&&M.hi&&!M.own&&M.lastS!==s&&prog(s,M.land.x)<.1&&Math.abs(M.land.y-34)<12&&R()<cl(.75+(ha(p,'sai')-76)*.02,.3,.97)){tx=M.land.x;ty=M.land.y;sp=7.2;p.saiu=M.t}
     if(z&&z.s!==s&&z.c){const c=z.c,left=c.t-z.t;tx=p.x;ty=p.y;if(left<=cl(.52+(ha(p,'ref')-76)*.007,.42,.64)&&!z.dv){z.dv=1;p.act=null;const dy=c.y-p.y,f=Math.atan2(-dir(z.s),0),g=Math.sign(dy)||1;if(Math.abs(dy)<.75)toque(p,c.z<.5?'agacha':'catch',left,c.x,c.y,c.z,f,dt);else{toque(p,'dive',left,c.x+dir(z.s)*.1,c.y,c.z,f,dt);const a=p.act;a.hi=c.z>1;a.side=Math.sign(-Math.sin(f)*dy)||1;a.ry=c.y-g*1.1;if(g*(a.ry-p.y)<0)a.ry=p.y;a.rx=c.x+dir(z.s)*.25}}}
     else if(z&&z.s!==s){const left=z.T-z.t;tx=p.x;ty=p.y;if(!p.act&&left<cl(.5+(ha(p,'ref')-76)*.007,.4,.62)&&!z.dv){z.dv=1;const dy=(( z.gy??z.ty)-p.y)*(z.gy!=null?1:z.res==='gol'?z.late:z.res==='def'?1:.7);if(Math.abs(dy)>.7||z.gy==null&&z.zh<.6||z.res==='gol'&&z.gy==null){go(p,'dive',{olha:z.gy==null||(z.gy-34)*(z.ty-34)>0?1:0,hi:z.zh>1,side:Math.sign(-Math.sin(p.yaw||0)*dy)||1});const T=Math.max(.15,left);p.vy=cl(dy/T,-11,11);p.vx=0}else go(p,'catch')}}}
   else if(p===M.tgt&&M.land){tx=M.land.x;ty=M.land.y;sp=7.8;if(M.ft>M.fd){tx=b.x;ty=b.y}}
   else{const run=Math.sin(M.t*1.1+p.i*1.7),wd=Math.abs(p.by-.5)>.25;
    if(has){let u=cl(p.bx+(bp-.5)*.56+.08+sd.tac*.04+(p.fn==='vol'?-.07:0),.08,.93);ty=(p.fn==='ponta'?(p.by<.5?.07:.93):p.by)*H*.8+b.y*.2+Math.sin(M.t*.35+p.i*2+s)*.7;
     if(p.slot==='D'&&p.fn!=='ala')u=Math.max(u,cl(bp-.36,.1,.6));if(p.slot==='D'&&p.fn==='ala'&&wd&&bp>.42&&Math.abs(b.y-p.by*H)<30){u=Math.max(u,Math.min(bp+.1,.88));ty=p.by<.5?5:H-5;sp=7.2} // lateral passa por fora
     else if(p.fn==='inf'&&bp>.55){u=Math.min(.9,Math.max(u,line-.03+run*.03));ty=34+(p.by-.5)*38;if(run>.2)sp=7.2}
     tx=px(s,u);if(M.tr>0&&p.slot!=='D')sp=7.4;
     if(p.slot==='A'&&bp>.4){let a=Math.min(Math.max(u,bp+.05+run*.07),Math.max(line+(run>.6?.012:-.006),bp-.01));if(p.fn==='pivo')a=Math.min(a,Math.max(bp+.1,line-.04));if(bp>.72){a=Math.min(.94,Math.max(a,.86));ty=34+(p.by-.5)*(p.fn==='ponta'&&Math.abs(b.y-34)<16?44:26)+run*3}tx=px(s,a);if(run>.5)sp=7.2}else if(p.slot!=='A'&&u>line)tx=px(s,line-.01);
     if(ow&&ow.s===s&&ow!==p&&p.slot==='M'&&!(M.run&&M.run.p===p)){const ap=apoio(s,ow),k=ap.indexOf(p);if(k>=0){const D=dir(s),lat=ow.y<34?1:-1,fx=k?ow.x+D*7:ow.x-D*5,fy=k?ow.y+lat*9:ow.y-lat*8;tx=tx*.35+cl(fx,3,W-3)*.65;ty=ty*.35+cl(fy,3,H-3)*.65;sp=Math.max(sp,6.4)}}
     if(M.run&&M.run.p===p){tx=px(s,Math.min(prog(s,p.x)+.12,Math.max(line-.006,bp),.94));ty=M.run.y;sp=7.8}}
    else{const n=near.indexOf(p),z=p.ds;let u=z==='D'?dl+(Math.abs(p.dy-.5)>.25?.012:0):z==='M'?dl+.13+(p.dx-.43)*.5:dl+(M.tr>0?.2:.29);tx=px(s,cl(u,.07,.85));ty=cl(34+(p.dy-.5)*(bp<.25?36:46)+(b.y-34)*.42,3,H-3);if(M.tr>0)sp=6.9; // bloco compacto que anda junto com a bola
     if(n===0&&(sd.press>0||bp<.62)){p.prs=M.t;tx=b.x+b.vx*.15-dir(s)*.6;ty=b.y+(34-b.y)*.02;sp=7.1;if(ow&&dist(p,b.x,b.y)<4)look=true}else if(n===2&&sd.press===2&&bp>.3){p.prs=M.t;tx=b.x+dir(s)*3;ty=b.y+(p.y>b.y?5:-5);sp=6.9}else if(n===1&&(sd.press>0||bp<.35)){p.cob=M.t;tx=b.x-dir(s)*6;ty=b.y+(34-b.y)*.25;sp=Math.min(6.2,2+dist(p,b.x,b.y)*.3)}
     else if(z==='D'&&bp<.5){const m=opp.filter(q=>dist(q,tx,ty)<10).sort((a,c)=>dist(a,p.x,p.y)-dist(c,p.x,p.y))[0];if(m){const g=bp<.25?.75:.5;tx=tx*(1-g)+(m.x-dir(s)*1.2)*g;ty=ty*.3+(m.y+(34-m.y)*.04)*.7;sp=6.8}}}
    if(!has&&ow&&ow.hold){const d=dist(p,ow.x,ow.y);if(d<11){tx=ow.x+(p.x-ow.x)/(d||1)*12+dir(ow.s)*3;ty=ow.y+(p.y-ow.y)/(d||1)*12;sp=5}}
    for(const q of ac)if(q!==p&&q!==ow){const d=dist(q,p.x,p.y);if(d<3&&d>.01){tx+=(p.x-q.x)/d*(3-d)*1.3;ty+=(p.y-q.y)/d*(3-d)*1.3}}
    if(!M.own&&!z&&!M.pend&&near[0]===p&&(!M.tgt||M.tgt.s!==s)){p.prs=M.t;tx=M.ft<M.fd?ox:b.x;ty=M.ft<M.fd?oy:b.y;sp=7.6}}
   if(p.slot!=='G'){const c=M.pend&&M.pend.corr&&!M.para&&M.own;if(c&&c.s!==s){const d=dist(p,b.x,b.y);if(hyp(tx-b.x,ty-b.y)<9.5||d<9.5){tx=b.x+(p.x-b.x)/(d||1)*10;ty=b.y+(p.y-b.y)/(d||1)*10}}
    if(M.sai!=null&&s!==M.sai){const g=area(M.sai,p.x,p.y,1);if(g||area(M.sai,tx,ty,2)){tx=px(M.sai,.158+(2.4+p.i%4*1.3)/W);ty=g?p.y+(p.by*H-p.y)*.15:ty*.45+p.by*H*.55;if(g)sp=Math.max(sp,6.2)}}}
   sp*=(p.it<45?.88+.12*p.it/45:1)*(.84+.16*p.p.e/100)+(atr(p,'vel')-76)*.005;if(M.trp&&M.trp.a&&(M.trp.a===p||M.trp.b===p)){const q=M.trp.a===p?M.trp.b:M.trp.a;tx=q.x+q.vx*.2;ty=q.y+q.vy*.2;sp=5.4}else[tx,ty]=contorna(p,tx,ty,todos);if(HUM.on&&p===HUM.p)[tx,ty,sp,look]=humAlvo(p,tx,ty,sp,look);else{const rt=ritmo(p,tx,ty,sp,dt);sp=rt;if(rt===0){tx=p.x;ty=p.y;look=true}else if(p.alv){tx=p.alv[0];ty=p.alv[1]}}move(p,tx,ty,sp,dt,look)}}solido();contatos(dt);trocas(dt);cabecas(dt);
 if(M.wait>0)return;
 if(M.pend){const q=M.pend;q.t-=dt;if(q.corr)b.z=0;else if(q.dr){rua(q,dt);if(M.pend!==q)return}else if(q.air||q.divd)physics(dt);else if(q.k==='punt'){const o=q.o,f=o.act?.face??o.yaw;b.x=o.x+Math.sin(f)*.5;b.y=o.y+Math.cos(f)*.5;b.z=Math.max(.3,Math.min(1.1,.3+q.t*5))}else if(q.k){b.z=0;if(q.k!=='punt'&&q.k!=='mao'){const fr=Math.exp(-dt*3);b.x=cl(b.x+b.vx*dt,.2,W-.2);b.y=cl(b.y+b.vy*dt,.2,H-.2);b.vx*=fr;b.vy*=fr}const o=q.o,f=o.act?.face??o.yaw,h=q.k==='calc'?-.3:.4,r=(o.act?.m??1)*.12,e=Math.min(1,dt*13);{let ex=(b.x-Math.sin(f)*h+Math.cos(f)*r-o.x)*e,ey=(b.y-Math.cos(f)*h-Math.sin(f)*r-o.y)*e;const d=Math.hypot(ex,ey),mx=5.5*dt;if(d>mx){ex*=mx/d;ey*=mx/d}o.x+=ex;o.y+=ey}}else{b.z=q.hand?2:b.z>.9?b.z:0}if(q.k&&q.o.act)q.o.act.bp=[b.x,b.y,b.z];if(q.t<=0){M.pend=null;q.fn()}return}
 if(M.own){const o=M.own,s=o.s,f=o.yaw||0;if(o.slot==='G'&&o.hold){b.x=o.x+Math.sin(f)*.4;b.y=o.y+Math.cos(f)*.4;b.z=1.1}else conduz(o,dt);M.think-=dt*(o.act&&(o.act.k==='roul'||o.act.k==='pedal')?.2:1);
  if(o.slot!=='G'&&!(o.act&&(o.act.k==='feint'||o.act.k==='pedal'||o.act.k==='roul')))for(const q of act11(1-s))if(q.cd<=0&&!q.act&&q.slot!=='G'&&!(HUM.on&&q===HUM.p)&&dist(q,b.x,b.y)<(R()<.07?2.6:1.5)*(HUM.on&&o.s===HUM.s?1+iaAjuste().press*.4:1)){tackle(q,o);break}
  if(M.think<=0)decide(o)
  return}
 physics(dt);M.trail.push([b.x,b.y]);if(M.trail.length>9)M.trail.shift();
 if(z){z.t+=dt;if(corpoBola())return;if(z.c?z.t>=z.c.t-.001:dir(z.s)>0?b.x>=z.gx-.35:b.x<=z.gx+.35)endShot(z);return}
 M.ft=(M.ft||0)+dt;
 if((b.x<0||b.x>W)&&Math.abs(b.y-34)<3.66&&b.z<2.44){const s=(dir(0)>0)===(b.x>52)?0:1,cn=(M.lastT??s)!==s,o=(M.toq||[])[s]||act11(s).slice(-1)[0];if(!cn)M.sd[s].sh++;endShot({o,s,res:'gol',kind:'',txt:cn?', com desvio na zaga':'',gx:px(s,1),ty:b.y,zh:b.z,x0:b.x,T:1,t:1,late:1,ast:null});return}
 if(b.x<0||b.x>W||b.y<0||b.y>H){const l=M.lastT??M.lastS,x=b.x;if(b.y<0||b.y>H)setPiece('lateral',1-l,cl(x,1,W-1),b.y<0?.1:H-.1);else{const gs=prog(0,x)<.5?0:1;if(l===gs){say('Escanteio para o '+M.sd[1-gs].t.n+'.');setPiece('escanteio',1-gs,px(1-gs,.997),b.y<34?.3:H-.3)}else setPiece('meta',gs,px(gs,.052),34+(b.y<34?-5:5))}return}
 if(corpoBola()||M.wait>0)return;if(b.z>.5&&aerial())return;
 if(b.z<.95)for(const s of[0,1])for(const p of act11(s))if(p.cd<=0&&!(p.act&&LOCK[p.act.k])&&dist(p,b.x,b.y)<(p.slot==='G'?1.15:p===M.tgt?.98:.75)&&!M.tried.has(p)){M.tried.add(p);
   if(s===M.lastS||M.ft>M.fd||R()<(p.slot==='G'?.25:.4+(eff(p.p,p.slot)-76)*.012)){if(offCheck(p))return;if(s!==M.lastS&&M.ft<M.fd)st(s,'int');M.lastT=s;const g=p.slot==='G'&&prog(s,p.x)<.16;if(p.slot!=='G'&&b.z<.5&&!p.act){const q=closest(1-s,b.x,b.y)[0];if(q&&!q.act&&q.cd<=0&&dist(q,b.x,b.y)<1.6&&R()<(!DV().qc&&mn()>50?1:.45)){dividida(p,q);return}}
    if(p.slot!=='G'&&toGoal(s,b.x,b.y)<16&&M.cross&&R()<.6){const h=.16,x=b.x+b.vx*h,y=b.y+b.vy*h,zz=Math.max(.15,b.z+b.vz*h);toque(p,'volley',h,x,y,zz,Math.atan2(px(s,1)-x,34-y));M.pend={t:h,o:p,air:true,fn(){b.x=x;b.y=y;b.z=zz;shoot(p,'voleio')}};return}if(g){const l=b.z<.6;go(p,l?'agacha':'catch',{bt:[b.x,b.y,b.z],ct:.04,t:0,face:Math.atan2(b.x-p.x,b.y-p.y)})}if(!g&&domErra(p))return;give(p);p.hold=g;if(g)M.sv=.3;return}}
 if(M.ft>M.fd+.6){M.tried.clear();M.tgt=null}}
function endShot(z){if(M.dis){fimPen(z);return}M.b.sw=0;const t=M.sd[z.s],k=keeper(1-z.s),n=z.o.p.n,b=M.b,D=dir(z.s);M.shot=null;M.trail=[];M.dv=k;M.lz=z;M.lastT=z.s;
 if(z.res==='gol'){M.sc[z.s]++;M.inNet=true;b.vx*=.42;b.vy*=.4;snd('rede');M.cup?z.o.p.gc=(z.o.p.gc||0)+1:z.o.p.g++;nota(z.o,1.3);if(z.ast)nota(z.ast,.7);nota(k,-.35);M.sd[1-z.s].pl.forEach(q=>q.slot==='D'&&nota(q,-.15));say(`GOL do ${t.t.n}! ${n} marca${z.txt}${z.ast?', passe de '+z.ast.p.n:''}.`,'gol');big(z.kind==='bicicleta'?'GOLAÇO! '+n:'GOOOL! '+n);snd('gol');
  for(let i=0;i<110;i++)M.fx.push({x:z.gx,y:34,vx:(R()-.5)*50,vy:-R()*32,l:1+R()*1.6,c:pick([t.t.c1,t.t.c2,'#ffd23f'])});M.cel=z.o;z.o.kn=0;M.go=null;M.wait=4.4;M.want=1.9;if(!M.skip&&gfx==='hd'){M.wait=5.9;M.fe={k:'gol',t:3.3}}M.after=()=>kick(1-z.s)}
 else if(z.res==='trave'){say(`NA TRAVE! ${n} quase marca${z.txt}.`);k.cd=1;M.trv={s:z.gx>52?1:-1};snd('trave');snd('uh');b.x=z.gx-D*.5;loose(z.s,-D*(7+R()*7),(R()-.5)*14,1+R()*3)}
 else if(z.res==='def'){const r=R();nota(k,.3);nota(z.o,.08);if(!z.c)b.x=z.gx-D*.6;const mf=(ha(k,'mao')-76)*.013,r1=cl(.28-mf,.08,.5),r2=cl(.64-mf*1.5,r1+.12,.85);if(r<r1){say(`${k.p.n} dá rebote no chute${z.txt} de ${n}!`);k.cd=1.1;loose(z.s,-D*(5+R()*6),(R()-.5)*15,1+R()*3)}
  else if(r<r2){say(`${k.p.n} espalma o chute${z.txt} de ${n}. Escanteio.`);const l=b.y>34?1:-1;if(!z.c){k.y+=(b.y-k.y)*.6;b.x=z.gx-D*1.3}b.vx=D*Math.max(2.4,Math.abs(z.gx-b.x)/.54);b.vy=l*Math.max(6,(5.6-Math.abs(b.y-34))/.5);b.vz=3.4;M.wait=1.1;M.after=()=>setPiece('escanteio',z.s,px(z.s,.997),z.ty<34?.3:H-.3)}
  else{say(`${n} finaliza${z.txt} e ${k.p.n} segura.`);if(!z.c)k.y+=(b.y-k.y)*.75;give(k);k.hold=true;M.think=k.act?.k==='dive'?1.9:1.4;k.x=cl(k.x,.6,W-.6)}}
 else{say(z.zh>2.5?`${n} manda${z.txt} por cima do gol.`:pick([`${n} finaliza${z.txt} para fora.`,`${n} arrisca${z.txt} e a bola passa raspando a trave.`]));if(Math.abs(z.ty-34)<6)snd('uh');M.wait=1.1;M.after=()=>setPiece('meta',1-z.s,px(1-z.s,.052),34+(z.ty<34?-5:5))}}


const relo=()=>{if(M.dis)return'PÊN';const x=M.t-HALF;return mn()+(x>0?'+'+Math.ceil(x/2.67):'')+"'"};
// formação sem a bola e função de cada um
const FDEF={'4-3-3':'4-5-1','4-4-2':'4-4-2','3-5-2':'5-3-2','5-3-2':'5-3-2','4-5-1':'4-5-1'};
const FUN={D:{fica:'Fica na defesa',ala:'Apoia o ataque'},M:{eq:'Equilibrado',vol:'Volante, protege a zaga',arm:'Armador',inf:'Infiltra na área'},A:{mov:'Móvel',pivo:'Pivô',ponta:'Aberto na ponta'}};
function funcoes(sd){const f2=sd.me?S.fdef||FDEF[sd.f]:FDEF[sd.f],L=FORM[f2],pos=[[.035,.5,'G']];L.forEach((n,li)=>{for(let j=0;j<n;j++)pos.push([[.2,.43,.66][li]+(li===1&&j%2?.07:0),n===1?.5:.12+.76*j/(n-1),'DMA'[li]])});
 sd.pl.forEach((p,i)=>{[p.dx,p.dy,p.ds]=pos[i];const w=Math.abs(p.by-.5)>.25,h=(sd.t.i*3+i)%4;p.fn=sd.me&&FUN[p.slot]?.[S.fun?.[i]]?S.fun[i]:p.slot==='D'?(w&&(sd.sty==='alas'||h<2)?'ala':'fica'):p.slot==='M'?['eq','vol','arm','inf'][(i+sd.t.i)%4]:p.slot==='A'?(w&&FORM[sd.f][2]>2?'ponta':h===1?'pivo':'mov'):''})}
