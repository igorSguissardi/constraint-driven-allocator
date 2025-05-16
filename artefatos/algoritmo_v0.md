### Descrição do algoritmo implementado

&emsp; Para a resolução desta versão simplificada do problema, optou-se inicialmente pela utilização de um algoritmo de busca local, principalmente devido à sua facilidade de implementação e à possibilidade de encontrar uma solução sub-ótima, que seja aproximada da ideal, que são as soluções ótimas.

&emsp; Além disso, a busca local se mostra uma boa escolha para esse tipo de problema, pois permite encontrar soluções próximas do ótimo em espaços de busca grandes e complexos — como é o caso da alocação de testes em carros, considerando o limite de dias úteis. Como o objetivo é minimizar o número de carros utilizados, respeitando uma restrição rígida de até 200 dias por carro, o uso de métodos exatos se torna inviável com o aumento da quantidade de testes. Nesse contexto, a busca local é capaz de navegar de forma eficiente entre soluções viáveis, realizando pequenas alterações iterativas e progressivamente melhorando a solução.

&emsp; Além disso, técnicas como Simulated Annealing introduzem aleatoriedade controlada, o que ajuda a escapar de soluções locais ruins e aumenta a chance de encontrar soluções melhores ao longo do tempo. Isso torna a abordagem flexível e adaptável a novas restrições ou ajustes, sendo uma boa primeira abordagem, principalmente porque nesse problema, equilíbrio entre qualidade da solução e tempo de execução é essencial.

&emsp; Esse algoritmo foi inspirado pelas abordagens clássicas do problema do empacotamento unidimensional (PEU), conforme discutido na literatura, especialmente nas soluções baseadas em modelos matemáticos e metaheurísticas, como o Simulated Annealing (SA). Embora a essência do problema seja semelhante, nossa aplicação difere em um ponto importante: enquanto o PEU tradicional trata de empacotamento de itens com pesos fracionários, a nossa abordagem se baseia exclusivamente em valores inteiros. Essa diferença reflete na modelagem, já que o detalhamento dos dados influencia tanto na formulação matemática quanto na estrutura de codificação.

&emsp;  A utilização do PEU como base é um ponto importante, pois o problema apresenta desafios de otimização combinatória próximos ao abordado, sendo igualmente classificado como NP-difícil. As estratégias de modelagem utilizadas na resolução do PEU serviram como ponto de partida para a definição de variáveis, restrições e a função objetivo implementada. Especificamente, a ideia de minimizar o número de subconjuntos respeitando uma capacidade máxima foi aproveitada diretamente, ajustando somente para o contexto inteiro da nossa aplicação.

&emsp; Outro ponto, é que as abordagens de codificação propostas para o PEU, como a heurística First Fit Decreasing (FFD) combinada ao Simulated Annealing, também foram analisadas para a possível implementação do nosso algoritmo. Sendo assim, ao alinhar essa heurística com a metaheurística, o objetivo é, primeiramente, utilizar o FFD para obter uma boa solução inicial de forma rápida. Em seguida, aplicarmos o SA para tentar refinar essa solução, buscando melhorias e, o mais importante, evitando ficar preso em soluções subótimas, que é justamente uma das principais limitações da busca local, ao encontrar uma solução ruim e não conseguir sair dela.

### Testes do algoritmo

**TESTE 1: Verificação da função de limpeza**  

&emsp; O objetivo era garantir que apenas as colunas relevantes para o algoritmo fossem mantidas após o pré-processamento dos dados. Isso foi feito por meio de uma comparação das colunas do dataset original com as colunas resultantes após a limpeza, verificando se apenas as colunas necessárias permanecem. Como resultado, as colunas irrelevantes foram removidas corretamente, restando apenas as colunas essenciais para o processamento dos testes. Vale ressaltar que filtramos justamente os casos em que as três primeiras colunas têm o valor "Não", que se trata dos casos em que não foram realizados testes, o que invalida a realização dos testes em carros reais. Sendo assim, descartamos essa possibilidade. Outro ponto é que também não estamos tratando os casos em que a coluna "Classificação" tenha os valores "Exclusive" e "Durability", que neste primeiro momento não serão tratados em nosso algoritmo.

**TESTE 2: Verificação de restrições do algoritmo guloso**  
&emsp; Esse teste foi realizado com o objetivo de verificar se o algoritmo guloso respeita a restrição de no máximo 200 dias de uso por carro. Após a alocação dos testes, é verificado o total de dias utilizados por cada carro e comparado com o limite estabelecido. Como resultado, todos os carros utilizados ficaram dentro do limite de 200 dias, validando o correto funcionamento da restrição.

**TESTE 3: Comparação de desempenho entre base simulada e real**  
&emsp; Este teste teve como objetivo avaliar o desempenho do algoritmo em diferentes volumes de dados, comparando uma base simulada (10000 linhas) com a base real (431 linhas). Foram medidos os tempos de execução das principais etapas do algoritmo (guloso, organização dos testes, busca local e tempo total) para ambas as bases. Como resultado, o algoritmo apresentou desempenho significativamente melhor na base real, com tempos de execução muito menores, demonstrando escalabilidade adequada. Isso ocorre também por se tratar de uma base consideravelmente menor que a base sintética.

**TESTE 4: Comparação visual entre dados simulados e reais**  
&emsp; Neste teste, o objetivo foi comparar as métricas de utilização dos carros e distribuição dos testes entre a base simulada e a base real. São analisadas métricas como distribuição percentual de utilização dos carros, máximos, mínimos, médias e totais de dias e testes por carro. As métricas mostram diferenças esperadas entre os cenários, validando que o algoritmo é eficiente em diferentes contextos de dados. Além disso, conseguimos ver dados importantes como o "Máximo de dias por carro", que estava dando 375, sendo um número maior que a restrição permitida. Isso nos levou a buscar e resolver o problema. Conseguimos ver também se os carros estão ficando mais cheios ou vazios, o que possibilitará no futuro fazer ponderações e implementar melhorias para que os carros fiquem, quando possível, com menos testes, permitindo assim agrupar testes de "Exclusive" ou "Durability" após todos os testes relacionados ao carro.

### Guia de execução dos testes e do algoritmo

**Para executar os testes:**  
1. Navegue até a pasta `apps/algoritmo_v0/tests`:
   ```
   cd apps/algoritmo_v0/tests
   ```
2. Execute o arquivo de testes:
   ```
   python test_algoritmo.py
   ```

**Para executar o algoritmo:**  
1. Baixe a base de dados (arquivo .csv) disponível apenas para usuários do email Inteli, através do link:  
   https://drive.google.com/file/d/1ZtDpZd1BST2YEFZg29-75R_kVGNa9yUD/view?usp=sharing

2. Coloque o arquivo .csv baixado na pasta `dados` dentro do projeto.

3. Navegue até a pasta do algoritmo:
   ```
   cd apps/algoritmo_v0
   ```

4. Execute o código principal do algoritmo:
   ```
   python algoritmo_v0.py
   ```
5. Após a execução do algoritmo, será gerado um arquivo .txt dentro da pasta dados.



