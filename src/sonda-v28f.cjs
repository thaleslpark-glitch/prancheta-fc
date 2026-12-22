// v28: defesas do goleiro — quais gestos ele usa em chutes de vários ângulos, quanto é ponte, rebote e gol
const fs=require('fs'),T0=fs.readFileSync(__dirname+'/comandos.cjs','utf8'),cab=T0.slice(0,T0.indexOf('// 1. corrida padrão')),N=+process.env.N||400;
const testes=`
{const P={},PD={},res={},reb={n:0};let n=0;for(let i=0;i<${N};i++){const o=cena([],60);HUM.on=false;M.wait=0;const D=dir(0),k=keeper(1),gx=px(0,1),d0=9+(i%7)*3,y0=34+((i*5)%9-4)*2.2;k.cd=0;k.act=null;k.x=gx-D*1.8;k.y=34+cl((y0-34)*.15,-2,2);
 o.x=gx-D*d0;o.y=y0;Object.assign(M.b,{x:o.x+D*.4,y:y0,z:0,vx:0,vy:0,vz:0,tv:null});give(o);shoot(o,'chute');const z=M.shot;if(!z)continue;n++;let ks=new Set();for(let j=0;j<80&&(M.shot||j<3);j++){step(.04);if(k.act)ks.add(k.act.k)}
 const g=[...ks].find(x=>/^gk_|dive|catch|agacha/.test(x))||'nenhum';P[g]=(P[g]||0)+1;if(z.res==='def')PD[g]=(PD[g]||0)+1;res[z.res]=(res[z.res]||0)+1;if(!M.own&&z.res==='def'&&M.b.z<3&&!M.wait)reb.n++}
 const novos=Object.keys(P).filter(x=>/^gk_/.test(x)).length,nd=Object.values(PD).reduce((a,b)=>a+b,0)||1,pon=Math.round((PD.dive||0)/nd*100);
 ok('goleiro usa vários gestos novos de defesa',novos>=6,novos+' gestos novos | '+JSON.stringify(P));ok('nas defesas, a ponte deixa de ser quase tudo',pon<=50,pon+'% das defesas são ponte | defesas '+JSON.stringify(PD)+' | resultados '+JSON.stringify(res)+' | rebotes '+reb.n)}
console.log(falhas?falhas+' FALHA(S)':'V28F OK');process.exitCode=falhas?1:0;}\`;
eval(body);`;
eval(cab.replace(/__dirname/g,JSON.stringify(__dirname))+testes);
