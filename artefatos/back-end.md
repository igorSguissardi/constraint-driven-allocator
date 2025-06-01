# Documentação do Back-end

## Sumário
1. [Introdução](#introdução)
2. [Principais Funcionalidades](#principais-funcionalidades)
3. [Fluxos e Arquitetura](#fluxos-e-arquitetura)
4. [API Swagger](#api-swagger)
5. [Integração entre Backend e Algoritmo](#integração-entre-backend-e-algoritmo)
6. [Testes Unitários](#testes-unitários)
   - [Testes do Algoritmo](#testes-do-algoritmo)
   - [Justificativa para o Foco nos Testes do Algoritmo](#justificativa-para-o-foco-nos-testes-do-algoritmo)
7. [Guia de Execução](#guia-de-execução)
   - [Como Rodar o Back-end](#como-rodar-o-back-end)
   - [Como Rodar o Algoritmo](#como-rodar-o-algoritmo)
   - [Execução dos Testes](#execução-dos-testes)

## Introdução

O back-end do projeto foi desenvolvido utilizando o framework Nest.js, uma escolha que proporciona uma arquitetura escalável e bem estruturada para a aplicação. Ele funciona como o núcleo do sistema, gerenciando não apenas o acesso aos dados armazenados no banco de dados PostgreSQL, mas também a integração com o algoritmo de otimização desenvolvido em Python.

A estrutura do back-end segue o padrão modular do Nest.js, com controladores, serviços e módulos bem definidos, cada um com responsabilidades específicas. Esta abordagem facilita a manutenção e a escalabilidade do código.

## Principais Funcionalidades

O back-end possui as seguintes funcionalidades principais:

1. **Gestão de Usuários**: Autenticação e autorização de usuários no sistema, com diferentes níveis de acesso.

2. **Gestão de Projetos**: Criação, edição, listagem e remoção de projetos de testes.

3. **Gestão de Componentes de Veículos**: Manipulação de entidades dos motores, deslocamentos, potências, câmbios e emissões.

4. **Gestão de Requisições**: Controle das requisições de testes feitas por diferentes áreas de solicatação de requisitantes.

5. **Gestão de Carros**: Criação, listagem e gerenciamento dos carros gerados pelo algoritmo.

6. **Gestão de Testes**: Acompanhamento dos testes realizados nos carros gerados.

## Fluxos e Arquitetura

O fluxo principal da aplicação segue o seguinte padrão:

1. **Criação de Projeto**: Um usuário cria um novo projeto, definindo parâmetros como período, tempo de cada fases e restrições desse projeto.

2. **Cadastro de Requisições**: Usuários cadastram requisições de testes, especificando os componentes necessários.

3. **Geração de Carros**: O sistema integra-se com o algoritmo para gerar a combinação de carros que atenda a todas as requisições.

A arquitetura do sistema é baseada na divisão em módulos do Nest.js, onde cada entidade principal possui:

- **Controllers**: Responsáveis por receber as requisições HTTP e repassá-las aos serviços.
- **Services**: Contêm a lógica de negócio da aplicação.
- **Models**: Definem a estrutura das entidades e seu mapeamento para o banco de dados.
- **DTOs**: Objetos de transferência de dados que validam as entradas da API.

## API Swagger

O back-end implementa documentação utilizando o Swagger, acessível através da rota `/` quando a aplicação (backend) está em execução. Esta documentação é abrangente e detalha:

- Todos os endpoints disponíveis
- Parâmetros necessários para cada requisição
- Formatos de resposta esperados
- Modelos de dados utilizados
- Autenticação necessária

Esta documentação serve como referência tanto para desenvolvedores internos da Volkswagen, quanto para possíveis integrações externas, garantindo que a API seja fácil de entender e utilizar.

## Integração entre Backend e Algoritmo

A integração entre o back-end (Nest.js) e o algoritmo (Python/Flask) é um dos pontos críticos da aplicação. Esta integração funciona da seguinte forma:

1. **Comunicação via API REST**: O algoritmo se comunica com o back-end através de requisições HTTP.

2. **Fluxo de Dados**:
   - O back-end envia ao algoritmo os dados necessários (projeto, requisições, restrições).
   - O algoritmo processa esses dados, aplicando o algoritmo guloso de otimização.
   - Os resultados (carros gerados) são retornados ao back-end, que os armazena no banco de dados.

3. **Tratamento de Erros**: A integração implementa tratamento robusto de erros, garantindo que falhas no algoritmo não comprometam o funcionamento do back-end, faznedo com que o backend e execução do algoritmo funcionem de forma assíncrona.

O algoritmo em si é uma aplicação Flask que:
- Expõe endpoints para execução do algoritmo guloso
- - /run-greedy-algorithm/<:projectId>?classifications=1
- - Onde é passado o id do projeto e as classificações do carro em que o algoritmo vai rodar no caso (1 - TE-Pool, 2 - Exclusive e 3 - Durability), sendo passdos em classifications como parametros.
- Recebe dados do projeto e suas requisições
- Processa esses dados
- Retorna o resultado otimizado (combinação de carros) e realiza as operações de POST no backend para gerar os carros retornados no banco de dados.

## Testes Unitários

### Testes do Algoritmo

O projeto possui uma extensa suíte de testes unitários e de integração focados no algoritmo de otimização. Estes testes garantem a robustez e confiabilidade do componente mais crítico do sistema.

Os testes unitários cobrem:

1. **Funções de Extração de Dados**: Validam que os dados dos projetos são corretamente extraídos e processados.
   - `extract_capacity_limits_from_project`
   - `extract_location_from_project`

2. **Funções de Conversão**: Testam a correta conversão entre formatos de dados.
   - `convert_boolean_to_sn`
   - `map_api_specification_to_algorithm`

3. **Processamento de Dados**: Garantem o correto funcionamento das funções de limpeza e processamento.
   - `limpeza`
   - `separar_definidos_indiferente`
   - `convert_api_data_to_dataframe`

4. **Algoritmo Guloso**: Testam o núcleo do algoritmo de otimização.
   - `aplicar_guloso_dados_definidos`
   - `adicionar_coluna_min_carros`
   - `executar_algoritmo_guloso_completo`

Os testes de integração abrangem:

1. **API Flask**: Verificam o correto funcionamento dos endpoints da API.
   - Endpoint de saúde (`/health`)
   - Endpoint raiz (`/`)
   - Endpoint de execução do algoritmo (`/run-greedy-algorithm/<project_id>`)

2. **Integração Algoritmo-API**: Testam a integração entre o algoritmo e a API Flask.
   - Processamento de projetos reais
   - Filtragem por classificação
   - Tratamento de erros

### Justificativa para o Foco nos Testes do Algoritmo

A estratégia de testes adotada priorizou a cobertura extensiva do algoritmo de otimização pois:

1. **Independência Funcional**: O algoritmo funciona como um serviço independente, o que permite testá-lo de forma isolada e garantir seu correto funcionamento.

2. **Testes de Integração Abrangentes**: Os testes de integração do algoritmo já validam grande parte da interação com o back-end, reduzindo a necessidade de testes duplicados.

3. **Abordagem Pragmática**: A abordagem prioriza os componentes com maior risco e complexidade, maximizando o retorno do esforço de testes.

Os testes de integração entre o algoritmo e a API garantem que, mesmo sem testes unitários específicos para o back-end Nest.js, a integração entre os componentes funciona conforme esperado, realizando uma boa cobertura dos testes tanto no algoritmo quanto para o back-end.

### Documentação do Algoritmo Integrado

#### Algoritmo Guloso + Busca Local

&emsp;Essa seção da documentação se propõe a explicar o algoritmo desenvolvido no arquivo `apps/algoritmo_v1/guloso/scriptGreedy.py`, que traz uma abordagem gulosa em primeira instância e, em seguida, uma dinâmica de busca local para otimizar os resultados adquiridos pelo algoritmo guloso.

&emsp;Primeiramente, vale ressaltar que o objetivo desse algoritmo é, a partir dos testes contidos na `base_dadosV2.xlsx`, encontrar a menor quantidade de carros que são capazes de atender ("cobrir") todos os testes contidos na base. Para criar essas combinações de testes e configurações de carros, o algoritmo deve respeitar algumas restrições definidas pela base e contexto do projeto. Elas são: a capacidade de dias úteis que um carro pode conter — um fator que depende do seu local e fase ("Local" e "Fase" são duas colunas da base de dados); a destrutividade de um teste — cada carro pode conter apenas um teste destrutivo; e, por fim, os testes só podem ser alocados em carros com configurações iguais em todas as colunas, com exceção dos testes com valores indiferentes, que podem fazer sinergia com qualquer valor.

&emsp;O algoritmo está dividido em seis etapas que são executadas de forma subsequente (o _output_ de uma é o _input_ da próxima), por isso a documentação será organizada para explicar cada etapa individualmente. Vale informar que foi utilizada a biblioteca de Python `pandas` para gerenciamento dos dados em tabela. Além disso, a seguir estão as colunas dos dados com uma linha de exemplo para melhor entendimento da documentação:

| Simulação virtual? [S/N] | Simulação física? [S/N] | Teste de bancada? [S/N] | Área Solicitante | Modelo | Fase | Classificação | Local | Car/Body | Teste | Cilindrada | Modelo Motor | Potência[kW] | Câmbio | Emissões | Destrutivo[S/N] | Dias[úteis] |
|--------------------------|-------------------------|-------------------------|------------------|--------|------|----------------|--------|-----------|--------|-------------|----------------|----------------|---------|------------|-------------------|--------------|
| N | N | N | Segurança | Fusca | Pré-serie 2 | Exclusive | Brazil | Car | Segurança | 1.4 | TSI | 100 | Automático 1 | indiferente | S | 80 |

##### 1. Limpeza dos dados

&emsp;A função `limpeza` aplica uma sequência de filtros e remoções para deixar o DataFrame apenas com os registros relevantes dos veículos tipo Car sem atividades de simulação ou teste de bancada. Primeiro, elimina todas as linhas em que haja qualquer forma de simulação (virtual ou física) ou teste de bancada marcado como “S”. Em seguida, mantém somente as solicitações classificadas como TE-Pool ou Exclusive (as classificações de teste que podem fazer sinergia entre si, de acordo com o parceiro) e restringe o dataset ao subtipo “Car/Body” igual a Car. Depois, descarta colunas que não serão usadas na lógica de alocação — indicadores de simulação, corpo do veículo, classificação, área solicitante e modelo — para reduzir a dimensionalidade. Por fim, remove uma linha cuja fase ("Fase") é “z”, que consideramos como um erro nos dados.

##### 2. Divisão entre dois DataFrames

&emsp;A função `separaDFindf` desempenha duas tarefas antes da alocação. Primeiro, ela varre o DataFrame procurando linhas que apresentem o valor “indiferente” em qualquer um dos cinco atributos técnicos — Cilindrada, Modelo Motor, Potência [kW], Câmbio e Emissões (as únicas linhas que têm algum valor como "indiferente"). Esses valores são considerados “flexíveis” (podem fazer sinergia com qualquer outro valor daquela coluna) e são copiadas para `second_df`, ao mesmo tempo em que são removidas do conjunto principal `df`. Em seguida, a função cria a coluna `grupo`: cada linha remanescente em `df` é agrupada por Fase, Local e os mesmos cinco atributos técnicos, recebendo um identificador sequencial alocado na nova coluna `grupo`. Esse identificador permitirá que o algoritmo guloso (a próxima etapa) identifique quais testes podem ser alocados juntos. Por fim, `df` é ordenado pelo número de Dias [úteis] de forma crescente, garantindo que os testes mais curtos sejam processados primeiro. A rotina devolve dois DataFrames: `df`, já rotulado e ordenado, e `second_df`, reservado para ser reinserido posteriormente na etapa de concatenação.

##### 3. Alocação gulosa

&emsp;A função `greedyCar` implementa o algoritmo guloso em cima apenas do DataFrame que não contém valores indiferentes (originado da divisão feita em `separaDFindf`). Ela percorre os grupos do DataFrame, iniciando um contador controle que identifica o carro atualmente em uso e reseta a variável `valortotal`, que soma as horas já alocadas nesse carro. Para cada grupo, consulta-se a capacidade máxima permitida (`capacidade_grupo`) de acordo com o local e a fase da primeira linha desse grupo. Em seguida, itera por todas as requisições do grupo: se o teste não for destrutivo (`Destrutivo[S/N] == "N"`), ele é adicionado ao carro atual sempre que a soma de horas permanecer dentro da capacidade; caso ultrapasse, abre-se um novo carro (incrementando controle) e reinicia-se o acumulador. Para testes destrutivos ("S"), existe uma restrição adicional: o carro só recebe o teste se ainda não contiver outro destrutivo, garantindo o limite de um por carro. Se essa condição não puder ser atendida ou se o limite de horas for excedido, cria-se igualmente um novo carro. Ao final, cada linha do DataFrame recebe o número do carro ao qual foi alocada, devolvendo-se o DataFrame atualizado com a coluna `carro` preenchida, garantindo as restrições de capacidade, destrutividade e sinergia entre testes contidos no mesmo carro.

##### 4. Concatenação entre os DFs

&emsp;Aqui vamos concatenar os DataFrames previamente separados. O `df` principal (output do algoritmo guloso) vai receber em seus carros os testes contidos no `second_df`, que é o DataFrame que contém todos os testes com algum valor "indiferente". Primeiro, ordena `second_df` pelos Dias [úteis], para processar os testes mais curtos antes. Para cada linha a reinserir, identifica-se quais atributos — entre Cilindrada, Modelo Motor, Potência [kW], Câmbio e Emissões — não são “indiferente”; esses campos compõem um filtro que define os grupos compatíveis já existentes em `df`. Dentro de cada grupo elegível, a rotina avalia todos os carros comparando a razão carga / capacidade e descarta carros que já possuam teste destrutivo quando a linha a ser inserida também é destrutiva. O algoritmo escolhe o carro que, além de comportar a nova tarefa sem ultrapassar a capacidade máxima do grupo, apresenta a menor proporção de utilização, procurando equilibrar as cargas. Se encontrar tal carro, a linha recebe seus identificadores (`carro` e `grupo`) e é anexada a `df`; caso contrário, cria-se um novo carro (e, se necessário, um novo grupo) atribuindo identificadores sequenciais. O resultado final é um DataFrame unificado em que todas as requisições — inclusive as originalmente “indiferentes” — estão alocadas ao carro mais adequado ou a um carro recém-criado, respeitando limites de capacidade e a regra de um único teste destrutivo por carro.

##### 5. Identifica quais grupos ainda podem ser otimizados

&emsp;A função `adicionaColunaMinCarros` acrescenta ao DataFrame a coluna `minCarros`, que indica o número mínimo teórico de carros necessários para cada grupo. Inicialmente, define o valor como zero para todas as linhas. Em seguida, percorre cada grupo existente, calcula a capacidade do grupo (com base no local e na fase) e divide a soma total de Dias [úteis] desse grupo por essa capacidade; o resultado é arredondado para cima com `math.ceil`, garantindo um inteiro que representa o menor número de carros capaz de comportar toda a carga. Depois dessa atribuição, a função realiza uma verificação comparando `minCarros` com a quantidade real de carros já alocados. Se um grupo possuir mais carros do que o mínimo calculado, imprime um alerta indicando a diferença — informação útil para a etapa de busca local. Por fim, exibe a contagem total de carros alocados após o algoritmo guloso e devolve o DataFrame com a nova coluna, fornecendo um referencial para avaliar a eficiência da alocação e orientar quais grupos ainda podem ser mais otimizados.

##### 6. Implementa a Busca Local

&emsp;A função `randomLocalSearch` realiza uma busca local aleatória para aperfeiçoar a alocação obtida pelo algoritmo guloso, tentando aproximar o número efetivo de carros do limite teórico `minCarros` em cada grupo. Para cada grupo do DataFrame, a rotina executa até `maxIterations` tentativas de realocação: sorteia dois carros distintos (`carro1` e `carro2`) e escolhe aleatoriamente uma tarefa de `carro1`. Caso a soma dessa tarefa com a carga atual de `carro2` permaneça dentro da capacidade máxima do grupo (consultada em `valor_max_serie`), a tarefa é transferida, reduzindo potencialmente o total de carros ativos. O laço interrompe-se antecipadamente se o grupo já alcançou `minCarros`, se há apenas um carro ou se o grupo está vazio. Após percorrer todos os grupos, a função imprime alertas para qualquer grupo que ainda utilize mais carros do que o mínimo calculado, além de reportar o total de carros alocados ao fim da busca local. O DataFrame devolvido mantém as colunas originais, mas com possíveis reatribuições de carro.

##### Considerações Finais

&emsp;Embora o algoritmo guloso não garanta a solução ótima global para a alocação de carros, sua rapidez de execução e eficiência para esse conjunto de dados justificam sua adoção em nossa plataforma. Reconhecemos, contudo, suas limitações — principalmente a possibilidade de superalocar carros em certos grupos. Por isso, complementamos a heurística inicial com uma etapa de busca local aleatória, que redistribui tarefas pontualmente e reduz a quantidade de carros até se aproximar do limite teórico calculado (`minCarros`). Essa dinâmica oferece um equilíbrio entre desempenho computacional e qualidade da solução, mantendo o tempo de resposta compatível com os requisitos e permitindo ganhos significativos na quantidade de carros criados.

#### Algoritmo de Branch and Bound

&emsp;Esta seção da documentação descreve a modelagem e a implementação do algoritmo de **branch and bound** desenvolvido no diretório `apps/algoritmo_v1/branch-and-bound/branch_and_bound.py`.  

&emsp;Diferentemente do algoritmo previamente documentado, o branch and bound garante um resultado ótimo; contudo, em comparação com o método guloso, apresenta um custo de processamento muito mais elevado, exigindo tempo e capacidade computacional significativamente maiores.  

&emsp;Após a etapa de limpeza — já detalhada na documentação do algoritmo guloso — o código aplica uma lógica destinada a minimizar o número de “conjuntos” que acomodam todos os testes. Primeiramente, separa as requisições em duas categorias: **fixas**, nas quais todos os atributos técnicos estão especificados, e **flexíveis**, marcadas como “indiferente” em pelo menos um atributo. As linhas fixas definem **sinergias**, grupos que compartilham aqueles valores; cada sinergia recebe uma capacidade máxima de horas, determinada pelo país e pela fase do projeto. Em seguida, uma heurística percorre os testes elegíveis em ordem decrescente de duração, criando conjuntos dentro de cada sinergia até preencher a capacidade e, depois, preenchendo lacunas com testes menores, gerando uma solução viável.  

&emsp;Com essa base, o script converte cada conjunto em uma variável binária de um modelo de Programação Linear Inteira, cuja função-objetivo é minimizar o total de conjuntos ativados, utilizando o algoritmo Simplex. As restrições garantem que cada teste apareça em **exatamente um** conjunto. A solução exata é buscada por um esquema de branch and bound que resolve sucessivas relaxações lineares por meio do Simplex: nós cujo limite não melhora a melhor solução inteira conhecida são podados, enquanto nós promissores são ramificados fixando variáveis fracionárias em 0 ou 1. O processo termina quando encontra a solução ótima ou quando atinge o tempo-limite configurado, devolvendo a melhor alocação obtida. Por fim, o script rotula cada teste com fase, sinergia, conjunto interno e um identificador global.  

&emsp;Apesar da implementação dessa lógica, não obtivemos resultados satisfatórios com esse algoritmo, pois sua demanda computacional superou as expectativas e ele não pôde ser executado em tempo hábil. Entre todas as fases de testes (“Protótipo”, “Pré-série 1”, “Pré-série 2” e “Pré-série 3”), ele gerou resultado apenas para a fase **Pré-série 2**; todas as demais excederam o tempo-limite. Por esse motivo, optamos por integrar o algoritmo guloso, que forneceu um resultado dentro dos prazos operacionais.

## Guia de Execução

### Como Rodar o Back-end

1. Abra o terminal e navegue até a pasta do back-end:
   ```bash
   cd apps/backend
   ```
2. Instale as dependências do projeto:
   ```bash
   npm install
   ```

3. Coloque o .env dentro de back-end, veja como o arquivo deve estar configurado a seguir:
   ```bash
   port=5432
   host=dpg-d0meb1be5dus738etvsg-a.oregon-postgres.render.com
   username_db=db_volks_project_user
   password=BFIGQf2MT5FT5hxxafLhm5b31XNqK0SJ
   database=db_volks_project
   ```

4. Inicie o servidor local do back-end:
   ```bash
   npm run start:dev
   ```

### Como Rodar o Algoritmo

#### Opção 1: Com Docker (Recomendado)

1. **Pré-requisitos:**
   - Docker e Docker Compose instalados
   - Backend da aplicação rodando na porta 3000

2. **Executar o serviço:**
   ```bash
   cd apps/algoritmo
   docker-compose up --build
   ```

3. **O serviço estará disponível em:** `http://localhost:5002`

#### Opção 2: Sem Docker (Desenvolvimento)

1. **Pré-requisitos:**
   - Python 3.11+
   - pip

2. **Instalar dependências:**
   ```bash
   cd apps/algoritmo
   pip install -r requirements.txt
   ```

3. **Configurar variáveis de ambiente:**
   ```bash
   export API_HOST=http://localhost:3000
   export FLASK_ENV=development
   export FLASK_DEBUG=1
   ```

4. **Executar a aplicação:**
   ```bash
   python -m app.main
   ```

5. **O serviço estará disponível em:** `http://localhost:5002`

6. **Para rodar o algoritmo, basta acessar na URL declarada acima a seguinte rota:** `/run-greedy-algorithm/1?classifications=1`

7. **Após isso, é necessário aguardar um tempo para que o algoritmo rode.**

### Execução dos Testes unitários

1. **Pré-requisitos:**
   - Python 3.11+
   - pip

2. **Instalar dependências:**
   ```bash
   cd apps/algoritmo
   pip install -r requirements.txt
   ```

3. **Executar a aplicação:**
   ```bash
   cd apps/algoritmo
   python -m pytest -v
   ```
