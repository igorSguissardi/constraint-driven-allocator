## Modelagem matemática e representação do problema

## Sumário
1. [Contexto do Problema de Otimização](#contexto-do-problema-de-otimização)
2. [Dados Relevantes para a Modelagem](#dados-relevantes-para-a-modelagem)
3. [Objetivo da Modelagem Matemática](#objetivo-da-modelagem-matemática)
4. [Restrições e Limitações](#restrições-e-limitações)
5. [Expressões Matemáticas](#expressões-matemáticas)

### Contexto do Problema de Otimização

&emsp;O contexto deste problema de otimização está relacionado à gestão eficiente e automatizada da frota de veículos de testes de engenharia da Volkswagen do Brasil. Atualmente, a empresa enfrenta dificuldades com a alocação manual e descentralizada dos veículos disponíveis para atender às demandas específicas dos testes solicitados pelas áreas de teste. Este processo manual resulta em uma utilização subótima dos recursos disponíveis, gerando esforços operacionais adicionais, gastos desnecessários com materiais de testes e prejudicando a identificação e exploração de sinergias potenciais entre diferentes testes e veículos disponíveis.

&emsp;Nesse cenário, a solução proposta envolve o desenvolvimento de uma modelagem matemática que utilizará técnicas de pesquisa operacional para realizar a alocação automática dos veículos disponíveis às demandas de testes registradas. A abordagem objetiva otimizar a utilização da frota, reduzir o esforço operacional associado à gestão manual, e aprimorar a eficiência operacional ao atender os requisitos técnicos específicos de cada teste, considerando restrições e critérios técnicos pré-estabelecidos, tais como compatibilidade entre veículos e testes, possibilidade de realização simultânea de testes, e limitações operacionais que impedem o uso simultâneo de veículos em múltiplos testes.

### Dados Relevantes para a Modelagem

&nbsp;&nbsp;&nbsp;&nbsp; A modelagem matemática da sinergia entre testes tem como objetivo principal otimizar o uso dos recursos, especialmente veículos de teste, através da junção de testes compatíveis. Para isso, é necessário identificar e estruturar os dados disponíveis que impactam diretamente a possibilidade de sinergia, considerando restrições técnicas e operacionais do processo de testes.

#### 2.1. Parâmetros eliminatórias
##### Colunas iniciais (1ª a 3ª colunas)
&nbsp;&nbsp;&nbsp;&nbsp; Contêm marcadores que indicam se determinado teste pode ou não ser incluído na sinergia.

- Caso contenham o valor "S", o teste é automaticamente eliminado da possibilidade de agrupamento.

- São consideradas filtros iniciais para a viabilidade de sinergia.

##### Coluna car/body
&nbsp;&nbsp;&nbsp;&nbsp; Determina se o teste será realizado com um carro.

- Somente testes com valor igual a "car" podem ser considerados para sinergias.

- Representa uma condição básica de elegibilidade.

#### 2.2. Parâmtros de compatibilidade
##### Coluna fase
&nbsp;&nbsp;&nbsp;&nbsp;  Agrupamento de testes só é permitido entre testes que estejam na mesma fase.

- Essa igualdade é necessária para manter a consistência técnica entre os testes realizados conjuntamente.

##### Colunas de I até M
&nbsp;&nbsp;&nbsp;&nbsp; Conjunto de parâmetros técnicos que devem estar iguais entre os testes.

- A sinergia só é viável caso todas essas colunas apresentem os mesmos valores entre as linhas comparadas.

#### 2.3. Parâmetros relacionados à classificação dos testes
##### Coluna classificação

&nbsp;&nbsp;&nbsp;&nbsp; Determina o tipo de teste e a flexibilidade na sua alocação em sinergias:

- Testes classificados como "Te-pool" podem ser livremente agrupados, desde que respeitadas as demais condições de igualdade e eliminação.

- Testes classificados como "Exclusive" podem, em alguns casos, ser reutilizados em sinergias, caso se verifique compatibilidade técnica nos demais campos.

#### 2.4. Restrições operacionais (parâmetro limitador)
##### Dias úteis disponíveis por carro

&nbsp;&nbsp;&nbsp;&nbsp; O número total de dias úteis que um carro pode ser utilizado é limitado.

- O teto estabelecido é de 200 dias úteis por carro.

- Esse limite deve ser considerado no somatório dos dias úteis envolvidos em cada agrupamento de testes.

- Caso a soma ultrapasse esse valor, é necessário alocar um novo carro para a continuidade dos testes.

### Conclusão
&nbsp;&nbsp;&nbsp;&nbsp; A definição clara dessas variáveis e parâmetros é essencial para o desenvolvimento de um modelo matemático eficaz que maximize a eficiência do uso de veículos de teste. A estruturação das condições de sinergia permite avaliar combinações possíveis de testes e otimizar recursos dentro dos limites operacionais estabelecidos. O alinhamento com a equipe técnica garante que as premissas adotadas no modelo estejam de acordo com as exigências práticas do processo.


### Objetivo da Modelagem Matemática

&nbsp;&nbsp;&nbsp;&nbsp; A modelagem matemática tem como objetivo representar, de modo estruturado e quantitativo, o problema de alocação de veículos de teste da Volkswagen do Brasil. Considerando as diferentes variáveis e complexidades envolvidas, como critérios técnicos dos veículos, partes específicas de cada carro e requisitos dos testes, busca-se integrar essas informações, levando em conta as possíveis combinações, sinergias e restrições operacionais.

&nbsp;&nbsp;&nbsp;&nbsp; Sendo assim, o objetivo da modelagem matemática é abstrair essas informações, vindas de um problema real, em um conjunto de equações, variáveis e restrições. Isso permite, por meio de algoritmos, identificar combinações ideais que maximizem a sinergia entre os recursos, minimizando custos e desperdícios. Como os carros que serão testados serão retirados do estoque, a modelagem torna possível minimizar o número de veículos utilizados desse estoque, ou, caso seja necessário, identificar quando algum carro de teste deve ser fabricado pela empresa e quais serão as especificações desse carro que melhor se encaixa a demanda. Além disso, a modelagem viabiliza a escolha do método mais adequado para resolver o problema e encontrar a melhor configuração possível. Sendo assim, essa representação formal é essencial para alcançar os seguintes objetivos principais:

#### Representação precisa do problema real:

&nbsp;&nbsp;&nbsp;&nbsp; A modelagem transforma a alocação manual e descentralizada atual em um modelo matemático estruturado, que captura as restrições (como veículos que não podem estar em dois testes simultaneamente), os critérios de compatibilidade (motor, transmissão, emissões etc.) e as oportunidades de sinergia (veículos que podem ser utilizados em múltiplos testes, sendo reaproveitados). Com isso, torna-se possível identificar as melhores relações entre as demandas e os veículos que as atendem, promovendo um melhor aproveitamento dos recursos disponíveis.

#### Solução otimizada e automatizada:

&nbsp;&nbsp;&nbsp;&nbsp; A partir da modelagem, é possível aplicar algoritmos de Pesquisa Operacional (como programação inteira, algoritmos gulosos ou heurísticas/metaheurísticas) que fornecem soluções eficientes para a alocação de veículos. Isso viabiliza decisões automáticas que minimizam o número de veículos utilizados, maximizam o aproveitamento da frota e reduzem o esforço operacional — tudo isso garantindo que todos os testes sejam atendidos conforme suas especificações técnicas.

### Restrições e Limitações

A base contém múltiplos atributos técnicos (cilindrada, modelo do motor, potência, câmbio, emissões), e o modelo precisa avaliar todas as combinações possíveis entre eles para formar grupos de testes compatíveis. A complexidade aumenta porque:
- Cada teste pode exigir uma combinação específica ou múltiplas possíveis.
- Mesmo com os dados disponíveis, é necessário calcular a interseção de múltiplos conjuntos de regras de compatibilidade por linha.

#### Limitação 1: Alta dimensionalidade entre atributos técnicos do veículo

A base contém múltiplos atributos técnicos (cilindrada, modelo do motor, potência, câmbio, emissões), e o modelo precisa avaliar todas as combinações possíveis entre eles para formar grupos de testes compatíveis. A complexidade aumenta porque:
- Cada teste pode exigir uma combinação específica ou múltiplas possíveis.
- Mesmo com os dados disponíveis, é necessário calcular a interseção de múltiplos conjuntos de regras de compatibilidade por linha.

#####  Impacto na modelagem matemática:
- A matriz de decisão se torna extremamente dimensional, tornando a resolução via programação menos performática.
- Dificulta a escalabilidade do modelo e pode causar explosões de tempo de execução conforme o volume de testes cresce.
- Reduz a viabilidade de soluções ótimas em tempo hábil em cenários maiores.

#### Limitação 2: Interdependência lógica complexa entre regras de agrupamento e sequência

Embora os dados estejam estruturados, há múltiplas regras que precisam ser consideradas simultaneamente:
- Agrupamento por "Car/Body" e "Local".
- Exclusividade de testes "Exclusive".
- Sequenciamento obrigatório (ex: testes destrutivos no final).
- Respeito aos prazos máximos por fase.
- Compatibilidade lógica entre TE-Pool e Durability.

Cada regra pode, isoladamente, ser modelada matematicamente. Mas quando combinadas:
- A modelagem exige regras condicionais e variáveis binárias de dependência entre linhas.
- Testes com múltiplos atributos interligados geram acoplamento lógico, exigindo modelagem multiobjetivo ou baseada em programação por restrições.


Embora os dados estejam estruturados, há múltiplas regras que precisam ser consideradas simultaneamente:
- Agrupamento por "Car/Body" e "Local".
- Exclusividade de testes "Exclusive".
- Sequenciamento obrigatório (ex: testes destrutivos no final).
- Respeito aos prazos máximos por fase.
- Compatibilidade lógica entre TE-Pool e Durability.

Cada regra pode, isoladamente, ser modelada matematicamente. Mas quando combinadas:
- A modelagem exige regras condicionais e variáveis binárias de dependência entre linhas.
- Testes com múltiplos atributos interligados geram acoplamento lógico, exigindo modelagem multiobjetivo ou baseada em programação por restrições.

##### Impacto na modelagem matemática:
- Cria um problema com dependência cruzada entre decisões (ex: agrupar teste A e B depende de C e D não estarem juntos).
- Torna o modelo mais propenso a inconsistências se qualquer dependência lógica for negligenciada.

### Expressões Matemáticas

#### Função Objetivo

A função objetivo busca minimizar a quantidade total de veículos utilizados para executar os testes técnicos exigidos pelo projeto.

\[
\text{min} \sum_{i} y_i
\]

##### Explicação detalhada:
- **\(y_i\)**: Variável que representa a quantidade de veículos do tipo \(i\) utilizados.
- **Objetivo**: Reduzir o número de veículos empregados, gerando economia operacional e otimizando o uso dos recursos disponíveis.


### Restrições do Modelo

A seguir estão detalhadas as restrições que garantem que o modelo respeite as condições técnicas e operacionais definidas.

#### Restrição 1 – Compatibilidade Técnica dos Veículos

Um veículo só pode realizar testes para os quais possui compatibilidade técnica.

\[
x_{ij} \leq a_{ij},\quad \forall i,j
\]

##### Explicação detalhada:
- **\(x_{ij}\)**: Variável binária indicando se o veículo do tipo \(i\) executa o teste \(j\) (1 se realiza, 0 se não).
- **\(a_{ij}\)**: Matriz binária de compatibilidade, assumindo valor 1 caso o veículo \(i\) seja compatível com o teste \(j\), e 0 caso contrário.
- **Objetivo**: Garantir que testes sejam atribuídos apenas aos veículos que possam realizá-los adequadamente, assegurando validade técnica dos testes realizados.


#### Restrição 2 – Limitação de Tempo por Fase

A soma do tempo em dias úteis dos testes atribuídos a cada veículo não deve exceder o limite máximo permitido por fase do projeto.

\[
\sum_{j} d_j x_{ij} \leq T,\quad \forall i
\]

##### Explicação detalhada:
- **\(T\)**: Tempo máximo permitido, em dias úteis, para a execução dos testes atribuídos a um veículo em uma fase específica do projeto.
- **\(d_j\)**: Tempo em dias úteis necessário para executar o teste \(j\).
- **Objetivo**: Garantir que os veículos sejam alocados de maneira a não exceder os prazos definidos por fase, otimizando a distribuição dos testes. O período \(T\) é variável conforme a fase específica do projeto, determinando quais testes podem ser alocados em cada veículo com base na restrição de tempo dessa fase.

### Domínio das Variáveis

Define-se o domínio das variáveis empregadas no modelo:

\[
y_i \in \mathbb{Z}_{\geq 0},\quad x_{ij} \in \{0,1\}
\]

#### Explicação detalhada:
- **\(y_i\)**: Variável inteira não-negativa representando a quantidade de veículos do tipo \(i\).
- **\(x_{ij}\)**: Variável binária que indica claramente se o veículo \(i\) realiza ou não o teste \(j\).


### Exemplificação de uma possível sinergia

&nbsp;&nbsp;&nbsp;&nbsp;A fim de exemplificar as restrições, foram reunidas todas as restrições que foram abordadas anteriormente, levando em consideração os parâmetros necessários para que haja sinergia entre os testes, de modo a minimizar o número de carros utilizados. Com isso, na imagem abaixo é possível visualizar todas as colunas que foram filtradas para viabilizar o teste.

&nbsp;&nbsp;&nbsp;&nbsp;Primeiramente, aplicou-se o filtro na coluna "Fase", selecionando apenas a opção "Pré-série 1", o que representa uma restrição, pois não é possível realizar a sinergia se houver divergências em qualquer uma dessas colunas abordadas. Na coluna "Classificação", foram filtrados apenas os casos de "TE-Pool", pois, a princípio, somente nesses casos a sinergia seria possível.

&nbsp;&nbsp;&nbsp;&nbsp;O local selecionado foi o Brasil. Em "Car/Body", foi escolhido o "Car"; já na "Cilindrada", filtrou-se para os casos em que o carro possui cilindrada igual a 1.4. O "Modelo do motor" selecionado foi o TSI, com potência de 100 kW. O câmbio filtrado foi o "Automático 1". Em "Emissões", foram consideradas as normas EU6 e EU4, pois, a princípio, o parceiro informou que essa coluna não teria impacto na restrição das possibilidades.

&nbsp;&nbsp;&nbsp;&nbsp;Somando os dias úteis, o total é de 90 dias, o que, inicialmente, está abaixo do dado fictício de 200 dias fornecido pelo parceiro na sexta-feira, 25/04/2025. Sendo assim, neste caso de sinergia de testes, seria necessário apenas um carro.

<div align="center">
<sub>Restrições matemáticas</sub>
<img src="../assets/restricoes_filtradas.png" width="100%" >
<sup>Fonte: Conteúdo desenvolvido pelos autores</sup>
</div>

&nbsp;&nbsp;&nbsp;&nbsp;Dessa forma, a aplicação criteriosa dos filtros e o alinhamento das restrições permitiram identificar uma configuração ideal para a execução dos testes, garantindo a máxima eficiência no uso dos recursos disponíveis. A análise demonstrou que, respeitando todos os parâmetros definidos, é possível realizar os testes com apenas um veículo, otimizando custos e tempo de desenvolvimento. 

## Análise de Sensibilidade

&nbsp;&nbsp;&nbsp;&nbsp;A análise de sensibilidade, é uma etapa que vem após o desenvolvimento do algoritmo e tem como objetivo investigar como essa solução e o valor da função objetivo são afetados por variações nos parâmetros do modelo. Esses parâmetros incluem os coeficientes da função (no contexto do projeto, a quantidade de testes ou quantidade de parâmetros elementos para testel por exemplo) e os limites das restrições (a disponibilidade total de tempo que cada carro pode ser utilizado como ferramenta de testes).

&nbsp;&nbsp;&nbsp;&nbsp;A principal contribuição da análise de sensibilidade para nosso problema é sua capacidade de fornecer informações sobre a solução fornecida, a fim de melhor entender como o algoritmo atua e orientar uma tomada de decisão. A análise de sensibilidade permite ao tomador de decisão entender quão sensível é a solução atual a variações de seus parâmetros, sem a necessidade de resolver o problema do zero a cada alteração. Isso economiza tempo e recursos computacionais, além de oferecer _insights_.

## Relaxação das Variáveis para Formulação Linear

&nbsp;&nbsp;&nbsp;&nbsp;Para aplicar a análise de sensibilidade da programação linear, as restrições de integralidade das variáveis de decisão são relaxadas. As variáveis passam a ser definidas da seguinte forma:

\[
y_i \in \mathbb{R}_{\ge 0}
\]
A quantidade de veículos do tipo \(i\) (\(y_i\)) passa a ser uma variável contínua não-negativa.

\[
0 \;\le\; x_{ij} \;\le\; 1
\]
A variável que indica se o veículo \(i\) realiza o teste \(j\) é relaxada de binária para contínua em \([0,1]\).

Com essa relaxação, o problema se torna um Programa Linear (PL) e podemos utilizar as ferramentas clássicas de análise de sensibilidade.


### Exemplo Usando um Pequeno Grupo de Dados

<div align="center">
<sub>Dados de Exemplo</sub>
<img src="../assets/dadosanalsie.png" width="100%" >
<sup>Fonte: Conteúdo desenvolvido pelos autores</sup>
</div>

#### 1. Introdução

&nbsp;&nbsp;&nbsp;&nbsp;O objetivo dessa análise é entender como variações nos custos dos veículos, nas demandas de dias de teste e na capacidade individual dos veículos podem impactar a solução ótima (quantidade de cada tipo de veículo) e o custo total da frota na versão relaxada do problema.

#### 2. Revisão do Modelo Linear Resumido e Custos

**Tipo 1 (V1):**

    - Demanda (D₁): 200 dias

    - Custo (c₁): 100

**Tipo 2 (V2):**

    - Demanda (D₂): 200 dias

    - Custo (c₂): 110

**Tipo 3 (V3):**

    - Demanda (D₃): 5 dias

    - Custo (c₃): 120

**Tipo 4 (V4):**

    - Demanda (D₄): 15 dias

    - Custo (c₄): 130

**Tipo 5 (V5):**

    - Demanda (D₅): 25 dias

    - Custo (c₅): 140

**Capacidade por Veículo (T):** 200 dias

#### 3. Solução Ótima do Problema Linear Relaxado

Dado que o objetivo é minimizar Z e todas as restrições são do tipo "maior ou igual", a solução ótima para cada yᵢ será o valor mínimo que satisfaz sua respectiva restrição:

- y₁* = 200/200 = 1 veículo do Tipo 1
- y₂* = 200/200 = 1 veículo do Tipo 2
- y₃* = 5/200 = 0.025 veículos do Tipo 3
- y₄* = 15/200 = 0.075 veículos do Tipo 4
- y₅* = 25/200 = 0.125 veículos do Tipo 5

**Custo Total Ótimo (Z*):**
Z* = 100(1) + 110(1) + 120(0.025) + 130(0.075) + 140(0.125)
Z* = 100 + 110 + 3 + 9.75 + 17.5
Z* = **240.25 unidades monetárias**

Esta solução representa a quantidade fracionária mínima de cada tipo de veículo necessária para atender exatamente às demandas de teste, minimizando o custo total hipotético. Na prática, esses valores fracionários precisariam ser arredondados para cima para determinar o número real de veículos, o que aumentaria o custo real.

## Resultados da Análise de Sensibilidade

A tabela abaixo apresenta os resultados da análise de sensibilidade, mostrando a quantidade ótima relaxada de cada tipo de veículo (xᵢ) e o custo total (Z) para diferentes valores de T. Aqui, "T (Dias)" representa o número máximo de dias disponíveis por veículo para realizar os testes.

| T (Dias) | x (V1 - Manual PL8) | x (V2 - Auto PL8) | x (V3 - Auto EU4) | x (V4 - Auto EU5) | x (V5 - Auto EU6) | Custo Total (Z) |
|----------|-------------------|-----------------|-----------------|-----------------|-----------------|-----------------|
| 250      | 0.80              | 0.80            | 0.02            | 0.06            | 0.10            | 192.20          |
| 225      | 0.89              | 0.89            | 0.02            | 0.07            | 0.11            | 213.56          |
| 200      | 1.00              | 1.00            | 0.03            | 0.08            | 0.13            | 240.25          |
| 175      | 1.14              | 1.14            | 0.03            | 0.09            | 0.14            | 274.57          |
| 150      | 1.33              | 1.33            | 0.03            | 0.10            | 0.17            | 320.33          |
| 125      | 1.60              | 1.60            | 0.04            | 0.12            | 0.20            | 384.40          |
| 100      | 2.00              | 2.00            | 0.05            | 0.15            | 0.25            | 480.50          |
| 75       | 2.67              | 2.67            | 0.07            | 0.20            | 0.33            | 640.67          |
| 50       | 4.00              | 4.00            | 0.10            | 0.30            | 0.50            | 961.00          |


Aqui mostra a relação da demanda (di) de um tipo de teste comparado com sua disponibilidade em um carro.

| Recurso / Restrição                     | Preço Dual | Intervalo de Validade de \(D_i\)  |
|----------------------------------------|------------|------------------------------------|
| Demanda \(D_1\) (200 \(y_1\) ≥ \(D_1\)) | 0,50       | \(0 \le D_1 \le 200\)             |
| Demanda \(D_2\) (200 \(y_2\) ≥ \(D_2\)) | 0,55       | \(0 \le D_2 \le 200\)             |
| Demanda \(D_3\) (200 \(y_3\) ≥ \(D_3\)) | 0,60       | \(0 \le D_3 \le 200\)             |
| Demanda \(D_4\) (200 \(y_4\) ≥ \(D_4\)) | 0,65       | \(0 \le D_4 \le 200\)             |
| Demanda \(D_5\) (200 \(y_5\) ≥ \(D_5\)) | 0,70       | \(0 \le D_5 \le 200\)             |

### Qual o impacto de pequenas variações nos coeficientes da função objetivo sobre a solução ótima?

&nbsp;&nbsp;&nbsp;&nbsp;Em nosso modelo linear, as quantidades ótimas de veículos \(y_i^*\) são determinadas exclusivamente pelas demandas individuais \(D_i\) e pela capacidade \(T\), de modo que pequenas variações nos custos unitários \(c_i\) não alteram essas quantidades: continua valendo \(y_i^* = D_i/T\). Já o custo total ótimo \(Z^*\) varia de forma estritamente linear com cada \(c_i\), obedecendo à relação \(\partial Z^*/\partial c_i = y_i^*\). Assim, um acréscimo \(\Delta c_i\) no custo do tipo \(i\) eleva \(Z^*\) em exatamente \(y_i^* \times \Delta c_i\).

&nbsp;&nbsp;&nbsp;&nbsp;Por exemplo, suponha que \(y_1^* = 2\) veículos do tipo 1 e \(c_1 = 100\). Se o custo unitário \(c_1\) aumentar em 10 unidades (\(\Delta c_1 = 10\)), o impacto no custo total será \(2 \times 10 = 20\) unidades monetárias. Esse impacto é mais significativo para os tipos de veículo mais utilizados (com \(y_i^*\) mais alto), como V1 e V2, e quase desprezível para os usados apenas em pequena fração, como V3, V4 e V5.

&nbsp;&nbsp;&nbsp;&nbsp;Dessa forma, o controle de custos deve se concentrar nos veículos de maior uso, pois são eles que mais influenciam o custo total da solução.

### Que tipo de informação pode ser extraída da análise dos limites das restrições e dos valores sombra (ou preços duais)?

&nbsp;&nbsp;&nbsp;&nbsp;Cada valor sombra \(\pi_i\) indica o custo marginal por dia adicional de demanda para cada veículo, e varia de acordo com o custo unitário \(c_i\) dividido pela capacidade máxima \(T = 200\). Assim, para o primeiro recurso, \(\pi_1 = 100/200 = 0{,}50\) mostra que, se quisermos aumentar a demanda em um dia para esse veículo, o custo total cresce em 0,50. Da mesma forma, \(\pi_2 = 110/200 = 0{,}55\) até \(\pi_5 = 140/200 = 0{,}70\) revelam que veículos mais caros têm preço sombra maior, refletindo maior sensibilidade do custo total a variações em sua demanda. Esses valores permanecem válidos enquanto a demanda \(D_i\) estiver entre 0 e 200 dias — limite imposto pela capacidade do veículo — e mostram que, quanto mais elevado \(c_i\), maior o impacto de cada dia extra de utilização sobre o custo ótimo.