// testa o goleiro em bola que NÃO é chute: passe adiantado, lançamento e bola solta indo para o gol
// uso: node src/comandos4.cjs [arquivo.html]   (N = tentativas por caso)
const fs=require('fs'),T=fs.readFileSync(__dirname+'/comandos.cjs','utf8'),cab=T.slice(0,T.indexOf('// 1. corrida padrão')),N=+process.env.N||150;
eval(cab.replace(/__dirname/g,JSON.stringify(__dirname))+`
// dist = metros até a linha; y0 = de onde sai; alvo = onde cruza; v = velocidade; alto = cai no gol pelo alto
function bola(dist0,y0,alvo,v,alto){const o=cena();HUM.on=false;M.wait=0;const D=dir(0),k=keeper(1),gx=px(0,1);k.cd=0;k.act=null;k.x=gx-D*105*.018;k.y=34+cl((y0-34)*.2,-3,3);k.vx=k.vy=0;
 o.x=gx-D*(dist0+.6);o.y=y0;Object.assign(M.b,{x:gx-D*dist0,y:y0,z:0,vx:0,vy:0,vz:0,tv:null});release(o);M.tgt=M.sd[0].pl[8];M.pp=0;const L=Math.hypot(dist0,alvo-y0),b=M.b;
 if(alto){const T=L/v;fly(gx,alvo,T,alto)}else{b.vx=D*dist0/L*v;b.vy=(alvo-y0)/L*v;M.hi=false;M.land={x:gx-D*3,y:alvo};M.ft=0;M.fd=L/v}
 const g0=M.sc[0],k0=k.y;let n=0,ponte=0,enc=0,mx=0;while(n++<150&&M.sc[0]===g0&&!(M.own)&&!(M.wait>0)){step(.04);if(k.act?.k==='dive')ponte=1;if(k.act&&/catch|agacha|gk_/.test(k.act.k))enc=1;mx=Math.max(mx,Math.hypot(k.vx,k.vy))}
 return{gol:M.sc[0]>g0?1:0,pega:M.own===k?1:0,ponte,enc,parado:mx<.8&&!ponte&&!enc?1:0}}
const lote=(...a)=>{const r={gol:0,pega:0,ponte:0,enc:0,parado:0};for(let i=0;i<${N};i++){const q=bola(...a);for(const c in r)r[c]+=q[c]}for(const c in r)r[c]=Math.round(r[c]/${N}*100);return r};
const tx=r=>'gol '+r.gol+'% · agarra '+r.pega+'% · ponte '+r.ponte+'% · encaixa '+r.enc+'% · parado '+r.parado+'%';
let r=lote(24,34,34,21);ok('passe adiantado em cima do goleiro: agarra em pé, sem ponte',r.gol<=2&&r.ponte<=3&&r.pega>=95,tx(r));
r=lote(24,44,35,21);ok('passe cruzado de lado, no meio do gol: agarra sem ponte',r.gol<=2&&r.ponte<=5&&r.pega>=95,tx(r));
r=lote(26,34,36,21);ok('passe a 2 m do goleiro: dá um passo e encaixa',r.gol<=5&&r.ponte<=25,tx(r));
r=lote(18,30,36.9,20);ok('passe forte no canto: vai na bola',r.gol<=45&&r.parado===0,tx(r));
r=lote(11,34,37.3,27);ok('bola muito forte, de perto, no canto: voa e às vezes leva o gol',r.ponte>=80&&r.gol>=10&&r.gol<=90,tx(r));
r=lote(30,34,36.5,22);ok('bola lenta no canto: chega e pega',r.gol<=5&&r.parado===0,tx(r));
r=lote(28,40,34.5,17,1.2);ok('lançamento pelo alto em cima do goleiro',r.gol<=4&&r.ponte<=5,tx(r));
r=lote(30,40,36.5,16,1.6);ok('lançamento pelo alto, no canto',r.gol<=25&&r.parado===0,tx(r));
r=lote(24,44,35,15);ok('bola fraca que morre na área: sai e pega',r.pega>=95&&r.ponte===0,tx(r));
r=lote(22,34,42,21);ok('bola que vai para fora: não dá ponte à toa',r.gol===0&&r.ponte<=3,tx(r));
console.log(falhas?falhas+' FALHA(S)':'GOLEIRO OK');process.exitCode=falhas?1:0}\`;eval(body);`);
