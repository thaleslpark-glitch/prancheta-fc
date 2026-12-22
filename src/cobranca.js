// ===== MIRA DO TÉCNICO: goleiro, falta, pênalti, escanteio, lateral, tiro de meta e tiro livre =====
// três jeitos de mirar: 'ang' gira a direção (a força dá a distância), 'pt' leva o alvo pelo campo, 'gol' escolhe o ponto do gol
const MIRA={goleiro:{m:'ang',n:'Goleiro',t:'<b>Setas</b> andam com a bola na mão · <b>A</b> chute de goleiro procurando companheiro (segure: mais longe) · <b>D</b> chutão de goleiro · <b>S</b> arremesso de mão rasteiro · <b>C</b> arremesso de mão reto e alto · <b>X</b> larga a bola no chão e sai jogando'},
 meta:{m:'ang',n:'Tiro de meta',t:'<b>Setas</b> giram a mira · <b>A</b> lançamento (segure: mais longe) · <b>S</b> saída curta · <b>D</b> chutão'},
 livre:{m:'ang',n:'Tiro livre',t:'<b>Setas</b> giram a mira · <b>S</b> passe · <b>A</b> lançamento (segure: mais longe) · <b>D</b> chutão'},
 lateral:{m:'pt',n:'Lateral',t:'<b>Setas</b> levam o alvo · <b>S</b> curto, no pé · <b>A</b> longo, no alvo (segure: mais forte)'},
 escanteio:{m:'pt',n:'Escanteio',t:'<b>Setas</b> levam o alvo · <b>A</b> cruzamento alto (segure: mais forte) · <b>D</b> rasante e forte · <b>S</b> curto'},
 falta:{m:'gol',n:'Falta',t:'<b>Setas</b> miram no gol · <b>Z</b> e <b>C</b> dão efeito · <b>D</b> segure a força e solte (chute direto) · <b>A</b> lança na área · <b>S</b> toca curto'},
 penalti:{m:'gol',n:'Pênalti',t:'<b>Setas</b> miram no gol · <b>D</b> segure a força e solte (força demais sobe)'}};
const TMIRA=12,TFORCA=950;
const humCobra=(s,k)=>HUM.on&&!HUM.bot&&s===HUM.s&&!M.skip&&!simu&&!!MIRA[k]&&(!M.dis||k==='penalti');
function abreMira(k,o,x,y){const D=dir(o.s),g=px(o.s,1);HUM.p=o;HUM.fila=[];HUM.segura=HUM.pc=null;
 return M.mira={k,o,m:MIRA[k].m,a:Math.atan2(D,0),t:0,f:0,seg:null,ok:null,c:0,x:k==='escanteio'?g-D*8:k==='lateral'?cl(o.x+D*7,3,W-3):g,y:k==='lateral'?(y<34?11:H-11):34,z:k==='penalti'?.8:1.7}}
const forcaM=mi=>mi.seg?Math.min(1,(agora()-mi.seg.t)/TFORCA):0;
// tecla durante a mira: aperta começa a força, solta executa; devolve true se a tecla foi usada aqui
function miraTecla(c,baixo){const mi=M&&M.mira;if(!mi)return false;if(c==='KeyX'&&mi.k==='goleiro'&&mi.o.hold){if(baixo&&!mi.ok)largaGk(mi.o);return true}const k=({KeyS:'S',KeyA:'A',KeyD:'D',KeyC:'C'})[c];if(!k||k==='C'&&mi.m==='gol')return /^Key[XZWQC]$/.test(c);
 if(baixo){if(!mi.ok)mi.seg={k,t:agora()}}else if(mi.seg&&mi.seg.k===k&&!mi.ok){mi.f=forcaM(mi);mi.ok=k;mi.seg=null}return true}
function miraPasso(dt){const mi=M.mira;if(!mi)return;const o=mi.o;mi.t+=dt;const m=hyp(HUM.dx,HUM.dy);
 if(mi.m==='ang'){if(mi.k==='goleiro'&&o.hold&&!o.act){const s=o.s;if(m>.25){const ux=HUM.dx/m,uy=HUM.dy/m,v=3.2*Math.min(1,m),nx=o.x+ux*v*dt,ny=o.y+uy*v*dt;mi.a+=cl(ang(Math.atan2(ux,uy)-mi.a),-5*dt,5*dt);if(area(s,nx,ny,-.6)){o.x=nx;o.y=ny;o.vx=ux*v;o.vy=uy*v}else{o.vx=o.vy=0}}else{o.vx*=.8;o.vy*=.8}}else if(m>.25)mi.a+=cl(ang(Math.atan2(HUM.dx,HUM.dy)-mi.a),-2.4*dt,2.4*dt);if(!o.act)o.yaw=(o.yaw||0)+ang(mi.a-(o.yaw||0))*Math.min(1,dt*9)}
 else if(mi.m==='pt'){if(m>.15){mi.x+=HUM.dx*13*dt;mi.y+=HUM.dy*13*dt}mi.x=cl(mi.x,2,W-2);mi.y=cl(mi.y,2,H-2);if(mi.k==='lateral'){const d=dist(o,mi.x,mi.y),mx=24;if(d>mx){mi.x=o.x+(mi.x-o.x)/d*mx;mi.y=o.y+(mi.y-o.y)/d*mx}if((!o.act||o.act.k==='ergue'&&o.act.t>1.6)&&M.maoB===o)go(o,'ergue',{face:Math.atan2(mi.x-o.x,mi.y-o.y),t:.5})}}
 else{const D=dir(o.s);mi.y=cl(mi.y+HUM.ux*D*3.4*dt,28.6,39.4);mi.z=cl(mi.z+HUM.uy*1.9*dt,.15,3.1);if(mi.k==='falta')mi.c=cl(mi.c+((teclas.has('KeyC')?1:0)-(teclas.has('KeyZ')?1:0))*D*1.5*dt,-1,1)}}
// companheiro na direção da mira; com d, prefere quem está perto dessa distância
function procura(o,a,d,mx=70){const s=o.s,ln=offLine(s);let b=null,v=9;for(const q of act11(s)){if(q===o||q.slot==='G')continue;const l=dist(q,o.x,o.y);if(l<4||l>mx)continue;const e=Math.abs(ang(Math.atan2(q.x-o.x,q.y-o.y)-a));if(e>.5)continue;const p=e*2.6+(d?Math.abs(l-d)*.045:l*.012)+(prog(s,q.x)>ln+.006?.5:0);if(p<v){v=p;b=q}}return b}
// para onde a bola vai com a tecla k e a força f (serve para a cobrança e para o desenho da mira)
function alvoMira(mi,k,f){const o=mi.o,s=o.s,D=dir(s),b=M.b,mao=!!o.hold,ux=Math.sin(mi.a),uy=Math.cos(mi.a),P=(d)=>[cl(o.x+ux*d,1,W-1),cl(o.y+uy*d,1,H-1)],perto=(x,y,r=99)=>{const q=closest(s,x,y).find(q=>q!==o);return q&&dist(q,x,y)<r?q:null};let x,y,q=null,hi=1,T=0,zt=.3,cross=0,tp,ex=0;
 if(mi.m==='ang'){if(k==='C'&&!mao)k='S';
  if(k==='C'){[x,y]=P(14+f*24);q=perto(x,y,10);T=.45+dist(o,x,y)/19;zt=mao?1.1:.15;ex=1}
  else if(k==='S'){q=procura(o,mi.a,0,28);[x,y]=q?[q.x+q.vx*.5,q.y+q.vy*.5]:P(14);q=q||perto(x,y,9);hi=0}
  else if(k==='A'){const d=24+f*36;q=procura(o,mi.a,f<.12?0:d);if(q){T=.75+dist(o,q.x,q.y)*.034;x=q.x+q.vx*T*.5;y=q.y+q.vy*T*.5;zt=.9}else{[x,y]=P(d);q=perto(x,y,14)}}
  else{[x,y]=P(46+f*18);q=perto(x,y,14);zt=0}
  tp=mao?k==='S'||k==='C'?'mao':'punt':hi?'longo':'chapa'}
 else if(mi.m==='pt'){if(k==='S'){q=procura(o,Math.atan2(mi.x-o.x,mi.y-o.y),0,26)||perto(o.x,o.y);x=q.x;y=q.y;hi=0;tp='chapa'}
  else{x=mi.x;y=mi.y;q=perto(x,y);const d=dist(o,x,y);if(mi.k==='escanteio'){cross=1;T=k==='D'?d/25:(.68+d*.034)*(1-f*.22);zt=k==='D'?.8:1.75}else{T=(.5+d*.036)*(1-f*.2);zt=.9}tp='longo'}}
 else if(k==='S'){q=perto(o.x-D*2,o.y);x=q.x;y=q.y;hi=0;tp='chapa'}else{x=px(s,1)-D*8;y=34+cl((mi.y-34)*1.6,-8,8);q=perto(x,y);cross=1;T=.62+dist(o,x,y)*.034;zt=1.75;tp='longo'}
 const d=hyp(x-b.x,y-b.y);if(hi&&!T)T=.75+d*.034;return{x,y,q,hi,T,zt,cross,tp,ex,d}}
// executa: o cobrador corre até a bola e manda para o alvo
function mandaBola(o,al){const s=o.s,er=al.ex?.15:(97-(o.slot==='G'?ha(o,'rep')-6:al.cross?atr(o,'cru'):atr(o,'pas')))*.026*(al.hi?1.7:.7),x=cl(al.x+(R()-.5)*er,.6,W-.6),y=cl(al.y+(R()-.5)*er,.6,H-.6),lim=M.mira&&/goleiro|livre/.test(M.mira.k)&&al.q&&prog(s,al.q.x)>offLine(s)+.006;M.mira=null;o.hold=false;M.think=9;
 bate(o,al.tp,x,y,()=>{release(o);M.offs=!!lim;M.tgt=al.q;M.pp=s;M.ast=o;st(s,'pas');M.cross=!!al.cross;if(al.hi)fly(x,y,al.T,al.zt);else roll(x,y)})}
function cobraHum(k,o,c){const b=M.b,tiroG=k==='penalti'||k==='falta'&&c.ok==='D';c.barr?.();perfil('cobra_'+k);
 if(tiroG){M.mira=null;return corre(o,()=>tiro(o,k,{y:c.y,z:c.z,c:c.c,f:c.f}))}
 const al=alvoMira(c,c.ok,c.f);
 if(k==='lateral'){M.mira=null;go(o,'throw',{face:Math.atan2(al.x-o.x,al.y-o.y)});b.z=1.9;M.own=null;M.maoXY=null;M.pend={t:.42,o,hand:true,fn(){release(o);b.z=2;daMao(o);M.tgt=al.q;const d=dist(o,al.x,al.y);fly(cl(al.x,1,W-1),cl(al.y,1,H-1),al.T||.45+d*.034,al.hi?al.zt:.5)}};return}
 corre(o,()=>mandaBola(o,al))}
// v28: X larga a bola no chão; o goleiro domina e joga como jogador de linha até perder a bola
function largaGk(o){const b=M.b,f=o.yaw||0;M.mira=null;o.hold=false;M.gkJoga=o;go(o,'dom',{m:pe(o.p)});Object.assign(b,{x:o.x+Math.sin(f)*.55,y:o.y+Math.cos(f)*.55,z:0,vx:o.vx,vy:o.vy,vz:0});M.think=.6;HUM.p=o;say(`${o.p.n} larga a bola no chão e sai jogando.`)}
// goleiro com a bola em jogo: o técnico escolhe; depois de 7 s ele decide sozinho
function miraGoleiro(){const o=M.own;if(M.gkJoga&&M.gkJoga!==o)M.gkJoga=null;if(M.gkJoga&&o===M.gkJoga&&!o.hold)return;const g=o&&o.s===HUM.s&&o.slot==='G'&&!M.pend&&!(M.wait>0)&&!M.go&&!M.skip&&!simu&&!M.dis,mi=M.mira;if(!g){if(mi&&mi.k==='goleiro')M.mira=null;return}
 if(!mi||mi.o!==o||mi.k!=='goleiro'){if(o.act&&o.act.k==='dive')return;abreMira('goleiro',o);return}if(mi.ok){perfil('goleiro_'+mi.ok);mandaBola(o,alvoMira(mi,mi.ok,mi.f));return}
 if(mi.t>7&&!mi.seg&&(mi.r=(mi.r||0)-.04)<=0){mi.r=.25;decide(o)}}
// chute mirado: velocidade, erro pela qualidade do cobrador e pelo excesso de força, e alcance do goleiro
const velM=f=>18+f*13;
function mirado(o,k,m,kind,dg){const pen=kind==='penalti',par=pen?(ha(o,'fri')+ha(o,'par'))/2:ha(o,'par'),f=m.f,er=cl((98-par)*.011,.05,.45)*(1+Math.max(0,f-.8)*4+(pen?0:dg*.02)),spd=velM(f),ty=m.y+(R()-.5)*2*er*1.3,zh=Math.max(.12,m.z+(R()-.5)*2*er+Math.max(0,f-.9)*7),dy=Math.abs(ty-34),T=dg/spd;let res='gol',gy=null;
 if(pen){const r=R();gy=34+(r<.36?-1:r<.72?1:0)*2.5}
 if(dy>3.78||zh>2.56)res='fora';else if(dy>3.6||zh>2.4)res='trave';else if(!k.off){let pd;if(pen){const ts=dy<.9?0:Math.sign(ty-34),gs=Math.sign(Math.round(gy-34));pd=ts===gs?cl(1.02-dy/3.66*.6-(zh>1.4?.2:0)-(f-.4)*.35+(ha(k,'pen')-76)*.01,.06,.95):ts?.02:.14}
  else{const al=(.8+Math.max(0,T-.4)*5.4)*(1+(ha(k,'ela')-76)*.008),r=hyp(ty-k.y,Math.max(0,zh-1.1)*1.1)/al;pd=cl(1.02-r*r*r*.95+(ha(k,'pos')-76)*.006,.08,.97)}if(R()<pd)res='def'}
 return{res,ty,zh,gy,spd,sw:pen?0:(m.c||0)*13}}
// a barreira segura a bola que passa baixa por cima dela: é preciso subir, dar efeito ou mirar por fora
function bateBarreira(o,s,dg,txt){const b=M.b,v=hyp(b.vx,b.vy)||1;let h=null;for(const q of M.barr||[]){if(q.off)continue;const t=((q.x-b.x)*b.vx+(q.y-b.y)*b.vy)/(v*v);if(t<=0)continue;const y=b.y+b.vy*t+b.sw*t*t/2,x=b.x+b.vx*t,z=b.z+b.vz*t-GR*t*t/2;if(hyp(x-q.x,y-q.y)<.42&&z<(/^pula/.test(q.act?.k)?2.12:1.85)&&z>0&&(!h||t<h.t))h={t,q}}
 if(!h)return false;M.pend={t:h.t,o:h.q,air:true,fn(){trava(h.q,o,s,dg,txt)}};return true}
// pontos do caminho previsto, para o desenho
function miraPts(){const mi=M.mira;if(!mi)return null;const b=M.b,o=mi.o,f=mi.seg?forcaM(mi):mi.ok?mi.f:.5,k=mi.ok||mi.seg?.k||(mi.m==='gol'?'D':'A'),L=[];let T,v,sw=0,z0=mi.k==='lateral'?2:b.z;const a0=[b.x,b.y];
 if(mi.m==='gol'&&k==='D'){const gx=px(o.s,1),dg=toGoal(o.s,b.x,b.y);T=dg/velM(f);sw=mi.k==='falta'?mi.c*13:0;v=[(gx-b.x)/T,(mi.y-b.y)/T-sw*T/2,(mi.z-z0+GR*T*T/2)/T];for(let i=1;i<=20;i++){const t=T*i/20*.72;L.push([a0[0]+v[0]*t,a0[1]+v[1]*t+sw*t*t/2,Math.max(.1,z0+v[2]*t-GR*t*t/2)])}return{L,gol:[gx,mi.y,mi.z],f,k}}
 const al=alvoMira(mi,k,f);T=al.hi?al.T:1;v=[(al.x-a0[0])/T,(al.y-a0[1])/T,al.hi?(al.zt-z0+GR*T*T/2)/T:0];for(let i=1;i<=24;i++){const t=T*i/24;L.push([a0[0]+v[0]*t,a0[1]+v[1]*t,al.hi?Math.max(.1,z0+v[2]*t-GR*t*t/2):.1])}return{L,alvo:[al.x,al.y],q:al.q,f,k}}
function hudMira(){const e=$('#mira');if(!e)return;const mi=M.mira,v=mi&&!M.rep&&!M.done;e.style.display=v?'block':'none';if(!v)return;const f=mi.seg?forcaM(mi):0,h=`<b>${MIRA[mi.k].n}: ${mi.o.p.n}</b><p>${mi.k==='goleiro'&&!mi.o.hold?MIRA.meta.t:MIRA[mi.k].t}</p>`;if(e.h0!==h){e.h0=h;e.innerHTML=h+'<u><s></s></u>'}const s=e.querySelector('s');s.style.width=Math.round(f*100)+'%';if(mi.k==='falta')tutFalta(e,mi,f);s.style.background=f>.9&&mi.m==='gol'?'#ff4030':f>.5?'#ffd23f':'#6be36b'}
// no pênalti contra, as setas também escolhem o lado do goleiro
function defendePen(){if(!M.esc||M.esc.v||!M.rit||M.rit.k!=='penalti'||M.rit.s===HUM.s)return;const D=dir(M.rit.s),g=Math.abs(HUM.dy)>.5?Math.sign(HUM.dy):teclas.has('KeyS')?0:null;if(g==null)return;document.querySelector(`#cto [data-x="${g*D}"]`)?.click()}

// ===== PULAR: replay e comemoração (Espaço, Enter, Esc, clique ou botão do controle) =====
function pula(){if(!M||M.done)return false;const gol=M.cel&&M.inNet&&M.wait>.5&&!M.dis;if(M.rep)G3?.stop();else if(!gol)return false;M.want=0;if(gol){M.fe=null;M.wait=.5}M.snap=1;return true}
document.addEventListener('keydown',e=>{if(!M||e.repeat||$('#dlg')?.open)return;const c=e.code;if(/^(Space|Enter|Escape)$/.test(c)||M.rep&&/^Key[XSADC]$/.test(c))if(pula()){e.preventDefault();e.stopImmediatePropagation()}},true);
// a torcida só aparece no gol quando o placar pede: 3x0 e 3x1 sempre; 3 gols ou 2 de vantagem às vezes, nunca no começo
function mostraTorc(s){const g=M.sc[s],d=g-M.sc[1-s];if(g===3&&d>=2)return true;if(g>3&&d>=2)return R()<.6;return(g>=3||d>=2)&&mn()>=25&&R()<.45}

// v28: tutorial ao vivo da falta: o que a força e o efeito fazem, com dica pela distância (nas 3 primeiras faltas aparece completo)
function tutFalta(e,mi,f){let d=e.querySelector('.tut');if(!d){d=document.createElement('div');d.className='tut';d.style.cssText='margin-top:6px;font-size:12px;line-height:1.35;opacity:.95';e.appendChild(d);let n=0;try{n=+localStorage.getItem('prancheta_tutFalta')||0;localStorage.setItem('prancheta_tutFalta',n+1)}catch(x){}mi.tutN=n}
 const dg=toGoal(mi.o.s,M.b.x,M.b.y),c=mi.c,fz=f<=0?'segure D para encher':f<.35?'fraca: a bola cai antes do gol':f<.75?'boa: passa a barreira e desce':f<.9?'forte: vai no ângulo':'demais: a bola sobe',ef=Math.abs(c)<.08?'reto':(c>0?'curva para um lado':'curva para o outro')+' ('+Math.round(Math.abs(c)*100)+'%)',
  dica=dg<21?'Perto: força média e muito efeito, por cima da barreira.':dg<30?'Média distância: força 60 a 80% e um pouco de efeito.':'Longe: chute com força alta e pouco efeito, ou lance na área com A.',
  h=`<p>Força: <b>${f>0?Math.round(f*100)+'% · ':''}${fz}</b><br>Efeito (C e Z): <b>${ef}</b><br>${dica}</p>`+(mi.tutN<3?'<p><b>Como bater:</b> 1) mire com as setas onde a bola deve entrar; 2) dê efeito com C ou Z (segure para curvar mais); 3) segure D, olhe a barra e solte. Verde é fraco, amarelo é bom, vermelho sobe.</p>':'');if(d.h0!==h){d.h0=h;d.innerHTML=h}}
