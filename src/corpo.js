// ===== CORPO CONTÍNUO (modo Atual): uma malha só, com ossos, e uma textura por jogador =====
// ossos: 0 quadril 1 tronco 2 cabeça | esquerda 3 braço 4 antebraço 5 coxa 6 canela 7 pé | direita 8..12
const CG={};function corpo(cab){if(CG[cab])return CG[cab];const T=THREE,pos=[],uv=[],si=[],sw=[],nor=[],idx=[];
 const tubo=(n,R,w,U)=>{const b=pos.length/3,m=R.length;for(let r=0;r<m;r++)for(let i=0;i<=n;i++){const a=-Math.PI+i/n*2*Math.PI,q=R[r](a),W=w(q);pos.push(...q);const[u,v]=U(i/n,q,r/(m-1));uv.push(u/1024,1-v/512);si.push(W[0],W[1]??0,0,0);sw.push(W[2]??1,W[2]==null?0:1-W[2],0,0)}
  const t=[];for(let r=0;r<m-1;r++)for(let i=0;i<n;i++){const A=b+r*(n+1)+i,B=A+n+1;t.push(A,B,A+1,A+1,B,B+1)}
  // normais suaves, com a emenda soldada e viradas para fora
  const N=new Float32Array(m*(n+1)*3),P=k=>[pos[k*3],pos[k*3+1],pos[k*3+2]];for(let k=0;k<t.length;k+=3){const[a,c,d]=[P(t[k]),P(t[k+1]),P(t[k+2])],e=c.map((v,i)=>v-a[i]),f=d.map((v,i)=>v-a[i]),x=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];for(let z=0;z<3;z++)for(let g=0;g<3;g++)N[(t[k+z]-b)*3+g]+=x[g]}
  for(let r=0;r<m;r++)for(let g=0;g<3;g++){const a=r*(n+1)*3+g,z=a+n*3;N[a]=N[z]=N[a]+N[z]}
  let s=0;for(let r=0;r<m;r++){let c=[0,0,0];for(let i=0;i<n;i++)P(b+r*(n+1)+i).forEach((v,g)=>c[g]+=v/n);for(let i=0;i<n;i++){const k=r*(n+1)+i,p=P(b+k);s+=(p[0]-c[0])*N[k*3]+(p[1]-c[1])*N[k*3+1]+(p[2]-c[2])*N[k*3+2]}}
  const h=s<0?-1:1;for(let k=0;k<N.length;k+=3){const l=Math.hypot(N[k],N[k+1],N[k+2])||1;nor.push(h*N[k]/l,h*N[k+1]/l,h*N[k+2]/l)}if(h<0)for(let k=0;k<t.length;k+=3)[t[k+1],t[k+2]]=[t[k+2],t[k+1]];idx.push(...t)};
 const an=(y,rx,rz,cx=0,cz=0,e=1)=>a=>{const s=Math.sin(a),c=Math.cos(a);return[cx+rx*Math.sign(s)*Math.abs(s)**e,y,cz+rz*Math.sign(c)*Math.abs(c)**e]},mix=(y,a,b)=>cl((y-a)/(b-a),0,1),n=16;
 // camisa: ombro largo, peito, cintura e barra solta sobre o calção
 tubo(22,[an(.84,.163,.122,0,0,.9),an(.88,.166,.124,0,0,.9),an(.95,.158,.117,0,0,.9),an(1.04,.152,.112,0,.004,.9),an(1.13,.158,.115,0,.006,.88),an(1.22,.174,.122,0,.01,.86),an(1.31,.189,.124,0,.01,.85),an(1.38,.198,.115,0,.004,.85),an(1.435,.188,.1,0,0,.9),an(1.475,.152,.086),an(1.505,.108,.076),an(1.528,.073,.067,0,.004)],q=>[1,0,mix(q[1],.88,1.06)],(u,q)=>[u*640,(1.54-q[1])/.72*320]);
 // calção: quadril e duas pernas largas
 tubo(n,[an(.97,.135,.1),an(.92,.152,.112),an(.86,.158,.116),an(.8,.145,.112),an(.77,.06,.08)],()=>[0],(u,q)=>[u*384,322+(1-q[1])*300]);
 for(const s of[1,-1]){const X=.092*s,o=s>0?0:5,K=(b,c)=>[b+o,c+o],U0=s>0?192:0;
  tubo(n,[an(.9,.085,.1,X),an(.83,.1,.112,X),an(.75,.104,.112,X*1.06),an(.66,.107,.114,X*1.1),an(.6,.11,.117,X*1.12),an(.605,.09,.1,X*1.1)],q=>[0,5+o,1-mix(q[1],.93,.76)],(u,q)=>[U0+u*192,330+(.93-q[1])*480]);
  tubo(n,[an(.68,.082,.09,X),an(.6,.074,.083,X),an(.53,.062,.068,X),an(.475,.056,.06,X,.004),an(.44,.054,.058,X,.004),an(.4,.052,.056,X,-.002),an(.36,.053,.058,X,-.006)],q=>[...K(5,6),mix(q[1],.41,.52)],(u,q)=>[650+u*44,140+(.7-q[1])*100]);
  tubo(n,[an(.405,.054,.057,X,-.002),an(.395,.06,.063,X,-.004),an(.35,.061,.068,X,-.01),an(.29,.057,.066,X,-.013),an(.22,.047,.053,X,-.009),an(.14,.038,.042,X,-.003),an(.08,.037,.043,X,0),an(.03,.036,.045,X,0)],q=>[...K(6,7),mix(q[1],.03,.09)],(u,q)=>[384+u*128,322+(.41-q[1])*480]);
  // chuteira: calcanhar, peito e bico, com sola reta
  const B=(z,rx,hi,lo=-.048)=>a=>{const y=Math.cos(a);return[X+rx*Math.sin(a),.04+(y>0?y*hi:-Math.min(-y*1.6,1)*-lo),z]};
  tubo(n,[B(-.088,.004,.0,-.03),B(-.08,.026,.03),B(-.05,.037,.05),B(-.01,.039,.058),B(.04,.041,.036),B(.09,.046,.014),B(.13,.044,.004),B(.16,.032,-.006),B(.176,.006,-.02,-.035)],()=>[7+o],(u,q,v)=>[516+v*56,326+Math.abs(u-.5)*100]);
  // manga e braço
  const x=.196*s;tubo(n,[an(1.475,.02,.03,x*.8),an(1.46,.055,.056,x*.9),an(1.42,.069,.07,x),an(1.36,.068,.07,x*1.02),an(1.29,.066,.07,x*1.03),an(1.196,.07,.074,x*1.04),an(1.22,.05,.054,x*1.03)],q=>[1,3+o,1-mix(q[1],1.48,1.4)],(u,q)=>[640+u*128,4+(1.48-q[1])*440]);
  tubo(12,[an(1.3,.046,.05,x),an(1.23,.045,.049,x),an(1.17,.039,.042,x),an(1.125,.036,.038,x),an(1.08,.039,.042,x),an(1.02,.035,.038,x),an(.95,.027,.028,x),an(.91,.024,.026,x)],q=>[...K(3,4),mix(q[1],1.08,1.18)],(u,q)=>[650+u*44,140+(1.3-q[1])*80]);
  tubo(12,[an(.92,.024,.027,x),an(.89,.022,.036,x),an(.855,.021,.042,x,.004),an(.82,.019,.04,x,.008),an(.785,.016,.033,x,.014),an(.765,.004,.01,x,.016)],()=>[4+o],()=>[708,150]);
  tubo(6,[a=>[x-.012*s,.885+.004*Math.sin(a),.03+.004*Math.cos(a)],a=>[x-.014*s+.011*Math.sin(a),.86+.004,.045+.011*Math.cos(a)],a=>[x-.016*s+.009*Math.sin(a),.825,.055+.008*Math.cos(a)],a=>[x-.016*s,.81,.056]],()=>[4+o],()=>[708,150]);
  // orelha
  tubo(8,[a=>[.084*s,1.665,0],a=>[.091*s+.006*Math.sin(a),1.652,-.004+.014*Math.cos(a)],a=>[.09*s+.006*Math.sin(a),1.63,-.004+.012*Math.cos(a)],a=>[.082*s,1.612,0]],()=>[2],()=>[660,150])}
 tubo(n,[an(1.44,.075,.07),an(1.49,.058,.058,0,-.004),an(1.54,.054,.056,0,-.004),an(1.6,.053,.056,0,-.008)],q=>[2,1,mix(q[1],1.47,1.57)],(u,q)=>[650+u*44,140+(1.6-q[1])*80]);
 // cabeça: queixo, maçãs do rosto, nariz e testa
 const hd=[[1.562,.022,.026,.036],[1.572,.038,.044,.03],[1.59,.052,.064,.02],[1.61,.061,.077,.013],[1.632,.068,.086,.008],[1.655,.073,.092,.004],[1.68,.076,.096,.001],[1.705,.077,.098,-.001],[1.73,.077,.099,-.003],[1.755,.073,.095,-.004],[1.778,.063,.083,-.005],[1.797,.044,.059,-.006],[1.808,.02,.028,-.006],[1.811,0,0,-.006]].map(r=>[1.545+(r[0]-1.562)*.98,r[1]*1.1,r[2]*1.03,r[3]]);
 const cr=([y0,rx,rz,cz],k=1)=>a=>{const y=(y0-1.545)/.98+1.562,p=an(y0,rx*k,rz*k,0,cz)(a),f=Math.exp(-((a/.17)**2));if(k===1){if(y>1.62&&y<1.7)p[2]+=f*(y<1.64?.018:y<1.66?.021:y<1.69?.011:.004);if(y>1.67&&y<1.69)p[2]-=.006*Math.exp(-(((Math.abs(a)-.4)/.16)**2));if(y>1.595&&y<1.615)p[2]+=.004*Math.exp(-((a/.3)**2))}return p};
 tubo(26,hd.map(r=>cr(r)),()=>[2],(u,q)=>[768+u*256,(1.812-((q[1]-1.545)/.98+1.562))/.25*256]);
 if(cab){const g=[0,1.045,1.3,1.07][cab],H=cab===3?[[1.5,.07,.05,-.035],[1.56,.074,.06,-.03],[1.62,.076,.08,-.012],...hd.slice(5)]:hd.slice(5);
  tubo(26,H.map((r,j)=>a=>{const y=(r[0]-1.545)/.98+1.562,fr=Math.cos(a),lim=1.742+(cab===2?.004:0)-.075*cl((.45-fr)/.5,0,1)-(cab===3?.2:.03)*cl((-.1-fr)/.4,0,1),k=y<lim?.9:1+(g-1)*cl((y-lim)/.02,.4,1),p=cr(r,k)(a);if(y>1.79)p[1]+=(g-1)*.11;return p}),()=>[2],(u,q)=>[580+u*56,326+(1.9-q[1])*100])}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(pos,3));G.setAttribute('normal',new T.Float32BufferAttribute(nor,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.setAttribute('skinIndex',new T.Uint16BufferAttribute(si,4));G.setAttribute('skinWeight',new T.Float32BufferAttribute(sw,4));G.setIndex(idx);return G}
// pinta uniforme, escudo, patrocinador, número e rosto
function pintaAtlas(c,o){const{t,k1,k2,sk,sk2,hr,meia,cal,chu,pat,num,nome,barba,luva,liso}=o,tx=lum(k1)>130?'#111':'#fff';c.clearRect(0,0,1024,512);const R4=(f,x,y,w,h)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};R4(sk,0,0,1024,512);
 c.save();c.beginPath();c.rect(0,0,640,320);c.clip();R4(k1,0,0,640,320);c.fillStyle=k2;if(pat==='v')for(let i=0;i<16;i++)c.fillRect(i*40+10,0,20,320);if(pat==='h')for(let i=0;i<5;i++)c.fillRect(0,56+i*62,640,30);if(pat==='f'){c.fillRect(0,132,640,16);c.fillRect(0,164,640,16)}
 if(!pat&&!liso){c.globalAlpha=.9;for(const x of[160,480])c.fillRect(x-7,20,14,300);c.globalAlpha=1}R4(k2,0,0,640,17);R4(k2,0,312,640,8);
 c.textAlign='center';c.textBaseline='middle';if(t){const s=spon(t);if(pat){c.fillStyle=k1;c.fillRect(236,124,168,36)}c.fillStyle=tx;c.font='bold 25px Arial';c.fillText(s,320,142,156);brasao(c,t,372,78,50);c.fillStyle=tx;c.font='italic bold 15px Arial';c.fillText('PFC',268,80);
  for(const x of[0,640]){if(pat){c.fillStyle=k1;c.fillRect(x-62,56,124,146)}c.fillStyle=tx;c.font='bold 20px Arial';c.fillText(nome,x,72,118);c.font='bold 104px Arial';c.fillText(num,x,142)}}
 c.restore();R4(k1,640,0,128,130);if(pat==='v')for(let i=0;i<4;i++)R4(k2,648+i*32,0,15,130);R4(k2,640,104,128,26);
 R4(sk,640,130,64,126);R4(luva||sk,704,130,30,126);R4(sk,734,130,34,126);
 R4(cal,0,320,384,192);const ct=lum(cal)>130?'#111':'#fff';R4(lum(cal)>130?k1:k2===cal?k1:k2,0,474,384,9);if(t){brasao(c,t,192+124,438,30);c.fillStyle=ct;c.font='bold 28px Arial';c.fillText(num,68,438)}
 R4(meia,384,320,128,192);R4(lum(meia)>130?'#222':'#f4f4f4',384,334,128,9);R4(lum(meia)>130?'#222':'#f4f4f4',384,349,128,5);
 R4(chu,512,320,64,192);R4('#f4f4f4',512,372,64,6);for(let i=0;i<3;i++)R4('#ffffffcc',532+i*8,338,3,26);R4(hr,576,320,64,192);for(let i=0;i<160;i++)R4(i%2?'#ffffff14':'#00000030',576+Math.random()*62,320+Math.random()*190,1.5,7);
 // rosto: 256x256, centro em x=896
 c.save();c.translate(768,0);const gd=c.createRadialGradient(128,120,20,128,130,120);gd.addColorStop(0,'#ffffff18');gd.addColorStop(1,'#00000030');c.fillStyle=gd;c.fillRect(0,0,256,256);
 c.fillStyle='#b4403018';for(const x of[104,152]){c.beginPath();c.ellipse(x,166,11,9,0,0,7);c.fill()}
 c.fillStyle='#00000026';for(const x of[113,143]){c.beginPath();c.ellipse(x,127,11,9,0,0,7);c.fill()}
 for(const x of[113.5,142.5]){c.fillStyle='#f3efe8';c.beginPath();c.ellipse(x,130,6.6,3.7,0,0,7);c.fill();c.fillStyle=o.olho;c.beginPath();c.arc(x,130,3.2,0,7);c.fill();c.fillStyle='#0a0806';c.beginPath();c.arc(x,130,1.6,0,7);c.fill();c.strokeStyle='#1a100a';c.lineWidth=1.5;c.beginPath();c.ellipse(x,130,7,4.2,0,Math.PI*1.04,Math.PI*1.96);c.stroke();c.strokeStyle=hr;c.lineWidth=3.2;c.beginPath();c.moveTo(x-9,x<128?121:118.5);c.quadraticCurveTo(x,114.5,x+9,x<128?118.5:121);c.stroke()}
 c.fillStyle='#00000030';for(const x of[124,132]){c.beginPath();c.ellipse(x,174,2.2,1.5,0,0,7);c.fill()}
 c.fillStyle=sk2;c.beginPath();c.ellipse(128,206,11,4.2,0,0,7);c.fill();c.fillStyle='#8a3c34aa';c.beginPath();c.ellipse(128,206,10.5,3.8,0,0,7);c.fill();c.strokeStyle='#3a1512';c.lineWidth=1.3;c.beginPath();c.moveTo(117.5,205.5);c.quadraticCurveTo(128,208,138.5,205.5);c.stroke();
 if(barba){c.globalAlpha=barba;c.fillStyle=hr;c.beginPath();c.moveTo(62,140);c.lineTo(76,140);c.quadraticCurveTo(84,200,108,196);c.quadraticCurveTo(128,186,148,196);c.quadraticCurveTo(172,200,180,140);c.lineTo(194,140);c.lineTo(190,256);c.lineTo(66,256);c.closePath();c.moveTo(114,200);c.lineTo(142,200);c.lineTo(142,212);c.lineTo(114,212);c.closePath();c.fill('evenodd');c.globalAlpha=1}
 if(o.raspado){c.globalAlpha=.55;c.fillStyle=hr;c.fillRect(0,0,256,70);c.fillRect(0,70,74,62);c.fillRect(182,70,74,62);c.globalAlpha=1}c.restore()}
function dobras(c){c.fillStyle='#808080';c.fillRect(0,0,1024,512);const f=(x,y,w,h,n)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip();for(let i=0;i<n;i++){const X=x+R()*w,Y=y+R()*h,l=30+R()*80,a=1.4+(R()-.5)*1.1;c.strokeStyle=R()<.5?'#ffffff2c':'#00000034';c.lineWidth=3+R()*9;c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X+Math.cos(a)*l*.5+R()*14,Y+Math.sin(a)*l*.5,X+Math.cos(a)*l,Y+Math.sin(a)*l);c.stroke()}c.restore()};f(0,18,640,300,130);f(640,0,128,130,18);f(0,320,384,192,60)}
