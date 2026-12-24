// mede o movimento sem a bola: zigue-zague, trocas de alvo, parado longe do lugar, correndo para o lado errado
// node sonda-mov.cjs  (N=3 partidas, SEED=n, DBG=1 mostra exemplos)  -> imprime JSON numa linha começando com MOV
const fs=require('fs'),T=fs.readFileSync(__dirname+'/comandos.cjs','utf8'),cab=T.slice(0,T.indexOf('// 1. corrida padrão')),N=+process.env.N||3;
eval(cab.replace(/__dirname/g,JSON.stringify(__dirname))+`{
const VV={},A=new Map(),mv0=move;move=function(p,tx,ty,sp,dt,look){A.set(p,{tx,ty,sp});return mv0.apply(this,arguments)};
const m={vaivem:0,semPosse:0,seg:0,zig:0,giro:0,troca:0,trocaGrande:0,parado:0,errado:0,dist:0,lento:0},R_={},ex=[];
const add=(k,slot,v=1)=>{m[k]+=v;const r=R_[slot]=R_[slot]||{seg:0,zig:0,giro:0,troca:0,parado:0,errado:0,dist:0};if(k in r)r[k]+=v};
for(let n=0;n<${N};n++){cena();M.peso=null;M.plano=null;{const k=(n+${+process.env.SEED||0})%8;M.der=k===1?'Clássico':'';M.cup=k===5?1:0}M.sd[1].pl.forEach(q=>q.cd=0);HUM.on=false;HUM.p=null;M.skip=false;M.half=1;M.t=0;M.think=.5;let k=0;const H=new Map();
 while(!M.done&&k++<60000){REL+=40;A.clear();const W0=M.wait>0||M.after;step(.04);if(W0||M.wait>0||M.after||M.pend&&M.pend.set){H.clear();continue}
  for(const p of act11(0).concat(act11(1))){if(p===M.own||p.slot==='G'||p.act||p.off||!A.has(p)){H.delete(p);continue}
   const a=A.get(p),h=H.get(p)||{},v=Math.hypot(p.vx,p.vy),d=Math.hypot(a.tx-p.x,a.ty-p.y),dt=.04;add('seg',p.slot,dt);add('dist',p.slot,d*dt);
   if(h.tx!=null){const j=Math.hypot(a.tx-h.tx,a.ty-h.ty);if(j>3){add('troca',p.slot);if(j>8)m.trocaGrande++;const mesma=h.dono===(M.own||M.tgt||null);if(mesma)m.semPosse++;
    // vai e volta: o alvo pula e volta para perto do anterior em menos de 1 s, sem mudar quem tem a bola
    if(h.vt&&M.t-h.vt.t<1&&Math.hypot(a.tx-h.vt.x,a.ty-h.vt.y)<2.5&&mesma){m.vaivem++;const c=VV[h.vt.q]=(VV[h.vt.q]||0)+1}h.vt={t:M.t,x:h.tx,y:h.ty,q:(p.prs===M.t?'pressao':p.cob===M.t?'cobre':p.alv?'suave':'cru')+'|'+(h.modo||'')}}}
   if(v>1.5&&h.vx!=null&&Math.hypot(h.vx,h.vy)>1.5){const c=(p.vx*h.vx+p.vy*h.vy)/(v*Math.hypot(h.vx,h.vy));h.cs=(h.cs||[]).concat([[M.t,c]]).filter(q=>M.t-q[0]<.6);}
   // zigue-zague: direção da corrida muda mais de 70 graus e volta em menos de 1,2 s
   if(v>1.8){const hd=Math.atan2(p.vy,p.vx);if(h.hd!=null){const dh=Math.abs(ang(hd-h.hd));if(dh>1.22&&M.t-(h.tz||-9)>.25){if(h.tz!=null&&M.t-h.tz<1.2&&Math.abs(ang(hd-h.hz))>2.1){add('zig',p.slot);if(process.env.DBG&&ex.length<12)ex.push(['zig',p.p.n,p.slot,p.fn,M.t.toFixed(1)])}h.tz=M.t;h.hz=h.hd}}h.hd=hd}
   if(h.yaw!=null)add('giro',p.slot,Math.abs(ang((p.yaw||0)-h.yaw))/(2*Math.PI));
   if(v<.5&&d>4){add('parado',p.slot,dt);if(process.env.DBG&&ex.length<12&&Math.random()<.01)ex.push(['parado',p.p.n,p.slot,p.fn,M.t.toFixed(1),d.toFixed(1),a.sp])}
   if(v>2&&d>4&&(p.vx*(a.tx-p.x)+p.vy*(a.ty-p.y))/(v*d)<-.2){add('errado',p.slot,dt);if(process.env.DBG&&ex.length<12&&Math.random()<.02)ex.push(['errado',p.p.n,p.slot,p.fn,M.t.toFixed(1),d.toFixed(1)])}
   H.set(p,Object.assign(h,{modo:(p.prs===M.t?'pressao':p.cob===M.t?'cobre':p.alv?'suave':'cru'),dono:M.own||M.tgt||null,tx:a.tx,ty:a.ty,vx:p.vx,vy:p.vy,yaw:p.yaw||0}))}}
 console.log('partida',n,M.sc.join('x'))}
const min=m.seg/60,f=x=>+x.toFixed(2);
console.log('MOV '+JSON.stringify({minJog:f(min),zigMin:f(m.zig/min),giroSeg:f(m.giro/m.seg),trocaMin:f(m.troca/min),trocaGrandeMin:f(m.trocaGrande/min),trocaSemPosseMin:f(m.semPosse/min),vaivemMin:f(m.vaivem/min),vv:VV,paradoPct:f(100*m.parado/m.seg),erradoPct:f(100*m.errado/m.seg),distMedia:f(m.dist/m.seg),
 slot:Object.fromEntries(Object.entries(R_).map(([s,r])=>[s,{zigMin:f(r.zig/(r.seg/60)),trocaMin:f(r.troca/(r.seg/60)),paradoPct:f(100*r.parado/r.seg),erradoPct:f(100*r.errado/r.seg),dist:f(r.dist/r.seg)}]))}));
ex.forEach(e=>console.log('EX',e.join(' ')))}}\`;eval(body);`);
