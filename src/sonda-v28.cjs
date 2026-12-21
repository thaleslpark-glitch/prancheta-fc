// mede o jogo inteiro só com a IA: frequência de cada lance, calcanhar para ninguém, posse, bola louca e viradas bruscas
// node sonda-v28.cjs [N partidas]  -> imprime JSON numa linha começando com RES
const fs=require('fs'),T=fs.readFileSync(__dirname+'/comandos.cjs','utf8'),cab=T.slice(0,T.indexOf('// 1. corrida padrão')),N=+process.env.N||3;
eval(cab.replace(/__dirname/g,JSON.stringify(__dirname))+`{const vis={},stt={},m={min:0,trocas:0,curtas:0,loucas:0,viradas:0,jm:0,calc:0,calcNada:0,cab:0,cabLado:0,cabDir:0,div:0,pos:0,passes:0,seq3:0,seq5:0,recAlta:0,recBaixa:0,contra:0,chutes:0,chuteFora:0};
 const fecha=P=>{if(!P)return;m.passes+=P.passes;if(P.passes>=3)m.seq3++;if(P.passes>=5)m.seq5++};
for(let n=0;n<${N};n++){cena();M.peso=null;M.plano=null;if(${!!process.env.MIX}){const k=(n+${+process.env.SEED||0})%8;M.der=k===1?'Clássico':'';M.cup=k===5?1:0}M.sd[1].pl.forEach(q=>q.cd=0);HUM.on=false;HUM.p=null;M.skip=false;M.half=1;M.t=0;M.think=.5;let k=0,dono=null,t0=0,bv=null,calc=null,vc0=0,cb=null,P=null,lsh=null;const V=new Map();
 while(!M.done&&k++<60000){REL+=40;step(.04);const b=M.b,o=M.own;
  // v28: posse (passes por posse), onde recupera, contra-ataque (chute até 10 s depois de recuperar no próprio campo) e chute de fora da área
  if(o&&M.wait<=0&&o.slot!=='G'||o&&o.slot==='G'&&(!P||P.s!==o.s)){if(!P||P.s!==o.s){fecha(P);const pg=prog(o.s,o.x);P={s:o.s,t:M.t,pg,passes:0,last:o,chute:false};m.pos++;if(pg>.6)m.recAlta++;if(pg<.5)m.recBaixa++}else if(o!==P.last){P.passes++;P.last=o}}
  if(M.shot&&M.shot!==lsh){lsh=M.shot;const s=M.shot.s??M.lastS;if(M.shot.kind!=='penalti'){m.chutes++;const y0=M.shot.y0??b.y;if(Math.abs(px(s,1)-M.shot.x0)>16.5||Math.abs(y0-34)>20.2){m.chuteFora++;m['F_'+M.shot.kind]=(m['F_'+M.shot.kind]||0)+1}else m['D_'+M.shot.kind]=(m['D_'+M.shot.kind]||0)+1}if(P&&P.s===s&&!P.chute){P.chute=true;if(M.t-P.t<10&&P.pg<.5)m.contra++}}
  // posse por time
  const ts=o?o.s:null;if(ts!=null&&dono!=null&&ts!==dono){m.trocas++;if(M.t-t0<.6)m.curtas++}if(ts!=null&&ts!==dono){dono=ts;t0=M.t}
  // bola louca: bola solta, sem chute/passe/pend, muda de direção mais de 60 graus num passo a mais de 3 m/s
  const v=Math.hypot(b.vx,b.vy);if(!o&&!M.pend&&!M.shot&&M.wait<=0&&b.z<.3&&v>3&&bv&&bv.v>3&&!bv.chute){const d=Math.abs(Math.atan2(Math.sin(Math.atan2(b.vx,b.vy)-bv.a),Math.cos(Math.atan2(b.vx,b.vy)-bv.a)));if(d>1.05)m.loucas++}
  bv={v,a:Math.atan2(b.vx,b.vy),chute:!!(o||M.pend||M.shot)};
  // viradas bruscas: jogador correndo a mais de 2,5 m/s inverte a direção (>120 graus) em até 0,2 s, fora de gesto
  if(M.wait<=0)for(const s of [0,1])for(const p of act11(s)){const sp=Math.hypot(p.vx,p.vy),h=V.get(p)||[];if(sp>2.5&&!p.act){const a=Math.atan2(p.vx,p.vy);h.push([M.t,a]);while(h.length&&M.t-h[0][0]>.2)h.shift();if(h.length>1&&Math.abs(Math.atan2(Math.sin(a-h[0][1]),Math.cos(a-h[0][1])))>2.1){m.viradas++;h.length=0}}else h.length=0;V.set(p,h);m.jm+=.04/60}
  // calcanhar: depois do passe, o próximo a ter a bola é do mesmo time?
  const vc=(M.vis||{})['Passe de calcanhar']||0;if(vc>vc0){calc={s:M.lastS,t:M.t};m.calc++}vc0=vc;if(calc&&o&&M.t-calc.t>.1){if(o.s!==calc.s)m.calcNada++;calc=null}else if(calc&&(M.wait>0||M.t-calc.t>4)){m.calcNada++;calc=null}
 }
 fecha(P);m.min+=M.t/60*0+ (M.half===2?4:2);for(const[k2,v2]of Object.entries(M.vis||{}))vis[k2]=(vis[k2]||0)+v2;for(const sd of M.sd)for(const[k2,v2]of Object.entries(sd.st))if(typeof v2==='number')stt[k2]=(stt[k2]||0)+v2;
 console.log('partida',n+1,M.sc.join('x'),'passos',k)}
console.log('RES '+JSON.stringify({m,vis,stt}))}}\`;eval(body);`);
