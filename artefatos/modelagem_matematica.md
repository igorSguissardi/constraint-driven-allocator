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


### Objetivo da Modelagem Matemática

&nbsp;&nbsp;&nbsp;&nbsp; A modelagem matemática tem como objetivo representar, de modo estruturado e quantitativo, o problema de alocação de veículos de teste da Volkswagen do Brasil. Considerando as diferentes variáveis e complexidades envolvidas, como critérios técnicos dos veículos, partes específicas de cada carro e requisitos dos testes, busca-se integrar essas informações, levando em conta as possíveis combinações, sinergias e restrições operacionais.

&nbsp;&nbsp;&nbsp;&nbsp; Sendo assim, o objetivo da modelagem matemática é abstrair essas informações, vindas de um problema real, em um conjunto de equações, variáveis e restrições. Isso permite, por meio de algoritmos, identificar combinações ideais que maximizem a sinergia entre os recursos, minimizando custos e desperdícios. Como os carros que serão testados serão retirados do estoque, a modelagem torna possível minimizar o número de veículos utilizados desse estoque, ou, caso seja necessário, identificar quando algum carro de teste deve ser fabricado pela empresa e quais serão as especificações desse carro que melhor se encaixa a demanda. Além disso, a modelagem viabiliza a escolha do método mais adequado para resolver o problema e encontrar a melhor configuração possível. Sendo assim, essa representação formal é essencial para alcançar os seguintes objetivos principais:

#### Representação precisa do problema real:

&nbsp;&nbsp;&nbsp;&nbsp; A modelagem transforma a alocação manual e descentralizada atual em um modelo matemático estruturado, que captura as restrições (como veículos que não podem estar em dois testes simultaneamente), os critérios de compatibilidade (motor, transmissão, emissões etc.) e as oportunidades de sinergia (veículos que podem ser utilizados em múltiplos testes, sendo reaproveitados). Com isso, torna-se possível identificar as melhores relações entre as demandas e os veículos que as atendem, promovendo um melhor aproveitamento dos recursos disponíveis.

#### Solução otimizada e automatizada:

&nbsp;&nbsp;&nbsp;&nbsp; A partir da modelagem, é possível aplicar algoritmos de Pesquisa Operacional (como programação inteira, algoritmos gulosos ou heurísticas/metaheurísticas) que fornecem soluções eficientes para a alocação de veículos. Isso viabiliza decisões automáticas que minimizam o número de veículos utilizados, maximizam o aproveitamento da frota e reduzem o esforço operacional — tudo isso garantindo que todos os testes sejam atendidos conforme suas especificações técnicas.



### Restrições e Limitações


### Expressões Matemáticas
