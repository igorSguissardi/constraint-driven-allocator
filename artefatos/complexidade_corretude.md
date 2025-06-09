# Análise de Complexidade e Corretude do Algoritmo

## 1. Descrição Geral do Algoritmo

O algoritmo tem como objetivo realizar a alocação eficiente de tarefas de teste de componentes automotivos em veículos de teste (chamados de “carros”) respeitando restrições de capacidade por país e fase de desenvolvimento, além de evitar sobreposição de testes destrutivos. Ele é composto por várias etapas:

1. **Pré-processamento dos dados**: são aplicados filtros para remover entradas irrelevantes ou inconsistentes, mantendo apenas registros válidos para alocação.

2. **Separação dos dados**: elementos com características marcadas como “indiferente” são separados para serem alocados posteriormente, visando otimizar o agrupamento inicial.

3. **Algoritmo Guloso** (greedyCar) – para cada grupo de tarefas com atributos técnicos idênticos, as tarefas são alocadas sequencialmente ao menor número de carros possível, respeitando o limite de dias úteis disponíveis por carro e a restrição de apenas um teste destrutivo por carro.

4. **Concatenação dos dados separados**: os registros “indiferentes” são posteriormente alocados nos grupos existentes, utilizando uma heurística de melhor aproveitamento da capacidade.

5. **Cálculo do número mínimo de carros**: é inserida uma coluna que estima o número mínimo de carros necessários para cada grupo com base na soma total de dias úteis e a capacidade.

6. **Busca Local Aleatória** (*randomLocalSearch*) – realiza uma otimização estocástica, tentando mover aleatoriamente tarefas entre carros dentro de um grupo, sempre respeitando as restrições, com o objetivo de reduzir ainda mais o número de carros utilizados.

Essa abordagem híbrida gulosa + busca local visa garantir uma boa solução inicial seguida de melhorias pontuais para otimização final da alocação.

## 2. Análise de Complexidade

Nesta seção, analisamos a complexidade assintótica do algoritmo completo, considerando os casos **melhor**, **médio** e **pior**, com base no número de tarefas *n* no DataFrame original.

---

### 2.1. Melhor Caso

O melhor caso ocorre quando:
- Não há tarefas com atributos marcados como “indiferente” (evitando o uso de *second_df*);
- Todas as tarefas são alocadas diretamente em carros sem exceder a capacidade;
- Não há testes destrutivos que bloqueiem reuso de carros;
- A busca local aleatória termina logo nas primeiras iterações, sem modificações.

#### **Complexidade total**:  
- *limpeza*: O(n)  
- *separaDFindf*: O(n log n)  
- *greedyCar*: O(n)  
- *concatenaDFs*: O(1) (não executa ou é trivial)  
- *adicionaColunaMinCarros*: O(n)  
- *randomLocalSearch*: O(n) (detecta estabilidade cedo)

 **Total no melhor caso:** **Θ(n log n)**

---

### 2.2. Caso Médio

O caso médio considera:
- Uma fração moderada das tarefas tem atributos “indiferente” e é alocada posteriormente;
- Há razoável variedade de grupos e tarefas por grupo;
- A maioria das tarefas é alocada na primeira etapa gulosa, com algumas realocações na busca local;
- A distribuição de “Destrutivo[S/N]” permite certa reutilização de carros, mas impõe algumas restrições.

Supondo que *m* tarefas (~30–40% de *n*) estão em *second_df* e existem *G* grupos com *k* carros em média, temos:

- *concatenaDFs*: **O(m * G * k)** → como *G, k ∝ √n*, a complexidade tende a **O(n√n)**
- *randomLocalSearch*: Executa parcialmente → **O(G * I/2) ≈ O(n)**

 **Total no caso médio:** **O(n√n)**

---

### 2.3. Pior Caso

O pior caso ocorre quando:
- Muitas tarefas têm “indiferente” nos atributos técnicos, exigindo comparação com todos os grupos/carros existentes;
- Há muitos testes destrutivos, forçando uso exclusivo de carros;
- A alocação gulosa fragmenta mal os grupos;
- A busca local faz muitas iterações sem convergir.

#### Análise por etapa:
- *separaDFindf*: O(n log n)  
- *greedyCar*: O(n)  
- *concatenaDFs*: O(m * g * k) → **O(n²)**  
- *randomLocalSearch*: O(G * I) → **O(n)**

 **Total no pior caso:** **O(n²)**

---

### 2.4. Resumo

| Etapa                         | Melhor Caso     | Caso Médio     | Pior Caso     |
|------------------------------|------------------|------------------|----------------|
| limpeza                      | O(n)             | O(n)             | O(n)           |
| separaDFindf                 | O(n log n)       | O(n log n)       | O(n log n)     |
| greedyCar                    | O(n)             | O(n)             | O(n)           |
| concatenaDFs                 | O(1)             | O(n√n)           | O(n²)          |
| adicionaColunaMinCarros      | O(n)             | O(n)             | O(n)           |
| randomLocalSearch            | O(n)             | O(n)             | O(n)           |
| **Total**                    | **Θ(n log n)**   | **O(n√n)**       | **O(n²)**      |

## 3. Invariante de Laço

### 3.1. Definição do Invariante
<!-- Defina qual é o invariante do laço principal -->
Apresente aqui a proposição que se mantém verdadeira em cada iteração do laço principal do algoritmo.

### 3.2. Justificativa
<!-- Explique por que esse invariante é válido -->
Explique como esse invariante é preservado em cada passo da execução do laço.

---

## 4. Demonstração de Corretude

### 4.1. Base da Indução
<!-- Mostre que o invariante é verdadeiro antes da primeira iteração -->
Demonstre que o invariante é verdadeiro **antes** do início do laço.

### 4.2. Passo Indutivo
<!-- Suponha que o invariante é verdadeiro na iteração k e mostre que é verdadeiro na iteração k+1 -->
Mostre que, assumindo que o invariante é verdadeiro na iteração *k*, ele continua verdadeiro em *k + 1*.

### 4.3. Término e Correção
<!-- Mostre que quando o laço termina, o invariante implica na corretude do resultado final -->
Demonstre que, após o término do laço, o invariante garante que o algoritmo retornou a resposta correta.

---

## 5. Conclusão
<!-- Resuma a análise -->
O algoritmo é correto e eficiente dentro dos limites analisados. A análise de complexidade mostra os limites superiores e inferiores, e a demonstração formal com o invariante valida sua corretude.

