// Poses e locomoção. Convenções (espaço do corpo): +Z frente, +Y cima, +X esquerda do jogador.
// coxa/braço para frente = X negativo; joelho dobra = X positivo; tronco para frente = X positivo; virar à esquerda = Y positivo; inclinar à direita = Z positivo.
const NEUTRO={upperarm_l:[.05,0,-.52],upperarm_r:[.05,0,.52],lowerarm_l:[-.3,0,0],lowerarm_r:[-.3,0,0],calf_l:[.12,0,0],calf_r:[.12,0,0],thigh_l:[-.06,0,0],thigh_r:[-.06,0,0],
 hand_l:[0,0,.1],hand_r:[0,0,-.1]};
const soma=(...P)=>{const R={};for(const p of P)for(const k in p){if(k==='ik'||k==='$'||k==='ikPolo'){R[k]=p[k];continue}const a=R[k]||[0,0,0],b=p[k];R[k]=[a[0]+(b[0]||0),a[1]+(b[1]||0),a[2]+(b[2]||0)]}return R};
const tornoz=(R,s)=>R.perna[s].ft.userData.rp;
// parâmetros por velocidade (biomecânica: andar 1,5 m/s ~1,9 passos/s; trote 3,5 ~2,8; corrida 6 ~3,4; sprint 8,5 ~4,1)
function passo(v){const P=[[0,1.6],[1.5,1.9],[3.5,2.8],[6,3.4],[8.5,4.1]];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const k=(v-P[i-1][0])/(P[i][0]-P[i-1][0]);return P[i-1][1]+(P[i][1]-P[i-1][1])*k}return 4.1}
// locomoção: fase 0..1 (ciclo de dois passos), v em m/s; devolve pose com IK dos pés (sem escorregar)
function loco(R,fase,v,o={}){const rf=Math.min(1,Math.max(0,(v-1.5)/7)),T=2/passo(Math.max(.01,v)),beta=.62-.36*rf,L=v*beta*T,h=.07+.38*rf*rf+.05*Math.min(1,v/3);
 const ik={},pose={};
 for(const[s,d]of[['l',0],['r',.5]]){const f=(fase+d)%1,a=tornoz(R,s);let z,y,pe=0;
  if(f<beta){const u=f/beta;z=L/2-L*u;y=a.y+.012*Math.sin(Math.PI*u);pe=-.25+.9*u*u*rf}
  else{const u=(f-beta)/(1-beta);z=-L/2+L*(.5-.5*Math.cos(Math.PI*u));z+=.12*rf*Math.sin(Math.PI*u)*(u>.5?1:-.6);y=a.y+h*Math.pow(Math.sin(Math.PI*Math.min(1,u*1.15)),1.4)+(.02+.08*rf)*Math.sin(Math.PI*u);pe=.35*(1-u)*rf-.25*u}
  ik[s]=[a.x*(1-.15*rf)+(o.lado||0)*.0,y,z+(o.frente||0)];pose['foot_'+s]=[pe*.6,0,0];pose['calf_'+s]=[.5+.6*rf,0,0];pose['ball_'+s]=[f<beta&&f/beta>.6?-.35*rf:0,0,0]}
 const w=2*Math.PI*fase,amp=.25+.85*rf,lean=.04+.16*rf+(o.arranque||0)*.4;
 Object.assign(pose,{spine_01:[lean*.5,.1*Math.sin(w)*(.4+rf),0],spine_02:[lean*.3,.08*Math.sin(w)*(.4+rf),0],spine_03:[lean*.2,0,0],neck_01:[-lean*.6,-.12*Math.sin(w)*(.4+rf),0],
  upperarm_l:[amp*Math.cos(w)+.1*rf,0,-.52+.12*rf],upperarm_r:[-amp*Math.cos(w)+.1*rf,0,.52-.12*rf],lowerarm_l:[-.45-1.05*rf+.25*Math.sin(w),0,0],lowerarm_r:[-.45-1.05*rf-.25*Math.sin(w),0,0],
  hand_l:[0,0,.15],hand_r:[0,0,-.15],pelvis:[0,-.12*Math.sin(w)*(.5+rf),.04*Math.cos(2*w)]});
 const bob=.015+.03*rf;pose.$=[0,-(.025+.07*rf)-bob*Math.cos(4*Math.PI*fase+.6),0];pose.ik=ik;return pose}
// parado em base, levemente agachado (marcação / jogador esperando)
function base(R,t=0,ag=1){const a=tornoz(R,'l'),b=tornoz(R,'r'),r=.012*Math.sin(t*1.7);
 return{...NEUTRO,spine_01:[.12*ag+r,0,0],neck_01:[-.1*ag,0,0],upperarm_l:[0,0,-.55],upperarm_r:[0,0,.55],lowerarm_l:[-.6,0,0],lowerarm_r:[-.6,0,0],calf_l:[.4,0,0],calf_r:[.4,0,0],
  $:[0,-.07*ag-r*.5,0],ik:{l:[a.x+.06,a.y,a.z+.08],r:[b.x-.06,b.y,b.z-.06]}}}
