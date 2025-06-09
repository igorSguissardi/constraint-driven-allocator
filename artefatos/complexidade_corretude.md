# Análise de Complexidade e Corretude do Algoritmo

## 1. Descrição Geral do Algoritmo
<!-- Breve descrição do algoritmo proposto -->
Descreva aqui, de forma resumida, qual é o objetivo do algoritmo, seu funcionamento básico, entradas e saídas.

---

## 2. Análise de Complexidade

### 2.1. Pior Caso
<!-- Explique qual é o cenário de pior caso do algoritmo -->
Descreva o cenário onde o algoritmo executa o maior número possível de operações.

- **Justificativa do pior caso:**  
  Explique por que esse cenário representa o pior desempenho.

- **Análise matemática (complexidade):**  
  A complexidade assintótica no pior caso é **O(...)**.

### 2.2. Melhor Caso
<!-- Explique qual é o cenário de melhor caso do algoritmo -->
Descreva o cenário onde o algoritmo executa o menor número possível de operações.

- **Justificativa do melhor caso:**  
  Explique por que esse cenário representa o melhor desempenho.

- **Análise matemática (complexidade):**  
  A complexidade assintótica no melhor caso é **Ω(...)**.

### 2.3. Caso Médio (Opcional)
<!-- Se aplicável, comente brevemente sobre o caso médio -->
Caso aplicável, pode-se indicar a complexidade média como **Θ(...)**, com justificativa.

---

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
Mostre que, assumindo que o invariante é verdadeiro na iteração `k`, ele continua verdadeiro em `k + 1`.

### 4.3. Término e Correção
<!-- Mostre que quando o laço termina, o invariante implica na corretude do resultado final -->
Demonstre que, após o término do laço, o invariante garante que o algoritmo retornou a resposta correta.

---

## 5. Conclusão
<!-- Resuma a análise -->
O algoritmo é correto e eficiente dentro dos limites analisados. A análise de complexidade mostra os limites superiores e inferiores, e a demonstração formal com o invariante valida sua corretude.

