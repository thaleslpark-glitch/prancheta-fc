// ===== ATLETAS 3D NO JOGO: os modelos do Estúdio 3D vestem o esqueleto de animação do visualizador =====
// A animação do jogo (13 juntas: quadril, tronco, cabeça, braços, pernas) continua a mesma; a cada quadro a rotação
// de cada junta é copiada para o osso correspondente do atleta (retarget por orientação no mundo).
// Cada modelo é lido uma vez; os 23 em campo são clones que dividem malha e texturas.
const ATL={ok:false,base:{},lista:[],sc:null,fab:null,carregando:null,erro:null};
const ATL_MAP={hip:'pelvis',tor:'spine_02',head:'head',aL:'upperarm_l',eL:'lowerarm_l',lL:'thigh_l',kL:'calf_l',fL:'foot_l',aR:'upperarm_r',eR:'lowerarm_r',lR:'thigh_r',kR:'calf_r',fR:'foot_r'};
const ATL_MOD='abcdef';
ATL.carrega=function(){if(ATL.carregando)return ATL.carregando;
 ATL.fab=ATL.fab||ATL_fabrica();
 ATL.carregando=Promise.all([...ATL_MOD].map(async n=>{const r=await fetch('estudio/modelos/atleta_'+n+'.glb');if(!r.ok)throw new Error('sem modelo '+n);const a=await ATL.fab.lerGLB(await r.arrayBuffer());a.malhas.forEach((m,k)=>{m.castShadow=k===0||/shoe/i.test(m.name);m.receiveShadow=k===0;m.frustumCulled=false});ATL.base[n]=a}))
  .then(()=>{ATL.ok=true}).catch(e=>{ATL.erro=e;console.warn('Atletas 3D indisponíveis, mantendo os corpos antigos:',e.message)});
 return ATL.carregando};
// clona esqueleto e malhas, dividindo geometria e texturas
function ATL_clona(a){const T=THREE,raiz=a.raiz.clone(true),por={},ossos={},malhas=[];raiz.traverse(o=>{por[o.name]=por[o.name]||o;if(o.isBone)ossos[o.name]=o;if(o.isMesh)malhas.push(o)});
 const orig=[];a.raiz.traverse(o=>{if(o.isMesh)orig.push(o)});
 malhas.forEach((m,k)=>{const o=orig[k];if(o.isSkinnedMesh){const bones=o.skeleton.bones.map(b=>ossos[b.name]);m.bind(new T.Skeleton(bones,o.skeleton.boneInverses),o.bindMatrix)}m.castShadow=o.castShadow;m.receiveShadow=o.receiveShadow;m.frustumCulled=false});
 return{raiz,ossos,malhas,g:a.g}}
// pose neutra de braços para baixo, igual à pose de repouso do esqueleto do jogo
function ATL_prepara(R){const T=THREE;R.aplica({upperarm_l:[0,0,-.52],upperarm_r:[0,0,.52]});R.obj.updateMatrixWorld(true);
 // o antebraço do modelo vem dobrado ~45° para frente: deixa reto (só 8° à frente), como o braço de repouso do jogo
 for(const sd of['l','r']){const lo=R.ossos['lowerarm_'+sd],up=R.ossos['upperarm_'+sd],ha=R.ossos['hand_'+sd],P=o=>o.getWorldPosition(new T.Vector3());
  const cur=P(ha).sub(P(lo)).normalize(),want=P(lo).sub(P(up)).normalize();want.z+=.14;want.normalize();
  const q=new T.Quaternion().setFromUnitVectors(cur,want),wq=lo.getWorldQuaternion(new T.Quaternion()),pq=lo.parent.getWorldQuaternion(new T.Quaternion());
  lo.quaternion.copy(pq.invert().multiply(q.multiply(wq)));R.obj.updateMatrixWorld(true)}
 const inv=new T.Quaternion(),objQ=R.obj.getWorldQuaternion(new T.Quaternion()).invert();
 R.neu={};for(const b of R.lista){const w=b.getWorldQuaternion(new T.Quaternion());R.neu[b.name]={loc:b.quaternion.clone(),rel:objQ.clone().multiply(w)}}
 // pais que não são ossos (grupos do arquivo) ficam parados: guarda a orientação e a matriz em relação ao atleta
 const objI=new T.Matrix4().copy(R.obj.matrixWorld).invert();R.paiFixo=new Map();
 for(const b of R.lista){const p=b.parent;if(p&&!p.isBone&&!R.paiFixo.has(p)){const m=objI.clone().multiply(p.matrixWorld),q=new T.Quaternion(),v=new T.Vector3(),s=new T.Vector3();m.decompose(v,q,s);R.paiFixo.set(p,{q,mi:m.clone().invert()})}}
 const pv=R.ossos.pelvis;R.pelvRel=new T.Vector3().setFromMatrixPosition(objI.clone().multiply(pv.matrixWorld));R.pY=R.pelvRel.y;
 R.mapa={};for(const k in ATL_MAP)R.mapa[ATL_MAP[k]]=k;R.rel={}}
ATL.init=function(sc,n){ATL.sc=sc;ATL.lista=new Array(n).fill(null);ATL.carrega()};
ATL.livre=function(){for(const A of ATL.lista)if(A){A.obj.parent?.remove(A.obj);A.malha.material.userData.U?.uNum.value.dispose();A.malha.material.dispose()}ATL.lista=[];ATL.sc=null};
const ATL_semAcento=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function ATL_unif(o){const{t,k1,k2,g,ref,inv}=o;if(o.med)return{pad:'l',c:['#f4f4f4'],det:'#d01818',cal:'#f4f4f4',mei:'#f4f4f4',meiF:'#d01818',num:'#d01818'};
 if(ref)return{pad:'l',c:['#f0e04a'],det:'#111111',cal:'#111111',mei:'#111111',meiF:'#f0e04a',num:'#111111'};
 if(g)return{pad:'l',c:[k1],det:k2,cal:k2,mei:k1,meiF:k2,num:k2};
 const U=ATL.fab.UNIF[t.n];if(U&&!inv)return U;
 if(inv)return{pad:'l',c:[k1],det:k2,cal:U?U.cal:k2,mei:k1,meiF:k2,num:k2};
 const claro=h=>{const n=parseInt(h.slice(1),16);return(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>150};
 return{pad:PAT[t.i]||'l',c:[t.c1,t.c2],det:t.c2,cal:t.c2,mei:t.c1,meiF:t.c2,num:claro(t.c1)?'#111111':'#f4f4f4',lw:.08}}
// veste o atleta i quando o jogador daquele lugar muda
ATL.veste=function(i,p,o){if(!ATL.ok||!ATL.sc)return;const id=p?p.p.id:5,mod=o.ref?'a':ATL_MOD[(id*5+3)%6];let A=ATL.lista[i];
 if(A&&A.mod!==mod){A.obj.parent?.remove(A.obj);A=null}
 if(!A){const R=new ATL.fab.Rig(ATL_clona(ATL.base[mod]));ATL_prepara(R);A={R,obj:R.obj,mod,malha:R.a.malhas[0]};ATL.sc.add(R.obj);ATL.lista[i]=A}
 const velho=A.malha.material;const t=o.t,num=o.med?'+':o.g?'1':p?String(p.i+1):'',nome=p?p.p.n.split(' ').pop():'',sig=t?ATL_semAcento(t.n).replace(/[^A-Za-z]/g,'').slice(0,3).toUpperCase():'';
 ATL.fab.vestir(A.R,ATL_unif(o),num,nome,sig);if(gfx==='ultra'){soldaU(A.malha.geometry);kitU(A.malha.material,!!M.rain);chuteiraU(A.R,id,o.ref||o.med)}if(velho!==A.malha.material&&velho.userData.U){velho.userData.U.uNum.value.dispose();velho.dispose()}
 A.alt=(o.ref?1.06:1.03+hsh(id,5)*.11+(o.g?.04:0))};
let _aq,_aq2,_av;
// copia a pose do esqueleto do jogo para os atletas (chamado antes de cada desenho)
ATL.sync=function(rigs){if(!ATL.ok)return;for(let i=0;i<rigs.length;i++)ATL.syncUm(i,rigs[i])};
ATL.syncUm=function(i,r){if(!_aq){_aq=new THREE.Quaternion();_aq2=new THREE.Quaternion();_av=new THREE.Vector3()}{const A=ATL.lista[i];if(!A)return;
  const vis=r.sk?r.sk.visible:r.tm.visible;A.obj.visible=vis;if(r.sk)r.sk.layers.set(31);if(!vis)return;
  const j=r.j,root=j.root;root.updateMatrixWorld(true);const R=A.R,S=root.scale.x;
  A.obj.position.copy(root.position);A.obj.quaternion.copy(root.quaternion);A.obj.scale.setScalar(S*.92/R.pY);
  const rootI=_aq2.copy(root.quaternion).invert();
  for(const b of R.lista){const nm=b.name,ne=R.neu[nm],pai=b.parent,pq=pai.isBone?R.rel[pai.name]:R.paiFixo.get(pai)?.q;if(!pq){continue}
   const k=R.mapa[nm];let rel=R.rel[nm]||(R.rel[nm]=new THREE.Quaternion());
   if(k){j[k].getWorldQuaternion(_aq);rel.copy(rootI).multiply(_aq).multiply(ne.rel);b.quaternion.copy(pq).invert().multiply(rel)}
   else{b.quaternion.copy(ne.loc);rel.copy(pq).multiply(b.quaternion)}}
  // quadril: segue a altura e o deslocamento do quadril do jogo
  const pv=R.ossos.pelvis,h=j.hip.position,f=R.pY/.92;_av.set(R.pelvRel.x+h.x*f,R.pelvRel.y+(h.y-.92)*f,R.pelvRel.z+h.z*f);
  const pf=R.paiFixo.get(pv.parent);if(pf)pv.position.copy(_av.applyMatrix4(pf.mi));A.obj.updateMatrixWorld(true)}};
// onde a bola fica quando está nas mãos (goleiro, lateral): entre as duas mãos do atleta, na altura dos dedos
ATL.maos=function(i,r,uma,out){const A=ATL.ok&&ATL.lista[i];if(!A||!A.obj.visible)return null;ATL.syncUm(i,r);const O=A.R.ossos,P=(n,v)=>O[n]?O[n].getWorldPosition(v):null;
 const a=P('middle_01_r',new THREE.Vector3())||P('hand_r',new THREE.Vector3());if(uma){const h=P('hand_r',new THREE.Vector3());return out.copy(a).multiplyScalar(2).sub(h).add(new THREE.Vector3(0,.05,0))}
 const b=P('middle_01_l',new THREE.Vector3())||P('hand_l',new THREE.Vector3());return out.copy(a).add(b).multiplyScalar(.5)};
