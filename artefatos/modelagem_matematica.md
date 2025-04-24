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

#### 2.1. Variáveis eliminatórias (parâmetro)
##### Colunas iniciais (1ª a 3ª colunas)
&nbsp;&nbsp;&nbsp;&nbsp; Contêm marcadores que indicam se determinado teste pode ou não ser incluído na sinergia.

- Caso contenham o valor “S”, o teste é automaticamente eliminado da possibilidade de agrupamento.

- São consideradas filtros iniciais para a viabilidade de sinergia.

##### Coluna car/body
&nbsp;&nbsp;&nbsp;&nbsp; Determina se o teste será realizado com um carro.

- Somente testes com valor igual a “car” podem ser considerados para sinergias.

- Representa uma condição básica de elegibilidade.

#### 2.2. Variáveis de compatibilidade (parâmetro de igualdade)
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


### Expressões Matemáticas
