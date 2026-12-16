// ===== COMISSÃO TÉCNICA DURANTE A PARTIDA =====
const logNt=(sd,q)=>{sd.nts.push([q.p,q.nt??6]);q.nt=6},nota=(q,v)=>{q.nt=cl((q.nt??6)+v,2,10)};
const cobr=(s,k)=>{const d=M.sd[s];return d.me&&S.cob[k]!=null?act11(s).find(p=>p.p.id===S.cob[k]):null};
function bench(sd){return sd.t.ps.filter(p=>avail(p)&&!sd.out.includes(p.id)&&!sd.pl.some(q=>q.p===p))}
function autosub(q){const sd=M.sd[q.s],b=sd.subs<5?bench(sd).filter(p=>(p.pos==='G')===(q.slot==='G')).sort((a,c)=>eff(c,q.slot)-eff(a,q.slot))[0]:null;if(!b){if(q.p.inj&&q.slot!=='G'){q.off=true;say(`${q.p.n} não tem condições e o ${sd.t.n} fica com um a menos.`)}return}logNt(sd,q);sd.out.push(q.p.id);say(`Troca no ${sd.t.n}: sai ${q.p.n}, entra ${b.n}.`);q.p=b;q.yc=0;sd.subs++}
function hurt(q){if(q.p.inj||q.slot==='G'||q.off)return;const sd=M.sd[q.s];if(R()>(sd.me&&S.tre==='fis'?.03:.055))return;q.p.inj=1+(R()*R()*8|0)+1;say(`🚑 ${q.p.n} se machuca e precisa sair.`);if(sd.me&&!M.skip&&$('#sb')&&sd.subs<5&&bench(sd).length)subDlg(q);else autosub(q)}
// técnico adversário: cansaço e placar
function coach(dt){M.ct=(M.ct||0)-dt;if(M.ct>0)return;M.ct=12;const m=mn();for(const sd of M.sd){const d=M.sc[sd.s]-M.sc[1-sd.s];if(sd.me&&!M.skip&&!M.auto)continue;if(!sd.me){sd.tac=m>60?(d<0?1:d>0?-1:0):0;if(m>75&&d<0)sd.press=2}if(m>=58&&sd.subs<(m>75?5:3)){const q=sd.pl.filter(p=>!p.off&&p.slot!=='G').sort((a,b)=>a.p.e-b.p.e)[0];if(q&&q.p.e<78)autosub(q)}}}
function talk(){const sd=M.sd.find(x=>x.me),d=M.sc[sd.s]-M.sc[1-sd.s];if(M.skip||!$('#sb'))return;const was=M.pause;M.pause=true;const f=(v,e,t)=>()=>{if(!M)return;sd.pl.forEach(q=>{q.p.mo=cl(q.p.mo+v+R()*2-1,10,100);q.p.e=Math.min(100,q.p.e+e)});say(t);if(M){M.pause=was;hud()}};
 ask('Intervalo',`Placar: ${M.sc.join(' x ')}. O que você diz ao time no vestiário?`,[['Incentivar',f(d<0?6:3,0,'O técnico incentiva o grupo no vestiário.')],['Acalmar e descansar',f(1,5,'O técnico pede calma e poupa as pernas do time.')],['Cobrar mais',f(d<0?(R()<.6?9:-5):-4,0,'O técnico cobra mais entrega do time.')]],f(0,0,'O time volta sem mudanças.'))}
function tatDlg(){const sd=M.sd.find(x=>x.me),was=M.pause;M.pause=true;const z=()=>{if(!M)return;Object.assign(sd,{sty:S.sty,press:S.press,hard:S.hard});funcoes(sd);say('O técnico muda as instruções do time.');M.pause=was;hud()};ask('Instruções ao time',`<div class="form">${tatSel()}</div>`,[['Aplicar',z]],z);bindSel($('#dlg'))}

// ===== FIM DA RODADA =====
function poi(l){let k=0,p=1;const e=Math.exp(-l);do{k++;p*=R()}while(p>e);return k-1}
function reg(a,b,x,y){[[a,x,y],[b,y,x]].forEach(([t,g,c])=>{const s=t.st;s.j++;s.gp+=g;s.gc+=c;const r=g>c?'V':g===c?'E':'D';t.fm=[...(t.fm||[]),r].slice(-5);if(g>c)s.v++,s.p+=3;else if(g===c)s.e++,s.p++;else s.d++})}
function quick(a,b){const A=S.teams[a],B=S.teams[b],d=force(A,auto(A,'4-3-3'))-force(B,auto(B,'4-3-3'));return[poi(cl(1.45+d*.07,.3,4)),poi(cl(1.1-d*.07,.25,4))]}
// resolve uma fase da copa; o placar do jogo do usuário vem pronto
function cupRound(mine,oth){const c=S.cup,out=[],w=[];c.tie.forEach(x=>{const me=mine&&x[0]===mine[0],o=oth&&oth.find(z=>z.a===x[0]),s=me?mine.slice(2):o?[0,1].map(k=>o.g.filter(g=>g.s===k).length):quick(x[0],x[1]);let v=s[0]>s[1]?0:1,pk=0;if(s[0]===s[1]){pk=1;v=R()<.5+(force(S.teams[x[0]],auto(S.teams[x[0]],'4-3-3'))-force(S.teams[x[1]],auto(S.teams[x[1]],'4-3-3')))*.01?0:1}
  if(pk&&v===0)out.push([x[1],x[0],s[1],s[0],1]);else out.push([x[0],x[1],s[0],s[1],pk]);w.push(x[v])});
 const was=c.tie.some(x=>x.includes(S.my)),ph=c.ph;c.log.push(out);c.ph++;if(c.ph<4)c.tie=pairs(w);else{c.tie=[];c.champ=w[0];news(`${S.teams[w[0]].n} é campeão da Copa Prancheta!`)}
 if(was){const ok=w.includes(S.my);if(ok){S.cash+=CUPP[ph];S.conf=cl(S.conf+6,0,100);S.torc=cl(S.torc+5,0,100)}news(ok?(ph===3?'Título da Copa! ':'Vaga garantida na Copa. ')+'Prêmio de '+money(CUPP[ph])+'.':'O time foi eliminado da Copa Prancheta.');return{ok,pk:out.find(x=>x[0]===S.my||x[1]===S.my)[4],ph}}}
const alvo=()=>{const me=S.teams[S.my],F=t=>force(t,auto(t,'4-3-3')),m=F(me);return liga().filter(t=>F(t)>m).length}; // posição esperada pela força
function finish(){const cup=M.cup,me=S.teams[S.my],sd=M.sd.find(s=>s.me),s=sd.s,d=M.sc[s]-M.sc[1-s],op=S.teams[M.f[1-s]],played=new Set();
 M.sd.forEach(x=>{x.pl.forEach(q=>logNt(x,q));x.nts.forEach(([p,n])=>{played.add(p.id);p.nj++;p.ns+=n;p.mo=cl(p.mo+(M.sc[x.s]-M.sc[1-x.s]>0?4:M.sc[x.s]===M.sc[1-x.s]?0:-4)+(n-6)*1.5,10,100)})});
 S.teams.forEach(t=>t.ps.forEach(p=>{if(p.s)p.s--;if(p.inj&&!played.has(p.id))p.inj--}));M.sd.forEach(x=>x.pl.forEach(q=>{if(q.off&&q.yc)q.p.s=1;q.p.mo??=70}));
 const exp=force(me,auto(me,S.form))-force(op,auto(op,'4-3-3'))+(s?-1.5:1.5);
 const pb=s===0?publico(op,cup):0,x={rd:S.rd+1+(cup?' (copa)':''),bil:pb*S.tk/1e6,tv:cup?.4:me.dv?.35:.5+S.cap*.017,pat:cup?0:PAT_OF[S.pat].fix+(d>0?PAT_OF[S.pat].vit:0),bon:d>0?.5:0,sal:cup?0:-folha(),man:cup?0:-(S.cap*.004+S.bl*.06),emp:!cup&&S.emp?-2.4:0};
 const all=M.sd.flatMap(z=>z.nts.map(n=>[...n,z.t])).sort((a,b)=>b[1]-a[1]);S.rel={t:`${M.sd[0].t.n} ${M.sc.join(' x ')} ${M.sd[1].t.n}`,cr:`${all[0][0].n} (${all[0][2].n}), nota ${all[0][1].toFixed(1)}`,pb:s===0?pb.toLocaleString('pt-BR'):'jogo fora de casa',rd:s===0?money(x.bil):'',nt:sd.nts.map(([p,n])=>[p.n,n]).sort((a,b)=>b[1]-a[1]),ev:M.ev.filter(e=>/GOL|🟥|PÊNALTI|🚑|NA TRAVE/.test(e[1])).reverse(),sh:(M.shots||[]).map(z=>[z[0]===s?1:0,...z.slice(1)]),sx:[s,1-s].map(k=>{const z=M.sd[k],q=z.st;return{g:M.sc[k],pos:Math.round(z.pos/(M.sd[0].pos+M.sd[1].pos||1)*100),sh:z.sh,xg:+(z.xg||0).toFixed(1),pc:Math.round((q.pok||0)/(q.pas||1)*100),des:q.des||0,esc:q.esc||0,imp:q.imp||0,fal:q.fal||0}})};
 const oth=M.oth;for(const o of oth){const t=[S.teams[o.a],S.teams[o.b]];o.lu.forEach((l,i)=>l.forEach(id=>{const p=P(t[i],id);if(!p)return;p.e=Math.max(40,p.e-25);played.add(id);if(R()<.008)p.inj=2+(R()*5|0);const g=[0,1].map(k=>o.g.filter(z=>z.s===k).length);p.mo=cl((p.mo??70)+(g[i]>g[1-i]?3:g[i]<g[1-i]?-3:0),30,100)}));if(!cup)o.g.forEach(g=>{P(t[g.s],g.id).g++})}
 let cr=null;if(cup)cr=cupRound([...M.f,...M.sc],oth);else{reg(S.teams[M.f[0]],S.teams[M.f[1]],...M.sc);S.last=[[...M.f,...M.sc]];for(const o of oth){const g=[0,1].map(k=>o.g.filter(z=>z.s===k).length);reg(S.teams[o.a],S.teams[o.b],...g);S.last.push([o.a,o.b,...g])}resD()[S.rd]=S.last;simDiv(1-dv(),S.rd)}
 S.teams.forEach(t=>t.ps.forEach(p=>p.e=Math.min(100,p.e+(played.has(p.id)?22:45)+(t===me&&S.tre==='fis'?8:0)-(t===me&&S.tre==='vel'?4:0))));
 S.cash+=['bil','tv','pat','bon','sal','man','emp'].reduce((a,k)=>a+x[k],0);x.cx=S.cash;S.ext.push(x);if(x.emp)S.emp--;
 S.conf=cl(S.conf+(d>0?4+(exp<0?3:0):d===0?(exp<-1?2:-1):(exp<-3?-3:-6))-(S.cash<0?4:0)+(cup||S.rd<5?0:cl((alvo()-rank().indexOf(me))*.35,-3,1)),0,100);S.torc=cl(S.torc+(d>0?4:d<0?-4:0)-(S.tk>90?2:0),5,100);
 if(!cup){ // semana: treino, obras, base, propostas
  for(const k of AK)S.tb[k]=(S.tb[k]||0)*.85;const up=(k,v)=>S.tb[k]=Math.min(5,S.tb[k]+v),T=S.tre;if(T==='equi')AK.forEach(k=>up(k,.25));if(T==='fin'){up('fin',1.4);up('cab',1)}if(T==='pas'){up('pas',1.4);up('dri',1)}if(T==='des')up('des',1.6);if(T==='vel')up('vel',1.5);if(T==='moral')me.ps.forEach(p=>p.mo=cl(p.mo+6,0,90));
  if(S.obra&&--S.obra===0){S.cap+=5;news('Ampliação pronta: o estádio agora tem '+S.cap+' mil lugares.')}
  me.ps.forEach(p=>{if(p.pot&&p.r<p.pot&&R()<(played.has(p.id)?.3:.12))p.r++});if(S.rd%8===7){S.bas=[...S.bas,youth(),youth()].slice(-6);news('Dois garotos da base estão prontos para avaliação.')}
  S.lei=null;if(S.rd%4===2)novoLeilao();S.ofs=S.ofs.filter(()=>R()<.6);if(R()<.28){const p=pick(me.ps);if(!S.ofs.some(o=>o.id===p.id)){const t=pick(S.teams.filter(z=>z!==me)),v=price(p)*(.8+R()*.6);S.ofs.push({id:p.id,t:t.i,v});news(`O ${t.n} fez proposta de ${money(v)} por ${p.n}.`)}}
  news(`${S.rel.t}. ${d>0?'Vitória comemorada pela torcida.':d<0?'A derrota irrita a torcida.':'Empate divide opiniões.'}`);S.rd++}
 if(S.conf<=0){S.dem=true;news(`Você foi demitido do ${me.n}.`)}
 const champ=S.rd===38&&!cup&&rank()[0]===me;M=null;tab='rel';rv=null;fixLu();save();home();if(!simu&&!S.dem){if(cr&&(cr.pk||cr.ph===3||!cr.ok))msg('Copa Prancheta',(cr.pk?'Decisão nos pênaltis. ':'')+(cr.ok?(cr.ph===3?'Seu time é CAMPEÃO DA COPA!':'Seu time avançou.'):'Seu time foi eliminado.'));else if(champ)msg('Fim do campeonato',`O ${me.n} é CAMPEÃO da ${SN[me.dv]} de ${S.ano}!`)}}
start();
