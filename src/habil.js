// ===== HABILIDADES: goleiro e linha têm pontos fortes próprios, que mudam alcance, reação e decisão =====
const GKA={ref:'Reflexo',ela:'Elasticidade',mao:'Mãos firmes',sai:'Saída do gol',pos:'Posicionamento',pen:'Pega-pênalti',rep:'Reposição'},GKK=Object.keys(GKA);
const LIN={imp:['Impulsão',{D:3,M:-2,A:2}],res:['Resistência',{D:0,M:4,A:-2}],par:['Bola parada',{D:-9,M:4,A:1}],fri:['Frieza',{D:0,M:1,A:3}]},LIK=Object.keys(LIN);
const hab=(p,k)=>{const g=GKK.indexOf(k),i=g<0?20+LIK.indexOf(k):g;return(g<0?LIN[k][1][p.pos]??-15:0)+Math.round(hsh(p.id,40+i)*18-9)+(tra(p)===k?4:0)};
const ha=(q,k)=>q.off?40:eff(q.p,q.slot)+hab(q.p,k);
// nível do goleiro para cada tipo de finalização
const gkN=(k,kind,dg)=>k.off?40:kind==='penalti'?ha(k,'pen')*.6+ha(k,'ela')*.4:kind==='falta'?ha(k,'ela')*.5+ha(k,'pos')*.5:dg<10?ha(k,'ref')*.6+ha(k,'pos')*.25+ha(k,'ela')*.15:ha(k,'ela')*.4+ha(k,'pos')*.4+ha(k,'ref')*.2;
const barH=p=>{const L=p.pos==='G'?GKK.map(k=>[GKA[k],p.r+hab(p,k)]):[...AK.map(k=>[ATR[k][0],p.r+aoff(p,k)]),...LIK.map(k=>[LIN[k][0],p.r+hab(p,k)])];return L.map(([n,v])=>{v=cl(v,5,99);return`<tr><td>${n}</td><td>${bar(v,v>=84?'#c8962a':'#1084d0')} ${v}</td></tr>`}).join('')};

// ===== BOLA PARADA: cada momento tem o seu ritual antes do apito =====
const RITW={penalti:6.2,falta:5.8,escanteio:4.6,lateral:2.6,meta:3};
function ritual(dt){const r=M.rit,b=M.b,o=r.o,G=M.go;if(!G||!o||o.off)return;
 if(r.k==='penalti'&&M.esc&&!M.esc.v&&M.wait<1&&(M.esc.t+=dt)<7)M.wait+=dt;
 const e=r.e+=dt,D=dir(r.s),k=keeper(1-r.s),ok=p=>!p.off&&!p.act&&hyp(p.vx,p.vy)<1,um=(n,c,f)=>{if(!r[n]&&c){r[n]=1;f()}},perto=dist(o,b.x,b.y)<1.1,fb=Math.atan2(b.x-o.x,b.y-o.y);
 // corte de câmera: quando a cena abre, todos já estão a poucos passos do lugar
 um('corte',r.k!=='meta'&&gfx!=='2d'&&e>.6,()=>{for(const[p,q]of G){const d=dist(p,q[0],q[1]),m=p===o?1.6:p.slot==='G'?1:3;if(d>m){p.x=q[0]+(p.x-q[0])/d*m;p.y=q[1]+(p.y-q[1])/d*m;p.vx=p.vy=0;p.act=null;p.yaw=Math.atan2(b.x-p.x,b.y-p.y)}}M.cena={k:r.k,s:r.s,x:r.x,y:r.y,e:0};M.snap=1});
 if(r.k==='lateral'){um('a',perto&&ok(o)&&e>.25,()=>go(o,'pega',{face:fb}));um('b',r.a&&e>.6&&(!o.act||o.act.t>.42),()=>{M.maoB=o;go(o,'ergue',{face:Math.atan2(D*.5,b.y<34?1:-1)})});return}
 um('a',perto&&ok(o)&&e>.3,()=>go(o,'ajeita',{face:fb}));
 um('b',r.a?!o.act:e>RITW[r.k]*.55,()=>G.set(o,r.p2));
 const la=r.b&&dist(o,...r.p2)<.45&&ok(o);
 if(r.k==='escanteio'){um('c',la,()=>go(o,'braco',{face:fb}));um('k1',e>1&&ok(k),()=>go(k,'aponta',{face:fb+Math.PI}));
  for(const[p,q]of G)if(p!==o&&p.slot!=='G'&&prog(r.s,q[0])>.82&&ok(p)&&R()<dt*.55){const z=closest(1-p.s,p.x,p.y)[0];if(z&&dist(z,p.x,p.y)<2.6)go(p,'empurra',{face:Math.atan2(z.x-p.x,z.y-p.y)});else q[1]+=(R()-.5)*1.6}}
 else if(r.k!=='meta'){um('c',la,()=>go(o,'respira',{face:fb}));um('k1',e>1.5&&ok(k),()=>go(k,r.k==='falta'?'aponta':'abre',{face:Math.atan2(-D,0),m:b.y>34?1:-1}));um('k2',r.k1&&e>3.3&&ok(k),()=>go(k,'abre',{face:Math.atan2(-D,0)}));
  if(r.k==='penalti'&&r.k1&&M.wait>.5){const q=G.get(k);if(q)q[1]=34+Math.sin(e*2.4)*.55}
  if(r.k==='falta'&&e>2)for(const p of r.bar||[])if(ok(p)&&dist(p,...G.get(p))<.5)go(p,'protege',{face:Math.atan2(b.x-p.x,b.y-p.y)})}
 if(r.k==='penalti'||r.k==='falta')if((r.pu=(r.pu||0)-dt)<=0&&e>1.6){r.pu=M.wait<1.4?.55:.85;if(M.spd<4)snd('pulso')}
 um('ap',M.wait<.45,()=>snd('apito'))}
function fimEsc(){$('#cto')?.remove?.();M.esc=null}
// cobrança de pênalti do usuário: escolhe o canto do chute ou do goleiro
function escolha(o,k){fimEsc();M.cto=null;if(M.skip||simu||!$('#stage')||humCobra(o.s,'penalti'))return;const t=M.sd[o.s].me,g=M.sd[k.s].me,D=dir(o.s),d=document.createElement('div');d.id='cto';
 d.innerHTML=`<p><b>${o.p.n}</b> <small>frieza ${cl(o.p.r+hab(o.p,'fri'),5,99)}</small> x <b>${k.p.n}</b> <small>pega-pênalti ${cl(k.p.r+hab(k.p,'pen'),5,99)}</small></p>`+(t||g?`<p>${t?'Onde bater?':'Para que lado o goleiro pula?'}</p><div class="g${t?' t':''}">${(t?[[-1,1,'↖ Alto'],[0,1,'↑ Cavada'],[1,1,'Alto ↗'],[-1,0,'← Rasteiro'],[0,0,'Meio'],[1,0,'Rasteiro →']]:[[-1,0,'← Esquerda'],[0,0,'Fica no meio'],[1,0,'Direita →']]).map(([x,h,n])=>`<button data-x="${x}" data-h="${h}">${n}</button>`).join('')}</div>`:'');
 d.onclick=e=>{e.stopPropagation();const q=e.target.closest('button');if(!q||!M)return;const x=+q.dataset.x*D;M.cto=t?{t:x,h:+q.dataset.h}:{g:x};if(M.esc)M.esc.v=1;d.querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===q))};
 $('#stage').append(d);M.esc={t:0,v:t||g?0:1}}
// resultado do pênalti: depende do canto do chute, do lado do goleiro e de quem está batendo
function penal(o,k,xg){const c=M.cto||{},ai=()=>{const r=R();return r<.42?-1:r<.84?1:0},ts=c.t??ai(),th=c.h??(R()<.35?1:0),gs=c.g??(R()<cl((ha(k,'pen')-74)*.012,0,.22)?ts:ai()),ig=ts===gs;M.cto=null;
 const p=cl(ig?xg-(ts?.22:.44)+(th?.13:0):xg+.2-(th?.08:0),.12,.97),q=R(),r=(q-p)/(1-p),sg=ts||(R()<.5?-1:1);let res=q<p?'gol':ig?(r<.87?'def':r<.93?'trave':'fora'):r<.45?'trave':'fora';if(!ts&&res==='trave')res='fora';
 const ty=res==='fora'?34+(ts?ts*(4.2+R()*1.8):sg*R()):res==='trave'?34+sg*3.66:res==='def'?34+(ts?ts*(1.1+R()*1.5):sg*R()*.4):34+(ts?ts*(1.9+R()*1.3):sg*R()*.5),zh=res==='fora'&&(!ts||th)?2.9+R()*1.2:th?(ts?1.5+R()*.6:1.3+R()*.6):.15+R()*.55;
 return{res,ty,zh,gy:34+gs*2.5,cav:!ts&&th}}

// ===== DISPUTA POR PÊNALTIS (Copa empatada e modo treino) =====
function disputa(){const f=s=>act11(s).filter(p=>p.slot!=='G').sort((a,c)=>ha(c,'fri')+ha(c,'par')-ha(a,'fri')-ha(a,'par'));M.dis={g:[[],[]],v:null,ord:[f(0),f(1)]};M.cel=null;M.inNet=false;M.own=M.tgt=M.shot=M.pend=M.land=null;M.go=null;Object.assign(M.b,{vx:0,vy:0,vz:0,z:0});say(M.treino?'Treino de pênaltis: cinco cobranças para cada lado.':'Empate! A vaga será decidida nos pênaltis.');big(M.treino?'TREINO':'PÊNALTIS!');M.wait=2;M.after=proxPen}
function proxPen(){const d=M.dis,[a,c]=d.g,n=x=>x.reduce((p,q)=>p+q,0),x=n(a),y=n(c),la=Math.max(0,5-a.length),lc=Math.max(0,5-c.length);M.cel=null;M.inNet=false;
 if(a.length===c.length&&a.length>=5?x!==y:la+lc>0&&(x>y+lc||y>x+la)){d.v=x>y?0:1;M.done=true;fimEsc();const t=M.sd[d.v].t;say(`${t.n} vence nos pênaltis por ${Math.max(x,y)} a ${Math.min(x,y)}!`,'gol');big(t.n.toUpperCase()+' VENCE!');snd('gol');return}
 const s=a.length<=c.length?0:1,o=d.ord[s][d.g[s].length%d.ord[s].length];M.half=s?2:1;M.t=HALF+1;M.sd.forEach(z=>z.pl.forEach(p=>{p.act=null;p.lockYaw=false}));M.snap=1;setPiece('penalti',s,px(s,1)-dir(s)*11,34,o)}
function fimPen(z){const d=M.dis,b=M.b,D=dir(z.s),ok=z.res==='gol',k=keeper(1-z.s);M.shot=null;d.g[z.s].push(ok?1:0);if(ok){M.inNet=true;b.vx*=.42;b.vy*=.4;snd('rede');M.cel=z.o;z.o.kn=1;say(`${z.o.p.n} converte.`);big('GOL!');snd('gol')}
 else{say(z.res==='def'?`${k.p.n} DEFENDE a cobrança de ${z.o.p.n}!`:`${z.o.p.n} ${z.res==='trave'?'acerta a trave':'manda para fora'}!`);if(z.res==='trave'){M.trv={s:z.gx>52?1:-1};snd('trave')}big(z.res==='def'?'DEFENDEU!':z.res==='trave'?'NA TRAVE!':'PARA FORA!');if(z.res!=='fora'){b.vx=-D*(4+R()*4);b.vy=(R()-.5)*9;b.vz=2+R()*2}if(z.res==='def')M.cel=k}
 M.wait=2.7;M.after=proxPen}
function treinoPen(){if(S.teams[S.my].ps.filter(avail).length<11)return msg('Treino','Você precisa de 11 jogadores disponíveis.');fixLu();const g=nextGame(),adv=g?(g.f[0]===S.my?g.f[1]:g.f[0]):(S.my+1)%40;nextCup=0;match([S.my,adv]);M.treino=true;M.fe=null;M.abre=0;M.sd.forEach(s=>s.me=s.t.i===S.my);disputa();M.wait=.8;$('#sc').textContent='Pênaltis'}
const placPen=()=>[0,1].map(s=>{const g=M.dis.g[s];return`<b>${M.sd[s].t.ab}</b>${Array.from({length:Math.max(5,M.dis.g[0].length,M.dis.g[1].length)},(_,i)=>`<i class="${g[i]==null?'':g[i]?'ok':'no'}"></i>`).join('')}`}).map(x=>`<div>${x}</div>`).join('');
// ===== DEPOIS DO APITO FINAL: a bola termina de cair, os times reagem e abre a janela do resultado =====
function posJogo(dt){if(M.rep||M.pause)return;dt=Math.min(dt,.05);const f=M.pos??=(M.own=M.pend=M.shot=M.tgt=M.land=M.cena=M.fe=null,M.go=null,{t:0});f.t+=dt;tickActs(dt);physics(dt);const b=M.b,k=Math.exp(-dt*1.6);b.vx*=k;b.vy*=k;b.x=cl(b.x,-3,W+3);b.y=cl(b.y,-3,H+3);
 const v=M.dis?M.dis.v:M.sc[0]===M.sc[1]?-1:M.sc[0]>M.sc[1]?0:1;for(const s of[0,1])for(const p of act11(s)){const g=s===v;if(!p.act&&f.t>.5&&R()<dt*(g?.5:.22))go(p,g?R()<.7?'abre':'knee':'respira');const a=p.i*.6+s*3,r=g?3+p.i*.45:8+p.i;move(p,52.5+(s?9:-9)+Math.cos(a)*r,34+Math.sin(a)*r,f.t<.8?1.2:g?3.6:1.7,dt)}
 if(f.t>(M.skip?.4:2.4)&&!f.j){f.j=1;fimJanela(v)}}
function fimJanela(v){const st=$('#stage');if(!st||$('#fimj'))return;const me=M.sd.find(x=>x.me),r=v<0?'Empate':me&&v===me.s?'Vitória!':'Derrota',gols=M.ev.filter(e=>/^GOL do/.test(e[1])).reverse(),d=document.createElement('div');d.id='fimj';
 d.innerHTML=`<div><h3>${M.treino?'FIM DO TREINO':'FIM DE JOGO'}</h3><p class="pl">${shirt(M.sd[0].t)} <b>${M.dis&&M.treino?M.dis.g.map(x=>x.reduce((a,c)=>a+c,0)).join(' x '):M.sc.join(' x ')}</b> ${shirt(M.sd[1].t)}</p><p><b>${r}</b>${M.dis&&!M.treino?' nos pênaltis':''}</p>${gols.length?`<ul>${gols.map(e=>`<li>${e[0]}' ${e[1].replace(/^GOL do /,'').replace('! ',': ')}</li>`).join('')}</ul>`:''}<button class="pri" id="fimc">Continuar</button></div>`;
 d.onclick=e=>e.stopPropagation();st.append(d);$('#fimc').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();finish()};$('#fimc').focus({preventScroll:true});st.scrollIntoView({block:'nearest'})}
