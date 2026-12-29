// ===== PC ULTRA: camada gráfica acima do Atual (só carrega quando escolhida; o Atual não passa por aqui) =====
// Gramado e linhas desenhados no shader, roupa solta com dobras, sombra justa na jogada, sombras das torres,
// névoa, luz larga nos refletores, chuva que molha e resolução interna que se ajusta sozinha.
const temHD=v=>v==='hd'||v==='ultra';
// resolução interna em relação à tela; o nível fica guardado enquanto a página estiver aberta
const UESC=[1,.85,.72,.6,.5];let UNIV=0,UFALHA=false;
const GL_RUIDO=`float gh(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}
float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}
`;
// cor do gramado e linhas do campo: a mesma conta serve ao chão e às folhas de perto
/* o corte deita a folha para lá ou para cá: a faixa clareia quando a folha foge de quem olha e escurece quando vem, por isso o desenho muda com a câmera */
const GL_CAMPO=GL_RUIDO+`uniform sampler2D uMc,uTu;
float corte(vec2 p,float j){float f=fract((p.x+52.5)/11.66667+j*.006),s=(smoothstep(0.,.005,f)-smoothstep(.5,.505,f)+smoothstep(.995,1.,f))*2.-1.;vec2 a=abs(p);return s*(1.-smoothstep(34.3,34.5,a.y))*(1.-smoothstep(52.8,53.,a.x));}
vec3 gramaCor(vec2 p,vec3 V,vec4 a,vec4 b,out float gasto){float h=max(length(V.xz),.001),s=corte(p,a.r-.5),f2=fract((p.y+34.)/11.33333+(a.r-.5)*.006),s2=(smoothstep(0.,.006,f2)-smoothstep(.5,.506,f2))*2.-1.;
 s2*=step(abs(p.y),34.4)*step(abs(p.x),52.9);vec3 mc=textureLod(uMc,(p+vec2(62.5,44.))/vec2(125.,88.),0.).rgb;
 vec3 g=mix(vec3(.059,.121,.0235),vec3(.087,.169,.0355),clamp(mc.r+(b.g-.5)*.40,0.,1.));
 g*=mix(vec3(.90,.98,1.10),vec3(1.16,1.03,.80),clamp(a.b*.55+b.b*.45,0.,1.));
 g=mix(g,vec3(.128,.140,.046),clamp(mc.g*.26+(a.a-.35)*.4*mc.g,0.,.5));
 g*=1.+(a.r-.5)*.27+(b.r-.5)*.15+(b.g-.5)*.10;
 g*=1.+s*(.045+.155*V.z/h*min(1.,h*1.25))+s2*(.014+.06*V.x);
 gasto=smoothstep(.30,.72,mc.b+(a.r-.5)*.55+(b.g-.5)*.3)*step(.02,mc.b);return mix(g,vec3(.150,.112,.058)*(.72+a.r*.55),gasto*.78);}
float tr(float d,float w){return clamp((.062-abs(d))/w+.5,0.,1.)*min(1.,.14/w);}
float linhas(vec2 p,vec2 w){vec2 q=abs(p);if(q.x>52.8||q.y>34.3)return 0.;float o=0.;
 o=max(o,tr(q.y-34.,w.y));o=max(o,tr(q.x-52.5,w.x));o=max(o,tr(q.x,w.x)*step(q.y,34.06));
 if(q.x>35.94){o=max(o,tr(q.x-36.,w.x)*step(q.y,20.26));o=max(o,tr(q.y-20.2,w.y));o=max(o,tr(q.x-47.,w.x)*step(q.y,9.26));if(q.x>46.94)o=max(o,tr(q.y-9.2,w.y));}
 float r=length(p),k=dot(abs(p)/max(r,.01),w);o=max(o,tr(r-9.15,k));o=max(o,clamp((.13-r)/k+.5,0.,1.));
 vec2 z=vec2(q.x-41.5,q.y);r=length(z);k=dot(abs(z)/max(r,.01),w);if(q.x<36.)o=max(o,tr(r-9.15,k));o=max(o,clamp((.13-r)/k+.5,0.,1.));
 z=q-vec2(52.5,34.);r=length(z);k=dot(abs(z)/max(r,.01),w);o=max(o,tr(r-1.,k));return o*step(q.x,52.56)*step(q.y,34.06);}
`;
// textura de detalhe: folhas finas deitadas quase todas no sentido do corte (rg = inclinação, b = altura, a = tom de cada folha)
function gramaDet(T,texs,aniso){const n=512,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='rgb(26,128,0)';x.fillRect(0,0,n,n);x.lineCap='round';const N=12500;
 for(let i=0;i<N;i++){const a=(R()<.5?1:-1)*1.571+(R()+R()+R()-1.5)*1.25,l=9+R()*17,px=R()*n,py=R()*n,v=(52+R()*70+128*i/N)|0,m=(R()*255)|0,k=(R()-.5)*1.1,mx=Math.cos(a)*l*.5,my=Math.sin(a)*l*.5,fx=mx+Math.cos(a+k)*l*.5,fy=my+Math.sin(a+k)*l*.5,q=px<28||py<28||px>n-28||py>n-28;
  for(const ox of q?[-n,0,n]:[0])for(const oy of q?[-n,0,n]:[0]){const X=px+ox,Y=py+oy;if(X<-30||Y<-30||X>n+30||Y>n+30)continue;x.lineWidth=1.9;x.strokeStyle=`rgb(${v*.62|0},${m},0)`;x.beginPath();x.moveTo(X,Y);x.lineTo(X+mx,Y+my);x.stroke();x.lineWidth=1.25;x.strokeStyle=`rgb(${v},${m},0)`;x.beginPath();x.moveTo(X+mx*.8,Y+my*.8);x.lineTo(X+fx,Y+fy);x.stroke()}}
 const s=x.getImageData(0,0,n,n).data,o=new Uint8Array(n*n*4),h=(i,j)=>s[((j&511)*n+(i&511))*4];let md=0;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=(j*n+i)*4;o[k]=cl(128+(h(i-1,j)-h(i+1,j))*.6,0,255);o[k+1]=cl(128+(h(i,j-1)-h(i,j+1))*.6,0,255);md+=o[k+2]=h(i,j);o[k+3]=s[k+1]}
 c.width=c.height=1;const mk=(d,w)=>{const t=new T.DataTexture(d,w,w,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=aniso;t.needsUpdate=true;t.fixo=1;texs.push(t);return t},t=mk(o,n);t.media=md/n/n/255;
 /* tufos, manchas médias, variação de tom e capim seco, em ruído que emenda nas bordas */
 const w=512,G=new Float32Array(65536).map(()=>R()),e=v=>v*v*(3-2*v),ru=(u,v,P,z)=>{const X=u*P,Y=v*P,i=Math.floor(X),j=Math.floor(Y),f=e(X-i),g=e(Y-j),q=(a,b)=>G[(((b%P)*P+(a%P))*7+z*8191)&65535];return(q(i,j)*(1-f)+q(i+1,j)*f)*(1-g)+(q(i,j+1)*(1-f)+q(i+1,j+1)*f)*g},u8=v=>cl(v*255,0,255),q=new Uint8Array(w*w*4),ct=(v,k)=>.5+(v-.5)*k;
 for(let j=0;j<w;j++)for(let i=0;i<w;i++){const a=i/w,b=j/w,k=(j*w+i)*4;q[k]=u8(ct(ru(a,b,24,1)*.26+ru(a,b,61,2)*.34+ru(a,b,127,3)*.40,1.7));q[k+1]=u8(ct(ru(a,b,5,4)*.5+ru(a,b,11,5)*.32+ru(a,b,23,6)*.18,1.7));q[k+2]=u8(ct(ru(a,b,7,7)*.4+ru(a,b,47,8)*.6,1.6));q[k+3]=u8(ct(ru(a,b,19,9)*.45+ru(a,b,83,10)*.55,1.6))}
 t.tufo=mk(q,w);return t}
/* manchas grandes, capim seco e desgaste (gols, marca do pênalti, meio) prontos numa textura pequena: poupa conta por pixel */
function campoU(T,texs){const w=500,h=352,o=new Uint8Array(w*h*4),G=new Float32Array(4096).map(()=>R()),n=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,k=y-j,a=f*f*(3-2*f),b=k*k*(3-2*k),q=(p,r)=>G[((r&63)<<6)+(p&63)];return(q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b};
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=(i+.5)/4-62.5,y=(j+.5)/4-44,k=(j*w+i)*4,ax=Math.abs(x),ay=Math.abs(y),g=Math.exp(-(((51.6-ax)/2.6)**2)-(y/3.2)**2)*.95+Math.exp(-(((46.5-ax)/3.2)**2)-(y/5.5)**2)*.34+Math.exp(-(x*x+y*y)/1.6)*.55+Math.exp(-((ax-41.5)**2+y*y)/.6)*.75+Math.exp(-(((ay-35.1)/.5)**2))*(x*y>0?.42:.1)*(ax<54?1:0),s=cl((n(x*.083+17,y*.083+17)-.45)/.4,0,1);o[k]=255*(n(x*.047+20,y*.047+20)*.45+n(x*.19+33,y*.19+33)*.33+n(x*.8+60,y*.8+60)*.22);o[k+1]=255*s*s*(3-2*s);o[k+2]=255*cl(g*(.45+n(x*1.9+120,y*1.9+120)*.9),0,.95);o[k+3]=255}
 const t=new T.DataTexture(o,w,h,T.RGBAFormat);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;t.fixo=1;texs.push(t);return t}
/* o que o chão e as folhas dividem: texturas, direção do sol e até onde há folhas em volta da câmera (x, z, força, alcance) */
const GRU={uTu:{value:null},uSol:{value:null},uCv:{value:null}};
function gramaU(T,det,mc,chuva){const m=new T.MeshStandardMaterial({color:0xffffff,roughness:chuva?.5:.93,metalness:0});GRU.uTu.value=det.tufo;GRU.uSol.value=new T.Vector3(-34,50,30).normalize();GRU.uCv.value=new T.Vector4(0,0,0,12);m.customProgramCacheKey=()=>'gramaU'+(chuva?1:0);const MD=det.media.toFixed(3);
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,GRU,{uDt:{value:det},uMc:{value:mc}});s.vertexShader='varying vec3 vG;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvG=position;');
  s.fragmentShader='varying vec3 vG;uniform sampler2D uDt;uniform vec4 uCv;uniform vec3 uSol;\n'+GL_CAMPO+s.fragmentShader.replace('#include <map_fragment>',`vec3 gV=normalize(cameraPosition-vG);vec2 gP=vG.xz,gW=max(fwidth(gP),vec2(.004));
 vec4 ta=texture2D(uTu,gP*.1171),tb=texture2D(uTu,vec2(gP.x*.0353-gP.y*.0241,gP.x*.0241+gP.y*.0353)+.37),d1=texture2D(uDt,gP*.8),d2=texture2D(uDt,vec2(gP.x*.52-gP.y*.13,gP.x*.13+gP.y*.52)+ta.g*.31);
 float gm=smoothstep(.35,.65,tb.a),gh1=mix(d1.b,d2.b,gm)-${MD},gt=mix(d1.a,d2.a,gm)-.5,gz;vec2 gr=(mix(d1.rg,d2.rg,gm)-.5);
 float gL=linhas(gP+gr*.034+(ta.rb-.5)*.022,gW),cv=uCv.z*(1.-smoothstep(uCv.w*.42,uCv.w*.86,distance(gP,uCv.xy)));
 vec3 gC=gramaCor(gP,gV,ta,tb,gz);gC*=max(.18,1.+gh1*(1.75-gz*.7))*mix(vec3(1.-gt*.14,1.,1.-gt*.1),vec3(1.+gt*.22,1.+gt*.06,1.-gt*.2),.7);
 gC=mix(gC,vec3(.60,.62,.56)*(.86+gh1*.8),clamp(gL*(.90+gh1*.55-(ta.r-.5)*.35),0.,.95));gC*=mix(1.,.66,cv*(1.-gz*.6));${chuva?'float poca=smoothstep(.56,.8,gn(gP*.33)*.7+gn(gP*1.3)*.3);gC*=mix(.80,.62,poca);':''}diffuseColor.rgb=gC;`)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+(chuva?'roughnessFactor=mix(.6,.16,poca);':''))
   .replace('#include <normal_fragment_maps>',`{float lj=1.-smoothstep(.010,.045,gW.x)*.75;vec2 r=lj*gr*${chuva?'.75*(1.-poca*.8)':'1.25'}+(ta.rb-.5)*${chuva?'.10':'.16'};normal=normalize((viewMatrix*vec4(normalize(vec3(-r.x,1.,-r.y)),0.)).xyz);}`)
   .replace('#include <aomap_fragment>',`#include <aomap_fragment>
 ${chuva?'reflectedLight.indirectSpecular*=.55+poca*.6;reflectedLight.directSpecular*=.7;':'reflectedLight.indirectSpecular*=.20;reflectedLight.directSpecular*=.45;'}
 {float fr=pow(1.-clamp(gV.y,0.,1.),5.),tl=pow(clamp(dot(gV,-uSol)*.5+.5,0.,1.),4.);reflectedLight.directDiffuse*=1.+fr*.35+vec3(.62,.50,.12)*tl*(1.-gz);}`)};return m}
// folhas perto da câmera: cada peça é um tufo de 5 folhas com altura, largura, curva, tombo e cor próprios.
// dois anéis (denso até ~5 m, ralo até ~14 m); a folha nunca fica mais fina que um ponto da imagem e baixa aos poucos até virar o chão
function folhasU(T,sc,mats,mc){const N=34000,g=new T.InstancedBufferGeometry(),P=[],I=[];for(let b=0;b<5;b++){const k=b*5;P.push(-1,0,b,1,0,b,-.78,.5,b,.78,.5,b,0,1,b);I.push(k,k+1,k+2,k+2,k+1,k+3,k+2,k+3,k+4)}g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);const a=new Float32Array(N*4);for(let i=0;i<a.length;i++)a[i]=R();g.setAttribute('aR',new T.InstancedBufferAttribute(a,4));const an=new Float32Array(N);for(let i=0;i<N;i++)an[i]=i%5<3?0:1;g.setAttribute('aN',new T.InstancedBufferAttribute(an,1));g.instanceCount=N;
 const u={uE:{value:new T.Vector4()},uO:{value:new T.Vector4()},uT:{value:0},uMc:{value:mc},...GRU},ch=!!M.rain,m=new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide});m.customProgramCacheKey=()=>'folhasU'+(ch?1:0);mats.push(m);m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='uniform vec4 uE,uO;uniform float uT;uniform vec3 uSol;attribute vec4 aR;attribute float aN;centroid varying vec3 vC;\n'+GL_CAMPO+s.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal=vec3(0.,1.,0.);').replace('#include <begin_vertex>',`float LL=mix(4.8,13.,aN);vec2 ce=uE.xy+uE.zw*(uO.x+LL*.47),w=mod(aR.xy*LL-ce,LL)+ce-LL*.5;
 vec4 h=fract(aR.zwxy*vec4(17.13,31.7,57.31,91.17)+position.z*vec4(.381966,.7548777,.5698403,.236));w+=(h.xy-.5)*mix(.055,.11,aN);
 vec2 de=w-cameraPosition.xz;float ds=length(de),fim=uO.x+LL*.93,y=position.y,lado=abs(dot(de,vec2(-uE.w,uE.z)))/(LL*.5),f=(1.-smoothstep(.52,1.,ds/fim+(aR.z-.5)*.34))*(1.-smoothstep(.72,1.,lado+(aR.w-.5)*.2));
 vec4 ta=textureLod(uTu,w*.1171,1.),tb=textureLod(uTu,vec2(w.x*.0353-w.y*.0241,w.x*.0241+w.y*.0353)+.37,1.);vec3 gV=normalize(cameraPosition-vec3(w.x,0.,w.y));float gz;vec3 cg=gramaCor(w,gV,ta,tb,gz);
 float al=(.017+.021*h.z+.012*ta.r)*(1.-gz*.72)*f*uO.z;if(abs(w.x)>62.2||w.y>38.66||w.y<-43.5||gz*.75>h.w)al=0.;
 float an=(h.x+aR.w)*6.283;vec2 lv=vec2(cos(an),sin(an)),fc=vec2(-lv.y,lv.x);float s=corte(w,ta.r-.5);
 vec2 tb2=fc*(.25+h.y*.95)+vec2(0.,-s*.42)+vec2(sin(uT*1.7+w.x*.8+h.x),cos(uT*1.3+w.y*.7+h.y))*.07;
 float lg=max(mix(.0019,.0031,h.w),ds*uO.y*.62)*step(.0005,al);vec3 transformed=vec3(w.x,0.,w.y);transformed.xz+=lv*position.x*lg*(1.-y*.18)+tb2*al*(y*.35+y*y*.75);transformed.y=al*y*(1.-.16*y*length(tb2))-.001;
 float lj=smoothstep(5.,13.,ds),lb=abs(dot(normalize(vec3(fc.x,.55,fc.y)),uSol)),tl=pow(clamp(dot(gV,-uSol)*.5+.5,0.,1.),3.);
 vec3 c=cg*mix(vec3(.88,.97,1.),vec3(1.20,1.05,.74),h.z)*mix(.78+.46*h.y,1.,lj*.6);c=mix(c,vec3(.125,.122,.048),step(.945,h.w)*.6*(1.-smoothstep(2.,7.,ds)));c*=mix(mix(.40,1.42,y),1.04,lj*.72)*mix(.78+.42*lb,1.,lj*.7);
 c+=cg*vec3(1.35,1.05,.22)*tl*y*(1.-lj*.5)*1.1;
 float gL=linhas(w+(h.zw-.5)*.016,vec2(.018));c=mix(c,vec3(.60,.62,.56)*mix(.55+.5*y,.95,lj),clamp(gL*(1.05-step(.86,h.y)*.55),0.,.95));${ch?'c*=.80;c+=vec3(.10,.11,.11)*step(.80,h.x)*y*y*(1.-lj);':'c+=vec3(.05,.055,.045)*step(.90,h.x)*y*y*(1.-smoothstep(1.5,4.5,ds));'}vC=c;`);
  /* centroide e teto: sem isso a folha fina estoura em pontinhos claros na borda suavizada */s.fragmentShader='centroid varying vec3 vC;\n'+s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb*=clamp(vC,vec3(0.),vec3(.66));').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);')};
 const o=new T.Mesh(g,m);o.frustumCulled=false;o.receiveShadow=true;o.visible=false;sc.add(o);return(dt,eye,look)=>{const cm=window.CAM3,dx=look.x-eye.x,dz=look.z-eye.z,L=Math.hypot(dx,dz)||1,pt=Math.atan2(eye.y-look.y,L)+cm.fov*Math.PI/360,d0=pt>.05?cl(eye.y/Math.tan(Math.min(1.5,pt))-.35,0,30):30,k=UNIV<4&&d0<7?cl((5.4-eye.y)/1.5,0,1)*cl((7-d0)/2,0,1):0;
  GRU.uCv.value.set(eye.x,eye.z,k,d0+13);o.visible=k>.02;if(!o.visible)return;u.uT.value+=dt;u.uE.value.set(eye.x,eye.z,dx/L,dz/L);u.uO.value.set(d0,2*Math.tan(cm.fov*Math.PI/360)/Math.max(300,(G3?.cv.height||700)*UESC[UNIV]),k,0);g.instanceCount=N*[1,.85,.65,.45][UNIV]|0}}
/* o pano sai pela normal média do ponto: sem isso a costura da malha abre frestas */
function soldaU(g){if(g.attributes.nS)return;const p=g.attributes.position,n=g.attributes.normal,m=new Map(),K=new Array(p.count),o=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const k=K[i]=Math.round(p.getX(i)*4000)+'_'+Math.round(p.getY(i)*4000)+'_'+Math.round(p.getZ(i)*4000);let v=m.get(k);if(!v)m.set(k,v=[0,0,0]);v[0]+=n.getX(i);v[1]+=n.getY(i);v[2]+=n.getZ(i)}for(let i=0;i<p.count;i++){const v=m.get(K[i]),l=Math.hypot(...v)||1;o[i*3]=v[0]/l;o[i*3+1]=v[1]/l;o[i*3+2]=v[2]/l}g.setAttribute('nS',new THREE.BufferAttribute(o,3))}
// uniforme solto: camisa e calção saem do corpo, com dobras, barra que faz sombra na pele e pano molhado na chuva
function kitU(m,chuva){const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);
 s.vertexShader=s.vertexShader.replace('void main(){vReg=reg;','attribute vec3 nS;uniform vec4 uY;uniform vec3 uOmb;uniform float uManga;\nvoid main(){vReg=reg;').replace('#include <begin_vertex>',`#include <begin_vertex>
 {float yc=uY.x+.12,yh=uY.y+(uY.x-uY.y)*.42,y=position.y,k=0.;vec3 n=nS;
 if(reg.x>.5){float d=distance(vec3(abs(position.x),y,position.z),vec3(abs(uOmb.x),uOmb.y,uOmb.z));if(d<uManga)k=.005+.017*smoothstep(.1,1.,d/uManga);}
 else if(reg.w<.5&&reg.z<.4){if(y<yc||reg.y>.5){if(y>yh){k=.007+.030*smoothstep(yc,yh,y);n=normalize(vec3(n.x,n.y*.15,n.z)+1e-5);if(n.x*position.x<0.)k*=.3;}}
  else{k=.006+.019*smoothstep(uY.w-.2,yc,y);n=normalize(vec3(n.x,n.y*.2,n.z)+1e-5);}}
 transformed+=n*k;}`);
 s.fragmentShader=s.fragmentShader.replace('p.y>gola-.022&&p.y<gola+.002&&neck>.2','p.y>gola-.024&&p.y<gola+.002&&(p.z>0.?abs(p.x)<.115:neck>.2)').replace('uniform int uPad;',GL_RUIDO+`float rg(vec2 p){return 1.-abs(gn(p)*2.-1.);}
float prega(vec3 p,vec4 r,vec4 Y){float yc=Y.x+.12,h;if(r.x>.5)h=rg(vec2(p.y*24.+p.z*20.,abs(p.x)*11.))*.7;else if(p.y<yc||r.y>.5)h=rg(vec2(p.x*22.+p.z*17.,p.y*6.5+3.))*.9+rg(vec2(p.x*9.-p.y*20.,p.z*14.))*.35;
 else{float c=smoothstep(yc+.24,yc,p.y),ax=smoothstep(.05,.2,abs(p.x));h=rg(vec2(p.x*7.+p.z*9.,p.y*25.-abs(p.x)*30.))*(.35+.65*max(c,ax))+rg(vec2(p.x*15.-p.z*11.,p.y*7.))*.45;}return h;}
vec3 relevo(vec3 n,vec2 g){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,n),r2=cross(n,sx);float d=dot(sx,r1);return normalize(abs(d)*n-sign(d)*(g.x*r1+g.y*r2));}
uniform int uPad;`).replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
 float pg=0.,perto=1.-smoothstep(.004,.02,fwidth(vRest.y)),yh=uY.y+(uY.x-uY.y)*.42;
 if(kp.a>.5){if(vRest.y>yh||vReg.x>.5){pg=prega(vRest,vReg,uY);diffuseColor.rgb*=mix(.93,.70+.36*pg,.35+.65*perto);}roughnessFactor=${chuva?'.46':'.86'};${chuva?'diffuseColor.rgb*=.84;':''}}
 else{roughnessFactor=${chuva?'.3':'.47'};if(vReg.y>.5)diffuseColor.rgb*=.45+.55*smoothstep(0.,.075,yh-vRest.y);if(vReg.x>.5){float d=distance(vec3(abs(vRest.x),vRest.y,vRest.z),vec3(abs(uOmb.x),uOmb.y,uOmb.z));diffuseColor.rgb*=.5+.5*smoothstep(0.,.05,d-uManga);}}`)
 .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nif(pg>0.&&perto>.01){vec2 gd=vec2(prega(vRest+dFdx(vRest),vReg,uY),prega(vRest+dFdy(vRest),vReg,uY))-pg;normal=relevo(normal,clamp(gd,-.5,.5)*.0095*perto);}')
 .replace('#include <opaque_fragment>',`{vec3 vv=normalize(vViewPosition);float fr=pow(1.-clamp(dot(vv,normal),0.,1.),4.);
 #if NUM_DIR_LIGHTS > 0
 float nl=dot(normal,directionalLights[0].direction);if(kp.a<.5)outgoingLight+=diffuseColor.rgb*vec3(1.,.34,.2)*directionalLights[0].color*(max(0.,(nl+.35)/1.35)-max(0.,nl))*.16;
 #endif
 outgoingLight+=(kp.a>.5?diffuseColor.rgb*.5+.03:diffuseColor.rgb*vec3(.9,.6,.5))*fr*.5;}
 #include <opaque_fragment>`)};
 m.customProgramCacheKey=()=>'kitU'+(chuva?1:0);m.needsUpdate=true;return m}
/* chuteira de cores vivas no lugar do sapato marrom do modelo */
function chuteiraU(R,id,neutra){const c=neutra?'#1b1b1d':['#e8f04a','#f2f2f2','#ff5a2a','#1f8fe0','#1c1c1e','#c9ced6','#39d98a'][id%7];for(const x of R.a.malhas)if(/shoes/i.test(x.name)){x.material.map=null;x.material.color.set(c);x.material.roughness=.5;x.material.needsUpdate=true}}
// torcida com tons de roupa variados, sombra entre as fileiras e, à noite, flashes de câmera
function torcidaU(m,night){const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.fragmentShader='uniform float uT;\n'+s.fragmentShader.replace('#include <normal_fragment_begin>',`{float k1=fract(vK*91.7),k2=fract(vK*53.1);diffuseColor.rgb*=(.62+k1*.62)*mix(.4,1.,smoothstep(.15,1.25,vQ.y));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*mix(vec3(1.12,1.,.84),vec3(.86,.98,1.16),k2),.8);
 if(vH<.5&&k2>.55&&k2<.8&&vQ.y>.9)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.33)))*1.2+.05,step(.5,fract(vQ.y*9.))*.7);}
#include <normal_fragment_begin>`).replace('#include <opaque_fragment>',(night?'{float q=floor(uT*7.),z=fract(sin(q*12.9+vK*7919.)*43758.55);if(vH>.5&&vH<1.5&&z>.9994)outgoingLight+=vec3(9.,9.5,11.);}\n':'')+'#include <opaque_fragment>')};m.customProgramCacheKey=()=>'torcU'+(night?1:0)}
// concreto e cobertura com manchas de tempo e sombra perto do chão
function concretoU(m){if(m.map&&m.map.fixo)return;const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f&&f(s);s.vertexShader='varying vec3 vWu;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvWu=(modelMatrix*vec4(transformed,1.)).xyz;');s.fragmentShader='varying vec3 vWu;\n'+GL_RUIDO+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{vec2 q=vec2(vWu.x+vWu.z,vWu.y);float a=gn(q*vec2(.55,.09))*.5+gn(q*vec2(2.7,.5))*.3+gn(q*.13)*.2;diffuseColor.rgb*=vec3(.93,.89,.82)*(.44+a*.72);}')};m.customProgramCacheKey=()=>'concU'}
// bola de 32 gomos (12 pentágonos e 20 hexágonos), com costura
function bolaU(c,w,h){const F=1.618034,V=[],H=[],nz=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};for(const a of[-1,1])for(const b of[-F,F])V.push(nz([0,a,b]),nz([a,b,0]),nz([b,0,a]));for(const a of[-1,1])for(const b of[-1,1]){for(const d of[-1,1])H.push(nz([a,b,d]));H.push(nz([0,a/F,b*F]),nz([a/F,b*F,0]),nz([b*F,0,a/F]))}
 const im=c.createImageData(w,h),d=im.data;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const t=(j+.5)/h*Math.PI,p=(i+.5)/w*6.28319,x=-Math.cos(p)*Math.sin(t),y=Math.cos(t),z=Math.sin(p)*Math.sin(t);let a=-9,b=-9,pe=0;for(let k=0;k<32;k++){const q=k<12?V[k]:H[k-12],g=(q[0]*x+q[1]*y+q[2]*z)+(k<12?-.0135:0);if(g>a){b=a;a=g;pe=k<12}else if(g>b)b=g}
  const co=Math.min(1,(a-b)/.016),s=.45+.55*co,k=(j*w+i)*4,v=pe?34:242;d[k]=v*s;d[k+1]=v*s;d[k+2]=(pe?40:240)*s;d[k+3]=255}c.putImageData(im,0,0)}
// ----- luz, sombras e chuva que acompanham a jogada -----
function ultraCena(T,sc,{mats,tex,cm,sun,night,chuva,N}){const m4=new T.Matrix4(),q=new T.Quaternion(),v=new T.Vector3(),e=new T.Vector3(1,1,1),eY=new T.Vector3(0,1,0),z0=new T.Matrix4().makeScale(0,0,0),lix=[];
 const mancha=(w,h,f)=>tex(w,h,f),mk=(g,map,n,op)=>{const m=new T.MeshBasicMaterial({map,color:0x000000,transparent:true,opacity:op,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});mats.push(m);const o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.renderOrder=1;sc.add(o);lix.push(o);return o};
 /* sombra curta debaixo de cada pé */
 const pe=mk(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),mancha(64,64,c=>{const g=c.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'#fff');g.addColorStop(.35,'#ffffffa0');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,64,64)}),N*2+1,.62);
 /* à noite, uma sombra comprida e fraca para cada uma das outras torres */
 const TO=[[1,-1],[1,1],[-1,-1]].map(([a,b])=>[a*76,b*62]),lon=night?mk(new T.PlaneGeometry(1,1).translate(0,.5,0).rotateX(-Math.PI/2),mancha(32,128,c=>{const g=c.createLinearGradient(0,128,0,0);g.addColorStop(0,'#fff');g.addColorStop(.5,'#ffffff90');g.addColorStop(1,'#fff0');c.fillStyle=g;c.filter='blur(2px)';c.beginPath();c.ellipse(16,70,9,56,0,0,7);c.fill()}),N*3,.27):null;
 /* painéis de lâmpadas nas torres */
 if(night){const lp=tex(256,128,c=>{c.fillStyle='#15181c';c.fillRect(0,0,256,128);for(let i=0;i<8;i++)for(let j=0;j<4;j++){const g=c.createRadialGradient(16+i*32,16+j*32,1,16+i*32,16+j*32,15);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#f4f6ff');g.addColorStop(1,'#20242a');c.fillStyle=g;c.fillRect(i*32,j*32,32,32)}}),m=new T.MeshBasicMaterial({map:lp,side:T.DoubleSide,fog:false});m.color.setRGB(7,7.2,7.8);mats.push(m);for(const x of[-1,1])for(const z of[-1,1]){const o=new T.Mesh(new T.PlaneGeometry(12.5,7),m);o.position.set(x*75.6,41,z*61.7);o.lookAt(0,0,0);sc.add(o)}}
 /* pingos batendo no gramado */
 let pi=null;if(chuva){const n=420,g=new T.BufferGeometry(),a=new Float32Array(n*3);for(let i=0;i<a.length;i++)a[i]=R();g.setAttribute('position',new T.BufferAttribute(a,3));const m=new T.ShaderMaterial({uniforms:{t:{value:0},c:{value:new T.Vector3()},uh:{value:400}},transparent:true,depthWrite:false,vertexShader:'uniform float t,uh;uniform vec3 c;varying float f;void main(){float q=t*3.2+position.z*17.,k=floor(q);f=fract(q);vec2 r=fract(position.xy+vec2(k*.618,k*.754))-.5;vec4 mv=viewMatrix*vec4(c.x+r.x*46.,.03,c.z+r.y*40.,1.);gl_Position=projectionMatrix*mv;gl_PointSize=min(26.,(.08+f*.3)*uh*projectionMatrix[1][1]*.5/max(.5,-mv.z));}',fragmentShader:'varying float f;void main(){vec2 p=(gl_PointCoord-.5)*vec2(2.,4.5);float d=length(p);float a=smoothstep(.6,.85,d)*(1.-smoothstep(.85,1.,d));gl_FragColor=vec4(vec3(.62,.7,.78),a*(1.-f)*.55);}'});mats.push(m);pi=new T.Points(g,m);pi.frustumCulled=false;sc.add(pi)}
 /* a câmera de sombra fica justa: fecha nos closes e anda de pixel em pixel do mapa, para a borda não tremer */
 const D=new T.Vector3(34,-50,-30).normalize(),X=new T.Vector3().crossVectors(D,eY).normalize(),Y=new T.Vector3().crossVectors(X,D).normalize(),al=new T.Vector3(),fr=new T.Frustum(),es=new T.Sphere(new T.Vector3(),3.6);let meia=34;
 return{sol(bx,bz,eye,look){const d=eye.distanceTo(look),h=d<13&&eye.y<5?13:34;if(h!==meia){meia=h;const c=sun.shadow.camera;c.left=-h;c.right=h;c.top=h===34?30:13;c.bottom=-c.top;c.updateProjectionMatrix();sun.shadow.normalBias=.034;sun.shadow.bias=h===34?-.0004:-.0009}
   if(h===34)al.set(bx,0,bz);else al.copy(look).setY(0);const t=2*h/2048,a=al.dot(X),b=al.dot(Y);al.addScaledVector(X,Math.round(a/t)*t-a).addScaledVector(Y,Math.round(b/t)*t-b);sun.target.position.copy(al);sun.position.copy(al).addScaledVector(D,-66)},
  passo(dt,rigs,ball,alto){for(let i=0;i<N;i++){const r=rigs[i],on=r.sk?r.sk.visible:true;for(const[k,o]of[['fL',0],['fR',1]]){if(!on){pe.setMatrixAt(i*2+o,z0);continue}const a=r.j[k].matrixWorld.elements,f=cl(1-(a[13]-.08)/.4,0,1);if(f<=0){pe.setMatrixAt(i*2+o,z0);continue}q.setFromAxisAngle(eY,Math.atan2(a[8],a[10]));pe.setMatrixAt(i*2+o,m4.compose(v.set(a[12]+a[8]*.06,.024,a[14]+a[10]*.06),q,e.set(.30*f,1,.50*f)))}
    if(lon){const a=r.j.hip.matrixWorld.elements;for(let k=0;k<3;k++){if(!on){lon.setMatrixAt(i*3+k,z0);continue}const dx=a[12]-TO[k][0],dz=a[14]-TO[k][1],d=Math.hypot(dx,dz),L=cl(1.85*d/39,1.2,5.4)*cl(a[13]/.95,.35,1);q.setFromAxisAngle(eY,Math.atan2(-dx,-dz));lon.setMatrixAt(i*3+k,m4.compose(v.set(a[12],.02,a[14]),q,e.set(.62,1,L)))}}}
   {const f=cl(1-alto/1.2,0,1);pe.setMatrixAt(N*2,f>0?m4.compose(v.set(ball.x,.026,ball.z),q.identity(),e.set(.36*f+.08,1,.36*f+.08)):z0)}pe.instanceMatrix.needsUpdate=true;if(lon)lon.instanceMatrix.needsUpdate=true;
   if(pi){pi.material.uniforms.t.value+=dt;pi.material.uniforms.c.value.copy(ball)}},
  /* quem está fora da imagem não é desenhado; olhos e sobrancelhas só quando dá para ver */
  poupa(eye,h){cm.updateMatrixWorld();fr.setFromProjectionMatrix(m4.multiplyMatrices(cm.projectionMatrix,cm.matrixWorldInverse));for(const A of ATL.lista){if(!A||!A.obj.visible)continue;es.center.copy(A.obj.position);const on=fr.intersectsSphere(es),px=h/(2*Math.tan(cm.fov*Math.PI/360)*Math.max(1,eye.distanceTo(A.obj.position)));for(const m of A.R.a.malhas)m.visible=on&&(px>60||!/brow|lash|teeth|tongue|high-poly/i.test(m.name))}},
  alta(){for(const o of lix)o.dispose()}}}
// ----- acabamento de imagem do Ultra: desenha na resolução interna e finaliza na resolução da tela -----
function acabamentoU(rnd,night,chuva){const T=THREE,al=(w,h,s)=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:s,depthBuffer:!!s}),A=al(8,8,4),B=al(4,4,0),C=al(4,4,0),D=al(4,4,0),E=al(4,4,0),F=al(4,4,0),G=al(4,4,0),O=new T.WebGLRenderTarget(4,4,{depthBuffer:false}),cam=new T.OrthographicCamera(-1,1,1,-1,0,1),sc=new T.Scene(),vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';A.depthTexture=new T.DepthTexture(8,8);A.depthTexture.type=T.UnsignedIntType;
 const mk=(f,u)=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:'varying vec2 v;\n#define TX(s,u) textureLod(s,u,0.)\n'+f.replace(/texture2D\(/g,'TX('),uniforms:u,depthTest:false,depthWrite:false}),px={value:new T.Vector2()},p1={value:new T.Vector2()},p2={value:new T.Vector2()},nf={value:new T.Vector2(.5,320)},pr={value:new T.Vector2()},foco={value:0},forca={value:0},tp={value:0},nev={value:new T.Color(night?0x26324c:chuva?0x8f9aa6:0xa9c4dd)};
 const LZ='uniform sampler2D z;uniform vec2 nf,pr;float lz(vec2 u){float d=texture2D(z,u).r;return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}',zU={z:{value:A.depthTexture},nf,pr};
 const bh='uniform sampler2D a;uniform vec2 p;void main(){vec3 s=vec3(0.);for(int i=-4;i<=4;i++)s+=texture2D(a,v+vec2(float(i)*p.x*1.6,0.)).rgb*exp(-float(i*i)*.12);gl_FragColor=vec4(s/5.,1.);}',bv=bh.replace('vec2(float(i)*p.x*1.6,0.)','vec2(0.,float(i)*p.y*1.6)');
 const b1=mk(bh.replace('.rgb*exp','.rgb*exp').replace('s+=texture2D(a,v+vec2(float(i)*p.x*1.6,0.)).rgb','s+=min(max(texture2D(a,v+vec2(float(i)*p.x*1.6,0.)).rgb-1.15,0.),vec3(8.))'),{a:{value:A.texture},p:px}),b2=mk(bv,{a:{value:B.texture},p:px}),b3=mk(bh,{a:{value:C.texture},p:p2}),b4=mk(bv,{a:{value:F.texture},p:p2});
 const CO='float coc(float l){return smoothstep(0.,1.,clamp((l-max(foco*1.8,foco+11.))/(foco*2.4+18.),0.,1.));}',d1=mk(LZ+'uniform sampler2D a;uniform vec2 p;uniform float foco;'+CO+'void main(){vec4 s=vec4(0.);for(int i=-4;i<=4;i++){vec2 u=v+p*vec2(1.05,.35)*float(i);float k=exp(-float(i*i)*.09)*(coc(lz(u))+.002);s+=vec4(min(texture2D(a,u).rgb,vec3(5.))*k,k);}gl_FragColor=s;}',{...zU,a:{value:A.texture},p:px,foco}),d2=mk('uniform sampler2D a;uniform vec2 p;void main(){vec4 s=vec4(0.);for(int i=-4;i<=4;i++)s+=texture2D(a,v+p*vec2(-.35,1.05)*float(i))*exp(-float(i*i)*.09);gl_FragColor=vec4(s.rgb/max(s.a,.0001),1.);}',{a:{value:D.texture},p:px});
 const ao=mk(LZ+'vec3 P(vec2 u){float d=lz(u);return vec3((u*2.-1.)*pr*d,-d);}float h(vec2 p){return fract(52.9829*fract(dot(p,vec2(.06711,.00584))));}void main(){vec3 c=P(v);if(-c.z>95.){gl_FragColor=vec4(1.);return;}vec3 n=normalize(cross(dFdx(c),dFdy(c)));float a=h(gl_FragCoord.xy)*6.283,s=0.,r=clamp(-c.z*.02,.2,.7);for(int i=0;i<10;i++){float k=(float(i)+.5)/10.;vec2 o=vec2(cos(a),sin(a))*sqrt(k)*r/(pr*-c.z)*.5;a+=2.4;vec3 q=P(v+o)-c;float l=dot(q,q);s+=max(0.,dot(q,n)-.0012*-c.z-.01)/(l+.004)*(1.-smoothstep(r*.6,r*1.5,sqrt(l)));}gl_FragColor=vec4(vec3(clamp(1.-s/10.*r*2.5,.2,1.)),1.);}',zU);
 /* o borrão da oclusão respeita a profundidade: não cria auréola em volta dos jogadores */
 const fi=mk(LZ+`uniform sampler2D a,b,d,o,g;uniform vec2 p,p1;uniform vec3 nev;uniform float foco,forca,tp;${CO}float gr(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233))+tp)*43758.5453);}
void main(){vec3 c=texture2D(a,v).rgb,n1=texture2D(a,v+vec2(0.,p1.y)).rgb,n2=texture2D(a,v-vec2(0.,p1.y)).rgb,n3=texture2D(a,v+vec2(p1.x,0.)).rgb,n4=texture2D(a,v-vec2(p1.x,0.)).rgb,mn=min(c,min(min(n1,n2),min(n3,n4))),mx=max(c,max(max(n1,n2),max(n3,n4)));
 c=clamp(c+(c-(n1+n2+n3+n4)*.25)*.6,mn*.92,mx*1.04+.002);float l0=lz(v),s=0.,w=0.;vec2 k=p1*2.;for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec2 u=v+k*(vec2(float(i),float(j))-1.5);float q=1./(1.+abs(lz(u)-l0)*14./max(1.,l0*.12));s+=texture2D(o,u).r*q;w+=q;}c*=mix(1.,s/w,.92);
 float m=l0>300.?${night?'.0':'.12'}:1.-exp(-max(0.,l0-30.)*${night?'.0030':chuva?'.0052':'.0016'});if(forca>0.)c=mix(c,texture2D(d,v).rgb,coc(l0)*forca);c=mix(c,nev,m*.62);
 c+=texture2D(b,v).rgb*.34+texture2D(g,v).rgb*${night?'.75':'.3'};float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,${chuva?'.86':'.97'});c*=mix(${night?'vec3(.90,.98,1.12),vec3(1.02,1.01,.97)':'vec3(.92,.98,1.10),vec3(1.06,1.01,.92)'},smoothstep(.02,.6,l));vec2 e=v-.5;c*=1.-dot(e,e)*.62;gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 vec3 t=gl_FragColor.rgb;gl_FragColor.rgb=mix(t,t*t*(3.-2.*t),.34)+(gr(v)-.5)*.016;}`,{...zU,a:{value:A.texture},b:{value:C.texture},g:{value:G.texture},d:{value:E.texture},o:{value:O.texture},p:px,p1,nev,foco,forca,tp}),m=new T.Mesh(new T.PlaneGeometry(2,2),fi);m.frustumCulled=false;sc.add(m);
 const ps=(mt,t)=>{m.material=mt;rnd.setRenderTarget(t);rnd.render(sc,cam)};
 return{tam(w,h){A.setSize(w,h);for(const t of[B,C,D,E])t.setSize(w>>2,h>>2);F.setSize(w>>4,h>>4);G.setSize(w>>4,h>>4);O.setSize(w>>1,h>>1);px.value.set(4/w,4/h);p1.value.set(1/w,1/h);p2.value.set(16/w,16/h)},desenha(s,c,f=0,k=0){const t=Math.tan(c.fov*Math.PI/360);nf.value.set(c.near,c.far);pr.value.set(t*c.aspect,t);foco.value=f;forca.value=k;tp.value=performance.now()%997;rnd.setRenderTarget(A);rnd.render(s,c);ps(ao,O);ps(b1,B);ps(b2,C);ps(b3,F);ps(b4,G);if(k>0){ps(d1,D);ps(d2,E)}ps(fi,null)},livre(){[A,B,C,D,E,F,G,O,A.depthTexture,b1,b2,b3,b4,d1,d2,ao,fi,m.geometry].forEach(x=>x.dispose())}}}
