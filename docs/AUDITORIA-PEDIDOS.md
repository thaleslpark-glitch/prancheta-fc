# Auditoria dos pedidos do Thales — Prancheta FC (18/12/2026)
Fonte: mensagens dele nas transcrições locais (15/12 a 17/12) + git log (v1 b248583 → v21 7ccd1df). Pedidos de outros jogos foram ignorados.

| # | Data | Pedido (resumo fiel) | Status | Evidência |
|---|---|---|---|---|
| 1 | 15/12 | Goleiro "cata todas"; bonecos não parecem jogadores; interface parecida com Brasfoot (Windows 98) | ✅ | 5677dba, 364f1e9 (goleiro refeito), janelas estilo 98 |
| 2 | 15/12 | Gráfico "Play 1 / Play 2" no visualizador; dinâmica com desarmes, bicicletas, cabeçadas | ✅ | botões Gráfico Atual/Play2/Play1/2D; estatísticas de bicicleta e cabeçada |
| 3 | 15/12 | Menus mais parecidos com Brasfoot, mais ricos; jogo mais complexo | ⚠️ parcial | menus e abas existem; riqueza do menu é foco da fila early game |
| 4 | 15/12 | Conversas terminam com commit e link para jogar | ✅ prática | pub.sh + aviso no WhatsApp |
| 5 | 16/12 | Pesquisa em Elifoot/Brasfoot/FM; jogadas mais realistas | ✅ | v9–v11 |
| 6 | 16/12 | Bola parada na lateral sem ninguém ir; gol marcado como escanteio | ✅ | 5677dba "bola parada corrigida" |
| 7 | 16/12 | Pose de chute por tipo (peito de pé, bico, calcanhar) com ângulos precisos | ⚠️ parcial | gestos.js; chutes CMU (10_01, 10_02, 11_01) baixados e não usados |
| 8 | 16/12 | Gráfico tipo PS4/Xbox 360 | ⚠️ parcial | v13 atletas 3D; ainda longe do pedido |
| 9 | 16/12 | Janelas verdes, arredondadas, molduras douradas rústicas | ✅ | tema.css |
| 10 | 16/12 | Escudo de todos os times no jogo e na camisa, com patrocinadores | ⚠️ parcial | escudos redesenhados (forma original); escudo oficial só no pacote pessoal; patrocinador na camisa não confirmado |
| 11 | 16/12 | Escudos reais / 95% aproximados, respeitando a forma | ✅ com restrição | 364f1e9; oficiais só fora do git |
| 12 | 16/12 | Torcida mais realista (voz), apito real, respeitar saída do goleiro | ✅ | 7645446 v9.1 |
| 13 | 16/12 | Vaia só da torcida oposta; "aaah/êêê" a favor; torcidas divididas; fanfarra de 8–10 s no gol | ✅ | 1214050 v9.2 |
| 14 | 16/12 | Física: sem atravessar jogadores; trombada com queda rara (~5% dos jogos); divididas aéreas em todo jogo; gráfico "Play 5" | ✅ física / ⚠️ gráfico | 24004d0 v11 |
| 15 | 16/12 | Menos faltas; choque de cabeça raro; bola sempre bate no corpo; tirar "rodar com a bola"; mais coca-cola e pedalada | ✅ | 86e0d3a v12 |
| 16 | 17/12 | Uniformes com listras/faixas diagonais como os times reais; muitas animações; referência PES/Winning Eleven | ⚠️ parcial | kit.js tem faixas/diagonal; falta conferir na tela |
| 17 | 17/12 | Botões: X corre, S passe/desarme, X repetido pedala, A lançamento/chapéu/carrinho, D chuta, A+S chapéu/bicicleta, C e Z dribles | ✅ | controle.js |
| 18 | 17/12 | Braços não para frente; andar sem correr; bola rebate na torcida; domínio com toques | ✅ | 1bce4d7 v14 |
| 19 | 17/12 | Corrida estranha; goleiro frangueiro; treinar esqueleto com vídeos reais (Ronaldinho) | ✅ corrida e goleiro / 🔁 vídeo | v15; v16–v17 desfeitas (vídeo piorou) |
| 20 | 17/12 | Muitos jogadores atrás da bola; observar 100 vídeos | ✅ | v15 e v16 (Metrica) |
| 21 | 17/12 | Medir os dribles | 🔁 desfeito | v17 → revertida na v18 |
| 22 | 17/12 | 100 pedaladas do Robinho; corrigir "pernas abertas, todos andando" | ✅ correção / ❌ Robinho | v18; vídeo de TV repetiria o erro da v17 |
| 23 | 17/12 | Caminhada fluida, pé a pé, vários estilos (lenta, média, apressada, corrida) | ✅ | v18, v19 (mocap CMU) |
| 24 | 17/12 | Sem teletransporte no calcanhar e nos dribles; dinâmica estilo Ronaldinho 98 / ISS Deluxe | ✅ | v20, v21 |
| 25 | 17/12 | Aviso no WhatsApp a cada publicação ("pode acessar") | ✅ prática | 17/12 |
| 26 | 17/12 | Rodadas automáticas de melhoria no early game, com poucos tokens, para todos os jogos | ✅ montado | skill melhorias-early-game, tarefa early-game-prancheta |

## Pendentes e parciais (ordem de impacto no INÍCIO do jogo)
1. Primeira tela / menu mais rico, "cara de Brasfoot com moldura dourada" → tela de abertura (fila #1, feita, falta publicar).
2. Escolha do clube mais rica (escudo, força em estrelas, uniforme) — fila #2.
3. Uniforme com listras/faixas diagonais e patrocinador visível na entrada em campo (pedido #10 e #16) — conferir na tela e completar.
4. Gráfico da partida mais bonito logo na entrada em campo (#8, #14): iluminação, gramado, sombra.
5. Pose de chute por tipo com mocap CMU (#7).
6. Goleiro que sai e soca nos cruzamentos (aparece no 1º jogo).

## Reclamações que se repetem
- Animação "robô/zumbi/estranha" (corrida, braços, pernas) — 5 vezes (#18, #19, #22, #23, #24).
- Gráfico longe de console (PS4, Xbox 360, Play 5) — 3 vezes (#8, #14, #16).
- Goleiro (frangueiro ou que pega todas) — 2 vezes.
- Escudos e uniformes fiéis aos times — 3 vezes.

## Restrições
- Escudos oficiais e letras de hino nunca no site público (só no pacote pessoal, fora do git).
- Nada de medir animação em vídeo comum (v16/v17 desfeitas); preferir código ou mocap 3D.
- Vídeos baixados só para análise local; nunca publicar.

## v23 (19/12/2026): jogabilidade
✅ bola com rolagem única, condução por toquinhos, corrida padrão na seta e X só para a disparada, carrinho e corrida na diagonal, pedalada a partir do 3º X, saída em disparada, falta por provocação, tensão por time.
⚠️ com mais de ~3 toques em X por segundo, alguma pedalada se perde; confusões com a bola rolando testadas só em simulação (falta conferir as cenas em 3D).
Testes: `node src/comandos.cjs` (teclas) e `node src/sonda-bola.cjs` (bola e tensão).

## v24 (19/12/2026): goleiro, cobranças e torcida
✅ goleiro mirado (A lançamento, C com a mão na direção exata, S curto, D chutão); cobranças com mira, força e efeito (falta, pênalti, escanteio, lateral, tiro de meta, tiro livre; sem tecla em 12 s o time cobra sozinho); S sem a bola troca de jogador e o desarme em pé passou para o D; +15% de velocidade no controlado; carrinho de 2,89 m para 3,64 m; estrela dourada; corrida rápida com joelho mais alto, perna de trás menos esticada e braços mais dobrados; replay pulável; torcida no gol só com 3x0/3x1 sempre e 2+ de vantagem às vezes, depois dos 25 minutos.
✅ torcida com pernas, braços, mãos, copo, cachecol, bandeira e sinalizador na mão, sentados e em pé, bandeirão seguro por quem está embaixo.
Testes: `node src/comandos.cjs`, `PARTE=1..4 node src/comandos2.cjs` (novidades), `node src/comandos3.cjs` (partidas inteiras com teclas aleatórias).

## v24.1 (19/12/2026): instruções na primeira tela
✅ manual completo na abertura e em Ajuda > Como jogar (`src/manual.js`): começar, teclas, goleiro, cobranças, dirigir o time, celular, como funciona, como foi feito e link do GitHub.

## v25 (19/12/2026): goleiro e posições
✅ goleiro defende toda bola que vai para o gol, inclusive passe e desvio (`src/posicoes.js`, teste `src/comandos4.cjs`).
✅ bola em cima dele: dá o passo e encaixa; ponte só quando não dá tempo de chegar (10,7 → 5,7 pontes por jogo).
✅ cada função tem lugar e gosto próprios (zagueiro, lateral, volante, armador, ponta, centroavante).
⚠️ treino: 451 partidas sorteadas e 210 de prova; empate técnico contra o time sem regras de posição (+0,03 gol esperado, margem ±0,08).
