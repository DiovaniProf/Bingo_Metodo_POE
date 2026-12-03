# Bingo Inteligente V9.3 — Demonstração visual para professores

Esta atualização **preserva integralmente** os arquivos de lógica, os recursos e a interface do Bingo Inteligente V9.2. As duas telas de abertura foram acrescentadas isoladamente em `demo.css` e `demo.js`.

## Sequência na primeira pedra de cada partida

1. Clicar em **SORTEAR PEDRA** (ou **SORTEAR** na projeção) mostra *A Noite Estrelada* em tela cheia (16:9). Pergunta: **Qual é o nome desta obra e quem é seu artista?**
2. Clicar em **PRÓXIMO: MAPA DO ESTADO** mostra o mapa vetorial do Paraná (16:9), produzido pelo próprio JavaScript em SVG. Pergunta: **Qual estado brasileiro está representado neste mapa?**
3. Clicar em **INICIAR SORTEIO NORMAL** fecha a apresentação e faz o **primeiro sorteio real**. A partir daí, todos os sorteios seguem normalmente, sem exibir outras imagens.

As duas telas são **desafios introdutórios, não pedras do bingo**: não entram no histórico, não alteram resultados ou barras de progresso, não contam na classificação, não mudam os modos individual e vinculado.

O botão **Pular demonstração** fecha a apresentação sem sortear nenhuma pedra. Uma nova partida reiniciada apresenta os desafios novamente. Se uma partida já tiver sorteios realizados, a introdução é ignorada.

## Como publicar no GitHub Pages

Coloque na **raiz do repositório** os arquivos `index.html`, todos os `.css` e `.js`, este `LEIA-ME.md` e a imagem JPG `Noite_Estrelada_Van_Gogh_Recriacao_Fiel_16x9.jpg`.

As **únicas pastas** que permanecem na raiz são `modelos/` e `vendor/`. Não crie outra pasta envolvendo os arquivos. O `index.html` referencia `demo.css`, `demo.js` e o JPG pelo nome, na mesma pasta.

Depois de publicar, atualize o navegador com **Ctrl+Shift+R** para descartar arquivos antigos em cache.

## Técnica e fontes

- V9.2 original: importa XLSX/XLSM/CSV, calcula progresso, exibe matriz/participantes, realiza sorteios vinculados e anuncia vencedores. Esses recursos continuam intactos.
- `demo.js` controla somente a abertura das duas telas de demonstração, usando eventos de captura nos botões de sorteio.
- `demo.css` contém exclusivamente os estilos das telas introdutórias, com projeção responsiva 16:9.
- A pintura é **recriação digital** próxima da obra de Vincent van Gogh, e não uma reprodução fotográfica do original.
- O contorno do Paraná foi simplificado a partir de dados de limites estaduais de fonte IBGE, disponibilizados pelo projeto aberto [br-geojson](https://github.com/henriquemalvar/br-geojson) (CC0). O mapa é SVG gerado no navegador, **não um JPG adicional**.

## Verificação

Testes em Chromium: primeiro desafio, segundo desafio, primeiro sorteio, sorteios subsequentes, importação de planilha XLSX com 30 pedras e 10 cartelas, modo de projeção em tela cheia, reinício e pular demonstração. Não ocorreram erros JavaScript nos testes.
