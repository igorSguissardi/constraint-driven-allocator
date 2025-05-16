### Descrição do algoritmo implementado

&emsp; Para a resolução desta versão simplificada do problema, optou-se inicialmente pela utilização de um algoritmo de busca local, principalmente devido à sua facilidade de implementação e à capacidade de encontrar soluções subótimas próximas da ideal.

&emsp;  A busca local se mostra particularmente adequada para esse tipo de problema, pois permite encontrar boas soluções em espaços de busca grandes e complexos, como é o caso da alocação de testes em carros, considerando a restrição de até 200 dias úteis por carro. Como o objetivo é minimizar o número de veículos utilizados, e o uso de métodos exatos se torna inviável à medida que a quantidade de testes cresce, a busca local se destaca por navegar eficientemente entre soluções viáveis, realizando pequenas alterações iterativas que melhoram progressivamente a qualidade da solução.

&emsp; Técnicas como o Simulated Annealing (SA) introduzem aleatoriedade controlada, o que ajuda a escapar de mínimos locais e aumenta a chance de alcançar soluções mais próximas do ótimo global. Isso torna a abordagem não apenas eficiente, mas também flexível e adaptável a novas restrições, sendo uma boa escolha inicial, especialmente quando se busca equilíbrio entre qualidade da solução e tempo de execução.

&emsp; O algoritmo desenvolvido foi inspirado nas abordagens clássicas do Problema de Empacotamento Unidimensional (PEU), conforme discutido na literatura, especialmente em soluções baseadas em modelos matemáticos e metaheurísticas como o SA. Embora a essência do problema seja semelhante, nossa aplicação difere em um aspecto importante: enquanto o PEU tradicional lida com pesos fracionários, nosso modelo opera exclusivamente com valores inteiros. Essa característica impacta diretamente a modelagem matemática e a estrutura de codificação, exigindo adaptações específicas.

&emsp;   A escolha do PEU como base foi estratégica, uma vez que ambos os problemas compartilham desafios típicos de otimização combinatória e são classificados como NP-difíceis. As estratégias de modelagem empregadas no PEU serviram como ponto de partida para a definição das variáveis, restrições e função objetivo da nossa implementação. Especificamente, aproveitou-se a ideia de minimizar o número de subconjuntos respeitando uma capacidade máxima, ajustando-a ao contexto discreto da aplicação.

&emsp;  Por fim, abordagens heurísticas como o First Fit Decreasing (FFD), amplamente utilizadas no PEU, foram combinadas com o SA para a construção do nosso algoritmo. O FFD é empregado inicialmente para gerar uma boa solução de forma rápida, que depois é refinada por meio do SA, buscando melhorias adicionais e, principalmente, evitando que o algoritmo fique preso em soluções subótimas, uma das limitações clássicas da busca local.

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




