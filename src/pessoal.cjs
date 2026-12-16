// Gera a SUA cópia do jogo com os arquivos da pasta pacote/ (uso pessoal; não publique).
// pacote/escudos/flamengo.png  e  pacote/hinos/flamengo.mp3  ->  prancheta-pessoal.html
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),le=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const CULT=new Function(le('cultura.js').match(/const CULT=\[[\s\S]*?\n?\];\n/)[0]+'return CULT')(),APE=new Function('return '+le('escudo.js').match(/APE=(\{.*?\});/)[1])();
const nrm=x=>x.normalize('NFD').replace(/[^a-z0-9]/gi,'').toLowerCase(),acha=nome=>{const a=nrm(nome.replace(/\.[^.]*$/,''));let m=-1,k=0;CULT.forEach((c,i)=>{for(const q of[nrm(c[0]),...(APE[c[0]]||[])])if(q.length>k&&a.includes(q)){k=q.length;m=i}});return m};
const MIME={'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml'},AUD=['.mp3','.ogg','.m4a','.wav'],P={esc:{},hino:{}},ruim=[];
const pasta=(d,f)=>{const p=path.join(R,'pacote',d);fs.mkdirSync(p,{recursive:true});fs.readdirSync(p).sort().forEach(n=>{const i=acha(n),e=path.extname(n).toLowerCase();if(i<0||!f(i,e,path.join(p,n),n))ruim.push(d+'/'+n)})};
pasta('escudos',(i,e,p)=>{if(!MIME[e])return false;P.esc[i]='data:'+MIME[e]+';base64,'+fs.readFileSync(p).toString('base64');return true});
pasta('hinos',(i,e,p,n)=>{if(e==='.mid'||e==='.midi'){P.hino[i]='data:audio/midi;base64,'+fs.readFileSync(p).toString('base64');return true}if(!AUD.includes(e))return false;P.hino[i]='pacote/hinos/'+encodeURIComponent(n);return true});
const base=['index.html','prancheta-fc.html'].map(f=>path.join(R,f)).find(f=>fs.existsSync(f));let h=fs.readFileSync(base,'utf8');h=h.replace('<script>',()=>'<script>window.PACOTE='+JSON.stringify(P).replace(/</g,'\\u003c')+'</script>\n<script>');fs.writeFileSync(path.join(R,'prancheta-pessoal.html'),h);
const falta=o=>CULT.filter((c,i)=>!o[i]).map(c=>c[0]);console.log('Escudos: '+Object.keys(P.esc).length+' de 40. Hinos: '+Object.keys(P.hino).length+' de 40.');if(falta(P.esc).length)console.log('Sem escudo: '+falta(P.esc).join(', '));if(ruim.length)console.log('Não reconhecidos: '+ruim.join(', '));console.log('Pronto: prancheta-pessoal.html');
