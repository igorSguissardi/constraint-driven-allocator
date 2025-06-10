# Análise Detalhada do Algoritmo de Alocação

## 1. Análise de Casos do Algoritmo

### 1.1 Pior Caso

&emsp;O pior caso do algoritmo acontece quando não é possível reutilizar nenhum carro para mais de uma tarefa, fazendo com que cada tarefa precise ser alocada em um carro diferente. Essa situação pode ocorrer quando todas as tarefas são destrutivas (permitindo apenas uma por carro), quando têm tempos muito próximos do limite de capacidade do carro, ou quando pertencem a grupos diferentes com especificidades que impedem compatibilidade.

&emsp;Nessa situação, para n tarefas, o número de carros alocados será Ω(n), com cada tarefa exigindo verificação e controle de capacidade, mantendo custo constante por tarefa.

### 1.2 Melhor Caso

&emsp;O melhor caso acontece quando nenhuma tarefa é destrutiva, todas as tarefas cabem sequencialmente no mesmo carro até atingir a capacidade total, e todas pertencem ao mesmo grupo com configuração compatível.

&emsp;Nesse cenário, o número de carros usados é minimizado (idealmente 1 por grupo) e as tarefas são alocadas sequencialmente, com tempo linear.

### 1.3 Caso Médio

&emsp;No caso médio, temos uma mistura de tarefas destrutivas e não destrutivas, nem todas cabem no mesmo carro, mas parte delas pode ser agrupada. A alocação ocorre com alguma reutilização de carros, mas exige divisão intercalada entre criar novo carro e reaproveitar um existente.

&emsp;O custo é θ(n), mas a constante oculta depende da distribuição de tempos e tipo de teste.

## 2. Análise de Complexidade

### 2.1 Complexidade nos Diferentes Casos

&emsp;Para n tarefas, o algoritmo apresenta as seguintes características:

- O laço externo percorre todos os grupos (G)
- Para cada grupo, percorremos todas as tarefas (T) do grupo
- Em cada iteração, fazemos operações de verificação e alocação constantes

&emsp;Dessa forma, temos:

- **Complexidade no pior caso**: O(n)
- **Melhor caso**: Ω(n)
- **Caso médio**: θ(n)

&emsp;Como n é o número total de tarefas e cada tarefa é alocada apenas uma vez, a complexidade é linear, embora o comportamento varie conforme a estrutura dos dados.

## 3. Invariante do Laço e Justificativa

### 3.1 Funcionamento do Laço Principal

&emsp;O algoritmo centralmente guloso itera sobre os grupos formados e, dentro de cada grupo, sobre as tarefas ordenadas por menor valor de "Dias úteis", buscando alocar cada tarefa sequencialmente em um carro respeitando as restrições de capacidade máxima de dias úteis por carro e apenas um teste destrutivo por carro.

&emsp;O laço principal funciona da seguinte forma:

```python
for index, row in df[df["grupo"] == grupo].iterrows():
    ...
```

### 3.2 Invariante do Laço

&emsp;**Invariante**: Antes de cada iteração do laço, todas as tarefas previamente alocadas para o grupo atual respeitam a capacidade do carro e a regra de exclusividade de testes destrutivos por carro.

### 3.3 Justificativa do Invariante

&emsp;Esse invariante garante que a construção da solução parcial em cada passo já é válida, permite estender a solução incrementalmente sem violação e reflete as condições principais de viabilidade do problema.

### 3.4 Demonstração da Corretude por Indução

#### Base da Indução

&emsp;A solução parcial inicial está vazia e satisfaz o invariante trivialmente.

#### Hipótese Indutiva

&emsp;Assumimos que após i iterações, a alocação é válida e o invariante se mantém.

#### Passo Indutivo

&emsp;Na iteração i+1, o algoritmo verifica se a tarefa atual cabe no carro considerando tanto a capacidade quanto a regra de destrutivos. Se couber, ela é alocada; caso contrário, um novo carro é criado com a tarefa, iniciando uma nova alocação válida.

&emsp;Dessa forma, o invariante é mantido em todas as iterações.

## 4. Demonstração Formal da Corretude

### 4.1 Objetivo da Demonstração

&emsp;O objetivo é mostrar que o algoritmo sempre retorna uma alocação válida que respeita:

- A capacidade máxima de cada carro
- A regra de apenas um destrutivo por carro
- A alocação de todas as tarefas

### 4.2 Prova por Indução Matemática

#### Base da Indução

&emsp;A solução inicial vazia satisfaz todas as restrições por vacuidade.

#### Hipótese Indutiva

&emsp;Assumimos que até a iteração i, todas as tarefas estão corretamente alocadas respeitando as restrições.

#### Passo Indutivo

&emsp;Para a tarefa i+1, o algoritmo:

- Verifica a capacidade do carro atual
- Se a tarefa for destrutiva, verifica se há outro destrutivo no carro
- Se houver violação de qualquer restrição, cria um novo carro com alocação segura

&emsp;Portanto, a tarefa i+1 é corretamente alocada e o invariante persiste.

### 4.3 Conclusão da Demonstração

&emsp;Por indução matemática, ao final de todas as iterações:

- Nenhum carro excede a capacidade máxima
- Nenhum carro tem mais de um teste destrutivo
- Toda tarefa foi alocada corretamente

### 4.4 Corretude Total do Algoritmo

&emsp;O algoritmo apresenta corretude total porque:

- Sempre termina (a entrada é finita)
- A alocação final respeita todas as restrições
- A saída é sempre uma solução válida

&emsp;Portanto, o algoritmo é formalmente correto e garante uma solução válida para o problema de alocação de tarefas em carros.