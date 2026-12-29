// ===== BEIRA DO CAMPO (lado da câmera): bancos de reservas, túnel do vestiário, cinegrafistas e fotógrafos =====
// Fica em z de 38,6 a 48 (a lateral é z=34). A faixa até 38,5 continua livre: por ela passam a bola que sai, quem vai buscá-la e a maca.
const BEI_VAO=27;/* sem placas de propaganda até esta distância do meio: ali ficam os bancos e o túnel */
// a câmera de TV recua um pouco quando a bola chega perto deste lado, para mostrar a beira do campo
const beiTV=z=>{const k=cl((z-16)/17,0,1);return k*k*(3-2*k)};
// o gramado termina onde o piso começa: solta a última fileira de quadros do chão (é o que abre o vão da escada)
function beiChao(g){g.setIndex(Array.from(g.index.array).slice(0,25*17*6))}
// ----- gente: pose do esqueleto do jogo assada numa malha leve; uma geometria por pose, várias pessoas por desenho -----
const BEI_POSE={
 joelho:{h:.585,lL:-1.42,lR:-1.46,kL:1.42,kR:1.5,wL:.2,wR:.16,sp:.16,aL:-.72,aR:-.66,eL:-.62,eR:-.7,zL:.04,zR:.06,i:.25,hd:.02},
 debruca:{h:.585,lL:-1.42,lR:-1.36,kL:1.52,kR:1.3,wL:.26,wR:.24,sp:.62,aL:-.42,aR:-.5,eL:-1.2,eR:-1.1,zL:.1,zR:.08,i:.75,hd:-.3},
 cruza:{h:.585,lL:-1.38,lR:-1.44,kL:1.2,kR:1.32,wL:.12,wR:.1,sp:-.1,aL:-.34,aR:-.5,eL:-1.62,eR:-1.62,zL:.12,zR:.1,i:1.15,hd:.05},
 solto:{h:.585,lL:-1.32,lR:-1.5,kL:.86,kR:1.62,wL:.22,wR:.2,sp:-.06,aL:-.3,aR:-.62,eL:-.95,eR:-.75,zL:.16,zR:.06,i:.45,hd:.04},
 tecnico:{lL:-.05,lR:.05,kL:.06,kR:.08,wL:.12,wR:.12,sp:.03,aL:-.32,aR:-.48,eL:-1.62,eR:-1.62,zL:.12,zR:.1,i:1.18},
 cintura:{lL:-.12,lR:.06,kL:.12,kR:.05,wL:.13,wR:.1,sp:.02,aL:.3,aR:.32,eL:-1.5,eR:-1.5,zL:.62,zR:.62,i:.95},
 tripe:{lL:-.26,lR:.2,kL:.2,kR:.12,wL:.12,wR:.1,sp:.1,aL:-.8,aR:-.62,eL:-.75,eR:-1.1,zL:.06,zR:.12,i:.5,hd:.02},
 ombro:{lL:-.22,lR:.16,kL:.2,kR:.1,wL:.1,wR:.12,sp:-.02,aL:-1.12,aR:-1.15,eL:-1.1,eR:-1.55,zL:.05,zR:.18,i:.62,hd:.02},
 foto:{h:.5,lL:-1.32,lR:-1.42,kL:1.62,kR:1.5,wL:.3,wR:.26,sp:.16,aL:-1.0,aR:-.85,eL:-1.35,eR:-1.95,zL:.12,zR:.2,i:.72,hd:.04}};
const BEI_OS=['hip','tor','head','aL','eL','lL','kL','fL','aR','eR','lR','kR','fR'];
function beiRig(T,P,S){const O=(p,x,y,z=0)=>{const o=new T.Object3D();o.position.set(x,y,z);if(p)p.add(o);return o},root=O(null,0,0),hip=O(root,0,.92),tor=O(hip,0,.08),head=O(tor,0,.55),j={root,hip,tor,head};
 for(const[s,x]of[['L',1],['R',-1]]){j['a'+s]=O(tor,x*.196,.42);j['e'+s]=O(j['a'+s],0,-.29);j['l'+s]=O(hip,x*.092,-.02);j['k'+s]=O(j['l'+s],0,-.44);j['f'+s]=O(j['k'+s],0,-.42);j['f'+s].rotation.order='YXZ'}
 root.updateMatrixWorld(true);const inv=BEI_OS.map(k=>j[k].matrixWorld.clone().invert()),g=k=>P[k]||0;root.scale.setScalar(S);
 hip.position.y=P.h??Math.max(...['L','R'].map(s=>.44*Math.cos(g('l'+s))+.42*Math.cos(g('l'+s)+g('k'+s))))+.07;tor.rotation.set(g('sp'),0,0);head.rotation.x=g('hd')-g('sp')*.55;
 for(const[s,x]of[['L',1],['R',-1]]){j['a'+s].rotation.set(g('a'+s),0,x*g('z'+s));j['e'+s].rotation.order='YXZ';j['e'+s].rotation.set(g('e'+s),-x*g('i'),0);j['l'+s].rotation.set(g('l'+s),0,x*g('w'+s));j['k'+s].rotation.x=g('k'+s);j['f'+s].rotation.set(-(g('l'+s)+g('k'+s)),x*.18,0)}
 root.updateMatrixWorld(true);return{j,inv}}
/* partes: 0 cor própria · 1 tronco · 2 manga e antebraço · 3 calção · 4 perna · 5 canela · 6 calçado · 7 cabelo · 8 não desenha */
function beiMalha(T,L,cels){const mapa=new Map(),V=[],I=[];/* junta vértices vizinhos da mesma parte e do mesmo membro */
 for(const{n,p,c,part,grp,cab,idx,fr}of L){const id=new Int32Array(n);for(let i=0;i<n;i++){const q=part[i];if(q===8){id[i]=-1;continue}const s=cels(q,grp[i],fr&&fr[i]),k=q+'_'+grp[i]+'_'+Math.round(p[i*3]/s)+'_'+Math.round(p[i*3+1]/s)+'_'+Math.round(p[i*3+2]/s);let e=mapa.get(k);if(e===undefined){mapa.set(k,e=V.length);V.push([0,0,0,0,0,0,q,0,0,0])}const v=V[e];if(fr&&fr[i]>1)v[9]=1;for(let a=0;a<3;a++){v[a]+=p[i*3+a];v[3+a]+=c[i*3+a]}v[7]+=cab[i];v[8]++;id[i]=e}
  for(let i=0;i<idx.length;i+=3){const a=id[idx[i]],b=id[idx[i+1]],d=id[idx[i+2]];if(a>=0&&b>=0&&d>=0&&a!==b&&b!==d&&a!==d)I.push(a,b,d)}}
 const visto=new Set(),J=[];for(let i=0;i<I.length;i+=3){const k=[I[i],I[i+1],I[i+2]].sort((a,b)=>a-b).join();if(!visto.has(k)){visto.add(k);J.push(I[i],I[i+1],I[i+2])}}
 const W=V.map(v=>[v[0]/v[8],v[1]/v[8],v[2]/v[8],v[3]/v[8],v[4]/v[8],v[5]/v[8],v[6],v[7]/v[8],v[9]]);
 /* pano não marca músculo: alisa camisa e calção bastante e o resto da roupa um pouco */
 const viz=W.map(()=>new Set());for(let i=0;i<J.length;i+=3)for(const[a,b]of[[0,1],[1,2],[2,0]]){viz[J[i+a]].add(J[i+b]);viz[J[i+b]].add(J[i+a])}
 for(let k=0;k<7;k++){const N=W.map((v,i)=>{const q=v[6];if(q<1||q>5||(q===2||q>3)&&k>2||!viz[i].size)return null;const m=[0,0,0];for(const j of viz[i])for(let a=0;a<3;a++)m[a]+=W[j][a]/viz[i].size;return m});N.forEach((m,i)=>{if(m)for(let a=0;a<3;a++)W[i][a]+=(m[a]-W[i][a])*.6})}
 return{V:W,I:J}}
const beiLin=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4};
function beiPixels(im,w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);const d=x.getImageData(0,0,w,h).data;c.width=c.height=1;return(u,v)=>{const i=(cl(Math.floor(v*h),0,h-1)*w+cl(Math.floor(u*w),0,w-1))*4;return[beiLin(d[i]),beiLin(d[i+1]),beiLin(d[i+2]),d[i+3]/255]}}
// fecha os dedos: gira cada junta em torno da linha dos nós da mão, para o lado do polegar
function beiMao(T,R){const O=R.ossos,P=n=>O[n].getWorldPosition(new T.Vector3());for(const s of['l','r']){if(!O['index_01_'+s]||!O['pinky_01_'+s]||!O['thumb_03_'+s])continue;for(const f of['index','middle','ring','pinky'])for(const[k,g]of[['01',.55],['02',.8],['03',.55]]){const b=O[f+'_'+k+'_'+s];if(!b)continue;const e=P('pinky_01_'+s).sub(P('index_01_'+s)).normalize(),a=P(f+'_'+k+'_'+s),pt=O[f+'_03_'+s].getWorldPosition(new T.Vector3()),dd=(k==='03'?P(f+'_03_'+s).sub(P(f+'_02_'+s)):pt.sub(a)),alvo=P('thumb_03_'+s).sub(a),q=new T.Quaternion(),t=z=>dd.clone().applyQuaternion(q.setFromAxisAngle(e,z)).distanceTo(alvo),z=t(.3)<t(-.3)?g:-g,pw=b.parent.getWorldQuaternion(new T.Quaternion()),bw=b.getWorldQuaternion(new T.Quaternion());b.quaternion.copy(pw.invert().multiply(q.setFromAxisAngle(e,z).multiply(bw)));b.updateMatrixWorld(true)}}}
// fonte 1: atleta do Estúdio 3D (o mesmo dos jogadores), com o esqueleto na pose pedida
function beiAtleta(T,mod,rig,cab0){const R=new ATL.fab.Rig(ATL_clona(ATL.base[mod]));ATL_prepara(R);const n0=ATL.lista.length,A={R,obj:R.obj,mod};ATL.lista[n0]=A;try{ATL.syncUm(n0,{j:rig.j,sk:{visible:true,layers:{set(){}}}})}finally{ATL.lista.length=n0}beiMao(T,R);
 const out=[],v=new T.Vector3(),O=R.ossos,om=O.upperarm_l.userData.rp,man=om.distanceTo(O.lowerarm_l.userData.rp)*.62,hp=O.head.userData.rp,yCint=R.yQuad+.12,yCal=R.yJoe+(R.yQuad-R.yJoe)*.42,yMei=R.yJoe-.06,gola=R.yPes-.03;
 for(const m of R.a.malhas){const corpo=m===R.a.malhas[0],sap=/shoe/i.test(m.name),olho=/high-poly/i.test(m.name);if(!corpo&&!sap&&!olho)continue;const g=m.geometry,P=g.attributes.position,n=P.count,UV=g.attributes.uv,cor=m.material.map?beiPixels(m.material.map.image,512,512):null,mc=m.material.color,SI=g.attributes.skinIndex,SW=g.attributes.skinWeight;
  const o={n,p:new Float32Array(n*3),c:new Float32Array(n*3),part:new Uint8Array(n),grp:new Uint8Array(n),cab:new Float32Array(n),idx:g.index.array};o.fr=new Uint8Array(n);let topo=0;if(corpo)for(let i=0;i<n;i++)topo=Math.max(topo,P.getY(i));
  const tp=m.skeleton?m.skeleton.bones.map(b=>/^(upperarm|lowerarm)_l/.test(b.name)?1:/^(upperarm|lowerarm)_r/.test(b.name)?2:/^(thigh|calf|foot|ball)_l/.test(b.name)?3:/^(thigh|calf|foot|ball)_r/.test(b.name)?4:/^head/.test(b.name)?5:/^neck/.test(b.name)?6:/_l$/.test(b.name)&&/^(hand|index|middle|ring|pinky|thumb)/.test(b.name)?7:/_r$/.test(b.name)&&/^(hand|index|middle|ring|pinky|thumb)/.test(b.name)?8:0):[];
  /* dentes, língua e avesso dos lábios sobem para a frente do rosto: a boca fica fechada, sem furo */
  const ilha=new Int32Array(n).map((_,i)=>i),raiz=i=>{while(ilha[i]!==i)i=ilha[i]=ilha[ilha[i]];return i};let maior=-1,pele=[0,0,0],np=0;
  if(corpo){/* ilhas soltas da malha (dentes, língua) saem; sobra só a pele */const W=new Map(),ix=o.idx;for(let i=0;i<n;i++){const k=P.getX(i).toFixed(4)+P.getY(i).toFixed(4)+P.getZ(i).toFixed(4),e=W.get(k);if(e===undefined)W.set(k,i);else ilha[raiz(i)]=raiz(e)}for(let i=0;i<ix.length;i+=3){ilha[raiz(ix[i+1])]=raiz(ix[i]);ilha[raiz(ix[i+2])]=raiz(ix[i])}const C=new Map();for(let i=0;i<n;i++)C.set(raiz(i),(C.get(raiz(i))||0)+1);for(const[k,q]of C)if(maior<0||q>C.get(maior))maior=k;
   if(cor)for(let i=0;i<n;i++){const y=topo-P.getY(i);if(raiz(i)===maior&&y>.12&&y<.16&&P.getZ(i)>hp.z+.04){const c=cor(UV.getX(i),UV.getY(i));for(let a=0;a<3;a++)pele[a]+=c[a];np++}}}
  const F=new Map(),K=(x,y)=>Math.round(x/.006)*1000+Math.round(y/.006),boca=(x,y,z)=>corpo&&Math.abs(x-hp.x)<.036&&z>hp.z+.01&&topo-y>.168&&topo-y<.212;for(let i=0;i<n;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);if(boca(x,y,z)&&raiz(i)===maior){const k=K(x,y);F.set(k,Math.max(F.get(k)??-9,z))}}
  for(let i=0;i<n;i++){v.fromBufferAttribute(P,i);const x=v.x,y=v.y,z=v.z,w=new Float32Array(9);let den=false;if(boca(x,y,z)){let m=-9;const k=K(x,y);for(const a of[-1000,0,1000])for(const b of[-1,0,1])m=Math.max(m,F.get(k+a+b)??-9);if(z<m-.011){v.z=m-.004;den=true}}m.applyBoneTransform(i,v);v.applyMatrix4(m.matrixWorld);v.toArray(o.p,i*3);for(let k=0;k<4;k++)w[tp[SI.getComponent(i,k)]??0]+=SW.getComponent(i,k);let b=0;for(let k=1;k<9;k++)if(w[k]>w[b])b=k;o.grp[i]=b;o.cab[i]=w[5]+w[6]*.4;
   let c=cor?cor(UV.getX(i),UV.getY(i)):[1,1,1];const tr=c[3]<.45;c=[c[0]*mc.r,c[1]*mc.g,c[2]*mc.b];if(np&&boca(x,y,z)){const g=den?.72:.9;c=[pele[0]/np*mc.r*g,pele[1]/np*mc.g*g*.93,pele[2]/np*mc.b*g*.93]}let q=0;o.fr[i]=olho||b===5&&z-hp.z>.05?1:0;
   if(olho){o.cab[i]=1;if(tr)q=8}else if(sap){q=6;c=[.03,.03,.034]}
   else if(b>6)q=0;else if(b===5||b===6){if(y<gola)q=1;else{const r=topo-y,f=z-hp.z;if(b===5&&r<(f<-.015?.165:f<.045?.088:.05)){q=7;c=cab0}}}
   else if(b===3||b===4)q=y<R.yTor*.86?8:y<yMei?5:y<yCal?4:3;
   else if(b===1||b===2)q=Math.hypot(Math.abs(x)-Math.abs(om.x),y-om.y,z-om.z)>man?2:1;else q=y<yCint?3:1;
   if(corpo&&raiz(i)!==maior)q=8;if(corpo&&!q&&b===5&&z>hp.z+.03&&Math.abs(x-hp.x)<.052&&(topo-y>.158&&topo-y<.222||topo-y>.088&&topo-y<.122))o.fr[i]=2;o.part[i]=q;o.c.set(c,i*3)}
  out.push(o)}return out}
// fonte 2: corpo desenhado pelo próprio jogo (modos Play e quando os atletas não carregam)
function beiCorpo(T,id,rig){const g=corpo(1),P=g.attributes.position,U=g.attributes.uv,SI=g.attributes.skinIndex,SW=g.attributes.skinWeight,n=P.count,c=document.createElement('canvas');c.width=1024;c.height=512;const sk=SK[id%4];pintaAtlas(c.getContext('2d'),{t:null,k1:'#ffffff',k2:'#ffffff',sk:sk[0],sk2:sk[1],hr:HR[id%5],olho:'#23160c',meia:'#ffffff',cal:'#ffffff',chu:'#1a1a1a',pat:'',liso:true,num:'',nome:'',barba:id%3?0:.6,luva:'',raspado:false});
 const cor=beiPixels(c,1024,512),M4=BEI_OS.map((k,i)=>rig.j[k].matrixWorld.clone().multiply(rig.inv[i])),v=new T.Vector3(),a=new T.Vector3(),o={n,p:new Float32Array(n*3),c:new Float32Array(n*3),part:new Uint8Array(n),grp:new Uint8Array(n),cab:new Float32Array(n),idx:g.index.array},GR=[0,0,5,1,1,3,3,3,2,2,4,4,4];
 for(let i=0;i<n;i++){v.set(0,0,0);let b=0,mw=-1;for(let k=0;k<2;k++){const w=SW.getComponent(i,k),s=SI.getComponent(i,k);if(!w)continue;if(w>mw){mw=w;b=s}a.fromBufferAttribute(P,i).applyMatrix4(M4[s]);v.addScaledVector(a,w)}v.toArray(o.p,i*3);const u=U.getX(i)*1024,w=(1-U.getY(i))*512;o.grp[i]=GR[b];o.cab[i]=b===2?1:0;
  o.part[i]=u<640?w<320?1:u<384?3:u<512?5:u<576?6:7:u<768?w<130?1:u>=704?0:b===4||b===9||b===3||b===8?2:b===2||b===1?0:4:0;o.c.set(cor(u/1024,w/512).slice(0,3),i*3)}c.width=c.height=1;return[o]}
// ----- peças simples com cor por vértice -----
function beiPecas(T){const p=[],n=[],c=[],K=new T.Color(),m=new T.Matrix4(),d=new T.Object3D(),A=new T.Vector3(),B=new T.Vector3(),up=new T.Vector3(0,1,0);
 const bota=(g,mt,hex)=>{g=g.index?g.toNonIndexed():g;g.applyMatrix4(mt);p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);K.set(hex);for(let i=0;i<g.attributes.position.count;i++)c.push(K.r,K.g,K.b);g.dispose()};
 return{p,n,c,cx(x,y,z,w,h,e,hex,rx=0,ry=0){d.position.set(x,y,z);d.rotation.set(rx,ry,0);d.scale.set(1,1,1);d.updateMatrix();bota(new T.BoxGeometry(w,h,e),d.matrix,hex)},
  tubo(a,b,r,hex,s=6){A.set(...a);B.set(...b);const L=A.distanceTo(B);d.position.copy(A).add(B).multiplyScalar(.5);d.quaternion.setFromUnitVectors(up,B.sub(A).normalize());d.scale.set(1,1,1);d.updateMatrix();bota(new T.CylinderGeometry(r,r,L,s,1),d.matrix,hex)},
  cone(x,y,z,r,h,hex){m.makeTranslation(x,y+h/2,z);bota(new T.CylinderGeometry(r*.18,r,h,10),m,hex)},bola(x,y,z,r,hex){m.makeTranslation(x,y,z);bota(new T.SphereGeometry(r,14,10),m,hex)},
  quad(a,b,e,f,hex){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...e,...a,...e,...f],3));g.computeVertexNormals();bota(g,m.identity(),hex)},
  geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g}}}
// equipamento que gira junto com quem opera (frente = +z local)
const BEI_EQ={
 tripe(b){const y=1.52,z=.66;b.cx(0,y,z,.15,.21,.42,'#1d1f22');b.cx(0,y+.01,z+.27,.17,.17,.14,'#2b2d31');b.tubo([0,y+.01,z+.3],[0,y+.01,z+.62],.072,'#141517',12);b.cx(0,y+.015,z+.66,.2,.16,.1,'#0c0d0e');b.cx(.1,y+.06,z-.16,.1,.09,.16,'#26282b');b.tubo([0,y+.12,z-.12],[0,y+.18,z+.2],.014,'#3a3d41');b.cx(0,y+.19,z+.05,.05,.04,.2,'#3a3d41');b.cx(0,y+.03,z-.27,.13,.16,.12,'#c9ccd0');b.cx(0,1.36,z,.13,.11,.17,'#383b40');
  b.tubo([.05,1.36,z-.05],[.17,1.16,.3],.012,'#85898e');b.tubo([-.05,1.36,z-.05],[-.17,1.16,.3],.012,'#85898e');for(let i=0;i<3;i++){const a=i*2.094+.5,x=Math.sin(a)*.46,q=z+Math.cos(a)*.46;b.tubo([Math.sin(a)*.05,1.32,z+Math.cos(a)*.05],[x,.04,q],.02,'#4b4f55');b.tubo([Math.sin(a)*.24,.72,z+Math.cos(a)*.24],[0,.62,z],.009,'#777b80');b.cx(x,.03,q,.09,.05,.09,'#15161a')}},
 ombro(b){const x=-.2,y=1.66;b.cx(x,y,.06,.13,.19,.42,'#1d1f22');b.cx(x,y+.01,.33,.15,.15,.13,'#2b2d31');b.tubo([x,y+.01,.36],[x,y+.01,.6],.06,'#141517',12);b.cx(x,y+.01,.63,.17,.13,.08,'#0c0d0e');b.cx(x+.13,y+.03,.24,.12,.07,.12,'#26282b');b.cx(x,y+.12,.06,.04,.05,.24,'#3a3d41');b.tubo([x-.09,y+.08,.2],[x-.09,y+.1,.52],.017,'#53575c',8);b.cx(x,y,-.2,.12,.17,.11,'#c9ccd0')},
 foto(b,cab){const y=cab[1]+.03,z=cab[2]+.17;b.cx(0,y,z,.15,.105,.075,'#17181a');b.cx(0,y+.065,z,.06,.04,.06,'#17181a');b.tubo([0,y,z+.03],[0,y,z+.17],.045,'#1b1c1f',12);b.tubo([0,y,z+.17],[0,y,z+.42],.058,'#d9d9d4',12);b.tubo([0,y,z+.42],[0,y,z+.5],.066,'#17181a',12);b.tubo([0,y-.05,z+.22],[0,.03,z+.26],.013,'#33363a');b.cx(0,.36,-.06,.4,.05,.36,'#2c3e63');for(const i of[-1,1])for(const k of[-1,1])b.tubo([i*.16,.35,-.06+k*.14],[i*.17,.02,-.06-k*.14],.011,'#a8acb0');b.cx(.42,.14,.05,.34,.24,.26,'#1b1c20')}};
function beira3(T,sc,{mats,lam,bas,tex,HD,UL,night}){const[A,B]=M.sd.map(s=>s.t),altB=unifB(A,B)||B.c1,TIM=[{c1:A.c1,c2:A.c2,n:A.n},{c1:altB,c2:altB===B.c1?B.c2:B.c1,n:B.n}],escura=c=>lum(c)>165?'#23272e':c;
 // ----- piso, com o vão da escada -----
 const f=beiPecas(T),o=beiPecas(T),y0=.02,VX=1.9,V0=39.3,V1=42.1,piso='#6f7573',ret=(x0,x1,z0,z1,h)=>f.quad([x0,y0,z1],[x1,y0,z1],[x1,y0,z0],[x0,y0,z0],h);
 ret(-62.5,-VX,38.72,V1,piso);ret(VX,62.5,38.72,V1,piso);ret(-VX,VX,38.72,V0,piso);ret(-62.5,62.5,V1,56,'#5f6463');
 for(let x=-60;x<=60;x+=3)if(Math.abs(x)>VX)f.quad([x-.012,y0+.004,42],[x+.012,y0+.004,42],[x+.012,y0+.004,38.9],[x-.012,y0+.004,38.9],'#53585b');
 f.cx(0,.03,38.76,125,.09,.16,'#c4c7c2');for(const s of[-1,1])f.cx(s*(62.5+2.2)/2,.2,42.28,60.3,.4,.24,'#9a9da0');
 // escada que desce para o vestiário
 const N=11,run=.355,ri=.17;for(let i=0;i<N;i++){const z=V0+i*run,y=-(i+1)*ri;f.cx(0,y-.3,z+run/2,VX*2,.6,run,i%2?'#a2a5a6':'#acafb0');f.cx(0,y+.004,z+.025,VX*2-.1,.012,.05,'#e0b21c')}
 const yb=-N*ri;f.cx(0,yb-.05,45,VX*2,.1,4,'#4b4f53');for(const s of[-1,1]){f.cx(s*(VX+.06),-1.24,43.2,.12,2.5,7.9,'#c8cbc9');f.cx(s*(VX-.005),yb+1.15,43.2,.02,.16,7.9,escura(A.c1))}f.cx(0,-1.2,47.1,VX*2,2.6,.1,'#0a0b0d');f.cx(0,-.06,44.7,VX*2,.1,5.1,'#2c2f33');
 for(const s of[-1,1]){for(let i=0;i<=4;i++)o.tubo([s*2.04,0,V0+i*.7],[s*2.04,1.02,V0+i*.7],.022,'#c9ced2');for(const h of[.52,1.02])o.tubo([s*2.04,h,V0],[s*2.04,h,V0+2.8],h>1?.028:.016,'#dde1e4');o.tubo([s*1.78,.86,V0-.05],[s*1.78,.86-8*ri*.98,V0+8*run*.98],.024,'#dde1e4');for(const k of[.12,.5,.88])o.tubo([s*1.78,.86-8*ri*k,V0+8*run*k],[s*1.9,.78-8*ri*k,V0+8*run*k],.012,'#dde1e4')}
 for(const h of[.52,1.02])o.tubo([-2.04,h,V1+.06],[2.04,h,V1+.06],h>1?.028:.016,'#dde1e4');
 // ----- bancos -----
 const vd=beiPecas(T),PF=[[41.42,.9],[41.4,1.5],[41.2,1.98],[40.75,2.24],[39.8,2.3]],gente=[],cz=40.86,BX=[-13.5,13.5],W=7.6,nA=11;
 BX.forEach((x0,s)=>{const t=TIM[s],k1=t.c1,k2=t.c2,ban=lum(k1)>200?k2:k1;o.cx(x0,.05,40.6,W+.2,.07,1.75,'#3a3e42');
  for(let i=0;i<nA;i++){const x=x0+(i-(nA-1)/2)*.665;o.cx(x,.475,cz,.5,.07,.46,ban);o.cx(x,.44,cz,.4,.03,.4,'#1e2023');o.cx(x,.83,cz+.27,.5,.68,.07,ban,.12);o.cx(x,1.1,cz+.255,.3,.1,.075,lum(ban)>150?'#25282c':'#e9ebec',.12);o.cx(x,.25,cz+.02,.07,.38,.3,'#6f757b')}
  o.cx(x0,.47,41.42,W,.86,.05,ban);o.cx(x0,.8,41.45,W,.1,.03,lum(ban)>150?'#25282c':'#f0f1f1');
  for(let i=0;i<=4;i++){const x=x0+(i/4-.5)*W;let a=[x,.03,41.42];for(const[z,y]of PF){o.tubo(a,[x,y,z],.03,'#dfe3e6');a=[x,y,z]}}for(const[z,y]of[PF[1],PF[3],PF[4]])o.tubo([x0-W/2,y,z],[x0+W/2,y,z],.026,'#dfe3e6');
  for(let i=0;i<PF.length-1;i++){const[a,b]=PF[i],[c,d]=PF[i+1];vd.quad([x0-W/2,b,a],[x0+W/2,b,a],[x0+W/2,d,c],[x0-W/2,d,c],'#dcebf5')}
  for(const e of[-1,1])for(let i=0;i<PF.length-1;i++){const[a,b]=PF[i],[c,d]=PF[i+1],x=x0+e*W/2;vd.quad([x,b,a],[x,d,c],[x,.45,c],[x,.45,a],'#dcebf5')}
  // área técnica pintada na grama
  const tr=(xa,xb,za,zb)=>o.quad([xa,.016,zb],[xb,.016,zb],[xb,.016,za],[xa,.016,za],'#dfe4da');for(let x=x0-5.4;x<x0+5.3;x+=.9)tr(x,x+.5,35.16,35.25);for(const e of[-1,1])for(let z=35.3;z<38.4;z+=.8)tr(x0+e*5.4-.045,x0+e*5.4+.045,z,z+.45);
  // caixa térmica, garrafas, bolsa do médico e bolas
  const e=s?1:-1,bx=x0+e*4.7;o.cx(bx,.22,40.2,.62,.4,.4,'#1f5fae');o.cx(bx,.45,40.2,.66,.07,.44,'#eef1f3');o.cx(bx,.15,39.55,.42,.05,.28,'#e7e9ea');for(let i=0;i<6;i++){const x=bx-.14+(i%3)*.14,z=39.48+(i>2?.14:0);o.tubo([x,.05,z],[x,.27,z],.034,i%2?'#e9f1f6':'#7fc4e8',8);o.tubo([x,.27,z],[x,.31,z],.017,'#e2541f')}
  o.cx(bx+e*.95,.19,40.3,.56,.34,.3,'#c21a20');o.cx(bx+e*.95,.2,40.14,.18,.06,.02,'#ffffff');o.cx(bx+e*.95,.2,40.14,.06,.18,.02,'#ffffff');
  for(let i=0;i<5;i++)o.bola(x0-e*5.2+(i%3)*.33,.175+(i>2?.24:0),39.9+(i>2?.14:0)+(i%2)*.06,.155,i%2?'#f1f2f2':'#e4e6e6');
  // quem está sentado: reservas de agasalho, dois de colete, e a comissão nas pontas
  const PO=['joelho','cruza','debruca','solto','joelho','debruca','solto','cruza','joelho','solto','debruca'];for(let i=0;i<nA;i++){if(i===(s?3:7))continue;const x=x0+(i-(nA-1)/2)*.665,com=i<2,col=!com&&(i+s)%4===2,r=hsh(i*7+s*31,3);
   gente.push({v:PO[(i+s*4)%nA],x,z:cz-.02,y:.0,ry:Math.PI+(r-.5)*.16,s,a:com?escura(k2):col?'#c9e234':k1,m:com?escura(k2):k1,b:com?'#1c2027':r<.62?'#1b202a':cdif(k1,k2)>120?k2:lum(k1)>150?'#20252d':'#eceeee',l:com||r<.62?1:0,e:.97+r*.05})}
  gente.push({v:'tecnico',x:x0-e*3.1,z:39.05,y:.02,ry:Math.PI,s,a:s?'#20242c':'#2b2f36',m:s?'#20242c':'#2b2f36',b:'#15181d',l:1,e:1,pe:1},{v:'cintura',x:x0+e*2.6,z:39.35,y:.02,ry:Math.PI+.2*e,s,a:k1,m:k1,b:'#1b1f26',l:1,e:.99,pe:1})});
 // quarto árbitro, seguranças de costas para o campo e imprensa
 gente.push({v:'cintura',x:3.5,z:39.1,y:.02,ry:Math.PI,a:'#f0e04a',m:'#f0e04a',b:'#111111',l:0,e:.98},{v:'tecnico',x:-20.6,z:41.1,y:.02,ry:.1,a:'#ff8a1c',m:'#1b1f27',b:'#1b1f27',l:1,e:1.02,fx:1},{v:'tecnico',x:20.6,z:41.1,y:.02,ry:-.1,a:'#ff8a1c',m:'#1b1f27',b:'#1b1f27',l:1,e:1.03,fx:1});
 const im=(v,x,z,k,g=.6)=>gente.push({v,x,z,y:.02,ry:Math.PI,a:'#2f8f86',m:['#30343b','#4a5160','#23364f','#54483c'][k%4],b:['#2a2f3a','#54503f','#1d2129'][k%3],l:1,e:.97+k%4*.02,gira:g});
 im('tripe',-24.4,40.1,0,.75);im('tripe',24.4,40.1,1,.75);im('tripe',-47,40,2,.8);im('tripe',47,40,3,.8);im('ombro',-4.6,39.5,1);im('ombro',7.2,39.4,2);[-29.6,-31.7,-34.2,-40.6,30.2,33.1,35.4,41.3].forEach((x,i)=>im('foto',x,39.35+(i%3)*.12,i,.5));
 // costas das placas, cones, cabos e caixas de equipamento
 for(let j=0;j<12;j++){const x=(j-5.5)*9;if(Math.abs(x)<BEI_VAO)continue;o.cx(x,.6,38.57,8.9,1.15,.06,'#454a50');for(const k of[-3.4,0,3.4]){o.cx(x+k,.58,38.63,.08,1.1,.06,'#8b9197');o.tubo([x+k,.95,38.64],[x+k,.03,39.0],.018,'#8b9197')}}
 for(const s of[-1,1]){for(let i=0;i<4;i++){o.cone(s*(9.0-i*.0)+s*0,.03+i*.07,39.35,.15,.3,'#f0661c')}for(let i=0;i<3;i++){o.cx(s*(22.9+i*.0),.2+i*.0,41.3-i*.62,.9,.36,.5,i%2?'#23262a':'#2d3136');o.cx(s*22.9,.39,41.3-i*.62,.92,.03,.52,'#9ea3a8')}for(const x of[24.4,47])o.tubo([s*x,.035,40.3],[s*(x+1.2),.035,42],.016,'#121316',5);o.tubo([s*24.4,.035,40.6],[s*4.6,.035,41.9],.014,'#121316',5)}
 // ----- materiais e malhas -----
 const mc=x=>{const m=lam({color:0xffffff,vertexColors:true,...x});return m},mPiso=mc(HD?{roughness:M.rain?.45:.9}:{}),mObj=mc(HD?{roughness:.55,envMapIntensity:.7}:{}),mVid=HD?mc({transparent:true,opacity:.2,roughness:.12,side:T.DoubleSide,depthWrite:false}):mc({transparent:true,opacity:.28,side:T.DoubleSide,depthWrite:false});
 const junta=(b,m,s)=>{const q=new T.Mesh(b.geo(),m);q.receiveShadow=HD;q.castShadow=HD&&s;sc.add(q);return q};junta(f,mPiso,false);junta(o,mObj,true);const vidro=junta(vd,mVid,false);vidro.renderOrder=3;
 // letreiros: nomes nos bancos e a placa do vestiário, numa textura só
 const lt=tex(1024,192,(c,w,h)=>{c.textAlign='center';c.textBaseline='middle';TIM.forEach((t,i)=>{const k=lum(t.c1)>200?t.c2:t.c1;c.fillStyle=k;c.fillRect(0,i*64,w,64);c.fillStyle=lum(k)>140?'#14171b':'#ffffff';c.font='bold 40px Arial';c.fillText(t.n.toUpperCase(),w/2,i*64+34,900)});c.fillStyle='#10233f';c.fillRect(0,128,w,64);c.fillStyle='#ffffff';c.font='bold 40px Arial';c.fillText('▼  VESTIÁRIOS  ▼',w/2,162)}),lp=[],lu=[],ll=(x,y,z,w,h,i)=>{const v1=1-i/3,v0=v1-1/3;for(const[a,b]of[[1,0],[0,0],[0,1],[1,0],[0,1],[1,1]]){lp.push(x+(a-.5)*w,y+(b-.5)*h,z);lu.push(1-a,v0+(v1-v0)*b)}};
 BX.forEach((x,i)=>ll(x,2.24,39.76,W,.24,i));ll(0,1.3,41.93,3.6,.32,2);{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(lp,3));g.setAttribute('uv',new T.Float32BufferAttribute(lu,2));g.computeVertexNormals();sc.add(new T.Mesh(g,lam({map:lt})))}
 // ----- gente em instâncias -----
 const uT={value:0},mp=mc(HD?{roughness:.82,envMapIntensity:.6}:{}),f0=mp.onBeforeCompile;mp.vertexColors=true;mp.onBeforeCompile=s=>{f0&&f0(s);s.uniforms.uT=uT;s.vertexShader='uniform float uT;attribute vec4 aP;attribute vec3 cA,cB,cM;attribute vec4 aE;varying vec3 vCb,vMk,vPl;varying float vSo,vNz;varying vec3 vA,vB,vM;varying float vL;\n'+s.vertexShader.replace('#include <color_vertex>','').replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
 float hy=aE.z*aP.w,hc=cos(hy),hs=sin(hy);objectNormal.xz=vec2(objectNormal.x*hc+objectNormal.z*hs,objectNormal.z*hc-objectNormal.x*hs);`).replace('#include <begin_vertex>',`vec3 transformed=position;float q=aP.x,lg=aE.x;
 {vec2 r=transformed.xz-aP.yz;transformed.xz=aP.yz+vec2(r.x*hc+r.y*hs,r.y*hc-r.x*hs);}
 bool pn=q>.5&&q<5.5;float cb=q<.5||q>5.5?0.:q<1.5||(q>2.5&&q<3.5)?1.:lg;transformed+=normal*cb*((q<1.5?.021:q<2.5?.012:q<3.5?.027:q<4.5?.022:.015)+.006*sin(position.y*31.+position.x*17.+aE.y*9.)+.004*sin(position.y*73.-position.z*41.));
 transformed+=vec3(sin(uT*.7+aE.y*30.)*.012,sin(uT*1.6+aE.y*50.)*.004,sin(uT*.9+aE.y*17.)*.01)*smoothstep(.35,1.5,position.y);
 vSo=.87+.13*sin(position.y*37.+position.x*23.+aE.y*20.)*sin(position.z*29.+position.y*11.);vCb=color;vPl=position;vA=cA;vB=cB;vM=cM;vL=lg;vNz=normal.z;
 vMk=vec3(pn?(q>1.5&&q<2.5||q>3.5&&q<4.5?lg:1.):0.,q>2.5&&q<5.5?1.:0.,q>1.5&&q<2.5?1.:0.);`);
  /* a divisa entre pano e pele é decidida por ponto da imagem: borda nítida, com zíper, gola e listra na calça */
  s.fragmentShader='varying vec3 vCb,vMk,vPl;varying float vSo,vNz;varying vec3 vA,vB,vM;varying float vL;\n'+s.fragmentShader.replace('#include <color_fragment>',`{vec3 bw=clamp((vMk-.5)/max(fwidth(vMk),vec3(.0001))+.5,0.,1.);vec3 k=mix(mix(vA,vM,bw.z),vB,bw.y);float dob=sin(vPl.y*54.+sin(vPl.x*21.+vPl.z*17.)*2.2)*sin(vPl.x*33.-vPl.y*19.+1.7);
   k*=vSo*(1.+.09*dob);k*=1.-.5*(1.-smoothstep(.0,.34,abs(vMk.y-.5)))*bw.x*step(.001,fwidth(vMk.y));if(vL>.5&&bw.y<.5&&bw.z<.5&&vNz>.15&&abs(vPl.x)<.006)k=mix(k,vec3(.5),.55);diffuseColor.rgb*=mix(vCb,k,bw.x);}`)};mp.customProgramCacheKey=()=>'beiGente'+(HD?1:0);
 const VAR=[...new Set(gente.map(g=>g.v))].map(k=>({k,L:gente.filter(g=>g.v===k),o:null})),MOD={joelho:'a',cruza:'d',debruca:'b',solto:'e',tecnico:'c',cintura:'f',tripe:'b',ombro:'e',foto:'c'},CAB={a:[.02,.014,.01],b:[.03,.018,.01],c:[.018,.014,.012],d:[.012,.01,.009],e:[.05,.028,.014],f:[.014,.011,.01]},S=1.06;
 const assa=(q,glb)=>{const rig=beiRig(T,BEI_POSE[q.k],S),i=VAR.indexOf(q),L=glb?beiAtleta(T,MOD[q.k],rig,CAB[MOD[q.k]]):beiCorpo(T,i+1,rig),fi=HD?1:2,G=beiMalha(T,L,(p,g,f)=>(g===5?(p===7?.018:f?.0075:.012):g>6?.012:p===6?.02:.03)*fi),n=G.V.length,E=beiPecas(T),cb=rig.j.head.getWorldPosition(new T.Vector3()).toArray();BEI_EQ[q.k]?.(E,[cb[0],cb[1]+.1,cb[2]]);
  const m=E.p.length/3,P=new Float32Array((n+m)*3),C=new Float32Array((n+m)*3),X=new Float32Array((n+m)*4),I=G.I;G.V.forEach((v,k)=>{P.set(v.slice(0,3),k*3);C.set(v.slice(3,6),k*3);X.set([v[6],cb[0],cb[2],v[7]],k*4)});const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P.slice(0,n*3),3));g.setIndex(I);g.computeVertexNormals();const Nn=new Float32Array((n+m)*3);Nn.set(g.attributes.normal.array);/* boca e pálpebras: luz lisa, sem as dobras miúdas da malha reduzida */{const R3=rig.j.head.getWorldQuaternion(new T.Quaternion()),c0=new T.Vector3(0,.09,-.02).applyQuaternion(R3).add(new T.Vector3(...cb)),w=new T.Vector3();G.V.forEach((v,k)=>{if(v[8]){w.set(v[0],v[1],v[2]).sub(c0).normalize().toArray(Nn,k*3)}})}
  P.set(E.p,n*3);C.set(E.c,n*3);Nn.set(E.n,n*3);const J=new Uint32Array(I.length+m);J.set(I);for(let k=0;k<m;k++)J[I.length+k]=n+k;g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Nn,3));g.setAttribute('color',new T.BufferAttribute(C,3));g.setAttribute('aP',new T.BufferAttribute(X,4));g.setIndex(new T.BufferAttribute(J,1));
  const N=q.L.length,at=(k,z)=>g.setAttribute(k,new T.InstancedBufferAttribute(new Float32Array(N*z),z).setUsage(T.DynamicDrawUsage));at('cA',3);at('cB',3);at('cM',3);at('aE',4);const o=new T.InstancedMesh(g,mp,N);o.frustumCulled=false;o.castShadow=o.receiveShadow=HD;o.count=0;sc.add(o);q.o=o;q.tri=J.length/3};
 const cor=new T.Color();for(const g of gente){g.ph=hsh(Math.round(g.x*91),7);for(const k of['a','b','m'])g['_'+k]=cor.set(g[k]).toArray();g.gy=0;g.hy=0}
 const fr=new T.Frustum(),pm=new T.Matrix4(),es=new T.Sphere(new T.Vector3(),1.35),d=new T.Object3D();let fila=VAR.slice();
 return{VAR,up(dt,cm,b){uT.value+=dt;
  if(fila.length&&(!HD||ATL.ok||ATL.erro)){const q=fila.shift();try{assa(q,HD&&ATL.ok&&!!ATL.base.a)}catch(e){console.warn('Beira do campo: pose '+q.k+' ficou de fora',e)}}
  cm.updateMatrixWorld();fr.setFromProjectionMatrix(pm.multiplyMatrices(cm.projectionMatrix,cm.matrixWorldInverse));const k=1-Math.exp(-dt*3);
  for(const q of VAR){const o=q.o;if(!o)continue;let n=0;const A=o.geometry.attributes;for(const g of q.L){const al=Math.atan2(b.x-g.x,b.z-g.z),df=Math.atan2(Math.sin(al-g.ry),Math.cos(al-g.ry));if(g.gira)g.gy+=(cl(df,-g.gira,g.gira)-g.gy)*k;else if(!g.fx)g.hy+=(cl(df,-1,1)*(Math.abs(df)>2.2?0:1)-g.hy)*k;
    es.center.set(g.x,1,g.z);if(!fr.intersectsSphere(es))continue;const cel=g.pe&&M.cel&&M.cel.s===g.s&&M.wait>0;d.position.set(g.x,g.y+(cel?Math.abs(Math.sin(uT.value*6+g.ph*6))*.22:0),g.z);d.rotation.set(0,g.ry+g.gy,0);d.scale.setScalar(g.e);d.updateMatrix();o.setMatrixAt(n,d.matrix);A.cA.array.set(g._a,n*3);A.cB.array.set(g._b,n*3);A.cM.array.set(g._m,n*3);A.aE.array.set([g.l,g.ph,g.hy,0],n*4);n++}
   o.count=n;o.visible=n>0;if(n){o.instanceMatrix.needsUpdate=true;for(const z of['cA','cB','cM','aE'])A[z].needsUpdate=true}}}}}
