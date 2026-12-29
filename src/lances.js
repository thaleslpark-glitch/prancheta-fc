// ===== LANCES: integridade física, divididas no chão e no alto, bola no corpo, faltas, cartões e brigas =====
const itg=p=>{if(p.iid!==p.p.id){p.iid=p.p.id;p.it=100;p.zn={};p.les=null}return p.it},DK=1.55,FORTE=29,ZNM={cabeca:'cabeça',tronco:'tronco',braco:'braço',perna:'perna',pe:'pé'};
// registra o lance visto; na partida vitrine o diretor prefere o que ainda não apareceu
function lance(n,p){const v=M.vis||(M.vis={});v[n]=(v[n]||0)+1;if(M.skip||M.dis)return;const e=$('#lance');if(!e)return;e.innerHTML=`<b>${n}</b>${p?`<span>${p.p.n}</span>`:''}${M.vit?`<small>Vitrine: ${Object.keys(v).length} lances diferentes</small>`:''}`;e.className='on';clearTimeout(e.h);e.h=setTimeout(()=>e.className='',1900)}
const novo1=n=>M.vit&&!(M.vis&&M.vis[n]),sorteia=(L,w)=>{let t=0;const P=L.map(x=>{const v=w(x);t+=v;return v});let r=R()*t;for(let i=0;i<L.length;i++)if((r-=P[i])<=0)return L[i];return L[L.length-1]};
// cada pancada tira integridade de uma parte do corpo; no zero, ou num golpe muito forte, o jogador se machuca
function dano(p,v,z='tronco'){if(!M||M.dis||p.off)return;itg(p);const sd=M.sd[p.s];v*=DK*(.75+R()*.5)*(1.3-ha(p,'res')*.004)*(p.slot==='G'?.6:1)*(sd.me&&S.tre==='fis'?.85:1);p.it=Math.max(0,p.it-v);p.zn[z]=(p.zn[z]||0)+v;if(!p.les&&(p.it<=0||v>FORTE&&R()<(v-FORTE)*.03)){p.les={z,f:v>FORTE,t:4};go(p,'dor',{m:R()<.5?1:-1});p.cd=9}}
// o atendimento acontece quando a bola para; se ela demorar a parar, acontece com o jogo andando
function atende(ja){if(!ja&&M.wait<=0&&!M.shot&&!M.skip){const q=[...act11(0),...act11(1)].find(p=>p.les&&p.les.t<=0&&p.slot!=='G'&&M.sd[p.s].subs<5&&bench(M.sd[p.s]).length);if(q){const s=M.own?M.own.s:M.lastT??q.s,x=cl(prog(s,M.b.x)>.62?px(s,.62):M.b.x,2,W-2),y=cl(M.b.y,2,H-2);snd('apitoF');say(`O árbitro para o jogo para o atendimento de ${q.p.n}.`);parado();intervalo(1.4,()=>setPiece('livre',s,x,y));return}}/* v28: lesão com maca para o jogo */
 for(const s of[0,1])for(const p of[...act11(s)])if(p.les&&(ja||p.les.t<=0)){const L=p.les,sd=M.sd[s];p.les=null;if(p.slot==='G'){p.it=Math.max(p.it,30);continue}const tem=sd.subs<5&&bench(sd).length;p.p.inj=L.f?1+(R()*R()*5|0):1;st(s,'les');lance('Lesão: '+ZNM[L.z],p);
  say(`🚑 ${p.p.n} se machuca (${L.f?'pancada forte':'acúmulo de pancadas'}, ${ZNM[L.z]})${tem?' e precisa sair':L.f?'':' e segue mancando'}.`);if(!tem&&!L.f){p.it=12;continue}
  if(sd.me&&!M.skip&&$('#sb')&&tem&&!$('#dlg')?.open)subDlg(p);else autosub(p)}limpa()}
const porTras=(q,o)=>{const a=Math.atan2(q.x-o.x,q.y-o.y),v=hyp(o.vx,o.vy)>1.5?Math.atan2(o.vx,o.vy):o.yaw||0;return Math.abs(ang(a-v))>2.15};

// [nome, posição (f frente, l lado, t por trás, v velocidade, c chuva, q bola quicando, b beira do campo, 3 terceiro jogador), peso, gesto de A, gesto de B, zona e dano de A, zona e dano de B, chance de queda A e B, falta de A (d direta, p jogo perigoso), gravidade, narração]
const CHAO_D=[
['Pé com pé','f',9,'divid','divid','pe',3,'pe',5,.06,.35,'',0,'$A e $B dividem pé com pé.'],
['Bola prensada','f',9,'divid','divid','perna',3,'perna',4,.12,.4,'',0,'Bola prensada entre $A e $B.'],
['Canelada','f',5,'divid','divid','perna',5,'perna',9,.1,.5,'d.25',.15,'$A acerta a canela de $B na dividida.'],
['Ombro a ombro','l',10,'ombro','ombro','tronco',2,'tronco',4,.02,.35,'',0,'$A ganha de $B no ombro a ombro.'],
['Carrinho frontal','fv',4,'slide','divid','perna',3,'perna',9,0,.7,'d.35',.4,'$A chega de carrinho em $B.'],
['Carrinho lateral','lv',5,'slide','stum','perna',2,'pe',8,0,.65,'d.3',.35,'Carrinho lateral de $A em $B.'],
['Carrinho por trás','t',.6,'slide','stum','perna',2,'perna',15,0,.95,'d.9',.9,'$A dá carrinho por trás em $B.'],
['Carrinho duplo','fv',3,'slide','slide','perna',5,'perna',6,0,0,'',0,'$A e $B vão de carrinho na mesma bola.'],
['Tesoura','l',.8,'slide','stum','perna',2,'perna',17,0,1,'d.95',.85,'$A dá uma tesoura em $B.'],
['Rasteira','lt',2.5,'stand','stum','pe',1,'pe',8,0,.95,'d.8',.3,'$A passa uma rasteira em $B.'],
['Pisão no pé','fl',2.5,'pisao','manca','pe',0,'pe',9,0,.3,'d.55',.4,'$A pisa no pé de $B.'],
['Solada','f',.9,'solada','stum','pe',1,'perna',18,0,.9,'d.95',.9,'$A entra de sola em $B.'],
['Joelho com joelho','f',2.5,'divid','divid','perna',9,'perna',12,.4,.6,'',0,'Joelho com joelho entre $A e $B.'],
['Paulistinha','lt',2.5,'joelhada','manca','perna',1,'perna',11,0,.35,'d.45',.3,'$A acerta o joelho na coxa de $B.'],
['Proteção de corpo','t',6,'protbola','stum','tronco',2,'tronco',2,0,.15,'',0,'$A protege a bola e segura a pressão de $B.'],
['Giro no marcador','t',4,'giracorpo','perdido','tronco',1,'tronco',2,0,.15,'',0,'$A gira em cima de $B.'],
['Jogo de corpo','l',8,'ombro','stum','tronco',2,'tronco',5,0,.45,'d.12',.1,'$A desloca $B no corpo.'],
['Cotovelada no tronco','l',1.2,'cotov','manca','braco',1,'tronco',11,0,.3,'d.75',.6,'$A solta o cotovelo em $B.'],
['Braço no peito','l',3,'segura','stum','braco',1,'tronco',4,0,.2,'d.5',.15,'$A segura $B com o braço no peito.'],
['Puxão de camisa','t',3.5,'puxa','stum','braco',1,'tronco',3,0,.35,'d.8',.3,'$A puxa a camisa de $B.'],
['Toque de bico','f',6,'bico','divid','pe',2,'pe',3,0,.2,'',0,'$A chega antes e toca de bico.'],
['Esticada de perna','l',6,'stand','divid','perna',2,'pe',3,.1,.2,'',0,'$A estica a perna e tira de $B.'],
['Peito na bola','fq',8,'peitada','peitada','tronco',4,'tronco',6,.05,.35,'',0,'$A e $B disputam de peito.'],
['Pé alto na bola quicando','fq',7,'pealto','recua','perna',1,'tronco',6,0,.2,'p.75',.4,'$A levanta demais o pé perto de $B.'],
['Cabeça baixa na bola','fq',4,'mergulha','recua','cabeca',5,'pe',1,.4,0,'p.7',.1,'$A abaixa a cabeça na altura do pé de $B.'],
['Escorregão na chuva','c',9,'stum','divid','tronco',4,'pe',1,.95,.1,'',0,'$A escorrega na grama molhada diante de $B.'],
['Prensa na lateral','b',12,'ombro','stum','tronco',2,'tronco',5,0,.4,'',0,'$A prensa $B na linha lateral.'],
['Sanduíche','3',7,'ombro','stum','tronco',3,'tronco',9,0,.75,'d.45',.3,'$B fica no sanduíche da marcação.'],
['Trombada de frente','fv',2.5,'ombro','ombro','tronco',10,'tronco',12,.55,.85,'',0,'$A e $B trombam de frente.'],
['Tropeço nas pernas','lt',4,'stum','stum','pe',3,'pe',4,.3,.7,'',0,'$A e $B se enroscam e tropeçam.'],
['Sola na bola','f',5,'pisao','divid','pe',3,'pe',3,0,.2,'',0,'$A trava a bola com a sola diante de $B.'],
['Tranco nas costas','t',2,'empurra','stum','tronco',1,'tronco',8,0,.85,'d.85',.35,'$A dá um tranco nas costas de $B.'],
['Calço por baixo','t',1.6,'stand','stum','pe',1,'pe',9,0,.95,'d.85',.45,'$A calça $B por trás.'],
['Dividida de calcanhar','lt',2,'calc','divid','pe',2,'pe',3,0,.15,'',0,'$A tira de calcanhar na frente de $B.']];
// no alto: gesto só de quem provoca; o rival sobe para cabecear
const ALTO_D=[
['Ombro a ombro no alto','l',10,'header','tronco',2,'tronco',4,.03,.3,'',0,'$A leva vantagem no ombro contra $B.'],
['Disputa limpa no alto','l',8,'header','tronco',1,'tronco',2,0,.06,'',0,'$A sobe mais que $B.'],
['Peito com peito','f',6,'header','tronco',4,'tronco',6,.1,.45,'',0,'$A e $B se chocam peito com peito no ar.'],
['Costas no peito','t',6,'header','tronco',2,'tronco',6,.03,.4,'',0,'$A sobe de costas e $B bate nele.'],
['Choque de costas','l',3,'header','tronco',4,'tronco',6,.1,.4,'',0,'$A e $B batem as costas no ar.'],
['Quadril com quadril','l',4,'header','perna',3,'perna',6,.05,.5,'',0,'$B leva a pior no quadril contra $A.'],
['Cabeça no ombro','l',3,'header','tronco',3,'cabeca',11,0,.5,'',0,'$B bate a cabeça no ombro de $A.'],
['Testa no queixo','f',1.6,'header','cabeca',6,'cabeca',16,.1,.8,'',0,'$A acerta a testa no queixo de $B.'],
['Cabeça na nuca','t',1.6,'header','cabeca',9,'cabeca',12,.25,.6,'',0,'$B acerta a nuca de $A na disputa.'],
['Cotovelo no rosto','l',1.6,'cotoalto','braco',1,'cabeca',17,0,.8,'d.9',.75,'$A abre o cotovelo no rosto de $B.'],
['Braço no pescoço','l',2,'cotoalto','braco',1,'cabeca',8,0,.6,'d.7',.35,'$A acerta o braço no pescoço de $B.'],
['Apoio nas costas','t',3,'apoia','braco',1,'tronco',6,0,.4,'d.75',.2,'$A se apoia nas costas de $B para subir.'],
['Empurrão no ar','t',3,'empurra','braco',1,'tronco',7,0,.85,'d.75',.3,'$A empurra $B no ar.'],
['Joelho nas costas','t',1.5,'joelhoalto','perna',2,'tronco',14,0,.8,'d.85',.5,'$A acerta o joelho nas costas de $B.'],
['Joelho no quadril','f',2,'joelhoalto','perna',3,'perna',9,0,.6,'d.35',.2,'$A sobe com o joelho no quadril de $B.'],
['Cama de gato','t',2,'cama','tronco',3,'tronco',17,0,1,'d.9',.55,'$A faz cama de gato e $B despenca.'],
['Segurada no salto','l',2,'puxa','braco',1,'tronco',3,0,.35,'d.8',.25,'$A segura $B na hora do salto.'],
['Pisada na aterrissagem','l',2.5,'header','pe',2,'pe',12,0,.6,'',0,'$B cai em cima do pé de $A e torce o tornozelo.'],
['Queda de lado','l',5,'header','tronco',1,'tronco',7,0,1,'',0,'$B perde o equilíbrio contra $A e cai de lado.'],
['Tempo errado de bola','f',4,'header','tronco',1,'tronco',5,0,.8,'',0,'$B erra o tempo da bola e cai diante de $A.'],
['Pé alto contra a cabeça','f',1.2,'pealto','pe',1,'cabeca',20,0,.9,'d.95',.85,'$A levanta o pé na cabeça de $B.'],
['Três no alto','3',6,'header','tronco',4,'tronco',6,.2,.6,'',0,'Três sobem juntos e $B leva a pior.'],
['Os dois despencam','f',3,'header','tronco',8,'tronco',9,1,1,'',0,'$A e $B se chocam no alto e caem.']];
const frase=(t,a,b)=>t.replace('$A',a.p.n).replace('$B',b.p.n);
const punir=(t,a,b)=>{if(!t)return 0;return R()<+t.slice(1)*(t[0]==='d'?.42:1)*(t[0]==='d'?[.7,1,1.25][M.sd[a.s].hard]*(inBox(b.s,b.x,b.y)?.3:1):1)?t[0]:0};
const cai=(p,de,f=2.2,alto)=>{if(p.act?.k!=='dor')tomba(p,de,alto?R()<.7?'queda':'qcost':pick(['fall','queda','qcost','qsent']),f)};
function dividida(p,q){const b=M.b,n=DV(),dy=Math.abs(ang((p.yaw||0)-(q.yaw||0))),v=hyp(p.vx-q.vx,p.vy-q.vy),tp=porTras(p,q),tq=porTras(q,p),C=(dy>1.9?'f':tp||tq?'t':'l')+(v>5.5?'v':'')+(M.rain?'c':'')+(b.z>.45?'q':'')+(b.y<3||b.y>H-3?'b':'')+([...act11(0),...act11(1)].some(z=>z!==p&&z!==q&&dist(z,b.x,b.y)<1.9)?'3':'');
 const ok=t=>{const c=t[1],d=c.match(/[flt]/g);return(!d||d.some(x=>C.includes(x)))&&['v','c','q','b','3'].every(x=>!c.includes(x)||C.includes(x))},T=sorteia(CHAO_D.filter(ok),t=>t[2]*(novo1(t[0])?30:1));n.ch++;
 const fo=z=>atr(z,'des')*.5+ha(z,'imp')*.3+R()*26+itg(z)*.06;let A=fo(p)>=fo(q)?p:q;if(T[1].includes('t')&&C[0]==='t')A=tp?p:q;if(/Proteção|Giro/.test(T[0])&&C[0]==='t')A=tp?q:p;const B=A===p?q:p;for(const[z,k]of[[A,T[3]],[B,T[4]]])go(z,k,{face:Math.atan2(b.x-z.x,b.y-z.y),m:pe(z.p)});b.vx*=.15;b.vy*=.15;M.tgt=M.land=null;M.hi=false;for(const z of[A,B]){const l=dist(z,b.x,b.y);if(l>.5){const k=(l-.5)/l;z.act.rx=z.x+(b.x-z.x)*k;z.act.ry=z.y+(b.y-z.y)*k;z.act.ct=.17}z.act.bp=[b.x,b.y,0]}
 M.pend={t:.18,o:p,divd:1,fn(){choca(T,A,B,T.slice(5,9),T[9],T[10],T[11],T[12],T[13],0)}}}
// resultado do contato: dano por parte do corpo, queda, falta ou bola ganha
function choca(T,A,B,[za,da,zb,db],qa,qb,fl,gr,tx,alto){const n=DV();snd('toque');dano(A,da,za);dano(B,db,zb);lance(T[0],A);const forca=alto?!n.qa&&mn()>55:!n.qc&&mn()>50,ca=R()<qa,cb=R()<qb||forca;if(ca){cai(A,B,1.8,alto);n[alto?'qa':'qc']++}if(cb){cai(B,A,2.4,alto);n[alto?'qa':'qc']++}else if(!alto&&B.act?.k!=='dor')tropeca(B,hyp(A.vx-B.vx,A.vy-B.vy)*.9+2,A);
 const f=punir(fl,A,B);if(f||R()<.4||M.vit)say(frase(tx,A,B));if(f==='d'){foul(A,B,/slide/.test(T[3]),{grav:gr,nome:T[0],tras:/trás|Calço/.test(T[0])});return 1}if(f==='p'){perigoso(A,B);return 1}if(alto)return 0;
 st(A.s,'des');nota(A,.06);M.divA=A;if(!ca&&A.act?.k==='slide')crava(A);else if(!ca&&A.act?.k!=='dor'){M.lastT=A.s;A.act=null;give(A);puxa(A)}else{const b=M.b,a=Math.atan2(b.x-A.x,b.y-A.y)+(R()-.5)*1.1,v=5+R()*3; // v28: a bola sai para onde o vencedor empurrou, não para um lado qualquer
 loose(A.s,Math.sin(a)*v,Math.cos(a)*v,R()<.4?3.5:.6);M.lastT=A.s;A.cd=Math.max(A.cd,.25)}return 0}

// disputa no alto: o tipo é escolhido no salto e muda a posição do rival
function rival(w,fx,fy,fz,h){if(fz<1.3)return null;const q=closest(1-w.s,fx,fy).find(q=>!q.act&&q.cd<=0&&dist(q,fx,fy)<2.6);if(!q)return null;DV().al++;const f=w.act.face,X=w.act.rx,Y=w.act.ry,tres=closest(w.s,fx,fy).some(z=>z!==w&&dist(z,fx,fy)<2.4);M.tried.add(q);
 if(w.act.k==='header'&&q.slot!=='G'&&dist(q,fx,fy)<1.5&&fz>1.6&&R()<.2){go(q,'header',{ct:h+.05,rx:fx+Math.sin(f)*.34,ry:fy+Math.cos(f)*.34,face:f+Math.PI,bt:[fx+Math.sin(f)*.02,fy+Math.cos(f)*.02,fz]});M.cab={p:w,q,t:0};return{q,T:null}}
 const T=sorteia(ALTO_D.filter(t=>t[1]!=='3'||tres),t=>t[2]*(novo1(t[0])?30:1)),a=f+(T[1]==='f'?0:T[1]==='t'?Math.PI:(q.x-X)*Math.cos(f)-(q.y-Y)*Math.sin(f)>0?Math.PI/2:-Math.PI/2),d=T[1]==='t'?.5:.56;
 go(q,'header',{ct:h,rx:X+Math.sin(a)*d,ry:Y+Math.cos(a)*d,face:T[1]==='f'?f+Math.PI:f});return{q,T}}
function quedaAlta(w,r){if(!r||!r.T||r.q.off||w.off)return 0;const q=r.q,T=r.T,sob=T[3]!=='header';let A=w,B=q;if(R()<(sob?.75:.2)){A=q;B=w}if(sob)go(A,T[3],{face:Math.atan2(B.x-A.x,B.y-A.y)});return choca(T,A,B,T.slice(4,8),T[8],T[9],T[10],T[11],T[12],1)}
// acrobacia com rival por perto: jogo perigoso sem contato, falta com contato
function acrobacia(w,an){if(an!=='bike'&&an!=='volley'&&an!=='fish')return 0;const q=closest(1-w.s,M.b.x,M.b.y,1)[0];if(!q||q.les)return 0;const d=dist(q,M.b.x,M.b.y);if(d>(an==='fish'?3.8:1.7))return 0;const toca=d<.8||R()<.3,n=an==='bike'?'Bicicleta':an==='volley'?'Voleio':'Peixinho';
 if(an==='fish'){if(R()>.85)return 0;dano(w,12,'cabeca');lance('Peixinho na chuteira',w);say(`${w.p.n} mergulha de cabeça na chuteira de ${q.p.n}.`);return 0}
 if(toca&&R()<.6){dano(q,18,'cabeca');if(q.act?.k!=='dor')tomba(q,w,'qcost',2);lance(n+' acerta o rival',w);say(`${n} de ${w.p.n} acerta ${q.p.n}!`);foul(w,q,false,{grav:.7,nome:'Pé alto'});return 1}
 if(R()<(novo1('Jogo perigoso')?1:.75)){if(!q.act)go(q,'recua');perigoso(w,q,`${n} de ${w.p.n} perto demais de ${q.p.n}: jogo perigoso, tiro livre indireto.`);return 1}return 0}
// cabeça com cabeça: só vale quando as duas cabeças encostam de verdade na cena
function cabecas(dt){const c=M.cab;if(!c)return;c.t+=dt;const{p,q}=c;if(c.t>.55||p.off||q.off){M.cab=null;return}if(c.t<.27)return;{const x=q.x-p.x,y=q.y-p.y,l=hyp(x,y)||1;if(l>.2){const k=Math.min(.5,dt*2.6);p.x+=x/l*k;p.y+=y/l*k;q.x-=x/l*k;q.y-=y/l*k}}let d=null;if(!M.skip&&G3?.cab&&!document.hidden)d=G3.cab(p,q);if(d==null){const L=.2;d=hyp(p.x+Math.sin(p.yaw||0)*L-q.x-Math.sin(q.yaw||0)*L,p.y+Math.cos(p.yaw||0)*L-q.y-Math.cos(q.yaw||0)*L)+.06}M.cabD=d;if(d>.45)return;M.cab=null;const n=DV();n.cc=(n.cc||0)+1;n.qa+=2;snd('trave');dano(p,20+R()*20,'cabeca');dano(q,20+R()*20,'cabeca');for(const[a,b]of[[p,q],[q,p]])if(a.act?.k!=='dor')tomba(a,b,'qcost',1.9);lance('Cabeça com cabeça',p);big('CHOQUE DE CABEÇA!');snd('uh');say(`💥 ${p.p.n} e ${q.p.n} batem cabeça com cabeça!`);
 if(M.shot||M.inNet||M.wait>0)return;const x=cl(M.b.x,2,W-2),y=cl(M.b.y,2,H-2),s=p.s;snd('apitoF');parado();intervalo(2.6,()=>setPiece('livre',s,x,y))}

// bola que bate em quem não a dominava: cada parte do corpo devolve de um jeito
const ZT={cabeca:'na cabeça',tronco:'no corpo',braco:'no braço',perna:'na perna',pe:'no pé'},ZE={cabeca:.55,tronco:.3,braco:.35,perna:.45,pe:.55};
function corpoBola(){const b=M.b,v=hyp(b.vx,b.vy),z=M.shot;if(v<4||z&&(z.kind==='penalti'||z.t<.1))return false;for(const s of[0,1])for(const p of act11(s)){if(p.hb>M.t&&p.hb<M.t+1||z&&(p.slot==='G'||p===z.o)||p.peg||p===M.ult&&(M.ft||0)<.45&&!z||M.cross&&p.s===M.lastS)continue;const dx=b.x-p.x,dy=b.y-p.y;if(dx>.5||dx<-.5||dy>.5||dy<-.5)continue;const d=hyp(dx,dy)||.01;if(d>(p.act&&ABERTO[p.act.k]&&b.z>.8?.5:z?.28:.36))continue;
  const a=p.act,ch=a&&CHAO[a.k]&&a.t>.25,ab=a&&ABERTO[a.k],h=b.z+.11-(a&&SALTO[a.k]&&a.t>.1&&a.t<.5?.5:0);if(h>(ch?.45:1.92)||h<-.1)continue;const lat=Math.abs(dx*Math.cos(p.yaw||0)-dy*Math.sin(p.yaw||0)),Z=ch?'tronco':h>1.52&&!(ab&&lat>.2)?'cabeca':h>.82?lat>(a&&FECHADO[a.k]?.3:.17)&&h<(ab?1.85:1.45)?'braco':'tronco':h>.14?'perna':'pe';
  if(!z&&a&&a.k==='slide'&&b.z<.6&&p!==M.ult){carrPega(p);return true}
  const nx=dx/d,ny=dy/d,k=b.vx*nx+b.vy*ny;if(k>=0)continue;p.hb=M.t+.6;b.vx-=(1+ZE[Z])*k*nx;b.vy-=(1+ZE[Z])*k*ny;b.vx*=.75;b.vy*=.75;b.vz=Z==='cabeca'?2.5:R()*2;b.sw=0;M.ult=p;
  if(v>13){dano(p,(v-10)*.35,Z);if(!a)go(p,Z==='cabeca'?'manca':'stum')}if(z){M.shot=null;M.ft=0;M.hi=false;say(`O chute de ${z.o.p.n} explode ${ZT[Z]} de ${p.p.n}.`)}M.fd=.3;M.lastT=s;M.tried=new Set([p]);M.tgt=M.land=null;M.pp=null;lance('Bola '+ZT[Z],p);
  if(Z==='braco'&&s!==M.lastS){if(R()<(novo1('Mão na bola')?1:ab?.9:a&&FECHADO[a.k]?0:.22))maoBola(p,ab);else if(R()<.7){lance('Braço colado, segue o jogo',p);say(`A bola bate no braço de ${p.p.n}. Braço colado ao corpo, o juiz manda seguir.`)}}return true}return false}
// braço aberto aumenta o corpo: é marcado mesmo sem intenção; braço colado não é
const ABERTO={pulaaberto:1,slide:1,header:1,cotoalto:1,divid:1,encolhe:0,perdido:1},SALTO={header:1,pulaprot:1,pulaaberto:1},FECHADO={protege:1,pulaprot:1,encolhe:1};
function maoBola(p,ab){const o=closest(1-p.s,M.b.x,M.b.y)[0];say(`Mão na bola de ${p.p.n}!${ab?' Braço aberto, ampliou o espaço do corpo.':''}`);lance('Mão na bola',p);go(p,'toqmao');foul(p,o,false,{mao:1,grav:.3})}

// ===== FALTAS E CARTÕES =====
const parado=()=>{M.b.tv=M.ped=M.prox=M.rixa=M.malv=null;M.own=M.tgt=M.shot=M.pend=M.land=M.run=null;M.cab=null;M.pp=null;Object.assign(M.b,{vx:0,vy:0,vz:0,z:0,sw:0})};
// segura o jogo com todos perto de onde estão até a ação seguinte
function intervalo(t,fn){if(M.skip)t=.2;const G=M.go=new Map();for(const s of[0,1])for(const p of act11(s))G.set(p,[cl(p.x,1,W-1),cl(p.y,1,H-1)]);M.rit=null;M.cel=null;M.wait=t;M.after=()=>{M.go=null;fn()}}
function anota(q,cor,mot,L){if(!cor||q.exp||q.off)return'';const sd=M.sd[q.s],cheio=sd.pl.filter(p=>p.exp||p.off&&!p.les).length>=(M.vit?1:2);if(cor===1&&q.yc&&(cheio||R()<.7))return'';if(cor===2&&(q.slot==='G'||cheio)){if(q.yc)return'';cor=1}let dup=false;
 if(cor===1){nota(q,-.3);st(q.s,'ama');if(q.slot==='G'&&q.yc){return''}q.yc++;if(q.yc<2){q.p.y++;L.push({q,cor:1,mot});return`🟨 Cartão amarelo para ${q.p.n} (${sd.t.ab})${mot?': '+mot:''}.`}dup=true;mot='segundo amarelo'}
 q.exp=1;q.p.s=M.vit?0:2;nota(q,-1.5);st(q.s,'ver');L.push({q,cor:2,mot,dup});return`🟥 ${q.p.n} (${sd.t.ab}) está expulso: ${mot||'falta violenta'}!`}
function expulsa(L){for(const c of L)if(c.q.exp){c.q.off=true;c.q.exp=0}limpa()}
function mostra(L,cont){if(!L.length)return cont();if(M.skip){expulsa(L);return cont()}parado();intervalo(L.length*2.7+.3,()=>{M.cart=null;expulsa(L);cont()});M.cart={L,t:0,i:-1}}
function cartPasso(dt){const c=M.cart;c.t+=dt;const i=Math.min(c.L.length-1,c.t/2.7|0),x=c.L[i];if(i!==c.i){c.i=i;M.fe={k:'cartao',t:2.6}}c.u=c.t-i*2.7;if(c.u>.7&&!x.v){x.v=1;snd('apito');if(R()<.5)canta(x.q.s);lance(x.cor===2?x.dup?'Segundo amarelo':'Cartão vermelho':'Cartão amarelo',x.q);const e=$('#cartao');if(e){e.className='on c'+x.cor;e.innerHTML=`<i></i><b>${x.q.p.n}</b><small>${x.cor===2?'Expulso: ':''}${x.mot||(x.cor===2?'falta violenta':'falta dura')}</small>`;setTimeout(()=>e.className='',2000)}if(!x.q.act)go(x.q,'reclama')}}
function foul(q,o,sl,op={}){const s=o.s,sd=M.sd[q.s],pg=prog(s,o.x),box=inBox(s,o.x,o.y),tras=op.tras??porTras(q,o),cob=act11(1-s).filter(z=>z!==q&&z.slot!=='G'&&prog(s,z.x)>pg&&Math.abs(z.y-o.y)<20).length,ataque=pg>.5&&cob<=2,K=[.75,1,1.3][sd.hard]*(1+tenso(q.s)*.5),gr=Math.min(1,(op.grav??.15)+tenso(q.s)*.12);tensao(s,9+gr*16);M.rixa=M.malv=M.ped=M.prox=null;
 if(!op.mao&&!box&&pg>.3&&gr<.45&&!(sl&&tras)&&R()<.35){const m=closest(s,M.b.x+dir(s)*3,M.b.y).find(p=>p!==o&&!p.act&&dist(p,M.b.x,M.b.y)<10);if(m&&free(m.x,m.y,s)>1.6){st(q.s,'fal');if(!LOCK[o.act?.k])go(o,'fall');o.cd=1.4;nota(q,-.1);lance('Lei da vantagem',m);say(`Falta em ${o.p.n}, mas o juiz dá a lei da vantagem.`);give(m);return}}
 const x=cl(op.mao?M.b.x:o.x,1,W-1),y=cl(op.mao?M.b.y:o.y,1,H-1);snd('apitoF');falta(s);st(q.s,'fal');if(!op.mao&&!LOCK[o.act?.k])go(o,sl&&tras?'rola':pick(['fall','queda','qfrente','rola']));/* v28: emoções na falta: grito no carrinho por trás, companheiros cobram o juiz, o infrator se defende */if(!M.skip&&!op.mao){if(sl&&tras){snd('uh');if(R()<.6)say(`${o.p.n} grita e rola no gramado!`)}const rq=['chamajuiz','reclama','aponta','grita'];act11(o.s).filter(p=>p!==o&&p.slot!=='G'&&!p.act&&dist(p,o.x,o.y)<14).slice(0,sl?3:2).forEach((p,i)=>go(p,rq[(i+(o.p.id%4))%4],{face:Math.atan2(o.x-p.x,o.y-p.y)}));if(!LOCK[q.act?.k]&&!q.act)setTimeout0b(q)}o.cd=0;nota(q,-.12);if(!op.nome&&!op.mao)dano(o,sl?tras?16:10:5,sl?'perna':'pe');
 let cor=0,mot='';if(sl&&tras&&ataque){cor=2;mot='carrinho por trás para matar a jogada'}else if(sl&&tras){cor=R()<.1*K?2:1;mot='carrinho por trás'}else{const r=R(),pv=(gr>=.8?.07:gr>=.6?.02:.002)*K,pa=(sl?.5:.16+gr*.7)*K+(ataque?.25:0);cor=r<pv?2:r<pv+pa?1:0;mot=op.mao?'mão na bola':ataque&&cor===1?'matou o contra-ataque':op.nome?op.nome.toLowerCase():sl?'carrinho imprudente':''}
 if(op.cor)cor=op.cor;if(cor===2&&!op.dir&&!(sl&&tras&&ataque)&&!M.vit&&R()<.4)cor=1; // v28: juiz tolerante: parte dos vermelhos vira amarelo (só o carrinho por trás que mata o contra-ataque é sempre vermelho)
 if(novo1('Cartão amarelo')&&!cor)cor=1;else if(novo1('Cartão vermelho')&&mn()>55)cor=2;
 const L=[],c=anota(q,cor,mot,L);if(!op.mao)say(`Falta${sl?tras?' de carrinho por trás':' de carrinho':''} de ${q.p.n} em ${o.p.n}.`);if(c){say(c);tensao(q.s,cor===2?12:4)}if(op.dois){const e=anota(o,1,mot,L);if(e)say(e)}if(sl&&tras)lance('Carrinho por trás com falta',q);
 const bx=inBox(s,x,y),seg=()=>{if(bx){say(op.mao?`PÊNALTI! Mão de ${q.p.n} na área.`:`PÊNALTI! ${q.p.n} derruba ${o.p.n} na área.`,'gol');const pen=()=>{big('PÊNALTI!');setPiece('penalti',s,px(s,1)-dir(s)*11,34)};if(R()<.35){say('O árbitro vai ao monitor do VAR.');big('VAR EM ANÁLISE');parado();M.go=null;M.wait=2.6;M.after=()=>{if(R()<.3){say('VAR: pênalti anulado, segue tiro livre para a defesa.');big('PÊNALTI ANULADO');setPiece('livre',1-s,x,y)}else{say('VAR: pênalti confirmado.');pen()}}}else pen();return}
  setPiece(toGoal(s,x,y)<29&&Math.abs(y-34)<22||humCobra(s,'falta')&&prog(s,x)>=.5?'falta':'livre',s,x,y)}; // v28: no campo de ataque o técnico sempre pode bater direto, tocar ou lançar
 if(!M.dis&&(op.briga||vaiBriga()))briga(q,o,L,seg);else mostra(L,seg)}
// jogo perigoso: sem contato é tiro livre indireto
function perigoso(q,o,txt){const s=o.s,x=cl(o.x,1,W-1),y=cl(o.y,1,H-1);snd('apitoF');falta(s);st(q.s,'fal');say(txt||`Jogo perigoso de ${q.p.n}. Tiro livre indireto.`);lance('Jogo perigoso',q);const L=[],c=anota(q,R()<.2?1:0,'jogo perigoso',L);if(c)say(c);parado();mostra(L,()=>intervalo(.7,()=>setPiece('livre',s,x,y)))}

// ===== BRIGA: só em jogo apertado no placar e na posse; clássico tem o dobro de chance =====
const BRIGA=.25;
function acirrado(){const a=M.sd[0].pos,t=a+M.sd[1].pos||1;return Math.abs(M.sc[0]-M.sc[1])<=1&&Math.abs(a/t-.5)<.08}
function vaiBriga(){if(M.dis)return false;{const n=Math.max(tenso(0),tenso(1));if(!M.vit&&n>.5&&(M.brigou||0)<2&&R()<(n-.4)*.22)return true}if(M.brigou&&!M.vit)return false;if(M.bq===undefined)M.bq=R()<BRIGA*(M.der?2:1)?25+R()*40:999;if(M.vit)return(M.brigou||0)<(mn()>62?2:1)&&mn()>18;return mn()>=M.bq&&acirrado()}
function briga(q,o,L,cont){M.brigou=(M.brigou||0)+1;parado();const cx=cl((q.x+o.x)/2,9,W-9),cy=cl((q.y+o.y)/2,8,H-8),N=s=>act11(s).filter(p=>p!==q&&p!==o&&p.slot!=='G').sort((a,b)=>dist(a,cx,cy)-dist(b,cx,cy)),A=N(q.s),B=N(o.s),T=M.skip?.3:13;
 intervalo(T,()=>{M.brg=null;const pu=(p,c,m)=>{const t=anota(p,c,m,L);if(t)say(t)},dois=R()<.15;pu(q,R()<.35?2:1,'agressão');pu(o,dois?2:1,dois?'agressão':'revide');if(A[0]&&R()<.5)pu(A[0],1,'tumulto');if(B[0]&&R()<.5)pu(B[0],1,'tumulto');for(const s of[0,1])for(const p of act11(s))if(!p.les)p.act=null;mostra(L,cont)});
 M.brg={t:0,x:cx,y:cy,par:[[q,o],[A[0],B[0]]].filter(x=>x[0]&&x[1]),sep:[A[1],B[1],A[2],B[2],A[3]].filter(Boolean),roda:[...A.slice(4),...B.slice(3)],n:0};M.fe={k:'tumulto',t:T-.4,x:cx,y:cy};big('CONFUSÃO EM CAMPO!');lance('Briga em campo',q);say(`🥊 O tempo fecha! ${q.p.n} e ${o.p.n} se estranham e começa o tumulto.`);falta(0);falta(1);snd('uh');if(M.skip)for(const p of[q,o])dano(p,12,'cabeca')}
function brigaPasso(dt){const g=M.brg,G=M.go;if(!G)return;g.t+=dt;const e=g.t,{x,y}=g,olha=(a,b)=>Math.atan2(b.x-a.x,b.y-a.y),liv=p=>!p.off&&!p.act;
 g.par.forEach(([a,b],i)=>{const ox=x+i*2.6-.9,oy=y+(i?1.5:-.4),sep=e>8.2?3.4:e>6.6?1.5:.46;if(i&&e<1.6)return;G.set(a,[ox-sep,oy]);G.set(b,[ox+sep,oy]);const d=dist(a,b.x,b.y);
  if(e>8.2){const P=['provoca','aponta','negacab','grita','cintura'];if(liv(a)&&R()<dt)go(a,P[(i*2+(a.p.id%3))%5],{face:olha(a,b)});if(liv(b)&&R()<dt)go(b,P[(i*2+3+(b.p.id%2))%5],{face:olha(b,a)});return}
  if(d<1.5&&liv(a)&&liv(b)){const[p,q]=R()<.5?[a,b]:[b,a],r=R(),cedo=e<2.4,k=cedo?(r<.4?'peitada':r<.75?'empurra':'puxa'):r<.3?'soco':r<.5?'gancho':r<.7?'empurra':r<.85?'puxa':'peitada',bate=k==='soco'||k==='gancho',esq=bate&&R()<.3;go(p,k,{face:olha(p,q),m:R()<.5?1:-1});const c=bate&&!esq&&++g.n%4===3;go(q,esq?'esquiva':c?'qcost':bate?'levasoco':k==='empurra'||k==='puxa'?'stum':'peitada',{face:olha(q,p)});if(bate&&!esq){snd('toque');dano(q,5,'cabeca')}}});
 g.sep.forEach((p,i)=>{const par=g.par[i%g.par.length],a=par[i%2],b=par[1-i%2];if(e<2+i*.3){G.set(p,[x+Math.cos(i*1.3)*4,y+Math.sin(i*1.3)*3.4]);return}const l=dist(a,b.x,b.y)||1;G.set(p,i<2?[(a.x+b.x)/2,(a.y+b.y)/2+(i?.5:-.5)]:[a.x-(b.x-a.x)/l*.6,a.y-(b.y-a.y)/l*.6+.3]);if(liv(p)&&dist(p,...G.get(p))<1)go(p,['afasta','segura','abracatras','agarra','calma'][i%5],{face:olha(p,a)})});
 if(e>4&&!g.s1){g.s1=1;if(g.sep[0])lance('Turma do deixa disso',g.sep[0]);say('Companheiros entram no meio para separar.')}
 const RG=['maocab','cruza','aponta','calma','cintura','negacab','grita','chamajuiz','reclama','lamenta','provoca'];g.roda.forEach((p,i)=>{const a=1.35+i*3.5/Math.max(1,g.roda.length-1)+Math.sin(e*.45+i*1.7)*.12,rr=4.6+i%2+Math.sin(e*.6+i)*.5;G.set(p,[x+Math.cos(a)*rr,y+Math.sin(a)*(rr-.6)]);if(liv(p)&&dist(p,...G.get(p))<.8&&R()<dt*.45){p.gb=(p.gb??i)+1;go(p,RG[(p.gb*3+i*5)%RG.length],{face:Math.atan2(x-p.x,y-p.y)})}})}
// confusão na arquibancada: um foco de empurra-empurra num setor
function brigaTorc(dt){if(M.dis||M.done)return;if(M.bt===undefined)M.bt=M.vit?[12,58]:R()<.8*(M.der?1.2:1)?[20+R()*60]:[];if(M.bt.length&&mn()>=M.bt[0]&&(M.vit||acirrado()||M.der||Math.max(...(M.ten||[0,0]))>38||mn()>=M.bt[0]+15)&&!TOR.br){M.bt.shift();TOR.br={e:0,s:R()<.5?0:1,m:M};lance('Briga na torcida');say('🚨 Confusão na arquibancada! A segurança corre para separar torcedores.')}if(TOR.br&&(TOR.br.m!==M||(TOR.br.e+=dt)>38))TOR.br=null}

// ===== PARTIDA VITRINE: o diretor procura o que ainda não apareceu =====
function vitrine(){M.vit=1;M.bt=undefined;M.trp=undefined;say('🎬 Partida vitrine: dribles e lances de habilidade aparecem com muito mais frequência.')}
const integ=()=>{const c=v=>v>65?'var(--ok)':v>35?'var(--ac)':'var(--bad)';return`<h2 style="margin-top:6px">Integridade física</h2><div id="itg">${M.sd.map(s=>`<div>${s.pl.filter(p=>!p.off).map(p=>{const v=Math.round(itg(p));return`<p title="${p.p.n}: ${v}%"><span>${p.i+1} ${p.p.n}</span><i><b style="width:${v}%;background:${c(v)}"></b></i></p>`}).join('')}</div>`).join('')}</div>`};
// ===== SAÍDA E ENTRADA DE JOGADOR À VISTA =====
// lesionado sai de maca, carregada por dois maqueiros; nas outras trocas o jogador sai andando.
// o substituto entra pela linha do meio-campo só depois que o outro saiu
function trocaVis(q,novo,lesao){if(M.skip||M.dis){q.p=novo;return}
 const lado=q.y<34?-1:1;q.troca={novo,lesao:!!lesao,f:lesao?0:3,t:M.t,lado,mx:cl(q.x,4,W-4),my:lado<0?-3.6:H+3.6,ma:0};q.off=true;q.tk=null;limpa();if(M.own===q)loose(q.s,(R()-.5)*2,(R()-.5)*2);
 if(lesao){go(q,'maca');q.vx=q.vy=0}}
function trocaFim(q){const c=q.troca;if(!c)return;if(c.f<4){q.p=c.novo;q.act=null;q.alto=0;q.x=W/2+(q.s?2:-2);q.y=c.lado<0?-1.2:H+1.2;q.yc=0;c.f=4;c.t4=M.t;c.mv=1;if(R()<.6)say(`${c.novo.n} entra em campo.`)}}
function setTimeout0b(q){go(q,pick(['negacab','calma','cintura','chamajuiz']))}
function macaNoCampo(){for(const s of[0,1])for(const q of M.sd[s].pl){const c=q.troca;if(c&&c.lesao&&!M.skip&&(c.f<2||c.f===2&&c.my>3.2&&c.my<H-3.2))return true}return false}
function trocas(dt){for(const s of[0,1])for(const q of M.sd[s].pl){const c=q.troca;if(!c)continue;
  if(M.t-c.t>70&&c.f<4)trocaFim(q);
  const vaiA=(x,y,v)=>{const dx=x-c.mx,dy=y-c.my,d=hyp(dx,dy);c.ma=Math.atan2(dx,dy);if(d<v*dt){c.mx=x;c.my=y;return true}c.mx+=dx/d*v*dt;c.my+=dy/d*v*dt;return false};
  // v28: maca em etapas: pousa ao lado, os maqueiros agacham, erguem o jogador, deitam na maca e só então levantam
  const sm=v=>{v=cl(v,0,1);return v*v*(3-2*v)},ends=(x,y,a,r)=>[{x:x+Math.sin(a)*r,y:y+Math.cos(a)*r},{x:x-Math.sin(a)*r,y:y-Math.cos(a)*r}];
  if(c.f===0){c.mv=1;c.mh=.8;c.ck=0;if(c.P==null){const a=q.yaw||0;c.P={x:q.x,y:q.y,a,mx:q.x-Math.sin(a)*.45+Math.cos(a),my:q.y-Math.cos(a)*.45-Math.sin(a)}}if(vaiA(c.P.mx,c.P.my,3.2)){c.f=1;c.mv=0;c.ma0=c.ma;c.gi=Math.max(0,Math.abs(ang(c.P.a-c.ma))*1.3/1.9);c.e=-c.gi}}
  else if(c.f===1&&c.e<0){/* antes de pousar, os dois dão a volta andando até alinhar a maca com o caído (antes giravam agachados, deslizando) */q.vx=q.vy=0;c.e=Math.min(0,c.e+dt);const k=1+c.e/c.gi;c.ma=c.ma0+ang(c.P.a-c.ma0)*(k<.12?k*k/.24:k>.88?.88-(1-k)*(1-k)/.24:k-.06)/(.88);c.mh=.8;c.ck=0;c.mv=1;c.fe=null;c.vira=false}
  else if(c.f===1){q.vx=q.vy=0;const e=c.e+=dt,P=c.P,a=P.a,cx=Math.cos(a),cy=-Math.sin(a),B={x:P.x-Math.sin(a)*.45,y:P.y-Math.cos(a)*.45},me=ends(c.mx,c.my,a,1.3);
   c.ma=a;c.mh=.8-.64*sm(e/.7);let s=sm((e-1.4)/1.4);q.x=P.x+cx*s;q.y=P.y+cy*s;q.yaw=a;q.alto=s>0?.16*s+.5*Math.sin(Math.PI*s):0;
   const be=ends(B.x+cx*s,B.y+cy*s,a,1.1);let fe;
   if(e<.7){fe=ends(c.mx,c.my,c.ma,1.3);c.ck=.5*sm(e/.7);c.mv=0}
   else if(e<1.4){const k=sm((e-.7)/.7);fe=me.map((m,i)=>({x:m.x+(be[i].x-m.x)*k,y:m.y+(be[i].y-m.y)*k}));c.ck=.5+.5*k;c.mv=1}
   else if(e<2.8){fe=be;c.ck=1-.6*Math.sin(Math.PI*s);c.mv=0}
   else if(e<3.4){const k=sm((e-2.8)/.6);fe=be.map((m,i)=>({x:m.x+(me[i].x-m.x)*k,y:m.y+(me[i].y-m.y)*k}));c.ck=1;c.mv=1}
   else{const k=sm((e-3.4)/.8);fe=me;c.mh=.16+.64*k;q.alto=c.mh;c.ck=1-k;c.mv=0}
   c.fe=fe;c.vira=e<3.4;if(e>=4.2){c.f=2;q.alto=1;c.fe=null;c.ck=0;c.vira=false}}
  else if(c.f===2){c.mv=1;c.mh=.8;const ty=c.lado<0?-4.2:H+4.2,h=Math.atan2(0,ty-c.my),df=ang(h-c.ma);c.ma+=cl(df,-dt*1.6,dt*1.6);const v=2.1*Math.max(0,Math.cos(df));let ok=false;if(Math.abs(c.my-ty)<v*dt+.01){c.my=ty;ok=true}else c.my+=Math.sign(ty-c.my)*v*dt;q.x=c.mx+Math.sin(c.ma)*.45;q.y=c.my+Math.cos(c.ma)*.45;q.vx=q.vy=0;q.yaw=c.ma;if(ok){c.vazia={x:c.mx,y:c.my};trocaFim(q)}}
  else if(c.f===3){move(q,cl(q.x,W/2-22,W/2+22),c.lado<0?-1:H+1,1.7,dt,false);if(q.y<0||q.y>H)trocaFim(q)}
  else if(c.f===4){if(c.vazia){c.mx=c.vazia.x;c.my+=(c.lado)*dt*2;if(Math.abs(c.my-34)>42)c.vazia=null}
   move(q,q.x,c.lado<0?2.5:H-2.5,4.2,dt,false);if(q.y>1.5&&q.y<H-1.5){q.off=false;q.troca=null;limpa()}}
  if(c.lesao&&c.f<4&&M.wait>0)M.wait=Math.max(M.wait,.4)}macaBtn()}
function pulaMaca(){for(const s of[0,1])for(const q of M.sd[s].pl){const c=q.troca;if(c&&c.lesao&&c.f<4){c.vazia=null;trocaFim(q)}}}
function macaBtn(){if(typeof document==='undefined'||typeof document.getElementById!=='function')return;const on=M.sd.some(sd=>sd.pl.some(q=>q.troca&&q.troca.lesao&&q.troca.f<4));let b=document.getElementById('pmaca');if(!b){if(!on)return;const h=document.getElementById('host3');if(!h||!h.parentNode)return;b=document.createElement('button');b.id='pmaca';b.textContent='Pular maca ⏭';b.style.cssText='position:absolute;right:12px;bottom:12px;z-index:5;font:bold 14px Tahoma;padding:6px 12px;border-radius:8px;border:2px solid #f0d070;background:#1f4d2a;color:#fff;cursor:pointer';b.onclick=()=>{pulaMaca();b.style.display='none'};h.parentNode.append(b)}b.style.display=on?'':'none'}
