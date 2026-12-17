// Rig: anima o esqueleto do MakeHuman com rotações dadas no referencial do CORPO (frente +Z, cima +Y, esquerda do jogador +X).
// Cada rotação é aplicada no eixo anatômico do osso em repouso, então "flexionar o joelho" é sempre girar em X, qualquer que seja a pose.
const Q=()=>new THREE.Quaternion(),V3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const _e=new THREE.Euler(),_q=Q(),_q2=Q(),_v=V3(),_v2=V3(),_v3=V3();
class Rig{
 constructor(a){this.a=a;this.obj=new THREE.Group();this.obj.add(a.raiz);a.raiz.updateMatrixWorld(true);
  this.ossos=a.ossos;this.lista=[];
  const ord=[];a.raiz.traverse(o=>{if(o.isBone)ord.push(o)});
  for(const b of ord){const W=Q();b.getWorldQuaternion(W);const P=V3();b.getWorldPosition(P);b.userData.rq=b.quaternion.clone();b.userData.W=W;b.userData.Wi=W.clone().invert();b.userData.rp=P;b.userData.rpos=b.position.clone();this.lista.push(b)}
  const O=this.ossos;this.perna={};
  for(const s of['l','r']){const th=O['thigh_'+s],ca=O['calf_'+s],ft=O['foot_'+s],bl=O['ball_'+s];
   this.perna[s]={th,ca,ft,bl,a:th.userData.rp.distanceTo(ca.userData.rp),b:ca.userData.rp.distanceTo(ft.userData.rp)}}
  this.yQuad=O.thigh_l.userData.rp.y;this.yJoe=O.calf_l.userData.rp.y;this.yTor=O.foot_l.userData.rp.y;this.yPes=O.neck_01.userData.rp.y;
  this.pelvisY=O.pelvis.userData.rp.y;this.raiz=a.raiz;this.pose0={}}
 // P: {osso:[x,y,z]} em radianos; P.$ = {y,x,z} deslocamento da pelve (m); P.ik = {l:[x,y,z], r:[...]} posição do tornozelo no corpo
 aplica(P){const O=this.ossos;
  for(const b of this.lista){const e=P[b.name];b.quaternion.copy(b.userData.rq);if(b.name!=='pelvis')b.position.copy(b.userData.rpos);
   if(e){_e.set(e[0]||0,e[1]||0,e[2]||0,'YXZ');_q.setFromEuler(_e);_q2.copy(b.userData.Wi).multiply(_q).multiply(b.userData.W);b.quaternion.multiply(_q2)}}
  const pv=O.pelvis;pv.position.copy(pv.userData.rpos);
  if(P.$){// desloca a pelve no espaço do corpo: converte para o espaço do pai
   _v.set(P.$[0]||0,P.$[1]||0,P.$[2]||0);const pai=pv.parent;pai.updateMatrixWorld(true);
   const m=new THREE.Matrix4().copy(this.raiz.matrixWorld).invert().multiply(pai.matrixWorld);const r=Q();m.decompose(_v2,r,_v3);
   _v.applyQuaternion(r.invert()).divide(_v3);pv.position.add(_v)}
  this.raiz.updateMatrixWorld(true);
  if(P.ik)for(const s of['l','r'])if(P.ik[s])this.ik(s,P.ik[s],P.ikPolo&&P.ikPolo[s])}
 // IK de duas barras: leva o tornozelo ao alvo (espaço do corpo), mantendo a orientação do pé
 ik(s,alvo,polo){const L=this.perna[s],{th,ca,ft}=L,R=this.raiz;
  const fq=Q();ft.getWorldQuaternion(fq);
  const hip=th.getWorldPosition(V3()),kn=ca.getWorldPosition(V3()),an=ft.getWorldPosition(V3());
  const T=R.localToWorld(V3(...alvo));const esc=R.getWorldScale(V3()).x,a=L.a*esc,b=L.b*esc;
  const c=Math.min(a+b-1e-4,Math.max(Math.abs(a-b)+1e-4,T.distanceTo(hip)));
  const u=hip.clone().sub(kn).normalize(),w=an.clone().sub(kn).normalize();let n=V3().crossVectors(u,w);
  if(n.lengthSq()<1e-8){n.set(1,0,0).applyQuaternion(R.getWorldQuaternion(Q()))}n.normalize();
  const cur=Math.acos(Math.max(-1,Math.min(1,u.dot(w)))),des=Math.acos(Math.max(-1,Math.min(1,(a*a+b*b-c*c)/(2*a*b))));
  this.rotW(ca,Q().setFromAxisAngle(n,des-cur));
  ca.updateMatrixWorld(true);const an2=ft.getWorldPosition(V3());
  this.rotW(th,Q().setFromUnitVectors(an2.sub(hip).normalize(),T.clone().sub(hip).normalize()));
  th.updateMatrixWorld(true);
  // pé volta à orientação de antes
  const pq=Q();ft.parent.getWorldQuaternion(pq);ft.quaternion.copy(pq.invert().multiply(fq));ft.updateMatrixWorld(true)}
 rotW(o,r){const pq=Q();o.parent.getWorldQuaternion(pq);const wq=Q();o.getWorldQuaternion(wq);o.quaternion.copy(pq.invert().multiply(r).multiply(wq))}
 // pontos de contato do pé com a bola (espaço do MUNDO)
 ponto(s,parte){const O=this.ossos,ft=O['foot_'+s],bl=O['ball_'+s];const a=ft.getWorldPosition(V3()),b=bl.getWorldPosition(V3());
  const fw=b.clone().sub(a).setY(0).normalize(),dn=V3(0,-1,0),lado=V3().crossVectors(V3(0,1,0),fw).multiplyScalar(s==='l'?-1:1);// lado: para fora do corpo
  switch(parte){
   case'sola':return b.clone().lerp(a,.25).add(dn.multiplyScalar(.06));
   case'peito':return a.clone().lerp(b,.55).add(V3(0,.01,0));
   case'dentro':return a.clone().lerp(b,.4).add(lado.clone().multiplyScalar(-.05)).add(V3(0,-.03,0));
   case'fora':return a.clone().lerp(b,.5).add(lado.clone().multiplyScalar(.05)).add(V3(0,-.03,0));
   case'calcanhar':return a.clone().add(fw.clone().multiplyScalar(-.07)).add(V3(0,-.04,0));
   case'bico':return b.clone().add(fw.clone().multiplyScalar(.09)).add(V3(0,-.02,0));
   default:return b}}
 pe(s){return this.ossos['foot_'+s].getWorldPosition(V3())}
}
// interpola duas poses (valores de ângulo) com peso k
function mistura(A,B,k){const R={};for(const n in A){if(n==='ik'||n==='ikPolo')continue;const a=A[n],b=B[n]||[0,0,0];R[n]=[0,1,2].map(i=>(a[i]||0)+((b[i]||0)-(a[i]||0))*k)}
 for(const n in B){if(n==='ik'||n==='ikPolo'||R[n])continue;const b=B[n];R[n]=[0,1,2].map(i=>(b[i]||0)*k)}
 if(A.ik||B.ik){R.ik={};for(const s of['l','r']){const a=A.ik&&A.ik[s],b=B.ik&&B.ik[s];if(a&&b)R.ik[s]=[0,1,2].map(i=>a[i]+(b[i]-a[i])*k);else if(k<.5&&a)R.ik[s]=a;else if(k>=.5&&b)R.ik[s]=b}}
 return R}
const suave=t=>t*t*(3-2*t);
// toca quadros-chave: K = [[t, pose], ...] em segundos
function quadro(K,t){if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<=K[i][0]){const[a,A]=K[i-1],[b,B]=K[i];return mistura(A,B,suave((t-a)/(b-a)))}return K[K.length-1][1]}
