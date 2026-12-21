// v28: falta no campo de ataque abre a mira de falta (bater direto, tocar ou lançar) para o técnico, com o tutorial de força e efeito
const fs=require('fs'),T0=fs.readFileSync(__dirname+'/comandos.cjs','utf8'),cab=T0.slice(0,T0.indexOf('// 1. corrida padrão'));
const testes=`
function faltaEm(pg,y,hum){cena([],70);HUM.on=hum;HUM.bot=false;HUM.s=0;M.skip=false;M.mira=null;const o=M.sd[0].pl[9],q=M.sd[1].pl[5];o.x=px(0,pg);o.y=y;o.act=null;q.x=o.x-dir(0)*.6;q.y=y;q.act=null;M.own=o;Object.assign(M.b,{x:o.x,y,z:0,vx:0,vy:0,vz:0});
 const r0=Math.random;Math.random=()=>.99;try{foul(q,o,false,{})}finally{Math.random=r0}for(let k=0;k<200&&!M.mira;k++){REL+=40;step(.04)}return M.mira?M.mira.k:(M.sp||M.set||'nada')}
{const L=[[.55,12],[.62,60],[.7,34],[.78,8],[.82,10]];let h=0,ia=0,lst=[];for(const[pg,y]of L){const k=faltaEm(pg,y,true);lst.push(k);if(k==='falta')h++}
 ok('técnico: falta no campo de ataque abre a mira de falta',h===L.length,lst.join(','))
 let k2=faltaEm(.3,34,true);ok('técnico: falta no próprio campo continua tiro livre (sem chute direto)',k2!=='falta',k2)
 for(const[pg,y]of L.slice(0,2)){const k=faltaEm(pg,y,false);if(k!=='falta')ia++}ok('IA: falta longe e aberta continua tiro livre',ia===2,ia+' de 2')}
{const o=M.sd[0].pl[9];faltaEm(.75,34,true);const els=[],e={querySelector:()=>els[0]||null,appendChild:d=>els.push(d)};global.document={createElement:()=>({style:{},innerHTML:''})};global.localStorage={_:0,getItem(){return this._},setItem(k,v){this._=v}};
 const mi=M.mira;mi.c=.3;tutFalta(e,mi,.6);const t1=els[0].innerHTML;ok('tutorial mostra força, efeito e como bater',/Força: <b>60%/.test(t1)&&/curva/.test(t1)&&/Como bater/.test(t1),t1.replace(/<[^>]+>/g,'').slice(0,140))
 for(let i=0;i<3;i++){const e2={querySelector:()=>null,appendChild:d=>e2.d=d};tutFalta(e2,{...mi},.6);if(i===2)ok('passo a passo some depois de 3 faltas, a leitura de força fica',!/Como bater/.test(e2.d.innerHTML)&&/Força/.test(e2.d.innerHTML))}}
console.log(falhas?falhas+' FALHA(S)':'V28G OK');process.exitCode=falhas?1:0;}\`;
eval(body);`;
eval(cab.replace(/__dirname/g,JSON.stringify(__dirname))+testes);
