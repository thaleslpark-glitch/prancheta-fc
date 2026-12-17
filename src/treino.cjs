// treina o jogador robô: ele joga pelo time 0 apertando os botões do técnico contra a IA do jogo
// sorteio controlado: candidato e campeão jogam as mesmas partidas; validação final em partidas nunca vistas
// uso: node src/treino.cjs [geracoes=10] [partidas de treino=16]
const fs=require('fs');const js=fs.readFileSync(__dirname+'/../prancheta-fc.html','utf8').split('<script>').pop().split('</script>')[0];
let semente=1;const rnd=()=>{semente|=0;semente=semente+0x6D2B79F5|0;let t=Math.imul(semente^semente>>>15,1|semente);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};Math.random=rnd;
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='querySelectorAll'?()=>[]:k==='length'?0:el(),set:()=>true,apply:()=>el()});
global.document={querySelector:s=>s==='#app'?el():null,querySelectorAll:()=>[],addEventListener(){},createElement:()=>el()};global.window={};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.navigator={};
const GER=+(process.argv[2]||10),K=+(process.argv[3]||16),ARQ=__dirname+'/ia-treinada.json',sem=v=>{semente=v*7919+13};
const body=js.replace(/\nstart\(\);\s*$/,'')+`
;home=()=>{};killG3=()=>{};mute=true;novo(6);
Object.defineProperty(globalThis,'performance',{value:{now:()=>M?M.t*1000:0},configurable:true});
function joga(th,n){sem(n);HUM.perfil={};HUM.ultDr=null;gpAnt=[];const f=fxD()[n%38].find(x=>x.includes(S.my));M={f,cup:0,skip:true,rain:0,sd:[],half:1,t:0,sc:[0,0],b:{x:52.5,y:34,z:0,vx:0,vy:0,vz:0},own:null,tgt:null,wait:1,think:.5,spd:1,fx:[],ev:[],trail:[]};M.sd=f.map((t,s)=>mkSide(t,s));
 HUM.on=true;HUM.s=0;HUM.p=null;HUM.fila=[];HUM.tq=0;HUM.bot=robo(th);kick(0);let k=0;while(!M.done&&k++<60000)step(.04);for(const s of M.sd)s.t.ps.forEach(p=>{p.e=100;p.inj=p.s=0});
 const r={gp:M.sc[0],gc:M.sc[1],ch:M.sd[0].sh};HUM.on=false;return r}
function avalia(th,ini,n){let gp=0,gc=0,ch=0;for(let i=0;i<n;i++){const r=joga(th,ini+i);gp+=r.gp;gc+=r.gc;ch+=r.ch}return{nota:+((gp-gc)/n+ch/n*.02).toFixed(3),gp:+(gp/n).toFixed(2),gc:+(gc/n).toFixed(2),ch:+(ch/n).toFixed(1)}}
const LIM=[[8,35],[1,5],[0,.9],[0,1],[1,3.5],[0,.8],[0,.5]];
let melhor=TH_ORIG.slice(),nm=avalia(melhor,0,K);console.log('original no treino',nm);
for(let g=1;g<=GER;g++){for(let c=0;c<5;c++){const t=melhor.map((v,i)=>{const[a,b]=LIM[i];return Math.min(b,Math.max(a,v+(Math.random()-.5)*(b-a)*.25))});const r=avalia(t,0,K);
  if(r.nota>nm.nota){melhor=t;nm=r;console.log('  geração',g,'melhorou',t.map(v=>+v.toFixed(2)),r)}}console.log('geração',g,'nota',nm.nota)}
const vo=avalia(TH_ORIG,5000,24),vt=avalia(melhor,5000,24);console.log('VALIDAÇÃO (24 partidas novas) original',vo,'treinado',vt);
const fica=vt.nota>vo.nota+.05;require('fs').writeFileSync(ARQ,JSON.stringify({th:fica?melhor:TH_ORIG,treino:nm,validacao:{original:vo,treinado:vt},aceito:fica,quando:new Date().toISOString()},null,1));console.log(fica?'treinado aceito':'treinado recusado: mantém o original','salvo');`;
new Function('require','K','GER','ARQ','sem',body)(require,K,GER,ARQ,sem);
