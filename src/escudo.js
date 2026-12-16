// ===== ESCUDOS: desenho próprio para cada clube (cores + sigla); o jogador pode carregar a própria imagem =====
const SPN=['BISCOITO PIÃO','TINTAS ARARÃO','PADARIA DO ZÉ','GUARANÁ XODÓ','PNEUS 2 IRMÃOS','SORVETE POLAR','CAFÉ DO TRILHO','LOJAS TREM BOM','BOLA CHEIA','RÁDIO ARQUIBANCADA'];
const spon=t=>S&&t.i===S.my?PAT_OF[S.pat||0].n.toUpperCase():SPN[(t.i*7+3)%SPN.length];
const escU={},escIm={};let escC={};try{escC=JSON.parse(localStorage.getItem('prancheta_esc')||'{}')||{}}catch(e){escC={}}
const escLoad=i=>{delete escU[i];if(!escC[i]){delete escIm[i];return}const m=new Image();m.onload=()=>{escIm[i]=m;delete escU[i]};m.src=escC[i]};if(typeof Image!=='undefined')Object.keys(escC).forEach(escLoad);
function brasao(c,t,x,y,s){ // desenha centrado em x,y com altura s
 const im=escIm[t.i];if(im){const k=Math.min(s/im.width,s/im.height);c.drawImage(im,x-im.width*k/2,y-im.height*k/2,im.width*k,im.height*k);return}
 const i=t.i||0,f=i%5,p=(i*3+(i/5|0))%6,w=lum(t.c1)>lum(t.c2)?t.c1:t.c2,d=w===t.c1?t.c2:t.c1,fr=Math.abs(lum(w)-lum(d))<95,L=fr?'#fff':w;c.save();c.translate(x-s/2,y-s/2);c.scale(s/100,s/100);
 const path=q=>{c.beginPath();const a=q,b=100-q;if(f===0){c.moveTo(12+a,6+a);c.quadraticCurveTo(50,14+a,88-a,6+a);c.lineTo(88-a,52);c.quadraticCurveTo(86-a,80-a,50,97-a);c.quadraticCurveTo(14+a,80-a,12+a,52)}
  else if(f===1)c.arc(50,50,46-q,0,7);else if(f===2){c.moveTo(50,3+a);c.lineTo(90-a,18+a);c.lineTo(86-a,66-a*.4);c.lineTo(50,97-a);c.lineTo(14+a,66-a*.4);c.lineTo(10+a,18+a)}
  else if(f===3){c.moveTo(14+a,5+a);c.lineTo(86-a,5+a);c.lineTo(86-a,62);c.arc(50,60,36-a,0,Math.PI);c.lineTo(14+a,5+a)}else c.ellipse(50,50,39-q,47-q,0,0,7);c.closePath()};
 c.fillStyle='#b98a2c';path(0);c.fill();c.fillStyle=w;path(3.5);c.fill();c.save();path(7);c.clip();c.fillStyle=t.c1;c.fillRect(0,0,100,100);c.fillStyle=t.c2;
 if(p===0)for(let k=0;k<4;k++)c.fillRect(14+k*22,0,11,100);else if(p===1)for(let k=0;k<4;k++)c.fillRect(0,8+k*25,100,12);else if(p===2)c.fillRect(50,0,50,100);else if(p===3){c.beginPath();c.moveTo(0,20);c.lineTo(0,52);c.lineTo(100,102);c.lineTo(100,70);c.fill()}else if(p===4){c.beginPath();c.moveTo(0,100);c.lineTo(50,44);c.lineTo(100,100);c.fill()}else{c.fillRect(0,0,50,50);c.fillRect(50,50,50,50)}
 // faixa com a sigla
 c.fillStyle=d;c.fillRect(0,36,100,30);c.fillStyle=L;c.fillRect(0,36,100,2.5);c.fillRect(0,63.5,100,2.5);c.font='bold 25px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(t.ab,50,52,64);
 // símbolo pequeno no alto
 const g=(i*5)%4;c.translate(50,23);c.fillStyle=L;c.strokeStyle=d;c.lineWidth=2;c.beginPath();if(g===0)for(let k=0;k<10;k++){const r=k%2?4:9.5,a=-Math.PI/2+k*Math.PI/5;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}else if(g===1)c.arc(0,0,8.5,0,7);else if(g===2){c.moveTo(0,-10);c.lineTo(9,0);c.lineTo(0,10);c.lineTo(-9,0)}else{c.moveTo(-10,8);c.lineTo(-10,-5);c.lineTo(-4,1);c.lineTo(0,-9);c.lineTo(4,1);c.lineTo(10,-5);c.lineTo(10,8)}c.closePath();c.fill();c.stroke();if(g===1){c.fillStyle=d;c.beginPath();c.arc(0,0,3.2,0,7);c.fill()}
 c.restore();c.restore()}
const escudo=t=>{if(escU[t.i])return escU[t.i];const c=document.createElement('canvas');c.width=c.height=112;const x=c.getContext('2d');brasao(x,t,56,56,108);const u=c.toDataURL();if(!escC[t.i]||escIm[t.i])escU[t.i]=u;return u};
const camisa=t=>`<span class="sh" style="background:linear-gradient(90deg,${t.c1} 0 50%,${t.c2} 50%)"></span>`;
const shirt=(t,s='')=>t.i==null?camisa(t):s==='s'?`<img class="esc s" src="${escudo(t)}" alt="">`:`<img class="esc" src="${escudo(t)}" alt="Escudo do ${t.n||t.ab}">`;
function trocaEsc(i){const t=S.teams[i],z=()=>{try{localStorage.setItem('prancheta_esc',JSON.stringify(escC))}catch(e){setTimeout(()=>msg('Escudo','O escudo vale até você fechar o jogo: o navegador não deixou guardar a imagem.'),200)}escLoad(i);setTimeout(home,80)};
 ask('Escudo do '+t.n,`<p style="text-align:center">${shirt(t)}</p><p>Escolha uma imagem do seu computador. Ela fica só neste navegador e aparece também na camisa.</p><input type="file" id="ef" accept="image/*">`,[['Fechar',null],['Voltar ao desenho do jogo',()=>{delete escC[i];z()}]]);
 $('#ef').onchange=e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f),m=new Image();m.onerror=()=>{URL.revokeObjectURL(u);shut();msg('Escudo','Não consegui abrir essa imagem.')};m.onload=()=>{const c=document.createElement('canvas'),k=Math.min(1,128/Math.max(m.width,m.height));c.width=Math.max(1,m.width*k|0);c.height=Math.max(1,m.height*k|0);c.getContext('2d').drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);escC[i]=c.toDataURL();shut();z()};m.src=u}}
