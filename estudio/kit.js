// Uniforme pintado no shader, com bordas nítidas (decidido por pixel, na pose de repouso).
// Padrões: liso, v (listras verticais), h (aros), f (faixa diagonal), p (faixas no peito), t (tricolor vertical com filete), g (listras com filete)
const UNIF={
 Flamengo:{pad:'h',c:['#c4122e','#111111','#111111'],det:'#ffffff',cal:'#ffffff',mei:'#c4122e',meiF:'#111111',num:'#ffffff',lw:.085},
 Vasco:{pad:'f',c:['#f4f4f4','#111111','#e30613'],det:'#111111',cal:'#111111',mei:'#f4f4f4',meiF:'#111111',num:'#111111'},
 Botafogo:{pad:'v',c:['#f4f4f4','#111111'],det:'#111111',cal:'#111111',mei:'#3a3a3a',meiF:'#f4f4f4',num:'#c8a24a',lw:.075},
 'Atlético-MG':{pad:'v',c:['#111111','#f4f4f4'],det:'#111111',cal:'#111111',mei:'#f4f4f4',meiF:'#111111',num:'#f4f4f4',lw:.07},
 'São Paulo':{pad:'p',c:['#f4f4f4','#e4002b','#111111'],det:'#e4002b',cal:'#f4f4f4',mei:'#f4f4f4',meiF:'#e4002b',num:'#111111'},
 Fluminense:{pad:'t',c:['#7a1e2c','#006241','#f4f4f4'],det:'#f4f4f4',cal:'#f4f4f4',mei:'#f4f4f4',meiF:'#7a1e2c',num:'#f4f4f4',lw:.06},
 'Grêmio':{pad:'g',c:['#0d80bf','#111111','#f4f4f4'],det:'#111111',cal:'#111111',mei:'#f4f4f4',meiF:'#0d80bf',num:'#f4f4f4',lw:.06},
 Corinthians:{pad:'l',c:['#f4f4f4'],det:'#111111',cal:'#111111',mei:'#f4f4f4',meiF:'#111111',num:'#111111'},
 Palmeiras:{pad:'l',c:['#006437'],det:'#f4f4f4',cal:'#f4f4f4',mei:'#006437',meiF:'#f4f4f4',num:'#f4f4f4'},
 Internacional:{pad:'l',c:['#d50000'],det:'#f4f4f4',cal:'#f4f4f4',mei:'#d50000',meiF:'#f4f4f4',num:'#f4f4f4'},
 Cruzeiro:{pad:'l',c:['#0038a8'],det:'#f4f4f4',cal:'#f4f4f4',mei:'#f4f4f4',meiF:'#0038a8',num:'#f4f4f4'},
 'Athletico-PR':{pad:'h',c:['#c8102e','#111111'],det:'#111111',cal:'#111111',mei:'#111111',meiF:'#c8102e',num:'#f4f4f4',lw:.07},
 Coritiba:{pad:'p',c:['#f4f4f4','#00544d','#00544d'],det:'#00544d',cal:'#111111',mei:'#f4f4f4',meiF:'#00544d',num:'#00544d'},
 'Vitória':{pad:'h',c:['#d71920','#111111'],det:'#111111',cal:'#f4f4f4',mei:'#111111',meiF:'#d71920',num:'#f4f4f4',lw:.09},
 Santos:{pad:'l',c:['#f4f4f4'],det:'#111111',cal:'#f4f4f4',mei:'#f4f4f4',meiF:'#111111',num:'#111111'},
 Bahia:{pad:'l',c:['#f4f4f4'],det:'#0052a5',cal:'#0052a5',mei:'#f4f4f4',meiF:'#e30613',num:'#0052a5'},
 Mirassol:{pad:'l',c:['#ffd100'],det:'#007a3d',cal:'#007a3d',mei:'#ffd100',meiF:'#007a3d',num:'#007a3d'},
 Chapecoense:{pad:'l',c:['#00843d'],det:'#f4f4f4',cal:'#f4f4f4',mei:'#00843d',meiF:'#f4f4f4',num:'#f4f4f4'},
 'RB Bragantino':{pad:'l',c:['#f4f4f4'],det:'#d6001c',cal:'#f4f4f4',mei:'#f4f4f4',meiF:'#d6001c',num:'#d6001c'},
 Remo:{pad:'l',c:['#0b1f4b'],det:'#f4f4f4',cal:'#f4f4f4',mei:'#0b1f4b',meiF:'#f4f4f4',num:'#f4f4f4'},
};
const PADN={l:0,v:1,h:2,f:3,p:4,t:5,g:6};
// textura com número, nome e escudo simples (o jogo troca pelo escudo do clube)
function texNumero(u,num,nome,sigla){const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');
 x.fillStyle=u.num;x.strokeStyle=u.det===u.num?'#00000066':u.det;x.lineWidth=10;x.textAlign='center';x.textBaseline='middle';
 x.font='bold 70px "Arial Narrow",Arial';x.fillText(nome.toUpperCase(),256,70);
 x.font='bold 330px "Arial Narrow",Impact,Arial';x.strokeText(num,256,300);x.fillText(num,256,300);
 // número da frente (canto superior direito do atlas)
 x.font='bold 200px "Arial Narrow",Impact,Arial';x.strokeText(num,640,140);x.fillText(num,640,140);
 // escudo (canto inferior direito)
 const cx=896,cy=380;x.beginPath();x.moveTo(cx-70,cy-90);x.lineTo(cx+70,cy-90);x.lineTo(cx+70,cy+10);x.quadraticCurveTo(cx+70,cy+80,cx,cy+110);x.quadraticCurveTo(cx-70,cy+80,cx-70,cy+10);x.closePath();
 x.fillStyle=u.c[0];x.fill();x.lineWidth=12;x.strokeStyle=u.c[1]||u.det;x.stroke();x.fillStyle=u.c[1]||u.det;x.font='bold 64px Arial';x.fillText(sigla,cx,cy+5);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
// marca cada vértice: peso dos braços, das pernas, do pescoço/cabeça e das mãos
function regioes(me){const g=me.geometry,SI=g.attributes.skinIndex,SW=g.attributes.skinWeight,B=me.skeleton.bones,n=SI.count,r=new Float32Array(n*4);
 const grp=B.map(b=>/^(upperarm|lowerarm)/.test(b.name)?0:/^(thigh|calf|foot|ball)/.test(b.name)?1:/^(neck|head)/.test(b.name)?2:/^(hand|index|middle|ring|pinky|thumb)/.test(b.name)?3:-1);
 for(let i=0;i<n;i++)for(let k=0;k<4;k++){const w=SW.getComponent(i,k),gi=grp[SI.getComponent(i,k)];if(gi>=0)r[i*4+gi]+=w}
 g.setAttribute('reg',new THREE.BufferAttribute(r,4))}
function vestir(rig,u,num,nome,sigla){const me=rig.a.malhas[0],O=rig.ossos;regioes(me);
 const sh=O.upperarm_l.userData.rp,el=O.lowerarm_l.userData.rp,col=hex=>new THREE.Color(hex);
 const U={uPad:{value:PADN[u.pad]||0},uC0:{value:col(u.c[0])},uC1:{value:col(u.c[1]||u.c[0])},uC2:{value:col(u.c[2]||u.det)},uDet:{value:col(u.det)},uCal:{value:col(u.cal)},uMei:{value:col(u.mei)},uMeiF:{value:col(u.meiF)},
  uLw:{value:u.lw||.08},uY:{value:new THREE.Vector4(rig.yQuad,rig.yJoe,rig.yTor,rig.yPes)},uOmb:{value:sh.clone()},uManga:{value:sh.distanceTo(el)*.62},uNum:{value:texNumero(u,num,nome,sigla)}};
 const m=me.material.clone();m.roughness=.62;m.userData.U=U;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader=s.vertexShader.replace('void main() {','attribute vec4 reg;varying vec4 vReg;varying vec3 vRest;\nvoid main(){vReg=reg;vRest=position;');
  s.fragmentShader=s.fragmentShader.replace('void main() {',`uniform int uPad;uniform vec3 uC0,uC1,uC2,uDet,uCal,uMei,uMeiF,uOmb;uniform float uLw,uManga;uniform vec4 uY;uniform sampler2D uNum;varying vec4 vReg;varying vec3 vRest;
float aa(float d){float w=fwidth(d)*.8+1e-4;return smoothstep(-w,w,d);}
float faixa(float x,float w){float f=fract(x/w);float d=min(f,1.-f)*w;return aa(d-w*.25);}// 1 no centro da listra
vec4 pano(out float tecido){vec3 p=vRest;float arm=vReg.x,leg=vReg.y,neck=vReg.z,hand=vReg.w;tecido=0.;
 float yCint=uY.x+.12,yCal=uY.y+(uY.x-uY.y)*.42,yMei=uY.y-.06,yGola=uY.w-.035;
 // gola em V na frente
 float gola=yGola-.045*aa(p.z-.02)*smoothstep(.07,0.,abs(p.x));
 if(hand>.5)return vec4(0.);
 if(leg>.5&&p.y<yCal){if(p.y>yMei)return vec4(0.);tecido=1.;float ban=aa(p.y-(yMei-.05))*aa(yMei-.015-p.y);return vec4(mix(uMei,uMeiF,ban),1.);}
 if(arm>.5){float d=distance(vec3(abs(p.x),p.y,p.z),vec3(abs(uOmb.x),uOmb.y,uOmb.z));if(d>uManga)return vec4(0.);tecido=1.;if(d>uManga-.025)return vec4(uDet,1.);}
 else{ if(neck>.5&&p.y>gola)return vec4(0.); if(p.y>gola-.022&&p.y<gola+.002&&neck>.2)return vec4(uDet,1.);}
 tecido=1.;
 if(p.y<yCint||leg>.5){float lat=aa(abs(p.x)-.15)*aa(.05-abs(p.z));return vec4(mix(uCal,uDet,aa(abs(p.x)-.13)*aa(.022-abs(p.z+.01))*.9),1.);}
 vec3 c=uC0;
 if(uPad==1)c=mix(uC0,uC1,faixa(p.x+uLw*.25,uLw));
 else if(uPad==2)c=mix(uC0,uC1,faixa(p.y,uLw));
 else if(uPad==3){vec2 a=vec2(.17,uY.w-.02),b=vec2(-.17,yCint+.04);vec2 q=vec2(p.z>0.?p.x:-p.x,p.y);vec2 ab=b-a;float t=clamp(dot(q-a,ab)/dot(ab,ab),0.,1.);float d=length(q-a-ab*t);c=mix(uC0,uC1,aa(.055-d));if(arm>.5)c=uC0;}
 else if(uPad==4){float y0=uY.w-.2;c=mix(c,uC1,aa(p.y-(y0))*aa(y0+.045-p.y));c=mix(c,uC2,aa(p.y-(y0-.055))*aa(y0-.01-p.y));if(arm>.5)c=uC0;}
 else if(uPad==5){float k=floor((p.x+3.)/uLw);float f=fract((p.x+3.)/uLw);c=mod(k,2.)<1.?uC0:uC1;c=mix(c,uC2,aa(.006-abs(f-.0)*uLw)+aa(.006-abs(1.-f)*uLw));}
 else if(uPad==6){float k=floor((p.x+3.)/uLw);float f=fract((p.x+3.)/uLw);c=mod(k,2.)<1.?uC0:uC1;c=mix(c,uC2,aa(.005-min(f,1.-f)*uLw));}
 // número e nome nas costas, número e escudo no peito
 if(arm<.5&&neck<.5){
  if(p.z<0.){vec2 uv=vec2(.5-p.x/.36,(p.y-(yCint+.05))/.40);if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){vec4 t=texture2D(uNum,vec2(uv.x*.5,uv.y));c=mix(c,t.rgb,t.a);}}
  else{vec2 uv=vec2(.5+(p.x+.1)/.1,(p.y-(uY.w-.26))/.1);if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){vec4 t=texture2D(uNum,vec2(.5+uv.x*.25,.5+uv.y*.5));c=mix(c,t.rgb,t.a);}
   vec2 ue=vec2(.5+(p.x-.1)/.09,(p.y-(uY.w-.24))/.1);if(ue.x>0.&&ue.x<1.&&ue.y>0.&&ue.y<1.){vec4 t=texture2D(uNum,vec2(.75+ue.x*.25,ue.y*.5));c=mix(c,t.rgb,t.a);}}}
 return vec4(c,1.);}
void main(){`).replace('#include <map_fragment>',`#include <map_fragment>
 float tecido;vec4 kp=pano(tecido);if(kp.a>.5){float lum=dot(diffuseColor.rgb,vec3(.3,.59,.11));float trama=.94+.06*sin(vRest.x*2200.)*sin(vRest.y*2200.)*(1.-smoothstep(.0002,.0008,fwidth(vRest.y)));diffuseColor.rgb=kp.rgb*(.86+.14*smoothstep(.15,.6,lum))*trama;}`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n if(kp.a>.5)roughnessFactor=.8;')
  .replace('#include <opaque_fragment>',`#include <opaque_fragment>
 {float fr=pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),3.);gl_FragColor.rgb+=fr*(kp.a>.5?.10:.06)*vec3(.75,.85,1.);}`)};
 // a variável kp precisa existir antes do roughness: declarada no map_fragment, que vem antes
 m.customProgramCacheKey=()=>'kit';me.material=m;
 // chuteiras na cor do clube (detalhe)
 rig.a.malhas.forEach(x=>{if(/shoes/i.test(x.name)){const b=x.material.clone();b.color=new THREE.Color(u.det==='#ffffff'||u.det==='#f4f4f4'?'#202020':u.det).lerp(new THREE.Color('#ffffff'),.15);b.roughness=.35;x.material=b}})}
