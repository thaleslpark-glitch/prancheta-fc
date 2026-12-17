// Cena do estúdio: gramado, luz de estádio, bola, câmeras, dois jogadores e os dribles.
const EST={};
async function carregaAtleta(n){const b=await(await fetch('modelos/atleta_'+n+'.glb')).arrayBuffer();const a=await lerGLB(b);a.malhas.forEach(m=>{m.castShadow=true;m.frustumCulled=false});return new Rig(a)}
function gramado(){const W=105,H=68,g=new THREE.PlaneGeometry(W+16,H+12,1,1);g.rotateX(-Math.PI/2);
 const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');const id=x.createImageData(512,512);
 for(let i=0;i<512*512;i++){const v=200+Math.random()*55;id.data[i*4]=v;id.data[i*4+1]=v;id.data[i*4+2]=v;id.data[i*4+3]=255}x.putImageData(id,0,0);
 const ruido=new THREE.CanvasTexture(c);ruido.wrapS=ruido.wrapT=THREE.RepeatWrapping;ruido.repeat.set(70,46);ruido.colorSpace=THREE.SRGBColorSpace;
 // linhas do campo
 const L=document.createElement('canvas');L.width=2048;L.height=1340;const l=L.getContext('2d'),sx=2048/(W+16),sy=1340/(H+12),X=v=>(v+8)*sx,Y=v=>(v+6)*sy;
 l.strokeStyle='#fff';l.lineWidth=.12*sx;l.strokeRect(X(0),Y(0),W*sx,H*sy);l.beginPath();l.moveTo(X(W/2),Y(0));l.lineTo(X(W/2),Y(H));l.stroke();l.beginPath();l.ellipse(X(W/2),Y(H/2),9.15*sx,9.15*sy,0,0,7);l.stroke();
 for(const s of[0,1]){const x0=s?W-16.5:0;l.strokeRect(X(x0),Y(H/2-20.16),16.5*sx,40.32*sy);const x1=s?W-5.5:0;l.strokeRect(X(x1),Y(H/2-9.16),5.5*sx,18.32*sy)}
 const lin=new THREE.CanvasTexture(L);lin.anisotropy=8;
 const m=new THREE.MeshStandardMaterial({color:0x4f8f3a,map:ruido,roughness:.92});
 m.onBeforeCompile=s=>{s.uniforms.uLin={value:lin};
  s.vertexShader=s.vertexShader.replace('void main() {','varying vec3 vMundo;void main(){').replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvMundo=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('void main() {',`uniform sampler2D uLin;varying vec3 vMundo;void main(){`).replace('#include <map_fragment>',`#include <map_fragment>
   {float k=floor((vMundo.x+52.5)/5.25);float lado=mod(k,2.)<1.?1.:-1.;vec3 vd=normalize(cameraPosition-vMundo);float dir=sign(vd.x+.0001);
    diffuseColor.rgb*=1.+.085*lado*dir;
    float macro=sin(vMundo.x*.23+sin(vMundo.z*.17)*2.)*sin(vMundo.z*.19)*.035;diffuseColor.rgb*=1.+macro;
    vec2 uv=vec2((vMundo.x+52.5+8.)/121.,(vMundo.z+34.+6.)/80.);float li=texture2D(uLin,uv).r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93),li*.92);}`)
   .replace('#include <opaque_fragment>','#include <opaque_fragment>\n{vec3 vd=normalize(cameraPosition-vMundo);gl_FragColor.rgb+=pow(1.-clamp(vd.y,0.,1.),5.)*.05*vec3(.8,.95,.6);}')};
 const p=new THREE.Mesh(g,m);p.receiveShadow=true;return p}
function arquibancada(){const G=new THREE.Group(),c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d');x.fillStyle='#1c2230';x.fillRect(0,0,1024,256);
 const cs=['#c4122e','#111','#f2f2f2','#e8c22a','#2f5fc8','#d9a07a','#6b4a2b','#f0d0b0'];for(let i=0;i<9000;i++){x.fillStyle=cs[(Math.random()*cs.length)|0];x.fillRect(Math.random()*1024,Math.random()*256,2.2,3)}
 const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.repeat.set(6,1);t.colorSpace=THREE.SRGBColorSpace;
 const m=new THREE.MeshStandardMaterial({map:t,roughness:1});for(const[w,px,pz,ry]of[[140,0,-48,0],[140,0,48,Math.PI],[96,-68,0,Math.PI/2],[96,68,0,-Math.PI/2]]){const pl=new THREE.Mesh(new THREE.PlaneGeometry(w,22),m);pl.position.set(px,9,pz);pl.rotation.set(-.55*(pz<0?-1:pz>0?1:0)*0,ry,0);pl.rotateX(-.5);G.add(pl)}
 const plac=new THREE.Mesh(new THREE.BoxGeometry(120,1,.2),new THREE.MeshStandardMaterial({color:0x0e3a8a,emissive:0x1a4fd0,emissiveIntensity:.6}));plac.position.set(0,.5,-40);G.add(plac);return G}
function bola(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#f6f6f6';x.fillRect(0,0,256,256);x.fillStyle='#151515';
 for(let i=0;i<12;i++){const cx=(i%4)*64+32+(i>>2)%2*32,cy=(i>>2)*85+42;x.beginPath();for(let k=0;k<5;k++){const a=k/5*Math.PI*2-Math.PI/2;x.lineTo(cx+Math.cos(a)*15,cy+Math.sin(a)*15)}x.fill()}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const b=new THREE.Mesh(new THREE.SphereGeometry(BR,32,20),new THREE.MeshStandardMaterial({map:t,roughness:.38}));b.castShadow=true;return b}
async function iniciaEstudio(op={}){const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.setSize(innerWidth,innerHeight);
 R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;document.body.appendChild(R.domElement);
 const sc=new THREE.Scene();sc.background=new THREE.Color(0x9cc3e6);sc.fog=new THREE.Fog(0x9cc3e6,90,220);
 sc.add(new THREE.HemisphereLight(0xbfd8ff,0x4a6a2a,.75));const sol=new THREE.DirectionalLight(0xfff4e0,3.0);sol.position.set(-18,26,14);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);
 Object.assign(sol.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:80});sol.shadow.bias=-.0004;sol.shadow.normalBias=.03;sc.add(sol,sol.target);
 // reflexo do ambiente: céu em degradê e anel de refletores, para o pano e a pele terem brilho de transmissão
 {const ce=new THREE.Scene(),g=new THREE.SphereGeometry(50,32,16),m=new THREE.ShaderMaterial({side:THREE.BackSide,uniforms:{},vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec3 v;void main(){float h=v.y;vec3 c=mix(vec3(.18,.26,.12),vec3(.55,.62,.55),smoothstep(-.3,.05,h));c=mix(c,vec3(.62,.78,1.)*1.25,smoothstep(.05,.7,h));float r=smoothstep(.985,1.,sin(atan(v.z,v.x)*6.)*.5+.5)*smoothstep(.25,.35,h)*smoothstep(.55,.42,h);gl_FragColor=vec4(c+r*4.,1.);}'});
  ce.add(new THREE.Mesh(g,m));const pm=new THREE.PMREMGenerator(R);sc.environment=pm.fromScene(ce,.02).texture;sc.environmentIntensity=.55}
 // luz de preenchimento que acompanha a câmera (refletores do lado oposto ao sol): nada fica preto no contraluz
 const fill=new THREE.DirectionalLight(0xdfe8ff,.9);sc.add(fill,fill.target);EST.fill=fill;
 sc.add(gramado(),arquibancada());const bl=bola();sc.add(bl);
 const cam=new THREE.PerspectiveCamera(30,innerWidth/innerHeight,.1,400);
 const nA=op.a||'a',nB=op.b||'b';const[A,B]=await Promise.all([carregaAtleta(nA),carregaAtleta(nB)]);
 vestir(A,UNIF[op.timeA||'Flamengo'],'10','Moreira','FLA');vestir(B,UNIF[op.timeB||'Vasco'],'4','Silva','VAS');
 sc.add(A.obj,B.obj);
 // conversão de chaves do corpo (sobre a pose neutra) feita uma vez
 for(const k in DRIBLES){const D=DRIBLES[k];D.corpo=D.corpo.map(([t,p])=>[t,{...NEUTRO,...p}]);D.marcador.corpo=D.marcador.corpo.map(([t,p])=>[t,p==='base'?{}:p])}
 const st={k:op.drible||'pedalada',t:0,vel:1,cam:op.cam||'perto',orig:new THREE.Vector3(-9,0,-2),giro:0,pb:new THREE.Vector3(),rot:new THREE.Quaternion()};
 function posiciona(rig,rz){rig.obj.position.set(st.orig.x+rz[0],0,st.orig.z+rz[1]);rig.obj.rotation.y=rz[2]}
 function marcador(D,t){const m=D.marcador,rz=trilha(m.raiz,t),k=quadro(m.corpo,t),b=base(B,t,1);delete b.ik;const P=soma(b,k);B.aplica(P);posiciona(B,rz);
  {const dx=B.obj.position.x-A.obj.position.x,dz=B.obj.position.z-A.obj.position.z,d=Math.hypot(dx,dz);if(d<.8&&d>1e-3){B.obj.position.x+=dx/d*(.8-d);B.obj.position.z+=dz/d*(.8-d)}}
  B.obj.updateMatrixWorld(true);const y=Math.min(B.pe('l').y,B.pe('r').y);B.obj.position.y-=y-ALT}
 function quadroEm(t){const D=DRIBLES[st.k];t=Math.min(t,D.dur);const rz=trilha(D.raiz,t);posiciona(A,rz);A.obj.updateMatrixWorld(true);A.aplica(poseLance(A,D,t,rz));
  marcador(D,t);const p=bolaEm(D.bola,t);const novo=new THREE.Vector3(st.orig.x+p[0],p[1],st.orig.z+p[2]);
  const d=novo.clone().sub(st.pb);if(d.length()>1e-4&&d.length()<1){const ax=new THREE.Vector3(d.z,0,-d.x).normalize();if(ax.lengthSq()>0)st.rot.premultiply(new THREE.Quaternion().setFromAxisAngle(ax,d.length()/BR))}
  st.pb.copy(novo);bl.position.copy(novo);bl.quaternion.copy(st.rot);
  // sombra segue o lance
  sol.target.position.copy(novo);sol.position.copy(novo).add(new THREE.Vector3(-18,26,14));
  return{D,rz,p:novo}}
 function camera(q,dt=1){const alvo=st.alvo=q.p.clone().lerp(A.obj.position,.5);alvo.y=.9;
  if(st.cam==='tv'){cam.fov=17;cam.position.set(alvo.x,22,alvo.z+44);cam.lookAt(alvo.x,.5,alvo.z)}
  else if(st.cam==='lado'){cam.fov=26;cam.position.set(alvo.x+8.5,1.6,alvo.z+.8);cam.lookAt(alvo)}
  else{st.giro+=dt*.0;const a=(st.ang??-.85)+st.giro,dd=st.dist||6.2;cam.fov=30;cam.position.set(alvo.x+Math.sin(a)*dd,1.5+dd*.06,alvo.z+Math.cos(a)*dd);cam.lookAt(alvo.x,.75,alvo.z+.4)}
  cam.aspect=R.domElement.width/R.domElement.height;cam.updateProjectionMatrix()}
 let ult=performance.now();
 function luzCam(){const f=EST.fill,c=cam.position;f.position.set(c.x,c.y+6,c.z);f.target.position.set(st.alvo?st.alvo.x:0,1,st.alvo?st.alvo.z:0)}
 function laco(){const ag=performance.now(),dt=Math.min(.05,(ag-ult)/1000);ult=ag;if(!st.pausa){st.t+=dt*st.vel;const D=DRIBLES[st.k];if(st.t>D.dur+.8){st.t=0;st.rot.identity();if(st.ciclo){const ks=Object.keys(DRIBLES);st.k=ks[(ks.indexOf(st.k)+1)%ks.length];mostraNome()}}}
  const q=quadroEm(st.t);camera(q,dt);luzCam();R.render(sc,cam);if(!st.parado)requestAnimationFrame(laco)}
 function mostraNome(){const e=document.getElementById('nome');if(e)e.textContent=DRIBLES[st.k].nome}
 // tira de quadros para conferência
 function fita(ks,n=8,w=200,h=200,col=4){const lin=Math.ceil(n/col);const cv=document.createElement('canvas');cv.width=w*col;cv.height=h*lin*ks.length;const x=cv.getContext('2d');R.setSize(w,h,false);R.setPixelRatio(1);
  ks.forEach((k,j)=>{st.k=k;st.rot.identity();const D=DRIBLES[k];for(let i=0;i<n;i++){const t=.5+(D.dur-.6)*i/(n-1);const q=quadroEm(t);camera(q);luzCam();R.render(sc,cam);const X=(i%col)*w,Y=(j*lin+Math.floor(i/col))*h;x.drawImage(R.domElement,X,Y);x.fillStyle='#fff';x.font='bold 13px Arial';x.fillText(k+' '+t.toFixed(2),X+4,Y+14)}});
  return cv}
 Object.assign(EST,{R,sc,cam,A,B,st,quadroEm,camera,laco,fita,mostraNome,render:()=>R.render(sc,cam)});
 addEventListener('resize',()=>R.setSize(innerWidth,innerHeight));mostraNome();if(!op.parado)laco();else st.parado=1;return EST}
