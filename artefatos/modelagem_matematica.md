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

- Caso contenham o valor “S”, o teste é automaticamente eliminado da possibilidade de agrupamento.

- São consideradas filtros iniciais para a viabilidade de sinergia.

##### Coluna car/body
&nbsp;&nbsp;&nbsp;&nbsp; Determina se o teste será realizado com um carro.

- Somente testes com valor igual a “car” podem ser considerados para sinergias.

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

- Testes classificados como “Te-pool” podem ser livremente agrupados, desde que respeitadas as demais condições de igualdade e eliminação.

- Testes classificados como “Exclusive” podem, em alguns casos, ser reutilizados em sinergias, caso se verifique compatibilidade técnica nos demais campos.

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
- Agrupamento por “Car/Body” e “Local”.
- Exclusividade de testes “Exclusive”.
- Sequenciamento obrigatório (ex: testes destrutivos no final).
- Respeito aos prazos máximos por fase.
- Compatibilidade lógica entre TE-Pool e Durability.

Cada regra pode, isoladamente, ser modelada matematicamente. Mas quando combinadas:
- A modelagem exige regras condicionais e variáveis binárias de dependência entre linhas.
- Testes com múltiplos atributos interligados geram acoplamento lógico, exigindo modelagem multiobjetivo ou baseada em programação por restrições.


Embora os dados estejam estruturados, há múltiplas regras que precisam ser consideradas simultaneamente:
- Agrupamento por “Car/Body” e “Local”.
- Exclusividade de testes “Exclusive”.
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

### Dados de Exemplo para Modelagem

<div align="center">
<sub>Dados de Exemplo</sub>
<img src="../assets/dadosexemplo.png" width="100%" >
<sup>Fonte: Conteúdo desenvolvido pelos autores</sup>
</div>

#### Modelagem dos Dados

- **Função Objetivo:**  
  A função objetivo busca **minimizar** a somatória dos ($y_i$) durante a modelagem do problema:

    $$
    \min \sum_i y_i
    $$

- **Definição da Minimização do $y_i$:**  
  Para cada grupo de testes $i$, $y_i$ é a quantidade de carros mínima necessária, calculada a partir dos dias úteis $d_i$ de cada teste:
  
  $$
    y_i = \left\lceil \frac{\sum d_i}{200} \right\rceil
  $$
  
  Onde:
  - $\sum d_i$ = soma dos dias úteis de todos os testes do grupo $i$.  
  - $\lceil \cdot \rceil$ = arredondamento para cima (inteiro), de modo que:
    - se $\sum d_i \leq 200$, então $y_i = 1$;  
    - se $200 < \sum d_i \leq 400$, então $y_i = 2$;  
    - e assim por diante.

- **Restrições**
    
    1. 
        Cada veículo possui uma limitação de disponibilidade em dias úteis que não pode ser excedida pelo total de testes atribuídos a ele.

        $$
        \sum_{j} d_j x_{ij} \leq 200 \cdot y_i,\quad \forall i
        $$

        ##### Explicação detalhada:
        - **$d_j$**: Representa a duração em dias úteis do teste $j$.
        - **$200$**: Limite máximo de dias úteis disponíveis para cada veículo.
        - **Objetivo**: Garantir que nenhum veículo seja designado para realizar testes cuja soma de dias úteis supere sua capacidade operacional máxima de 200 dias, respeitando assim as limitações de tempo de uso e disponibilidade da frota.
        - **Funcionamento**: A restrição vincula diretamente a quantidade de veículos utilizados ($y_i$) à capacidade de absorver testes dentro do limite temporal 
        estabelecido, assegurando uma alocação viável.

    -----

    2. 
        Para cada par de testes $(j, k)$ ser alocado ao mesmo grupo $i$, eles devem compartilhar os mesmos requisitos técnicos.

        $$
        x_{ij} + x_{ik} \leq 1 + c_{jk},\quad \forall i, j, k \text{ onde } j \neq k
        $$

        ##### Explicação detalhada:
        - **$c_{jk}$**: Indicador de compatibilidade entre os testes $j$ e $k$, onde:
            - $c_{jk} = 1$ se os testes $j$ e $k$ têm requisitos idênticos (mesma fase, cilindrada, modelo do motor, etc.)
            - $c_{jk} = 0$ caso contrário
        - **Objetivo**: Assegurar que apenas testes com requisitos técnicos compatíveis sejam agrupados para execução no mesmo veículo, impedindo combinações tecnicamente inviáveis.
        - **Funcionamento**: Quando dois testes não são compatíveis ($c_{jk} = 0$), a restrição força que no máximo um deles seja atribuído ao grupo $i$ ($x_{ij} + x_{ik} \leq 1$). Quando são compatíveis ($c_{jk} = 1$), permite-se que ambos sejam atribuídos ao mesmo grupo ($x_{ij} + x_{ik} \leq 2$).

### Qual o impacto de pequenas variações nos coeficientes da função objetivo sobre a solução ótima?

&nbsp;&nbsp;&nbsp;&nbsp;