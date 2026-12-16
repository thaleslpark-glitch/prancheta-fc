// ===== 40 EMBLEMAS ORIGINAIS: contorno no formato básico de cada clube (círculo, escudo, losango...), miolo criado para o jogo =====
const FORMA={O:'M50 2A48 48 0 1 1 49.9 2Z',E:'M10 5H90V56C90 78 70 90 50 97C30 90 10 78 10 56Z',P:'M50 3C62 10 76 12 88 9C92 22 90 34 89 46C87 70 70 88 50 98C30 88 13 70 11 46C10 34 8 22 12 9C24 12 38 10 50 3Z',T:'M5 7H95C93 30 85 48 75 64C67 78 59 88 50 97C41 88 33 78 25 64C15 48 7 30 5 7Z',
 W:'M50 5C60 10 70 10 80 5L96 22C89 32 92 44 93 54C93 74 72 86 50 96C28 86 7 74 7 54C8 44 11 32 4 22L20 5C30 10 40 10 50 5Z',V:'M7 5C22 10 36 10 50 5C64 10 78 10 93 5L88 62L50 97L12 62Z',D:'M50 2L98 50L50 98L2 50Z',S:'M14 24L88 4V60C86 72 76 79 66 82L14 97Z',H:'M28 5H72L92 16L87 36L93 58C90 76 70 88 50 97C30 88 10 76 7 58L13 36L8 16Z'};
// símbolos em caixa 100x100; "n:" no começo = só contorno, com espessura n
const SIMB={
 morro:['M2 84C10 84 14 30 30 30C44 30 46 62 54 66C62 52 70 50 76 56C86 64 88 84 98 84Z','M74 10A13 13 0 1 1 73.9 10Z'],
 trevo:['M48 48C20 50 10 30 22 18C34 8 50 22 48 48ZM52 48C80 50 90 30 78 18C66 8 50 22 52 48ZM48 52C20 50 10 70 22 82C34 92 50 78 48 52ZM52 52C80 50 90 70 78 82C66 92 50 78 52 52Z','7:M52 54C56 74 64 86 74 96'],
 serra:['M0 88L30 24L46 54L62 12L100 88Z'],
 sol:['M50 28A22 22 0 1 1 49.9 28Z','8:M50 2V16M50 84V98M2 50H16M84 50H98M16 16L26 26M74 74L84 84M84 16L74 26M16 84L26 74'],
 arcos:['M0 14H100V92H86V68A10 12 0 0 0 66 68V92H60V68A10 12 0 0 0 40 68V92H34V68A10 12 0 0 0 14 68V92H0ZM14 42H34V34A10 8 0 0 0 14 34ZM40 42H60V34A10 8 0 0 0 40 34ZM66 42H86V34A10 8 0 0 0 66 34Z'],
 vela:['M54 4C80 24 90 46 90 66H54Z','M46 18C32 34 18 52 12 66H46Z','M4 74H96C90 88 80 96 66 96H34C20 96 10 88 4 74Z'],
 farol:['M38 34H62L70 98H30Z','M34 16H66V28H34ZM40 4H60L64 12H36Z','6:M26 20L2 10M26 26L2 32M74 20L98 10M74 26L98 32'],
 predios:['M2 96V50H20V96ZM24 96V28H42V96ZM46 96V6L60 18V96ZM64 96V38H80V96ZM84 96V58H98V96Z'],
 cuia:['M14 44C10 84 34 96 50 96C66 96 90 84 86 44C70 54 30 54 14 44Z','M16 34C26 22 74 22 84 34C74 46 26 46 16 34Z','7:M56 32L82 2'],
 folha:['M10 92C0 40 36 6 94 6C96 62 62 100 18 84Z'],
 picareta:['8:M20 94L78 22M80 94L22 22','M98 44C90 24 76 10 54 8C72 16 84 28 98 44ZM2 44C10 24 24 10 46 8C28 16 16 28 2 44Z'],
 navio:['M2 62H98L84 94H18Z','M24 38H44V58H24ZM48 38H68V58H48ZM36 16H56V34H36ZM74 26H86V58H74Z'],
 engre:['M42 2H58L61 15L73 20L85 13L95 25L87 37L90 44L98 50V58L87 62L82 73L87 85L75 95L64 87L58 98H42L38 87L27 82L15 87L5 75L13 64L2 58V42L14 38L19 27L13 15L25 5L36 13ZM50 32A18 18 0 1 0 50.1 32Z'],
 bussola:['M50 0L60 40L100 50L60 60L50 100L40 60L0 50L40 40Z','5:M50 18A32 32 0 1 1 49.9 18'],
 tambor:['M14 22C26 10 74 10 86 22C74 36 26 36 14 22Z','M14 32C30 44 70 44 86 32V82C70 96 30 96 14 82Z'],
 poente:['M16 54A34 34 0 0 1 84 54Z','8:M4 66H96M14 80H86M28 94H72'],
 pinheiro:['M2 22C20 30 80 30 98 22C88 46 66 46 55 44V98H45V44C34 46 12 46 2 22Z','M16 8C32 16 68 16 84 8C74 24 26 24 16 8Z'],
 gralha:['M4 34C22 14 40 16 50 30C62 48 80 58 98 60C80 72 66 78 52 74L40 92L36 72C22 66 18 50 20 42Z'],
 espiga:['M50 2C70 20 70 60 50 84C30 60 30 20 50 2Z','M46 98C18 90 8 66 10 42C26 50 42 70 46 98ZM54 98C82 90 92 66 90 42C74 50 58 70 54 98Z'],
 jangada:['M48 4C78 22 88 44 86 66H48Z','7:M44 2V74','M2 74H98L88 90H12Z'],
 torre:['M14 6H30V18H42V6H58V18H70V6H86V36H78V96H60V74A10 12 0 0 0 40 74V96H22V36H14Z'],
 sombrinha:['M4 48C6 16 34 4 50 4C66 4 94 16 96 48C86 38 74 38 66 48C60 38 40 38 34 48C26 38 14 38 4 48Z','7:M50 44V84C50 98 70 98 70 84'],
 uva:['M30 34A11 11 0 1 1 29.9 34ZM52 34A11 11 0 1 1 51.9 34ZM74 34A11 11 0 1 1 73.9 34ZM41 54A11 11 0 1 1 40.9 54ZM63 54A11 11 0 1 1 62.9 54ZM52 75A11 11 0 1 1 51.9 75Z','M50 30C54 8 74 2 92 8C86 26 70 34 50 30Z'],
 lampiao:['M30 34H70L78 82H22ZM24 86H76V98H24ZM36 22H64V30H36Z','6:M34 24C30 -4 70 -4 66 24'],
 ipe:['M50 4C70 0 82 14 80 26C98 30 98 56 80 58C70 68 58 64 55 60V96H45V60C42 64 30 68 20 58C2 56 2 30 20 26C18 14 30 0 50 4Z'],
 ferradura:['M28 96H8C2 40 18 4 50 4C82 4 98 40 92 96H72C80 50 70 26 50 26C30 26 20 50 28 96Z'],
 coqueiro:['M46 34C54 54 56 76 50 98H64C68 74 62 52 54 34Z','M50 32C40 8 20 6 4 22C22 20 36 24 50 32ZM50 32C60 8 80 6 96 22C78 20 64 24 50 32ZM50 32C30 28 12 38 10 58C22 44 34 36 50 32ZM50 32C70 28 88 38 90 58C78 44 66 36 50 32Z'],
 pontep:['7:M0 72H100M24 14V92M76 14V92','5:M0 50Q14 46 24 16Q50 92 76 16Q86 46 100 50'],
 peixe:['M2 50C20 18 56 18 76 46L98 24V76L76 54C56 82 20 82 2 50Z'],
 flor:['M50 42C30 30 34 2 50 2C66 2 70 30 50 42ZM58 46C62 24 90 18 96 34C100 50 76 62 58 46ZM56 56C78 58 88 84 74 94C60 100 46 78 56 56ZM44 56C22 58 12 84 26 94C40 100 54 78 44 56ZM42 46C38 24 10 18 4 34C0 50 24 62 42 46Z'],
 trilho:['7:M36 2L10 98M64 2L90 98','7:M33 18H67M28 38H72M22 60H78M15 84H85'],
 chama:['M52 2C60 26 86 38 84 66C82 88 66 98 50 98C32 98 16 86 16 64C16 48 26 40 30 26C38 34 40 40 42 46C50 34 54 20 52 2Z'],
 gema:['M24 10H44L34 34H4ZM50 10L62 34H38ZM56 10H76L96 34H66ZM4 40H34L46 90ZM38 40H62L50 94ZM66 40H96L54 90Z'],
 sino:['M50 8C74 8 78 30 80 54C82 68 88 74 94 80H6C12 74 18 68 20 54C22 30 26 8 50 8Z','M36 86H64C64 102 36 102 36 86Z'],
 xicara:['M10 40H76V66C76 86 62 92 43 92C24 92 10 86 10 66Z','7:M76 48C98 46 98 74 74 72','6:M30 32C22 22 38 16 30 4M54 32C46 22 62 16 54 4'],
 loco:['M6 30H40V12H48V30H58V18H70V30H90V66H98L92 78H6Z','M24 76A11 11 0 1 1 23.9 76ZM50 76A11 11 0 1 1 49.9 76ZM76 76A11 11 0 1 1 75.9 76Z'],
 siri:['M50 38C74 38 88 50 86 64C82 82 66 88 50 88C34 88 18 82 14 64C12 50 26 38 50 38Z','7:M20 48C4 38 4 22 14 12M80 48C96 38 96 22 86 12M16 74L2 84M84 74L98 84M24 84L14 97M76 84L86 97','M14 2L30 12L14 24ZM86 2L70 12L86 24Z'],
 relogio:['M50 0L66 18V98H34V18ZM50 26A11 11 0 1 0 50.1 26Z','M26 88H74V98H26Z'],
 roda:['M50 2A48 48 0 1 1 49.9 2ZM50 16A34 34 0 1 0 50.1 16Z','9:M50 18V82M22 34L78 66M22 66L78 34'],
 onda:['9:M2 30C18 10 34 10 50 30C66 50 82 50 98 30','9:M2 54C18 34 34 34 50 54C66 74 82 74 98 54','9:M2 78C18 58 34 58 50 78C66 98 82 98 98 78']};
// forma, fundo, símbolo, cor do símbolo, [cor 1, cor 2 do fundo]
const OU='#f6cf58',EMB=['E m morro #ffffff','O r trevo #ffffff','O b serra #ffffff','O r sol #12713a','P g arcos #ffffff #7b1535 #1f7a4d','P b vela #ffffff','O m farol #ffffff','T g predios #111111','O b cuia #ffffff #39a0dd #111111','W c folha #c4123a','P g picareta #f6cf58','W b navio #111111','O x engre #111111 #f7f7f7 #d9d9d9','P m onda #ffffff #101010 #3a3a3a','P c tambor #ffffff','O b poente #ffffff #d4111f #8f0a14','O g pinheiro #ffffff #0a7a45 #075a32','S m gralha #ffffff','O c espiga #f6cf58 #119447 #0b6b33','P r bussola #ffffff #14275c #1f3a86','W b jangada #ffffff #111111 #4a4a4a','T m torre #ffffff','P x sombrinha #f6cf58','O m uva #ffffff #1a8a4a #116a37','D r lampiao #111111 #f2c500 #ffe26a','O b ipe #f6cf58 #0b7a42 #075a30','W g ferradura #111111 #f5c400 #ffe27a','W b coqueiro #ffffff #d41428 #9c0c1c','E c pontep #ffffff #1f6fc4 #164f90','P m peixe #f2c500 #0c7a3c #095c2d','V x flor #ffffff','O r trilho #ffffff #151515 #3c3c3c','W c chama #ffffff #d01c2c #a01320','P b gema #ffffff #0d7a45 #111111','O m sino #ffffff #202020 #4b4b4b','E r xicara #ffffff #d0182a #a81020','H g loco #111111 #ffffff #d4d4d4','O x siri #ffffff #d4152b #a90f20','P r relogio #ffffff #4aa3df #2b7fb8','W m roda #111111 #f0c400 #ffe06a'];
const tom=(h,k)=>{const n=parseInt(h.slice(1),16),f=v=>cl(Math.round(k<1?v*k:v+(255-v)*(k-1)),0,255);return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};
function emblema(c,t,x,y,s){if(typeof Path2D==='undefined')return;const[fm,fd,sb,cs,a=t.c1,b=t.c2]=EMB[t.i||0].split(' '),F=new Path2D(FORMA[fm]),cor=lum(a)>165,fita=cor?t.c2:lum(a)<40&&lum(b)>150?b:tom(a,.5),tx=cor||fita!==b?'#ffffff':'#111111';c.save();c.translate(x-s/2,y-s/2);c.scale(s/100,s/100);c.lineJoin='round';c.lineCap='round';
 const en=(k,f)=>{c.save();c.translate(50,50);c.scale(k,k);c.translate(-50,-50);f();c.restore()};
 const g=c.createLinearGradient(0,0,100,100);[[0,'#8a611a'],[.25,'#f7e3a0'],[.5,'#a1741f'],[.75,'#f0d686'],[1,'#6b4810']].forEach(q=>g.addColorStop(...q));c.fillStyle=g;c.fill(F);en(.94,()=>{c.fillStyle=cor?t.c2:tom(a,.35);c.fill(F)});en(.885,()=>{c.fillStyle='#fffdf2';c.fill(F)});
 en(.85,()=>{c.clip(F);c.fillStyle=a;c.fillRect(0,0,100,100);c.fillStyle=b;c.beginPath();
  if(fd==='m')c.rect(50,0,50,100);else if(fd==='b')c.rect(0,60,100,40);else if(fd==='g'){c.moveTo(0,78);c.lineTo(100,18);c.lineTo(100,52);c.lineTo(0,112)}else if(fd==='c'){c.moveTo(0,66);c.lineTo(50,30);c.lineTo(100,66);c.lineTo(100,100);c.lineTo(50,64);c.lineTo(0,100)}else if(fd==='x'){c.rect(0,0,50,46);c.rect(50,46,50,54)}
  else for(let i=0;i<12;i+=2){const p=i*Math.PI/6,q=p+Math.PI/6;c.moveTo(50,40);c.lineTo(50+120*Math.cos(p),40+120*Math.sin(p));c.lineTo(50+120*Math.cos(q),40+120*Math.sin(q));c.closePath()}if(fd==='r')c.globalAlpha=lum(a)>130||fd!=='r'?1:.22;c.fill();c.globalAlpha=1;
  // relevo
  const l=c.createLinearGradient(0,0,0,100);l.addColorStop(0,'#ffffff55');l.addColorStop(.45,'#ffffff00');l.addColorStop(1,'#00000050');c.fillStyle=l;c.fillRect(0,0,100,100)});
 // símbolo com contorno para ler bem em qualquer fundo
 const z={O:[43,33],D:[38,35],T:[40,30],S:[40,37],V:[42,32]}[fm]||[43,33];c.save();c.translate(fm==='S'?52:50,z[1]);c.scale(z[0]/100,z[0]/100);c.translate(-50,-50);const cl2=lum(cs)>130,hal=cl2?tom(a,lum(a)>130?.3:.28):'#fffdf2',P=SIMB[sb].map(q=>{const m=/^(\d+):/.exec(q);return[new Path2D(m?q.slice(m[0].length):q),m?+m[1]:0]});
 c.strokeStyle=hal;P.forEach(([p,w])=>{c.lineWidth=w+13;c.stroke(p)});c.fillStyle=c.strokeStyle=cs;P.forEach(([p,w])=>{if(w){c.lineWidth=w;c.stroke(p)}else c.fill(p,'evenodd')});c.restore();
 // fita com a sigla
 const Y=fm==='T'?53:fm==='S'?59:57,w=fm==='T'?34:fm==='S'?37:fm==='D'?43:44,X=fm==='S'?51:50,R=new Path2D(`M${X-w} ${Y}Q${X} ${Y+5} ${X+w} ${Y}V${Y+16}Q${X} ${Y+21} ${X-w} ${Y+16}Z`);c.fillStyle=fita;c.strokeStyle=g;c.lineWidth=3.5;c.stroke(R);c.fill(R);c.fillStyle=tx;c.font='bold 18px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(t.ab,X,Y+11.3,w*1.7);c.restore()}
