// ===== GOL: traves, suportes e rede de malha que estufa no ponto da bola e continua balançando =====
function redes(T,sc,mats,lam,bas,tex,HD){const gols=[],malha=tex(64,64,c=>{c.clearRect(0,0,64,64);c.strokeStyle='#ffffff';c.lineWidth=9;c.strokeRect(0,0,64,64);c.fillStyle='#fff';for(const x of[0,64])for(const y of[0,64]){c.beginPath();c.arc(x,y,8,0,7);c.fill()}},true),br=lam({color:0xffffff,...(HD?{roughness:.35}:{})}),cz=lam({color:0xb8c0c8}),FU=2,HT=2.16,CE=.19;
 for(const s of[-1,1]){const G=new T.Group(),u={uB:{value:new T.Vector3()},uE:{value:0},uI:{value:0},uK:{value:9},uV:{value:0},uD:{value:s}},P=[],UV=[],A=[],I=[];
  // painel em grade: f(a,b) devolve o ponto; as bordas presas às traves não se mexem
  const painel=(f,na,nb,la,lb,preso)=>{const o=P.length/3;for(let j=0;j<=nb;j++)for(let i=0;i<=na;i++){const a=i/na,b=j/nb;P.push(...f(a,b));UV.push(a*la/CE,b*lb/CE);A.push(preso(a,b))}for(let j=0;j<nb;j++)for(let i=0;i<na;i++){const k=o+j*(na+1)+i;I.push(k,k+1,k+na+2,k,k+na+2,k+na+1)}},sn=x=>Math.sin(Math.PI*x);
  painel((a,b)=>[s*FU,b*HT,(a-.5)*7.32],40,14,7.32,HT,(a,b)=>Math.min(1,sn(a)*2.2+.12)*Math.min(1,.15+b*3)*(1-b*b*.55));
  painel((a,b)=>[s*FU*b,2.44+(HT-2.44)*b-sn(b)*.09,(a-.5)*7.32],40,9,7.32,FU,(a,b)=>Math.min(1,sn(a)*2.2)*Math.min(1,b*1.6)*.6);
  for(const z of[-3.66,3.66])painel((a,b)=>[s*FU*a,b*(2.44+(HT-2.44)*a),z],10,12,FU,2.35,(a,b)=>sn(a*.75)*Math.min(1,b*3)*(1-b*b*.7)*.9);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(UV,2));g.setAttribute('aF',new T.Float32BufferAttribute(A,1));g.setIndex(I);
  const m=bas({map:malha,transparent:true,opacity:.92,side:T.DoubleSide,depthWrite:false,color:0xf4f7fa}),h=m.onBeforeCompile;m.onBeforeCompile=q=>{h&&h(q);Object.assign(q.uniforms,u);q.vertexShader='uniform vec3 uB;uniform float uE,uI,uK,uV,uD;attribute float aF;\n'+q.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 {float d=distance(position,uB),lado=step(3.6,abs(position.z))*step(abs(position.x),1.95);vec3 n=lado>.5?vec3(0.,0.,sign(position.z)):normalize(vec3(uD,.18,0.));
 float bojo=uE*(exp(-d*d*1.5)*.85+exp(-d*d*.2)*.5);float onda=uI*exp(-uK*1.15)*sin(d*2.6-uK*11.)*exp(-d*.2)*min(1.,uK*5.);float solta=uI*.45*exp(-uK*.8)*sin(uK*6.3)*exp(-d*.12);
 transformed+=n*aF*(bojo+(onda+solta)*.75)+vec3(0.,-.05*aF*(uE+uI*exp(-uK)),0.);transformed.x+=uD*aF*sin(uV*1.3+position.z*1.1+position.y)*.018;}`)};
  const net=new T.Mesh(g,m);net.frustumCulled=false;net.renderOrder=2;G.add(net);
  const tubo=(a,b,r,mt)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),o=new T.Mesh(new T.CylinderGeometry(r,r,A.distanceTo(B),HD?14:6),mt);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());o.castShadow=HD;G.add(o)};
  for(const z of[-3.72,3.72]){tubo([0,0,z],[0,2.5,z],.06,br);tubo([0,2.46,z],[s*FU,HT+.03,z],.022,cz);tubo([s*FU,0,z],[s*FU,HT+.03,z],.026,cz);tubo([0,.02,z],[s*FU,.02,z],.022,cz)}tubo([0,2.5,-3.78],[0,2.5,3.78],.06,br);tubo([s*FU,HT+.03,-3.72],[s*FU,HT+.03,3.72],.022,cz);tubo([s*FU,.02,-3.72],[s*FU,.02,3.72],.024,cz);
  G.position.x=s*52.5;sc.add(G);gols.push({s,G,u,tr:9,ant:0})}
 // segue a bola desenhada, então vale também para o replay
 return(b,dt)=>{for(const g of gols){const u=g.u,x=(b[0]-g.s*52.5)*g.s,dz=Math.abs(b[2]),den=x>.1&&x<3.4&&dz<4.3&&b[1]<2.7,pe=den?Math.max(0,x-FU+.17,(dz-3.5)*(x<1.9?1:0)):0;u.uV.value+=dt;u.uK.value+=dt;if(pe>.01){if(g.ant<=.01&&u.uK.value>.5){u.uK.value=0;u.uI.value=.35}u.uB.value.set(b[0]-g.s*52.5,b[1],b[2]);u.uI.value=Math.max(u.uI.value,Math.min(1.1,pe*1.5));u.uE.value=pe}else u.uE.value*=Math.exp(-dt*9);g.ant=pe;
  if(M.trv&&M.trv.s===g.s){g.tr=0;M.trv=null}g.tr+=dt;G0(g)}};
 function G0(g){const q=Math.exp(-g.tr*5)*Math.sin(g.tr*55);g.G.position.x=g.s*52.5+q*.035;g.G.rotation.z=q*.006}}
