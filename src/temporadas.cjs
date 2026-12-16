// joga temporadas inteiras sem tela: node temporadas.cjs [anos] [repetições] [nível 0-2]
const fs=require('fs');const js=fs.readFileSync(__dirname+'/../prancheta-fc.html','utf8').split('<script>').pop().split('</script>')[0];
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='querySelectorAll'?()=>[]:k==='length'?0:el(),set:()=>true,apply:()=>el()});
global.document={querySelector:()=>el(),querySelectorAll:()=>[],addEventListener(){},createElement:()=>el()};global.window={};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.requestAnimationFrame=()=>0;global.cancelAnimationFrame=()=>0;
const ANOS=+process.argv[2]||1,REP=+process.argv[3]||3,NIV=process.argv[4]?[+process.argv[4]]:[0,1,2];
new Function('ANOS','REP','NIV',js.replace(/\nstart\(\);\s*$/,'')+`
;draw=()=>{};hud=()=>{};gfx='2d';simu=true;mute=true;home=()=>{M=null;if(isCup()&&!myTie()&&!S.dem)cupRound(null);fixLu()};
for(const d of NIV)for(const c of [0,12,9,18,20,39]){const r=[];for(let k=0;k<REP;k++){difS=d;novo(c);for(let a=0;a<ANOS;a++){let g;while((g=nextGame())){if(S.dem){r.push('DEM r'+S.rd);break}fixLu();nextCup=g.cup;match(g.f);M.skip=true;let n=0;while(!M.done){step(.04);if(++n>60000)throw 'travou'}finish()}
 if(S.dem)break;if(liga(0).length!==20||liga(1).length!==20||S.teams.some(t=>t.st.j!==38||t.ps.length<11))throw 'tabela '+S.teams.filter(t=>t.st.j!==38).map(t=>t.n+t.st.j);
 r.push(SN[dv()][6]+posOf(S.teams[S.my])+'/cx'+Math.round(S.cash)+'/cf'+Math.round(S.conf));if(a<ANOS-1)newSeason()}}console.log(DIF[d].padEnd(8),DB[c][0].padEnd(14),r.join('  '))}`)(ANOS,REP,NIV);
