# Otimização Combinatória Aplicada à Gestão de Frota de Veículos

### Autores

* Felipe Elgenneni
* Gustavo Colombini
* Igor Oliveira
* Mateus Beppler Pereira
* Pedro Rodrigues
* Yanoma Konwski

---

## Resumo

&emsp;Este trabalho desenvolve uma abordagem de pesquisa operacional aplicada à alocação de veículos de teste em projetos de engenharia automotiva. A gestão atual, realizada de forma manual e descentralizada, acarreta baixa eficiência e subutilização da frota. Propõe-se a modelagem matemática do problema por meio de programação inteira binária, com o objetivo de minimizar a quantidade de veículos utilizados, respeitando restrições técnicas e operacionais. O sistema desenvolvido centraliza os dados relevantes dos testes e veículos, e implementa um algoritmo de otimização combinatória que considera compatibilidades técnicas, prazos e agrupamentos viáveis. A proposta visa automatizar o processo de alocação, melhorar a eficiência da gestão de frota e fornecer uma plataforma interativa para os usuários internos. Os resultados esperados incluem a redução do número de veículos necessários e o aumento na taxa de utilização da frota. A proposta é validada por meio de estudos comparativos com modelos semelhantes descritos na literatura, como variações do problema de Bin Packing e heurísticas aplicadas a contextos industriais e logísticos.

## Abstract

&emsp;This work develops an operational research approach applied to the allocation of test vehicles in automotive engineering projects. Current management is manual and decentralized, resulting in low efficiency and underutilization of the fleet. We propose mathematical modeling of the problem using binary integer programming, with the aim of minimizing the number of vehicles used, while respecting technical and operational constraints. The system developed centralizes the relevant test and vehicle data and implements a combinatorial optimization algorithm that takes into account technical compatibility, deadlines and feasible groupings. The proposal aims to automate the allocation process, improve fleet management efficiency and provide an interactive platform for internal users. The expected results include a reduction in the number of vehicles required and an increase in the fleet utilization rate. The proposal is validated through comparative studies with similar models described in the literature, such as variations of the Bin Packing problem and heuristics applied to industrial and logistics contexts.

## Sumário

* [Introdução](#introdução)
* [Materiais e Métodos](#materiais-e-métodos)
    * [Materiais](#materiais)
    * [Métodos](#métodos)
* [Trabalhos Relacionados](#trabalhos-relacionados)
* [Resultados](#resultados)
*[Analise e Discução]()
* [Referências Bibliográficas](#referências-bibliográficas)

---



## Introdução

&emsp;Este artigo aborda a problemática da alocação manual e descentralizada de veículos de teste em projetos de engenharia automotiva. Atualmente, a ausência de um sistema inteligente para essa gestão resulta em alto esforço operacional, baixo aproveitamento da frota e dificuldade na identificação de sinergias entre os testes realizados.

&emsp;A relevância deste tema está na busca por maior eficiência e racionalização do uso dos recursos disponíveis. Um modelo de alocação otimizado não apenas reduz o esforço manual, como também maximiza a utilização dos veículos de teste, permitindo ganhos operacionais significativos e eliminando desperdícios. Além disso, uma gestão mais inteligente facilita o planejamento de testes simultâneos e aumenta a agilidade na tomada de decisão.

&emsp;O objetivo deste trabalho é desenvolver um modelo de otimização baseado em algoritmos de pesquisa operacional que automatize a alocação de veículos de teste de acordo com critérios técnicos previamente definidos. A solução proposta centraliza os dados relevantes — como motor, transmissão e emissões — e realiza a correspondência ideal entre veículos disponíveis e testes demandados, priorizando sinergias e respeitando restrições operacionais.

&emsp;A justificativa para esse objetivo se apoia na atual complexidade da gestão da frota de testes, que envolve diversas variáveis e fontes de dados desconectadas. A proposta visa transformar esse processo em um sistema automatizado e integrado, promovendo ganhos de eficiência e contribuindo para a escalabilidade das operações de engenharia.

## Materiais e Métodos

### Materiais

&emsp;Os materiais que serão utilizados neste estudo incluem:

 - **Banco de Dados Centralizado**: Será desenvolvido especificamente para conter informações unificadas sobre os veículos disponíveis e os testes demandados. Pretende-se incluir características como cilindrada, modelo do motor, potência, câmbio e emissões.

 - **Dados dos Testes**: Serão coletadas informações sobre as demandas específicas dos testes a serem realizados, incluindo classificação dos testes (TE-Pool, Durability e Exclusive), localização, divisão de carroceria e carro (Car/Body), cilindrada, modelo do motor, potência, câmbio, emissões e período em dias úteis necessários para execução.

 - **Ferramentas Computacionais**: Serão utilizadas ferramentas compatíveis com MS Office 365 e algoritmos implementados em Python, especificamente técnicas de programação linear e inteira para otimização combinatória.

### Métodos

&emsp;A metodologia proposta contempla diversas etapas, descritas a seguir:

#### Pré-processamento dos Dados

&emsp;Inicialmente, será realizada uma análise detalhada dos dados recebidos para identificar e remover possíveis inconsistências ou redundâncias, como testes simulados ou realizados em bancadas que não exigem veículos físicos. Pretende-se também realizar a extração de combinações possíveis para as características técnicas dos veículos.

### Primeira Modelagem Matemática do Problema

&emsp;Com o intuito de representar formalmente o problema de alocação e reaproveitamento de veículos de teste, propõe-se uma modelagem matemática baseada em programação inteira binária. O objetivo consiste em minimizar o número total de veículos necessários, respeitando os requisitos técnicos e operacionais de cada teste, bem como restrições relacionadas à capacidade de utilização dos veículos.

#### Definição das Variáveis

Sejam:

* $x_{ij} \in \{0,1\}$: variável binária que assume valor 1 caso o teste $j$ seja atribuído ao veículo $i$, e 0 caso contrário.
* $y_i \in \mathbb{Z}_{\geq 0}$: variável inteira representando a quantidade de veículos do tipo $i$ utilizados.

#### Função Objetivo

A função objetivo visa minimizar a quantidade total de veículos empregados:

$$
\min \sum_{i} y_i
$$

#### Restrições

A formulação contempla as seguintes restrições:

1. **Compatibilidade entre veículos e testes**:

$$
x_{ij} \leq a_{ij}, \quad \forall i,j
$$

em que $a_{ij} = 1$ se o veículo $i$ é tecnicamente compatível com o teste $j$, e $a_{ij} = 0$ caso contrário.

2. **Limite de utilização por veículo**:

$$
\sum_j d_j x_{ij} \leq T, \quad \forall i
$$

onde $d_j$ representa a duração do teste $j$ (em dias úteis) e $T$ é o limite máximo de dias úteis permitido por veículo, conforme o planejamento anual (por exemplo, 200 dias).

### Segunda Modelagem do Problema

&emsp;O problema de alocação de testes pode ser interpretado matematicamente de diferentes formas. Ainda que a modelagem acima (baseada em programação inteira binária) seja funcional, vamos propor uma segunda forma de entender o problema, demonstrando a seguir uma modelagem baseada em **cobertura de conjuntos**. O objetivo dessa modelagem é o mesmo da prévia: **minimizar o número total de veículos necessários**, mas com uma abordagem diferente para atingi-lo.

#### Definição das Variáveis

&emsp;De maneira diferente da primeira modelagem, aqui as variáveis de decisão não serão os testes atribuídos a um carro, mas sim um **conjunto máximo de testes** que pode ser atribuído a um carro, ou não. Esse conjunto máximo representa um **subconjunto de testes que atendem a uma sinergia** $i$, que, quando somados, atingem a capacidade máxima possível para um carro dessa sinergia. Portanto, para cada sinergia será desenvolvida uma série de subconjuntos de testes, que se tornarão variáveis binárias de decisão e representarão cada carro daquela sinergia.

* $x_{ij} \in \{0,1\}$: variável binária que assume valor 1 caso o conjunto $j$ seja atribuído à sinergia $i$, e 0 caso contrário.
* $y_i \in \mathbb{Z}_{\geq 0}$: variável inteira representando a quantidade de veículos do tipo $i$ utilizados.

#### Função Objetivo

&emsp;A função objetivo visa minimizar a quantidade total de veículos empregados:

$$
\min \sum_{i} y_i
$$

#### Restrições

A formulação contempla as seguintes restrições:

1. **Compatibilidade entre sinergias e testes**:

$$
x_{ij} \leq a_{ij}, \quad \forall i,j
$$

em que $a_{ij} = 1$ se a sinergia $i$ é tecnicamente compatível com o teste $j$, e $a_{ij} = 0$ caso contrário.

2. **Limite de utilização por veículo**:

$$
\sum_j d_j x_{ij} \leq T, \quad \forall i
$$

onde $d_j$ representa a duração do teste $j$ (em dias úteis) e $T$ é o limite máximo de dias úteis permitido por veículo, conforme o definido nos dados (por exemplo, 200 dias).

3. **Alocação de todos os testes em pelo menos um veículo**:

$$
\sum_i x_{ij} \geq 1, \quad \forall j
$$

&emsp;Essa restrição garante que cada teste $j$ seja alocado a pelo menos um veículo $j$, permitindo repetições. Isso acontece pois, como alguns testes podem fazer sinergia com diferentes grupos (por terem alguns valores indiferentes), a modelagem permite que eles possam ser alocados em mais de um conjunto (variável de decisão). Por isso, eles podem ser selecionados para compor o cronograma de mais de um veículo. Essa restrição define que seja no **mínimo 1**, garantindo que o teste seja coberto.

### Considerações Adicionais

A modelagem incorpora ainda restrições operacionais e regras de negócio observadas na prática da engenharia de testes, tais como:

* Agrupamento de testes permitido apenas dentro de uma mesma fase de projeto, motorização, e conjunto de requisitos técnicos compatíveis (cilindrada, tipo de câmbio, categoria de emissões, entre outros).
* Restrições específicas para testes classificados como “TE-Pool”, que admitem maior flexibilidade de agrupamento.
* Eliminação de testes inelegíveis, como os classificados como "Exclusive", por não permitirem compartilhamento de veículos.
* Restrições de sequência temporal ou exclusividade, conforme a dependência entre testes.

#### Desenvolvimento do Algoritmo de Otimização

&emsp;Será desenvolvido um algoritmo baseado em técnicas de pesquisa operacional, especificamente programação linear e inteira. O algoritmo considerará diversas restrições operacionais definidas pelo parceiro, tais como:

 - Agrupamento dos veículos por fases específicas;

 - Combinação dos testes baseada em localização e características técnicas (Car/Body, cilindrada, modelo do motor, potência, câmbio e emissões);

 - Gerenciamento específico para testes de durabilidade e testes destrutivos (Exclusive);

 - Determinação de um prazo máximo fixo para cada fase dos projetos;

 - Sugestões para otimização temporal, especialmente em casos de testes exclusivos.

#### Implementação do Sistema

&emsp;A solução será projetada para atender dois perfis principais de usuários internos na Volkswagen:

 - **Requisitante**: Usuários que registrarão as demandas específicas dos testes;

 - **Consolidador**: Usuários responsáveis pela validação e aprovação das demandas inseridas.

&emsp;Uma interface web, integrada à intranet corporativa da empresa, será proposta para facilitar a interação destes usuários com o sistema, permitindo o registro claro e eficiente das demandas e visualização dos resultados otimizados.

#### Avaliação e Monitoramento

&emsp;A eficiência do algoritmo a ser desenvolvido será avaliada comparativamente ao método manual atualmente utilizado pela Volkswagen, considerando KPIs específicos, tais como número de veículos necessários por projeto, percentual de uso dos veículos e redução no número total de veículos empregados. Pretende-se implementar um dashboard visual para acompanhar essas métricas e fornecer insights contínuos sobre a eficiência operacional do sistema.

---

## Trabalhos Relacionados

&emsp;GRADIŠAR e GLAVAN (2020) discutem um problema enfrentado por uma indústria de processamento de aço, que precisa otimizar sua produção levando em consideração restrições complexas de materiais, datas de entrega e lotes de produção. Os sistemas padrão de planejamento (MRP) não são suficientes para solucionar esse problema, pois não integram todas as etapas da cadeia produtiva, o que pode acarretar desperdícios e retrabalho.

&emsp;Para resolver isso, os autores modelam o problema como uma variante generalizada do Bin Packing Problem (BPP), um problema clássico de otimização combinatória em que itens devem ser alocados em "bins" (recursos) sem ultrapassar uma capacidade limite, minimizando assim a quantidade de bins usados. Trazendo à realidade do projeto, os carros são os bins, ou seja, o recurso que deve ser minimizado.

&emsp;Neste caso, os "itens" são ordens de serviço, os "bins" são lotes de matéria-prima, e a ideia é agrupar ordens semelhantes (com características em comum) para serem produzidas juntas com o menor desperdício possível, respeitando datas de entrega e disponibilidade dos materiais. Levando em consideração esses aspectos, há uma relação deste problema com o que está sob desenvolvimento. Isso se dá quando se considera que os testes devem ser agrupados, testes estes que devem possuir características semelhantes — e, após isso, devem ser alocados em carros, levando sempre em consideração a função objetiva, que é minimizar gastos com o bin em questão, que são os carros a serem produzidos para os testes.

&emsp;A solução do artigo envolve:

* Agrupamento de ordens com características comuns.

* Respeito a restrições temporais (datas de entrega).

* Minimização do número de grupos/lotes utilizados (reduzindo refugo e melhorando eficiência).

* Uso de formulações personalizadas de programação inteira com restrições suaves (quando necessário).

&emsp;GONZÁLEZ-FELIU e PERBOST (2021) abordam o desafio da entrega last-mile, que se refere à última etapa da entrega do produto (geralmente ao cliente), em países em desenvolvimento, onde as empresas precisam distribuir produtos para inúmeras lojas pequenas (nanostores) em áreas densamente povoadas. Como essas lojas mantêm estoques limitados, para evitar desperdícios e gastos com armazenamento, as entregas precisam ser frequentes e envolver uma grande variedade de produtos de diferentes fornecedores em veículos pequenos.

&emsp;Para solucionar esse problema, os autores o modelam como um Bin Packing Problem com Categorias Compatíveis (BPCC), uma variante do clássico problema Bin Packing (BPP), onde os itens pertencem a diferentes categorias de produtos (como produtos de limpeza, alimentos enlatados, laticínios, etc.) e, devido a riscos de contaminação, certas categorias não podem ser transportadas no mesmo veículo. Trazendo isso à realidade do projeto, os carros são os bins que precisam ser utilizados de forma eficiente.

&emsp;Neste caso, os "itens" são os produtos a serem entregues, os "bins" são os veículos de entrega, e o objetivo é minimizar o número de veículos necessários, respeitando tanto as restrições de capacidade desses carros quanto as incompatibilidades entre categorias de produtos, das quais algumas não devem ser transportadas juntas. Relacionando com o projeto, ao considerar que os testes automotivos também precisam ser agrupados de acordo com características compatíveis e então alocados em carros de teste específicos, sempre visando minimizar o número total de veículos necessários. Essas características fazem com que, principalmente, a parte dos algoritmos que lida com as restrições para agrupar esses testes de forma que não haja equívocos ou incompatibilidades indesejadas entre os tipos de testes seja a mais relevante. Sendo assim, essa é a parte principal da qual se pode aproveitar desse algoritmo para implementação no projeto.

&emsp;A solução do artigo envolve:

* Formulação matemática para o BPCC com matriz de compatibilidade entre categorias;

* Desenvolvimento de uma heurística Variable Neighborhood Search (VNS) para resolver instâncias grandes do problema;

* Uso de diferentes operadores de vizinhança e procedimentos de busca local, os quais impedem que o algoritmo encontre soluções não ótimas. O operador de vizinhança impacta diretamente nos resultados, evitando que o algoritmo fique preso em soluções ruins.

&emsp;BRANDÃO & PEDROSO (2020) abordam o desafio de resolver problemas de empacotamento (Bin Packing) e corte de estoque, que consistem em alocar eficientemente itens de diferentes tamanhos em recipientes com capacidade limitada, minimizando o número de recipientes utilizados. Esses problemas são comuns em contextos industriais e logísticos, especialmente quando há restrições complexas, como diferentes tipos de itens ou exigências adicionais nas combinações permitidas.

&emsp;Para solucionar esse problema, os autores o modelam por meio de uma formulação geral baseada em fluxo em arcos (arc-flow), com compressão de grafos, que representa de forma compacta todos os padrões válidos de empacotamento. Essa técnica permite lidar com múltiplas restrições simultaneamente, tornando o modelo aplicável a diversas variações do Bin Packing Problem (BPP), como empacotamento de vetores e problemas com conflitos. Trazendo isso à realidade do projeto, os carros são os bins que precisam ser utilizados de forma eficiente, respeitando diferentes restrições de agrupamento.

&emsp;Neste caso, os "itens" são os testes que devem ser alocados, os "bins" são os veículos de teste, e o objetivo é minimizar o número de veículos utilizados, respeitando tanto as limitações de dias úteis nos quais o carro está disponível quanto as incompatibilidades entre os tipos de testes.

A solução do artigo envolve:

* Formulação matemática geral via modelo arc-flow, capaz de lidar com múltiplas restrições simultaneamente, como é o caso do projeto em desenvolvimento, uma vez que há diversas restrições para que os testes sejam divididos e separados em "subconjuntos" compatíveis;

* Utilização de técnicas de compressão de grafos para reduzir o espaço de busca, o que torna o modelo computacionalmente viável mesmo para entradas de grande escala.

&emsp;A seguir, apresenta-se uma tabela comparativa que resume os principais aspectos de cada trabalho, destacando o ponto forte de cada abordagem no contexto do projeto:

| Critério / Trabalho                  | Gradišar & Glavan (2020)                        | González-Feliu & Perbost (2021)                          | Brandão & Pedroso (2020)                                    |
| ------------------------------------ | ----------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------------- |
| **Tipo de problema**                 | Bin Packing com agrupamento e janelas de tempo  | Bin Packing com categorias incompatíveis (BPCC)          | Arc-flow com múltiplas restrições (Bin Packing + conflitos) |
| **Aplicação original**               | Indústria de processamento de aço               | Logística urbana para nanostores                         | Empacotamento e corte de estoque em logística               |
| **Itens**                            | Ordens de serviço                               | Produtos de diferentes categorias                        | Itens com diferentes dimensões                              |
| **Recursos (bins)**                  | Lotes de matéria-prima                          | Veículos de entrega                                      | Recipientes / veículos                                      |
| **Objetivo**                         | Minimizar lotes usados, respeitando restrições  | Minimizar veículos utilizados com categorias compatíveis | Minimizar recipientes com conflitos e restrições diversas   |
| **Restrições tratadas**              | Datas de entrega, agrupamentos, disponibilidade | Compatibilidade entre itens, capacidade dos veículos     | Dias úteis, incompatibilidades entre tipos de itens         |
| **Técnica utilizada**                | Programação Inteira personalizada               | Heurística VNS com operadores de vizinhança              | Modelo arc-flow com compressão de grafos                    |
| **Ponto forte para o projeto atual** | Agrupamento eficiente com múltiplas restrições  | Tratamento de incompatibilidades entre tipos de testes   | Modelo flexível e escalável com alto poder de generalização |

---
## Resultados

&emsp;Os resultados a seguir referem-se à aplicação de um algoritmo desenvolvido para o problema de alocação de testes em veículos. A abordagem utilizada consiste em um método guloso para gerar uma solução inicial, seguido de um algoritmo de Local Search para aprimorar essa alocação.

&emsp;A base de dados utilizada nos experimentos contempla três tipos de testes: Durability, TE-Pool e Exclusive. Os testes da categoria Durability (107 testes, representando 19% do total) não permitem sinergia, isto é, cada teste precisa de um carro exclusivo. Já os testes das categorias TE-Pool e Exclusive podem fazer sinergia, ou seja, podem ser agrupados em um mesmo carro desde que respeitadas as restrições técnicas.

&emsp;Dessa forma, foram definidas três configurações distintas de alocação, que variam de acordo com as possibilidades de sinergia entre os grupos:

* Configuração 1 — Sinergia Total: Permite sinergia entre os testes das categorias TE-Pool e Exclusive, além da sinergia interna dentro de cada grupo. Apenas os testes Durability seguem sendo alocados individualmente.
* Configuração 2 — Sinergia Parcial com Exceção de Exclusive: Permite sinergia apenas entre os testes TE-Pool. Os testes Exclusive e Durability são alocados individualmente.
* Configuração 3 — Sinergia Interna por Grupo: Permite sinergia somente dentro de cada grupo (TE-Pool com TE-Pool e Exclusive com Exclusive). Novamente, os testes Durability são tratados de forma isolada.

&emsp;Assim, em cada configuração, a alocação de veículos será influenciada pela quantidade de testes que podem ser agrupados, impactando diretamente no número final de carros utilizados.

&emsp;A seguir, apresentamos os gráficos com os resultados para cada uma dessas configurações. O Gráfico 1 mostra a quantidade total de carros necessários em cada cenário:

<div align="center">

<sub>Figura 1 - Gráfico de Quantidade de Carro por Configurações</sub>

![Gráfico de Barras](assets/artigo/output.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

#### Total de carros por configuração

| Configuração 1 | Configuração 2 | Configuração 3 | Pior Caso  |
|----------------|----------------|----------------|------------|
| 355            | 399            | 382            | >600       |
------------------------------------

&emsp;Observa-se que a Configuração 1, que permite o maior número de sinergias, é a que demanda menos carros (355 no total). Isso ocorre porque essa configuração possibilita o agrupamento de um maior número de testes, aproveitando melhor a capacidade de cada veículo.

&emsp;Esse padrão também pode ser verificado no Gráfico 2, que mostra a quantidade de testes com possibilidade de sinergia em cada configuração. Quanto maior essa quantidade, maior a eficiência do algoritmo na redução do número de carros.

<div align="center">

<sub>Figura 2 - Gráfico de Quantidade de Testes por Configuração</sub>

![Gráfico de Barras](assets/artigo/plot.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

#### Quantidade de testes com possibilidade de sinergia por configuração

| Configuração 1 | Configuração 2 | Configuração 3 | Pior Caso  |
|----------------|----------------|----------------|------------|
| 557            | 419            | 557            | 0          |
------------------------------------

&emsp;Por fim, o Gráfico 3 apresenta a comparação entre os resultados obtidos pelo algoritmo e aqueles provenientes de alocações realizadas manualmente, evidenciando a eficiência da abordagem automatizada. Além de alcançar resultados semelhantes ou até superiores, o algoritmo executa a tarefa em poucos segundos, enquanto a alocação manual pode levar diversas horas de trabalho humano.
&emsp;Destaca-se, por exemplo, que na Configuração 1, que contempla o maior número de combinações possíveis entre os testes, a alocação manual não pôde ser concluída em tempo viável. Por esse motivo, o valor correspondente aparece como zero no gráfico, indicando a inviabilidade prática dessa abordagem frente à complexidade da configuração.

<div align="center">

<sub>Figura 3 - Manual x Algoritmo</sub>

![Gráfico de Barras](assets/artigo/manual.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

#### Comparação Alocação Manual VS. Algoritmo

|                | Algoritmo      | Manual         |
|----------------|----------------|----------------|
| **Configuração 1** | 355            | 0              |
| **Configuração 2** | 382            | 388            |
| **Configuração 3** | 399            | 393            |
------------------------------------


### ANÁLISE E DISCUSSÃO

&emsp;Sob esse prisma, com base nos resultados obtidos, é possível tirar conclusões sobre as situações em que o algoritmo se sai melhor ou pior do que o trabalho manual, além de identificar possíveis mudanças para melhorar seu desempenho.

&emsp;No que diz respeito ao tempo de execução, o algoritmo apresentou resultados bem superiores ao processo manual. Como visto no primeiro gráfico, mesmo em cenários maiores, o tempo de processamento foi irrelevante, mostrando resultados em segundos. Isso mostra que o algoritmo é eficiente e se adapta bem ao crescimento do problema, o que é fundamental para aplicações práticas.

&emsp;Sobre o número de carros utilizados, o desempenho foi geralmente positivo. Em muitos casos, o algoritmo conseguiu reduzir a quantidade de carros em comparação com a alocação feita manualmente, como apresentado na Figura 3, na configuração 2, ficando 6 carros a frente do manual. Porém, em alguns cenários específicos, ele utilizou mais carros do que o esperado. Isso pode estar relacionado à ordem em que os testes são processados na heurística gulosa, à forma como a busca local tenta ajustar soluções sem desfazer decisões anteriores e também ao menor número de sinergias possíveis entre os testes nesses casos. Além disso, por ser uma abordagem gulosa, o algoritmo pode acabar ficando preso em mínimos locais, que não correspondem ao mínimo global de uso de recursos. Algo que provavelmente aconteceu na configuração 3, onde o algoritmo apresentou um valor levemente superior ao manual, com 6 carros a mais.

&emsp;De forma geral, os testes indicam que o algoritmo é eficiente e pode substituir o trabalho manual em diversas situações. Apesar disso, os casos em que ele usou mais carros indicam que ainda há espaço para melhorias. Algumas ideias incluem refinar os critérios de escolha do carro durante a alocação inicial, ou permitir que a busca local explore mais possibilidades de realocação sem aumentar tanto a complexidade.

## Referências Bibliográficas

1. GRADIŠAR, Dejan; GLAVAN, Miha. Material Requirements Planning Using Variable-Sized Bin-Packing Problem Formulation with Due Date and Grouping Constraints. Processes, Basel, v. 8, n. 10, p. 1246, 2020. Disponível em: https://www.mdpi.com/2227-9717/8/10/1246. Acesso em: 25 maio 2025.

2. SANTOS, Luiz F. O. M. et al. A Variable Neighborhood Search Algorithm for the Bin Packing Problem with Compatible Categories. Expert Systems with Applications, [S.l.], v. 124, p. 209–225, 2019. Disponível em: https://arxiv.org/pdf/1905.03427. Acesso em: 28 maio 2025.

3. BRANDÃO, Filipe; PEDROSO, João P. Bin Packing and Related Problems: General Arc-flow Formulation with Graph Compression. European Journal of Operational Research, [S.l.], v. 243, n. 3, p. 691–705, 2015. Disponível em: https://arxiv.org/pdf/1310.6887. Acesso em: 28 maio 2025.