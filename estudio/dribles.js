// Dribles coreografados. Tudo no referencial do LANCE: atacante começa na origem olhando para +Z, marcador à frente.
// Cada drible: raiz (caminho do corpo), bola (trajetória por toques), pes (alvos dos tornozelos no referencial do lance), corpo (ângulos), marcador.
const BR=.11;// raio da bola
// interpola trilha [[t,...valores]] com suavização
function trilha(K,t){if(t<=K[0][0])return K[0].slice(1);for(let i=1;i<K.length;i++)if(t<=K[i][0]){const a=K[i-1],b=K[i],k=suave((t-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>typeof v==='number'?v+(b[j+1]-v)*k:v)}return K[K.length-1].slice(1)}
// bola: [[t,x,y,z,'r'|'v'|'s']] — o tipo vale até a próxima chave: r rola (desacelera), v voo balístico, s curva suave
function bolaEm(B,t){if(t<=B[0][0])return B[0].slice(1,4);for(let i=1;i<B.length;i++)if(t<=B[i][0]){const a=B[i-1],b=B[i],T=b[0]-a[0],u=(t-a[0])/T,tp=a[4]||'r';
  if(tp==='v'){const g=9.81,vy=(b[2]-a[2])/T+g*T/2,dt=t-a[0];return[a[1]+(b[1]-a[1])*u,a[2]+vy*dt-g*dt*dt/2,a[3]+(b[3]-a[3])*u]}
  const k=tp==='r'?1-(1-u)*(1-u):suave(u);return[a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k,a[3]+(b[3]-a[3])*k]}return B[B.length-1].slice(1,4)}
// passa um alvo do referencial do lance para o do corpo
function noCorpo(rz,p){const[x0,z0,yaw]=rz,dx=p[0]-x0,dz=p[2]-z0,c=Math.cos(-yaw),s=Math.sin(-yaw);return[dx*c+dz*s,p[1],-dx*s+dz*c]}
// onde o tornozelo fica para tocar a bola com cada parte do pé (pé s: 'l' ou 'r')
function tocar(b,s,parte,frente=[0,0,1]){const lado=s==='l'?1:-1;switch(parte){
 case'sola':return[b[0],b[1]+BR+.07,b[2]-.11];
 case'peito':return[b[0],b[1]+.04,b[2]-.21];
 case'dentro':return[b[0]-lado*.15,b[1]-.02,b[2]-.07];
 case'fora':return[b[0]+lado*.15,b[1]-.02,b[2]-.05];
 case'calcanhar':return[b[0],b[1]+.03,b[2]+.13];
 case'bico':return[b[0],b[1]-.02,b[2]-.27];
 default:return[b[0],b[1],b[2]-.15]}}
const ALT=.105;// altura do tornozelo pousado
// monta a pose do atacante a partir de: locomoção (fora das chaves), chaves de pés e de corpo
function poseLance(R,D,t,rz){let P;
 const lc=D.loco&&D.loco.find(l=>t>=l[0]&&t<l[1]);
 if(lc){const v=lc[2];P=loco(R,((t*passo(v)/2)+(lc[3]||0))%1,v)}
 const kc=quadro(D.corpo,t);
 const pk=D.pes.l&&D.pes.r?{l:trilha(D.pes.l,t),r:trilha(D.pes.r,t)}:null;
 const pose={...NEUTRO,...kc};
 if(pk)pose.ik={l:noCorpo(rz,pk.l),r:noCorpo(rz,pk.r)};
 if(!lc)return pose;
 // mistura com a locomoção nas bordas
 const borda=Math.min(1,Math.min(t-lc[0],lc[1]-t)/.18),w=lc[0]===0?Math.min(1,(lc[1]-t)/.18):lc[1]>=D.dur?Math.min(1,(t-lc[0])/.18):borda;
 return w>=1?P:mistura(pose,P,w)}
// ===== DRIBLES =====
const DRIBLES={
 pedalada:{nome:'Pedalada (dupla)',dur:2.6,
  loco:[[0,.55,3.2],[1.85,2.6,4.5,.25]],
  raiz:[[0,0,0,0],[.55,0,1.5,0],[.8,0,1.72,0],[1.05,.05,1.74,-.12],[1.35,-.03,1.76,.12],[1.6,.02,1.78,0],[1.85,-.2,2.05,-.45],[2.6,-1.35,3.35,-.62]],
  bola:[[0,0,BR,.55,'r'],[.75,0,BR,2.12,'r'],[1.62,0,BR,2.12,'r'],[2.3,-.95,BR,3.25,'r'],[2.6,-1.15,BR,3.5]],
  pes:{
   l:[[.6,.12,ALT,1.6],[.78,.2,ALT,1.98],[1.08,.2,ALT,1.98],[1.16,.08,.2,2.3],[1.25,-.02,.24,2.34],[1.36,.33,ALT,2.12],[1.62,.33,ALT,2.12],[1.8,.1,ALT,2.4]],
   r:[[.6,-.12,ALT,1.35],[.78,-.14,ALT,1.78],[.86,.05,.21,2.29],[.95,-.06,.25,2.35],[1.06,-.33,ALT,2.12],[1.42,-.33,ALT,2.12],[1.5,.06,ALT+.03,1.92],[1.62,.15,ALT,2.08],[1.75,-.1,.12,2.5]]},
  corpo:[[.55,{}],
   [.8,{spine_01:[.18,0,0],calf_l:[.5,0,0],calf_r:[.5,0,0],upperarm_l:[0,0,-.8],upperarm_r:[0,0,.8],lowerarm_l:[-.5,0,0],lowerarm_r:[-.5,0,0],$:[0,-.09,0]}],
   [1.0,{pelvis:[0,-.3,.12],spine_01:[.22,.15,.12],spine_02:[0,.1,.1],neck_01:[-.1,-.2,-.1],upperarm_l:[-.2,0,-1.1],upperarm_r:[.2,0,.35],lowerarm_l:[-.4,0,0],lowerarm_r:[-.8,0,0],calf_r:[.9,0,0],calf_l:[.55,0,0],$:[-.04,-.1,0]}],
   [1.12,{pelvis:[0,-.15,.05],spine_01:[.2,0,0],upperarm_l:[0,0,-.7],upperarm_r:[0,0,.7],calf_l:[.5,0,0],calf_r:[.5,0,0],$:[0,-.08,0]}],
   [1.28,{pelvis:[0,.3,-.12],spine_01:[.22,-.15,-.12],spine_02:[0,-.1,-.1],neck_01:[-.1,.2,.1],upperarm_l:[.2,0,-.35],upperarm_r:[-.2,0,1.1],lowerarm_l:[-.8,0,0],lowerarm_r:[-.4,0,0],calf_l:[.9,0,0],calf_r:[.55,0,0],$:[.04,-.1,0]}],
   [1.45,{pelvis:[0,0,0],spine_01:[.2,0,0],upperarm_l:[0,0,-.75],upperarm_r:[0,0,.75],calf_l:[.5,0,0],calf_r:[.5,0,0],$:[0,-.09,0]}],
   [1.62,{pelvis:[0,-.35,.08],spine_01:[.3,-.2,.1],neck_01:[-.15,.2,0],upperarm_l:[-.6,0,-.5],upperarm_r:[.5,0,.6],calf_r:[.6,0,0],foot_r:[.2,.4,0],$:[0,-.1,0]}],
   [1.85,{pelvis:[0,-.4,0],spine_01:[.35,-.1,0],upperarm_l:[-.8,0,-.4],upperarm_r:[.7,0,.4],$:[0,-.12,0]}]],
  marcador:{raiz:[[0,0,3.6,Math.PI],[.9,0,3.45,Math.PI],[1.12,-.3,3.38,Math.PI],[1.4,.32,3.32,Math.PI],[1.75,.48,3.22,Math.PI-.2],[2.1,.62,3.05,Math.PI+.6],[2.6,.5,2.75,Math.PI+1.4]],
   corpo:[[0,'base'],[1.0,{pelvis:[0,0,-.15],spine_01:[.25,0,-.15]}],[1.12,{pelvis:[0,0,-.2],spine_01:[.25,0,-.2],upperarm_l:[0,0,-.9]}],[1.4,{pelvis:[0,0,.25],spine_01:[.25,0,.25],upperarm_r:[0,0,.9]}],
    [1.75,{pelvis:[0,0,.3],spine_01:[.3,0,.3],calf_l:[.7,0,0],calf_r:[.7,0,0]}],[2.0,{thigh_r:[-.9,0,.4],calf_r:[.1,0,0],spine_01:[.2,0,-.3],upperarm_l:[0,0,-1.2]}],[2.6,{thigh_r:[-.4,0,.2],spine_01:[.15,0,0]}]]},
  toques:[[1.6,'r','fora']]},

 coca:{nome:'Chapéuzinho coca-cola',dur:3.0,
  loco:[[0,.55,3],[1.25,3.0,6.5,.1]],
  raiz:[[0,0,0,0],[.55,0,1.45,0],[.8,0,1.78,0],[1.05,0,1.86,0],[1.25,-.15,2.15,-.3],[1.7,-.8,3.5,-.05],[2.2,-.35,4.9,.3],[3.0,0,6.6,0]],
  bola:[[0,0,BR,.55,'r'],[.75,0,BR,2.1,'s'],[.92,0,.24,2.12,'s'],[1.0,0,.34,2.08,'v'],[1.05,0,.42,2.1,'v'],[2.25,0,BR+.05,5.35,'r'],[3.0,0,BR,6.1]],
  pes:{
   l:[[.55,.12,ALT,1.55],[.75,.07,ALT,2.27],[.9,.07,ALT+.02,2.27],[.98,.05,.32,2.15],[1.05,.05,.45,2.0],[1.15,.1,.2,2.1],[1.25,.1,ALT,2.4]],
   r:[[.55,-.12,ALT,1.3],[.72,-.08,ALT,1.86],[.8,-.02,ALT+.02,1.98],[.92,0,.16,2.02],[1.0,-.04,.2,2.0],[1.12,-.12,ALT,2.05],[1.25,-.12,ALT,2.25]]},
  corpo:[[.55,{}],[.75,{spine_01:[.15,0,0],upperarm_l:[0,0,-.75],upperarm_r:[0,0,.75],$:[0,-.06,0]}],
   [.92,{spine_01:[.35,0,0],spine_02:[.1,0,0],neck_01:[-.3,0,0],foot_r:[-.6,0,0],upperarm_l:[.3,0,-1.0],upperarm_r:[.3,0,1.0],lowerarm_l:[-.3,0,0],lowerarm_r:[-.3,0,0],$:[0,-.05,0]}],
   [1.02,{spine_01:[.55,0,0],spine_02:[.15,0,0],neck_01:[-.5,0,0],calf_l:[2.1,0,0],thigh_l:[.45,0,0],foot_l:[.6,0,0],upperarm_l:[.5,0,-1.3],upperarm_r:[.5,0,1.3],lowerarm_l:[-.2,0,0],lowerarm_r:[-.2,0,0],$:[0,-.02,.0]}],
   [1.12,{spine_01:[.3,0,0],neck_01:[-.6,0,0],upperarm_l:[.2,0,-1.0],upperarm_r:[.2,0,1.0]}],
   [1.3,{spine_01:[.15,0,0],neck_01:[-.45,0,0]}]],
  marcador:{raiz:[[0,0,3.7,Math.PI],[.9,0,3.5,Math.PI],[1.2,.18,3.35,Math.PI],[1.6,.42,3.4,Math.PI-.4],[2.2,.55,3.8,Math.PI-1.4],[3.0,.5,4.6,.2]],
   corpo:[[0,'base'],[1.05,{spine_01:[.1,0,0]}],[1.25,{neck_01:[-.7,0,0],spine_01:[-.1,0,0],upperarm_l:[-.3,0,-.8],upperarm_r:[-.3,0,.8],$:[0,0,0]}],
    [1.55,{neck_01:[-.6,.4,0],spine_01:[0,.3,0],upperarm_l:[-1.6,0,-.3],calf_l:[.4,0,0]}],[2.2,{neck_01:[-.2,.6,0],spine_01:[.1,.3,0]}],[3,{}]]},
  toques:[[.78,'r','bico'],[1.0,'l','calcanhar']]},

 vaca:{nome:'Rabo de vaca',dur:2.5,
  loco:[[0,.6,3.4],[1.55,2.5,4.5,.6]],
  raiz:[[0,0,0,0],[.6,0,1.6,0],[.85,.02,1.95,.1],[1.1,.06,2.05,.55],[1.35,.15,2.12,.95],[1.6,.4,2.3,1.05],[2.5,1.8,2.85,1.1]],
  bola:[[0,-.12,BR,.62,'r'],[.8,-.18,BR,2.25,'r'],[.98,-.17,BR,2.28,'s'],[1.18,.32,BR,1.98,'s'],[1.32,.55,BR,2.05,'r'],[2.1,1.6,BR,2.62,'r'],[2.5,1.85,BR,2.75]],
  pes:{
   l:[[.6,.12,ALT,1.62],[.85,.12,ALT,2.12],[1.3,.12,ALT,2.12],[1.45,.45,ALT,2.35],[1.6,.65,ALT,2.4]],
   r:[[.6,-.12,ALT,1.4],[.82,-.32,ALT+.03,2.12],[.98,-.32,ALT+.02,2.3],[1.1,-.05,.12,2.12],[1.2,.18,.12,1.86],[1.32,.42,.14,1.85],[1.48,.3,ALT,2.05],[1.6,.25,ALT,2.25]]},
  corpo:[[.6,{}],[.85,{spine_01:[.2,0,0],upperarm_l:[0,0,-.8],upperarm_r:[0,0,.6],$:[0,-.08,0]}],
   [1.0,{pelvis:[0,.15,0],spine_01:[.25,-.2,.1],neck_01:[-.2,-.15,0],thigh_r:[-.2,.3,0],foot_r:[0,.6,0],upperarm_l:[-.3,0,-1.1],upperarm_r:[.2,0,.5],$:[0,-.09,0]}],
   [1.18,{pelvis:[0,.5,0],spine_01:[.25,.25,-.1],neck_01:[-.2,.2,0],thigh_r:[.1,-.4,.2],calf_r:[.7,0,0],foot_r:[0,-.8,0],upperarm_l:[.3,0,-1.2],upperarm_r:[-.4,0,.9],$:[0,-.1,0]}],
   [1.35,{pelvis:[0,.2,0],spine_01:[.3,.3,0],neck_01:[-.2,.3,0],upperarm_l:[.5,0,-.7],upperarm_r:[-.6,0,.7],$:[0,-.11,0]}],[1.55,{spine_01:[.3,.1,0]}]],
  marcador:{raiz:[[0,-.1,3.75,Math.PI],[.9,-.15,3.45,Math.PI],[1.1,-.42,3.25,Math.PI+.2],[1.4,-.5,3.1,Math.PI+.6],[1.8,-.25,3.15,Math.PI+1.2],[2.5,.15,3.45,Math.PI+1.6]],
   corpo:[[0,'base'],[.95,{spine_01:[.3,0,0]}],[1.15,{thigh_l:[-1.0,0,-.3],calf_l:[.15,0,0],spine_01:[.15,0,.2],pelvis:[0,0,.1],upperarm_r:[0,0,1.2],$:[0,-.18,0]}],
    [1.45,{thigh_l:[-1.1,0,-.35],calf_l:[.1,0,0],calf_r:[1.2,0,0],spine_01:[0,0,.2],$:[0,-.35,0],upperarm_l:[0,0,-1.3]}],[1.9,{calf_l:[.6,0,0],calf_r:[.8,0,0],spine_01:[.2,0,0],$:[0,-.15,0]}],[2.5,{}]]},
  toques:[[.98,'r','dentro'],[1.32,'r','dentro']]},

 elastico:{nome:'Elástico',dur:2.2,
  loco:[[0,.6,3.4],[1.25,2.2,5,.4]],
  raiz:[[0,0,0,0],[.6,0,1.6,0],[.85,0,1.92,0],[1.05,-.08,2.0,-.12],[1.2,.1,2.05,.35],[1.4,.4,2.35,.5],[2.2,1.25,3.6,.45]],
  bola:[[0,0,BR,.62,'r'],[.8,0,BR,2.22,'r'],[.92,-.06,BR,2.25,'s'],[1.0,-.3,BR,2.32,'s'],[1.1,-.2,BR,2.34,'s'],[1.2,.18,BR,2.42,'r'],[1.9,1.0,BR,3.4,'r'],[2.2,1.15,BR,3.6]],
  pes:{
   l:[[.6,.12,ALT,1.62],[.85,.14,ALT,2.0],[1.15,.14,ALT,2.0],[1.3,.3,ALT,2.4],[1.45,.45,ALT,2.6]],
   r:[[.6,-.12,ALT,1.4],[.82,-.05,ALT+.02,2.0],[.92,.07,ALT+.03,2.14],[1.0,-.16,ALT+.03,2.2],[1.1,-.37,ALT+.03,2.26],[1.18,-.05,ALT+.02,2.32],[1.3,-.12,ALT,2.25]]},
  corpo:[[.6,{}],[.85,{spine_01:[.2,0,0],$:[0,-.08,0]}],[1.02,{pelvis:[0,-.25,.1],spine_01:[.25,-.15,.15],neck_01:[-.1,.1,0],upperarm_l:[-.2,0,-1.1],upperarm_r:[.2,0,.4],foot_r:[0,-.5,0],$:[0,-.1,0]}],
   [1.14,{pelvis:[0,.35,-.1],spine_01:[.28,.25,-.15],neck_01:[-.1,-.1,0],upperarm_l:[.3,0,-.5],upperarm_r:[-.3,0,1.1],foot_r:[0,.7,0],$:[0,-.11,0]}],[1.3,{pelvis:[0,.3,0],spine_01:[.3,.1,0]}]],
  marcador:{raiz:[[0,0,3.5,Math.PI],[.9,0,3.2,Math.PI],[1.05,-.28,3.1,Math.PI],[1.3,-.25,3.0,Math.PI+.3],[2.2,.3,3.1,Math.PI+1.2]],
   corpo:[[0,'base'],[1.02,{pelvis:[0,0,-.25],spine_01:[.25,0,-.25]}],[1.2,{pelvis:[0,0,-.3],thigh_l:[-.6,0,-.4],spine_01:[.2,0,-.3]}],[1.6,{spine_01:[.1,.4,0]}],[2.2,{}]]},
  toques:[[1.0,'r','fora'],[1.15,'r','dentro']]},

 caneta:{nome:'Caneta',dur:2.3,
  loco:[[0,.6,3.4],[1.05,2.3,5.5,.3]],
  raiz:[[0,0,0,0],[.6,0,1.6,0],[.85,0,1.95,0],[1.05,.25,2.15,.2],[1.4,.45,2.9,0],[1.8,.2,4.4,-.15],[2.3,0,6.0,0]],
  bola:[[0,0,BR,.62,'r'],[.8,0,BR,2.22,'r'],[.95,0,BR,2.3,'r'],[1.35,0,BR,3.85,'r'],[2.0,0,BR,5.0,'r'],[2.3,0,BR,5.3]],
  pes:{l:[[.6,.12,ALT,1.62],[.85,.2,ALT,2.05],[1.0,.25,ALT,2.1],[1.1,.4,ALT,2.4]],r:[[.6,-.12,ALT,1.4],[.82,-.08,ALT+.02,1.98],[.95,-.02,ALT+.06,2.12],[1.05,0,.13,2.4],[1.15,.1,ALT,2.6]]},
  corpo:[[.6,{}],[.85,{spine_01:[.2,0,0],$:[0,-.08,0]}],[.96,{pelvis:[0,-.2,0],spine_01:[.3,-.1,0],thigh_r:[0,.4,0],foot_r:[-.2,.7,0],upperarm_l:[-.3,0,-.9],upperarm_r:[.2,0,.8],$:[0,-.1,0]}],[1.15,{spine_01:[.25,0,0],neck_01:[-.2,0,0]}]],
  marcador:{raiz:[[0,0,3.3,Math.PI],[.9,0,3.0,Math.PI],[1.1,0,2.95,Math.PI],[1.5,-.1,2.9,Math.PI],[2.3,-.2,3.4,Math.PI-1.6]],
   corpo:[[0,'base'],[.95,{calf_l:[.7,0,0],calf_r:[.7,0,0],$:[0,-.14,0],spine_01:[.35,0,0]}],[1.15,{thigh_l:[-.3,0,-.35],thigh_r:[-.3,0,.35],calf_l:[.8,0,0],calf_r:[.8,0,0],$:[0,-.18,0],spine_01:[.45,0,0],neck_01:[.4,0,0]}],
    [1.45,{neck_01:[.6,-.5,0],spine_01:[.4,-.4,0],thigh_l:[-.2,0,-.3],thigh_r:[-.2,0,.3],$:[0,-.14,0]}],[2.3,{spine_01:[.1,-.5,0],neck_01:[0,-.6,0]}]],
   ikBase:1},
  toques:[[.95,'r','dentro']]},
};
