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
