// v29: domínio de bola, interceptação, carrinho e tecla C, com o relógio da simulação. node sonda-v29.cjs [arquivo.html]
const fs=require('fs'),T=fs.readFileSync(__dirname+'/comandos.cjs','utf8'),cab=T.slice(0,T.indexOf('// 1. corrida padrão'));
eval(cab.replace(/__dirname/g,JSON.stringify(__dirname))+`
const bola=(x,y,vx,vy,s,z)=>{M.own=null;Object.assign(M.b,{x,y,z:z||0,vx,vy,vz:0,sw:0,tv:null});M.lastS=M.lastT=s;M.tgt=null;M.ult=null;M.ft=.1;M.fd=1.5;M.hi=false;M.offs=false;M.tried=new Set()};
{let f=[];let n=0;for(const v of[6,12,18,24])for(const off of[0,.25,-.5])for(const s of[0,1])for(const z of[0,.5]){const p=cena([],40);HUM.on=false;HUM.p=null;const q=M.sd[s].pl[7];M.sd[0].pl[9].x=5;M.sd[0].pl[9].y=60;q.x=40;q.y=34;q.cd=0;q.act=null;q.vx=q.vy=0;q.yaw=-1.57;bola(35,34+off,v,0,0,z);let pegou=0;for(let t=0;t<1.2;t+=.04){REL+=40;step(.04);if(M.own===q||M.pend&&M.pend.o===q){pegou=1;break}}n++;if(!pegou)f.push(v+'m/s '+off+'m time'+s+' z'+z)}
 ok('bola perto sempre é dominada (companheiro e rival)',!f.length,(n-f.length)+' de '+n+(f.length?': '+f.join(', '):''))}
{let c=0,n=20;for(let i=0;i<n;i++){const p=cena([],40);M.sd[1].pl.forEach(q=>q.cd=99);bola(52,34+(i%5-2)*.4,-9,0,1);p.x=40;p.y=34;p.yaw=1.57;HUM.dx=1;tecla('ArrowRight',1);anda(.2);tecla('KeyA',1);anda(.08);tecla('KeyA',0);let k=0;for(;k<30&&M.own!==p;k++)anda(.04);tecla('ArrowRight',0);if(M.own===p)c++}
 ok('carrinho corta o passe do rival e fica com a bola',c>=18,c+' de '+n)}
{let c=0,fal=0,n=30;for(let i=0;i<n;i++){const p=cena([],40),q=M.sd[1].pl[2];q.x=43;q.y=34;q.cd=0;q.yaw=-1.57;Object.assign(M.b,{x:42.5,y:34,z:0,vx:0,vy:0,tv:null});give(q);q.act=null;M.think=9;p.x=39.6;p.y=34;p.yaw=1.57;p.act=null;p.cd=0;tecla('ArrowRight',1);anda(.08);tecla('KeyA',1);anda(.08);tecla('KeyA',0);const v0=M.vis?.['Carrinho certeiro']||0;anda(.7);tecla('ArrowRight',0);if(M.wait>0)fal++;else if((M.vis?.['Carrinho certeiro']||0)>v0||M.own===p){if(M.own===p)c++;else c-=100}}
 ok('carrinho que acerta deixa a bola com quem deu',c>=20,c+' certos, '+fal+' faltas em '+n)}
{let c=0,perde=0,n=40;for(let i=0;i<n;i++){const p=cena([],40),q=M.sd[1].pl[2];q.x=41.6;q.y=34;q.cd=0;q.yaw=-1.57;Object.assign(M.b,{x:41.1,y:34,z:0,vx:0,vy:0,tv:null});give(q);q.act=null;M.think=9;p.x=40;p.y=34;p.yaw=1.57;p.act=null;p.cd=0;const d0=M.sd[0].st.des||0;tecla('KeyC',1);anda(.08);tecla('KeyC',0);anda(.7);if((M.sd[0].st.des||0)>d0){c++;if(M.own!==p)perde++}}
 ok('C sem a bola rouba, e quem roubou fica com ela',c>=n*.4&&!perde,c+' roubos em '+n+', '+perde+' sem ficar com a bola')}
{ok('sem dança depois do drible',typeof zoa==='undefined')}
console.log(falhas?falhas+' falha(s)':'TUDO OK');process.exitCode=falhas?1:0}\`;eval(body);`);
