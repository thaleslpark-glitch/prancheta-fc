# soma os RES das sondas v28 de uma pasta e mostra a tabela de eventos e métricas
import json,sys,glob,re
pasta=sys.argv[1];M={};V={};S={};ES={}
for f in glob.glob(pasta+'/*.txt'):
    for l in open(f,encoding='utf-8',errors='replace'):
        if l.startswith('RES '):
            r=json.loads(l[4:])
            for st,e in r.get('EST',{}).items():
                for a,b in e.items():ES.setdefault(st,{})[a]=ES.setdefault(st,{}).get(a,0)+b
            for d,k in((M,'m'),(V,'vis'),(S,'stt')):
                for a,b in r[k].items():d[a]=d.get(a,0)+b
src=' '.join(open(x,encoding='utf-8').read() for x in glob.glob('*.js'))
nomes=set(re.findall(r"lance\('([^']+)'",src))|{'Matada no peito','Domínio de calcanhar','Domínio na coxa'}
nomes|=set(re.findall(r"novo1\('([^']+)'",src))
p=M.get('min',4)/4 or 1
print('PARTIDAS',p,'| trocas de posse/partida %.1f | posses < 0,6 s: %d%% | bola louca/partida %.1f | viradas bruscas/jogador-min %.3f | calcanhar %d, para ninguém %d'%(M['trocas']/p,round(100*M['curtas']/max(1,M['trocas'])),M['loucas']/p,M['viradas']/max(1e-9,M['jm']),M['calc'],M['calcNada']))
if M.get('pos'):
    print('JOGO posses/partida %.1f | passes/posse %.2f | posses com 3+ passes %d%% | 5+ %d%% | recupera no ataque %d%% | contra-ataques com chute/partida %.2f | chutes/partida %.1f | de fora da área %d%%'%(M['pos']/p,M['passes']/M['pos'],100*M['seq3']/M['pos'],100*M['seq5']/M['pos'],100*M['recAlta']/M['pos'],M['contra']/p,M['chutes']/p,100*M['chuteFora']/max(1,M['chutes'])))
for st,e in sorted(ES.items()):
    j=e.get('jogos',1);print('ESTILO %-7s jogos %3d | posses abertas %.1f | cruzamentos %.1f | chutes %.1f | passes certos %d%% | tabelas %.1f | gols %.2f'%(st,j,e.get('zona',0)/j,e.get('cruz',0)/j,e.get('chute',0)/j,100*e.get('pok',0)/max(1,e.get('pas',0)),e.get('tab',0)/j,e.get('gols',0)/j))
print('ESTAT',{k:S[k] for k in sorted(S)})
zero=sorted(n for n in nomes if not any(k.startswith(n.strip()) for k in V))
print('LANCES',', '.join('%s %d'%(k,v) for k,v in sorted(V.items(),key=lambda x:-x[1])))
print('NUNCA APARECERAM',', '.join(zero))
