# Prancheta FC 2026

Jogo de técnico de futebol que roda no navegador, com menus no clima dos anos 90 e partida ao vivo em 3D.

**Jogar agora:** https://thaleslpark-glitch.github.io/prancheta-fc/

## O que tem
- 40 clubes em duas divisões, com acesso, rebaixamento e copa
- Partida em 3D com quatro gráficos: Atual, Play 2, Play 1 e 2D
- Formação com e sem a bola, função por jogador, estilo, pressão e marcação
- Mercado, leilão, base, treino, finanças, estádio e relatório com mapa de finalizações
- Três dificuldades; a campanha fica salva no próprio navegador

## Mexer no código
O `index.html` é gerado. Edite os arquivos de `src/` e rode:

```
node src/build.cjs
node src/teste.cjs
node src/temporadas.cjs 1 1 1
```

O primeiro monta o jogo, o segundo mostra as médias de 114 partidas e o terceiro simula temporadas inteiras.

## Avisos
Projeto independente, sem vínculo com clubes, atletas, ligas ou outros jogos. Os elencos da Série A foram escritos de memória e podem ter erros; os jogadores da Série B são fictícios. Atributos e valores são inventados.

O 3D usa [Three.js](https://threejs.org) r170, licença MIT (`vendor/LICENCA-THREEJS.txt`).
