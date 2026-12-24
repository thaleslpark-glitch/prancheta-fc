// ===== CELULAR: PWA + controle de toque (gerado pela Frente Apps de celular) =====
// No celular, quando você aperta "🎮 Jogar", aparece um analógico à esquerda e os botões à direita.
// Eles só imitam o teclado (setas, X, S, A, D, Z, C, W, Q), então a jogabilidade é a mesma do PC.
(()=>{
 if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
 const toque=()=>matchMedia('(pointer:coarse)').matches||/[?&]toque=1/.test(location.search);
 const css=`#tq{position:fixed;inset:auto 0 0 0;height:46vh;z-index:50;pointer-events:none;display:none;user-select:none;-webkit-user-select:none;touch-action:none}
#tq.on{display:block}#tq *{pointer-events:auto;touch-action:none}
#tqa{position:absolute;left:max(14px,env(safe-area-inset-left));bottom:max(14px,env(safe-area-inset-bottom));width:150px;height:150px;border-radius:50%;background:#ffffff22;border:2px solid #ffffff66}
#tqb{position:absolute;left:50%;top:50%;width:62px;height:62px;margin:-31px;border-radius:50%;background:#ffffffaa;transition:transform .05s}
#tqd{position:absolute;right:max(10px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(3,64px);gap:8px}
#tqd button{width:64px;height:64px;border-radius:50%;border:2px solid #fff8;background:#0c1626cc;color:#fff;font:bold 15px Tahoma;box-shadow:none;padding:0;line-height:1.05}
#tqd button small{display:block;font:10px Tahoma;opacity:.8}#tqd button.ap{background:#f2c230;color:#111}
#tqx{position:absolute;left:calc(max(14px,env(safe-area-inset-left)) + 160px);bottom:max(14px,env(safe-area-inset-bottom));width:34px;height:34px;border-radius:50%;border:1px solid #fff8;background:#0008;color:#fff;font:14px Tahoma;padding:0;box-shadow:none}
#tqf{position:absolute;left:calc(max(14px,env(safe-area-inset-left)) + 160px);bottom:calc(max(14px,env(safe-area-inset-bottom)) + 44px);width:44px;height:44px;border-radius:50%;border:1px solid #fff8;background:#0008;color:#fff;font:20px Tahoma;padding:0;box-shadow:none}
#stage:fullscreen>#cv{width:min(100vw,175vh)}
#stage.cel #cto{left:50%;right:auto;top:44px;bottom:auto;transform:translateX(-50%);max-width:min(330px,60%)}#stage.cel #mira{left:50%;bottom:auto;top:44px;transform:translateX(-50%)}#stage.cel #ovp{left:50%;bottom:auto;top:10px;transform:translateX(-50%)}`;
 const B=[['KeyZ','Z','drible'],['KeyW','W','enfia'],['KeyQ','Q','troca'],['KeyC','C','vaca'],['KeyA','A','lança'],['KeyD','D','chute'],['KeyX','X','corre'],['KeyS','S','passe'],['Space','II','pausa']];
 const ev=(t,code)=>document.dispatchEvent(new KeyboardEvent(t,{code,key:code,bubbles:true,cancelable:true}));
 const preso=new Set(),baixa=c=>{if(!preso.has(c)){preso.add(c);ev('keydown',c)}},solta=c=>{if(preso.has(c)){preso.delete(c);ev('keyup',c)}};
 const SET={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
 // analógico: zona morta 0.3; diagonais a partir de ~22° do eixo
 function direcao(dx,dy){const r=Math.hypot(dx,dy),q=new Set();if(r<.3)return q;const ux=dx/r,uy=dy/r;
  if(ux>.38)q.add('ArrowRight');if(ux<-.38)q.add('ArrowLeft');if(uy<-.38)q.add('ArrowUp');if(uy>.38)q.add('ArrowDown');return q}
 function estilo(){if(document.getElementById('tqcss'))return;const s=document.createElement('style');s.id='tqcss';s.textContent=css;document.head.appendChild(s)}
 if(toque())estilo();
 function monta(){if(document.getElementById('tq'))return;estilo();
  const d=document.createElement('div');d.id='tq';d.innerHTML='<div id="tqa"><div id="tqb"></div></div><div id="tqd">'+B.map(([c,l,n])=>`<button data-c="${c}">${l}<small>${n}</small></button>`).join('')+'</div><button id="tqx" title="Esconder controles">✕</button>'+(document.fullscreenEnabled?'<button id="tqf" title="Campo em tela cheia">⛶</button>':'');
  d.addEventListener('click',e=>e.stopPropagation()); // dentro do campo, o toque num botão não pode contar como toque no campo (que pula replay)
  casa().appendChild(d);const a=d.querySelector('#tqa'),bo=d.querySelector('#tqb');let id=null;
  const mexe=e=>{const r=a.getBoundingClientRect(),R=r.width/2;let dx=(e.clientX-r.left-R)/R,dy=(e.clientY-r.top-R)/R;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}
   bo.style.transform=`translate(${dx*44}px,${dy*44}px)`;const q=direcao(dx,dy);for(const k in SET)q.has(k)?baixa(k):solta(k)};
  const fim=()=>{id=null;bo.style.transform='';for(const k in SET)solta(k)};
  a.addEventListener('pointerdown',e=>{id=e.pointerId;a.setPointerCapture(id);mexe(e);e.preventDefault()});
  a.addEventListener('pointermove',e=>{if(e.pointerId===id)mexe(e)});a.addEventListener('pointerup',fim);a.addEventListener('pointercancel',fim);
  d.querySelectorAll('#tqd button').forEach(b=>{const c=b.dataset.c,on=e=>{e.preventDefault();b.classList.add('ap');baixa(c);navigator.vibrate?.(12)},off=()=>{b.classList.remove('ap');solta(c)};
   b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('pointerleave',off);b.addEventListener('contextmenu',e=>e.preventDefault())});
  d.querySelector('#tqx').onclick=()=>{CEL.oculto=true;atualiza()};
  const f=d.querySelector('#tqf');if(f)f.onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.getElementById('stage')?.requestFullscreen?.()?.catch?.(()=>{})}}
 // Em tela cheia o navegador só desenha o que está DENTRO do campo: os controles mudam de lugar junto.
 // Quem estava com o dedo num botão perde o toque na mudança, então solta tudo antes.
 function casa(){const s=document.getElementById('stage'),f=document.fullscreenElement;return s&&f===s?s:document.body}
 document.addEventListener('fullscreenchange',()=>{const d=document.getElementById('tq');if(d&&d.parentNode!==casa()){[...preso].forEach(solta);d.remove()}atualiza();
  if(!document.fullscreenElement&&ativo())requestAnimationFrame(()=>document.getElementById('stage')?.scrollIntoView({block:'start'}))}); // ao sair, a página volta para o topo: traz o campo de volta
 const CEL=window.CEL_TOQUE={oculto:false,direcao};
 function ativo(){try{return toque()&&!CEL.oculto&&typeof HUM!=='undefined'&&HUM.on&&typeof M!=='undefined'&&M&&!M.done&&!document.getElementById('dlg')?.open}catch(e){return false}}
 let antes=false;function atualiza(){try{if(!HUM.on)CEL.oculto=false}catch(e){}const v=ativo();if(v)monta();const d=document.getElementById('tq');if(d)d.classList.toggle('on',v);document.getElementById('stage')?.classList.toggle('cel',v);
  if(antes&&!v){[...preso].forEach(solta)}if(!antes&&v&&!document.fullscreenElement)document.getElementById('stage')?.scrollIntoView({block:'start',behavior:'smooth'});antes=v}
 // Tela acesa durante a partida (Wake Lock): assistindo ou jogando, o celular não apaga a tela; no menu volta ao normal.
 let trava=null,pedindo=false,espera=0;function tela(){let jogo=false;try{jogo=typeof M!=='undefined'&&!!M&&!M.done}catch(e){}
  if(jogo&&!document.hidden&&!trava&&!pedindo&&navigator.wakeLock&&Date.now()>espera){pedindo=true;navigator.wakeLock.request('screen').then(t=>{trava=t;t.addEventListener('release',()=>{if(trava===t)trava=null})}).catch(()=>{espera=Date.now()+15000}).finally(()=>{pedindo=false})}
  else if(!jogo&&trava){const t=trava;trava=null;t.release().catch(()=>{})}}
 CEL.tela=()=>!!trava;
 setInterval(()=>{atualiza();tela()},250);document.addEventListener('visibilitychange',()=>{if(document.hidden)[...preso].forEach(solta)});
 // Atalhos do ícone (toque longo no app instalado): ?atalho=continuar | jogar | nova. O antigo ?origem=atalho vale como continuar.
 const q=new URLSearchParams(location.search),at=q.get('atalho')||(q.get('origem')==='atalho'?'continuar':'');
 if(at){q.delete('atalho');if(q.get('origem')==='atalho')q.delete('origem');try{history.replaceState(null,'',location.pathname+(q.size?'?'+q:'')+location.hash)}catch(e){}
  CEL.atalho=at;let n=0;const passo=()=>{const c=document.getElementById('abC'),nv=document.getElementById('abN');
   if(at==='nova'&&nv){nv.click();CEL.atalhoFeito='nova';return}
   if((at==='continuar'||at==='jogar')&&c){c.click();if(at==='continuar'){CEL.atalhoFeito='continuar';return}}
   if(at==='jogar'){const p=document.getElementById('play');if(p&&!c){p.click();CEL.atalhoFeito='jogar';return}}
   if((at==='continuar'||at==='jogar')&&nv&&!c){CEL.atalhoFeito='sem-campanha';return} // sem campanha salva: fica na abertura
   if(++n<40)setTimeout(passo,150)};
  setTimeout(passo,0)}
})();
