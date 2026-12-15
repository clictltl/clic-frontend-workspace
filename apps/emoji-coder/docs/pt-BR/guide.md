---
title: Guia completo do Caramelo
description: Como usar o Caramelo, a ferramenta do CLIC em que estudantes programam um cãozinho para desenhar numa malha com blocos de movimento, repetição e funções.
---

# Documentação: Caramelo

O Caramelo é uma ferramenta pedagógica em que os estudantes programam o cãozinho Caramelo para se mover em uma malha quadriculada, deixando seu rastro pintado pelo caminho. Na tela inicial, a ferramenta oferece tutoriais guiados para aprender os blocos de movimento absoluto — que sempre apontam para cima, baixo, esquerda ou direita, não importa para onde o Caramelo esteja olhando — e de movimento relativo — avançar, recuar e girar, que dependem de para onde o Caramelo já está olhando naquele momento, exigindo que o estudante se coloque no lugar dele para prever a direção. Além dos tutoriais, há uma trilha guiada que acompanha exatamente esta sequência didática e caixas de areia livres, sem restrição de blocos, para criar projetos autorais. Essa progressão retoma uma tradição que atravessa décadas do ensino de programação: a da tartaruga do Logo, criada por Seymour Papert nos anos 1970, que ensinava geometria fazendo crianças "pensarem como a tartaruga" para desenhar no chão. O Caramelo reinterpreta essa ideia com um mascote mais afetivo, mas mantém o espírito: aprender pensando com o corpo do personagem.

Acesse a ferramenta no link: <https://clic.tltlab.org/app/caramelo/editor>

## Conhecendo o Caramelo

A primeira tela ao acessar a ferramenta é a demonstrada abaixo:

![Tela inicial do Caramelo](img/home-screen.webp)

A **tela inicial** é dividida em algumas partes importantes:

1. Tutoriais de uso do Caramelo
2. Atividades usadas na sequência didática "Criando desenhos com o Caramelo"

![Tela inicial com as seções 1 (tutoriais) e 2 (sequência didática) destacadas](img/home-screen-sections.webp)

Ao clicar em "Começar" uma atividade é aberto o editor do Caramelo.

![Botão "Começar" de uma atividade da sequência didática](img/start-activity.webp)

O **editor** é o espaço para montar, testar e ajustar o programa: nele você arrasta os blocos de comando até a área de código, encaixando-os no bloco "Quando iniciar", e usa a bandeira verde para executar a sequência e ver o Caramelo se mover e pintar na malha ao lado.

## O editor do Caramelo

![Editor do Caramelo](img/editor.webp)

O **editor** é dividido em três grandes partes:

1. Área dos blocos: lugar onde estão os blocos disponíveis para uso naquela atividade.
2. Área de programação: lugar onde são colocados e organizados os blocos, seguindo uma ordem lógica.
3. Área de execução: lugar onde aparece o resultado da programação, ou seja, o movimento do Caramelo na malha.

![Editor com as áreas 1 (blocos), 2 (programação) e 3 (execução) destacadas](img/editor-areas.webp)

### A área dos blocos

É a coluna à esquerda, onde ficam os blocos de comando disponíveis para aquela atividade, organizados por categoria e cor (movimento em laranja, ações em amarelo, repetição em azul, funções em cinza). Cada atividade libera apenas os blocos necessários para o que está sendo trabalhado naquele momento, esta é uma escolha intencional e pedagógica da ferramenta: por exemplo, a atividade de comandos absolutos mostra somente os blocos de "Movimento" relacionados a isso. Abaixo estão todos os blocos disponíveis na ferramenta:

#### Blocos de Movimento Absoluto

Aqueles que movem o Caramelo sempre na mesma direção na tela, não importa para onde o Caramelo esteja olhando.

| Bloco | Nome | O que faz |
| :---: | :--- | :--- |
| ![Bloco Para direita](img/block-move-right.webp) | **Para direita** | Move uma casa para a direita. |
| ![Bloco Para esquerda](img/block-move-left.webp) | **Para esquerda** | Move uma casa para a esquerda. |
| ![Bloco Para cima](img/block-move-up.webp) | **Para cima** | Move uma casa para cima. |
| ![Bloco Para baixo](img/block-move-down.webp) | **Para baixo** | Move uma casa para baixo. |

#### Blocos de Movimento Relativo

Aqueles que movem o Caramelo sempre na direção em que ele estiver olhando.

| Bloco | Nome | O que faz |
| :---: | :--- | :--- |
| ![Bloco Avançar](img/block-move-forward.webp) | **Avançar** | Move uma casa na direção que o Caramelo está olhando. |
| ![Bloco Recuar](img/block-move-backward.webp) | **Recuar** | Move uma casa na direção contrária à que o Caramelo está olhando. |
| ![Bloco Girar à Esquerda](img/block-turn-left.webp) | **Girar à Esquerda** | Gira o Caramelo 90° para a esquerda, sem mudar de casa. |
| ![Bloco Girar à Direita](img/block-turn-right.webp) | **Girar à Direita** | Gira o Caramelo 90° para a direita, sem mudar de casa. |

#### Blocos de Ação, Repetição e Função

| Bloco | Tipo e nome | O que faz |
| :---: | :--- | :--- |
| ![Bloco Pintar](img/block-paint.webp) | Ação: **Pintar** | Pinta a casa onde o Caramelo está, na cor selecionada no seletor de cor ao lado do bloco. |
| ![Bloco Repita](img/block-repeat.webp) | Repetição: **Repita** | Executa os blocos encaixados dentro dele X vezes seguidas; o número é ajustável pelos botões "+"/"−" ou pelo teclado numérico. |
| ![Bloco Definir função](img/block-define-function.webp) | Função: **Definir função** | Cria um bloco personalizado, com nome editável, reunindo um conjunto de comandos que pode ser reaproveitado no programa. |

### A área de programação

É o espaço central, onde o programa é montado. Sempre começa com o bloco verde "Quando iniciar" já posicionado. O estudante arrasta os blocos da área anterior e os encaixa abaixo dele, na ordem em que devem ser executados. Alguns blocos, como o "Repita", têm um espaço interno onde outros blocos são encaixados para formar o trecho que se repete.

![Bloco Quando iniciar](img/block-start.webp)

**Quando iniciar:** marca o começo do programa, é o ponto de partida da execução, disparado ao apertar a bandeira verde na área de execução. Ele já vem posicionado na área de programação e todos os demais blocos são encaixados abaixo dele, na ordem em que devem rodar. Não é possível remover o bloco "Quando iniciar".

*Os blocos funcionam como peças de quebra-cabeça: eles se encaixam uns nos outros, de cima para baixo, formando a sequência de comandos que o Caramelo vai seguir. A ordem em que os blocos são encaixados é a ordem em que eles serão executados.*

### A área de execução

É o painel à direita, com a malha onde o Caramelo se move e pinta conforme o programa é executado.

![Barra de controles de execução](img/execution-controls.webp)

Essa é a barra de controles de execução, que fica acima da malha:

- **Reiniciar** (seta circular): volta o Caramelo e a malha ao estado inicial, apagando o que foi pintado.
- **Bandeira verde:** executa o programa do início ao fim.
- **Passo a passo:** executa o programa uma etapa de cada vez, útil para acompanhar comando por comando.
- **Câmera:** exporta a malha atual como imagem.
- **Tela cheia:** expande a área de execução.

Logo abaixo, o contador "PASSO X / Y" mostra em qual etapa da execução o programa está, do total de passos do programa (no exemplo, "PASSO 60 / 60" indica que a execução chegou ao último passo). Ao lado, o controle deslizante ajusta a velocidade da animação, entre um extremo mais lento e outro mais rápido.

![Malha 8x8 com o Caramelo na casa A1](img/grid.webp)

Essa é a malha onde o Caramelo se move e pinta. As colunas são identificadas por letras (A, B, C...) e as linhas por números (1, 2, 3...), juntas, letra e número formam a coordenada de uma casa (por exemplo, "C4"). O Caramelo sempre começa no canto superior esquerdo (A1). O tamanho da malha muda conforme a atividade ou projeto, o exemplo mostrado aqui tem 8 colunas por 8 linhas, podemos chamá-la de malha 8x8 (oito por oito).

### Exemplos de uso

| Conjunto de blocos | O que faz | O resultado visual |
| :---: | :--- | :---: |
| ![Exemplo 1: blocos](img/example-1-blocks.webp) | Este conjunto de blocos pinta a casa atual de vermelho, move uma casa para a direita e pinta de novo, depois move mais duas casas para a direita (pulando uma casa sem pintar) e pinta e por fim move mais uma casa e pinta uma última vez. O resultado são quatro casas vermelhas em fileira, com um espaço em branco entre o segundo e o terceiro par. | ![Exemplo 1: resultado](img/example-1-result.webp) |
| ![Exemplo 2: blocos](img/example-2-blocks.webp) | Este conjunto de blocos repete "pintar de preto e avançar" cinco vezes seguidas. O resultado são cinco casas pintadas de preto em fileira, começando pela casa onde o Caramelo estava — o bloco de repetição evita ter que colocar os blocos "Pintar" e "Avançar" cinco vezes, um atrás do outro. | ![Exemplo 2: resultado](img/example-2-result.webp) |
| ![Exemplo 3: blocos](img/example-3-blocks.webp) | Já este conjunto de blocos usa uma repetição dentro da outra: a cada uma das 4 voltas do bloco externo, o Caramelo pinta uma casa de branco e avança, depois pinta de preto e avança seis vezes seguidas e por fim gira 90° à direita. Como isso se repete 4 vezes, o resultado é um contorno com quatro lados — cada um começando com uma casa branca seguida de seis casas pretas — formando uma espiral ao redor do ponto de partida, sem precisar repetir manualmente os blocos de "Pintar" e "Avançar" dezenas de vezes. | ![Exemplo 3: resultado](img/example-3-result.webp) |
