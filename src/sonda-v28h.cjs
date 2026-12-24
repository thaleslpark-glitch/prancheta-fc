// v28 bloco 21: goleiro anda com a bola na mão, A D S C X, carrinho nele = vermelho, falta na própria área com o goleiro
// testa os comandos do técnico apertando as teclas de verdade, com o relógio da simulação
{const s0=process.env.SEMENTE??(/(comandos\d?|sonda-v2(?:6|7|8[a-z]))\.cjs$/.test(process.argv[1]||'')?'7':'');if(s0!==''){let a=(+s0||7)>>>0;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}} // v28: semente fixa nos testes (comandos e sondas de função; SEMENTE=n troca; as partidas da sonda-v28 seguem variadas)
const fs=require('fs');const js=fs.readFileSync(process.argv[2],'utf8').split('<script>').pop().split('</script>')[0];
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='querySelectorAll'?()=>[]:k==='length'?0:el(),set:()=>true,apply:()=>el()});
const OUV={};global.document={querySelector:s=>s==='#app'?el():null,querySelectorAll:()=>[],addEventListener(t,f){(OUV[t]=OUV[t]||[]).push(f)},createElement:()=>el()};global.window={};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});
let REL=1000;Object.defineProperty(globalThis,'performance',{value:{now:()=>REL},configurable:true});
const body=js.replace(/\nstart\(\);\s*$/,'')+`
;home=()=>{};killG3=()=>{};mute=true;novo(6);{let falhas=0;const ok=(n,c,x='')=>{if(!c)falhas++;console.log((c?'OK     ':'FALHOU ')+n+(x!==''?'  ['+x+']':''))};
const tecla=(c,d)=>{for(const f of OUV[d?'keydown':'keyup']||[])f({code:c,timeStamp:REL,target:{tagName:'BODY'},preventDefault(){}})},solta=()=>{for(const c of [...teclas])tecla(c,0)};
function cena(riv=[],x=30,y=34){const f=fxD()[0].find(x=>x.includes(S.my));M={f,cup:0,skip:true,rain:0,sd:[],half:1,t:0,sc:[0,0],b:{x:52.5,y:34,z:0,vx:0,vy:0,vz:0},own:null,tgt:null,wait:0,think:9,spd:1,fx:[],ev:[],trail:[]};M.sd=f.map((t,s)=>mkSide(t,s));kick(0);M.wait=0;M.after=null;M.go=null;solta();REL+=3000;
 HUM.on=true;HUM.bot=null;HUM.s=0;HUM.fila=[];HUM.x={ini:-9999,dur:9999,n:0,b:0};HUM.arr=-9;HUM.manual=0;const p=M.sd[0].pl[9];M.sd[0].pl.forEach((q,i)=>{q.x=5;q.y=2+i*6});M.sd[1].pl.forEach((q,i)=>{q.x=100;q.y=2+i*6;q.cd=99});
 p.x=x;p.y=y;p.yaw=Math.PI/2;p.vx=p.vy=0;p.act=null;Object.assign(M.b,{x:x+.5,y,z:0,vx:0,vy:0,tv:null});give(p);p.act=null;HUM.p=p;riv.forEach(([a,b],i)=>{const q=M.sd[1].pl[2+i];q.x=x+a;q.y=y+b;q.cd=0;q.vx=q.vy=0});return p}
const anda=(s,cada)=>{for(let t=0;t<s-.001;t+=.04){REL+=40;step(.04);cada&&cada()}};
const toque=(c,dur=80,gap=160)=>{tecla(c,1);anda(dur/1000);tecla(c,0);anda((gap-dur)/1000)};
const val=(p)=>Math.hypot(p.vx,p.vy);
const gkCena=()=>{cena([],30);M.skip=false;const g=M.sd[0].pl[0];g.x=6;g.y=34;g.yaw=Math.PI/2;g.act=null;g.vx=g.vy=0;M.own=null;give(g);g.hold=true;g.act=null;M.think=9;HUM.p=g;anda(.3);return g};
{const g=gkCena();const x0=g.x,y0=g.y;ok('abre a mira do goleiro',M.mira&&M.mira.k==='goleiro');tecla('ArrowUp',1);anda(1.2);tecla('ArrowUp',0);ok('anda com a bola na mão',Math.hypot(g.x-x0,g.y-y0)>2&&g.hold&&M.own===g,(g.x-x0).toFixed(1)+','+(g.y-y0).toFixed(1));tecla('ArrowRight',1);anda(4);tecla('ArrowRight',0);ok('não sai da área andando com a bola',area(0,g.x,g.y),g.x.toFixed(1))}
{const g=gkCena();toque('KeyX');anda(1.2);ok('X larga a bola e ele segue com ela no pé',!g.hold&&M.own===g&&M.b.z<.3&&!M.mira,'own='+(M.own&&M.own.slot)+' z='+M.b.z.toFixed(2));tecla('ArrowRight',1);anda(1.5);tecla('ArrowRight',0);ok('sai jogando conduzindo',M.own===g&&g.x>8,g.x.toFixed(1))}
{const g=gkCena();toque('KeyS');let zm=0;anda(.6);anda(1,()=>zm=Math.max(zm,M.b.z));ok('S: arremesso rasteiro',!g.hold&&zm<.9,'z máx '+zm.toFixed(2))}
{const g=gkCena();toque('KeyC');let zm=0;anda(1.5,()=>zm=Math.max(zm,M.b.z));ok('C: arremesso alto',!g.hold&&zm>.8,'z máx '+zm.toFixed(2))}
{const g=gkCena();toque('KeyD');let zm=0;anda(2,()=>zm=Math.max(zm,M.b.z));ok('D: chutão de goleiro',!g.hold&&zm>3,'z máx '+zm.toFixed(2))}
{const g=gkCena();const q=M.sd[1].pl[9];q.x=g.x+.7;q.y=g.y;q.cd=0;q.act=null;q.tk={t:.5,o:g,sl:true,livre:1,tipo:'frente'};desliza(q,.04);ok('carrinho no goleiro com a bola: vermelho',!!(q.exp||q.rc||q.off),'exp='+q.exp+' yc='+q.yc)}
{cena([],30);M.skip=true;setPiece('livre',0,10,30);const g=M.sd[0].pl[0],p=M.go&&M.go.get(g);ok('falta na própria área: o goleiro bate',p&&Math.hypot(p[0]-(10-1.9*dir(0)),p[1]-30.4)<.5,p&&p.map(v=>v.toFixed(1)).join(','))}
console.log(falhas?'FALHAS: '+falhas:'tudo ok')}`;eval(body);
