// v28: bola pingando — quantos quiques e quanto tempo até rolar, depois de um lançamento
const fs=require('fs'),T0=fs.readFileSync(__dirname+'/comandos.cjs','utf8'),cab=T0.slice(0,T0.indexOf('// 1. corrida padrão'));
const testes=`
{const R0=[];for(const v of [[12,6],[8,3],[15,9]]){cena([],100);HUM.on=false;M.sd.forEach(sd=>sd.pl.forEach(q=>{q.x=sd.s?100:5;q.y=5;q.cd=99}));M.own=null;M.wait=0;Object.assign(M.b,{x:30,y:34,z:.1,vx:v[0],vy:0,vz:v[1],tv:null});M.hi=true;let q=0,ant=M.b.z,t=0,tr=null,sub=1,hq=[];
 for(let i=0;i<200;i++){physics(.02);t+=.02;const z=M.b.z;if(sub&&z<=0&&ant>0){q++;sub=0}if(M.b.vz>0)sub=1;if(z>.005&&q>0)hq[q-1]=Math.max(hq[q-1]||0,z);if(tr==null&&q>0&&z<=0&&M.b.vz===0){tr=t}ant=z}
 R0.push({lanc:v.join('/'),quiques:q,ateRolar:+(tr||0).toFixed(2),alturas:hq.map(h=>+h.toFixed(2))})}
 const mq=Math.min(...R0.map(r=>r.quiques));ok('bola pinga várias vezes antes de rolar',mq>=5,JSON.stringify(R0))}
{let n=0,dono=0,ang0=[];for(let i=0;i<200;i++){cena([],60);HUM.on=false;M.wait=0;const p=M.sd[0].pl[8],q=M.sd[1].pl[8];p.x=50;p.y=34;p.yaw=Math.PI/2;q.x=51.6;q.y=34.2;q.yaw=-Math.PI/2;p.act=q.act=null;p.cd=q.cd=0;M.own=null;Object.assign(M.b,{x:50.8,y:34.1,z:0,vx:0,vy:0,vz:0,tv:null});M.divA=null;
  dividida(p,q);for(let j=0;j<14&&M.pend;j++)step(.04);const A=M.divA;if(!A)continue;n++;if(M.own===A)dono++;else if(!M.own){const v=Math.hypot(M.b.vx,M.b.vy);if(v>1){const a=Math.atan2(M.b.vx,M.b.vy),r=Math.atan2(M.b.x-A.x,M.b.y-A.y);ang0.push(Math.abs(ang(a-r))*57.3)}}}
 ang0.sort((a,b)=>a-b);const md=ang0[ang0.length>>1]||0;ok('dividida: vencedor claro e bola sai para onde ele empurrou',n>=100&&md<45,n+' divididas, vencedor fica com a bola em '+Math.round(dono/n*100)+'%, desvio mediano da bola solta '+Math.round(md)+'° ('+ang0.length+' bolas soltas)')}
console.log(falhas?falhas+' FALHA(S)':'V28E OK');process.exitCode=falhas?1:0;}\`;
eval(body);`;
eval(cab.replace(/__dirname/g,JSON.stringify(__dirname))+testes);
