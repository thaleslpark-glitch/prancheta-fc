# Prancheta FC 2026

Jogo de técnico de futebol que roda no navegador, com menus no clima dos anos 90 e partida ao vivo em 3D.

**Jogar agora:** https://thaleslpark-glitch.github.io/prancheta-fc/

## O que tem
- 40 clubes em duas divisões, com acesso, rebaixamento e copa
- Partida em 3D com quatro gráficos: Atual, Play 2, Play 1 e 2D
- Formação com e sem a bola, função por jogador, estilo, pressão e marcação
- Goleiros e jogadores de linha com habilidades próprias (reflexo, elasticidade, pega-pênalti, frieza, impulsão...)
- Pênaltis com escolha de canto, disputa na copa e treino; rituais próprios em faltas, escanteios e laterais
- Corpo sólido, mais de 50 tipos de dividida no chão e no alto, dano por região do corpo e lesão por acúmulo
- Futebol de rua: canetas, chapéus, elástico, carretilha, pedaladas, embaixadinhas, tabelas e provocação
- Cartões mostrados pelo juiz, jogo perigoso, pênalti por braço aberto, brigas em campo e na arquibancada
- Partida vitrine, que reúne o maior número de lances diferentes
- Torcida 3D com organizadas, bandeiras, ola, mosaico, sinalizadores, bandeirão e avalanche
- História, títulos e rivais dos 40 clubes; hino com arquivo de áudio do próprio jogador
- Mercado, leilão, base, treino, finanças, estádio e relatório com mapa de finalizações
- Três dificuldades; a campanha fica salva no próprio navegador

## No celular
Abra o link no Chrome do Android e toque em **Instalar app** (ou menu ⋮ → *Adicionar à tela inicial*): o jogo abre em tela cheia, deitado, e funciona sem internet depois da primeira visita. Na partida, toque em **🎮 Jogar**: aparece um analógico à esquerda e os botões X, S, A, D, Z, C, W, Q à direita (os mesmos do teclado). O ⛶ põe o campo na tela inteira, com os controles por cima; o ⛶ de novo ou o voltar do Android saem. O ✕ esconde os controles até a próxima vez que você apertar Jogar. Para ver os controles num PC, abra com `?toque=1`.

Toque longo no ícone do app instalado abre os atalhos **Continuar temporada** (vai direto ao seu clube), **Próximo jogo** (entra na próxima partida) e **Nova campanha**. Sem campanha salva, os dois primeiros só abrem a tela inicial. Durante a partida a tela do celular não apaga sozinha (Wake Lock).

## Mexer no código
O `index.html` é gerado. Edite os arquivos de `src/` e rode:

```
node src/build.cjs
node src/teste.cjs
node src/temporadas.cjs 1 1 1
```

O primeiro monta o jogo, o segundo mostra as médias de 114 partidas e o terceiro simula temporadas inteiras.

## Cópia pessoal
Coloque imagens em `pacote/escudos/` áudios em `pacote/hinos/` com o nome do clube (`flamengo.png`, `flamengo.mp3`) e texturas em `pacote/texturas/` (`rosto-1a.png`, `bola.png`, `tecido.png`, `grama.png`) e rode `node src/pessoal.cjs`. O resultado, `prancheta-pessoal.html`, é só para uso próprio: a pasta e o arquivo ficam fora do repositório.

## Avisos
Projeto independente, sem vínculo com clubes, atletas, ligas ou outros jogos. Os elencos da Série A foram escritos de memória e podem ter erros; os jogadores da Série B são fictícios. Atributos e valores são inventados.

O 3D usa [Three.js](https://threejs.org) r170, licença MIT (`vendor/LICENCA-THREEJS.txt`).
