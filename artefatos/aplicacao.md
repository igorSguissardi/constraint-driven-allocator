# Documentação da Aplicação

## Sumário
1. [Estrutura do Projeto](#estrutura-do-projeto)
2. [Rotas Frontend](#análise-das-rotas-frontend)
3. [Algoritmos Implementados](#algoritmos-implementados)
4. [Documentação de Testes](#documentação-de-testes)
5. [Guia de Execução](#guia-de-execução)
6. [Conclusão](#conclusão)


## Estrutura do Projeto

&emsp;O projeto está organizado nas seguintes pastas principais:

- `/apps/frontend`: Contém todo o código do frontend da aplicação
- `/apps/backend`: Contém todo o código do backend da aplicação
- `/apps/algoritmo`: Contém a implementação principal do algoritmo guloso utilizado na solução final, encapsulado em uma API Flask

## Análise das Rotas Frontend

&emsp;A pasta `/apps/frontend` contém as seguintes rotas principais:

### 1. Autenticação (`/login`)
- **Descrição**: Página de autenticação unificada para requisitantes e consolidadores.
- **Funcionalidades**: Permite que usuários façam login com email e senha, redirecionando-os para suas respectivas interfaces com base no nível de acesso.
- **Controle de Acesso**: Implementa sistema de tokens JWT para gerenciar sessões e permissões.
- **Integração**: Comunica-se com o endpoint de autenticação do backend para validar credenciais.

### 2. Visão do Requisitante

#### 2.1 Home do Requisitante (`/home`)
- **Descrição**: Dashboard principal para usuários com perfil de requisitante.
- **Funcionalidades**: Exibe lista de projetos disponíveis com informações como nome, família, status, data de encerramento e quantidade de testes requisitados.
- **Interações**: Permite navegação para visualização detalhada de projetos e suas requisições.

#### 2.2 Requisições do Projeto (`/requisicoes`)
- **Descrição**: Página para gerenciamento de requisições específicas de um projeto.
- **Funcionalidades**: Lista todas as requisições criadas pelo usuário para o projeto selecionado, incluindo detalhes como data de criação, nome do teste, especificações do veículo e dias úteis necessários.
- **Ações**: Permite criar novas requisições, editar requisições existentes e excluir requisições.

### 3. Visão do Consolidador

#### 3.1 Gerenciamento de Projetos (`/home`)
- **Descrição**: Interface ampliada de gerenciamento de projetos para consolidadores.
- **Funcionalidades**: Além da visualização de projetos existentes, permite a criação de novos projetos e acesso a funcionalidades administrativas.
- **Ações**: Inclui botão para criar novos projetos e ferramentas para gerenciar projetos existentes.

#### 3.2 Visualização de Automóveis (`/veiculos`)
- **Descrição**: Interface para visualização e gerenciamento dos veículos gerados pelo algoritmo.
- **Funcionalidades**: Exibe todos os protótipos de carros criados com suas especificações técnicas e testes associados.
- **Gerenciamento**: Permite visualizar detalhes dos testes alocados e manipular a distribuição de testes entre veículos.

#### 3.4 Detalhes do Veículo (`/veiculo`)
- **Descrição**: Página com informações detalhadas sobre um veículo específico.
- **Funcionalidades**: Mostra especificações técnicas completas e lista todos os testes alocados ao veículo com suas descrições.
- **Ações**: Permite ao consolidador desacoplar testes do veículo para realocação.

## Algoritmos Implementados

Ao longo do desenvolvimento do projeto, foram implementadas diferentes versões do algoritmo de otimização, cada uma com abordagens e características específicas:

### 1. Algoritmo V0 (`/apps/algoritmo_v0`)
- **Abordagem**: Algoritmo guloso com busca local
- **Características**: Versão inicial da implementação que utiliza uma abordagem gulosa para alocação de testes em veículos, seguida de uma fase de otimização por busca local para melhorar a solução.
- **Funcionamento**: O algoritmo agrupa os testes por características técnicas, aloca-os em veículos respeitando restrições de capacidade e aplica uma busca local para tentar reduzir o número total de veículos.
- **Limitações**: Implementação básica com tratamento simplificado das restrições.

### 2. Algoritmo V1 - Guloso (`/apps/algoritmo_v1/guloso`)
- **Abordagem**: Algoritmo guloso refinado
- **Características**: Versão aprimorada do algoritmo guloso que implementa classificação de testes e tratamento mais sofisticado de restrições técnicas.
- **Funcionamento**: Separa testes com requisitos específicos dos "indiferentes", aplica a alocação gulosa e posteriormente integra os testes indiferentes nos veículos existentes quando possível.
- **Melhorias**: Tratamento mais eficiente de testes destrutivos e não-destrutivos, implementação do conceito de capacidade variável por fase.

### 3. Algoritmo V1 - Branch and Bound (`/apps/algoritmo_v1/branch-and-bound`)
- **Abordagem**: Algoritmo exato baseado em Branch and Bound
- **Características**: Implementação de otimização combinatória que garante encontrar a solução ótima (mínimo número de veículos).
- **Funcionamento**: Utiliza um modelo de programação linear inteira e aplica a técnica de branch and bound para explorar o espaço de soluções de forma eficiente.
- **Limitações**: Alto custo computacional para conjuntos de dados grandes, com tempo de execução significativamente maior que as abordagens heurísticas.
- **Status**: Implementação iniciada mas não concluída devido à complexidade e alto custo computacional.

### 4. Algoritmo V2 (`/apps/algoritmo_v2`)
- **Abordagem**: Algoritmo guloso com busca local aprimorada
- **Características**: Versão final selecionada que combina a eficiência do algoritmo guloso com uma fase de otimização por busca local mais sofisticada.
- **Funcionamento**: Agrupa testes por características técnicas, aplica alocação gulosa respeitando limites de capacidade, e realiza busca local iterativa para otimizar a solução.
- **Melhorias**: Tratamento avançado de restrições, cálculo dinâmico de capacidade por fase e localização, e heurísticas mais eficientes para a busca local.

### 5. Algoritmo Final (`/apps/algoritmo`)
- **Abordagem**: Implementação final do algoritmo guloso com adaptações para integração com a API
- **Características**: Versão produtiva do algoritmo encapsulada em uma API Flask, pronta para integração com o sistema principal.
- **Funcionamento**: Recebe dados do backend via API, processa utilizando o algoritmo guloso aprimorado, e retorna a alocação otimizada de testes em veículos.
- **Implementação**: Expõe endpoints RESTful para execução do algoritmo, permitindo parametrização de projetos e classificações de testes.

## Documentação de Testes

### Testes e Validação de Dados

&emsp;Todos os testes foram executados utilizando dados reais extraídos do banco de dados da aplicação, garantindo que as verificações reflitam cenários de uso autênticos. Os conjuntos de dados incluem uma variedade de projetos com diferentes características, fases de desenvolvimento e restrições técnicas, permitindo uma validação abrangente das funcionalidades implementadas.

&emsp;A metodologia de teste incluiu:
- Validação das entradas e saídas de dados em cada componente
- Testes de integração entre as diferentes camadas da aplicação
- Verificação de desempenho do algoritmo com diferentes volumes de dados
- Simulação de cenários de uso específicos reportados pela Volkswagen

&emsp;Esta abordagem permitiu identificar e corrigir potenciais problemas antes da implantação, além de otimizar o desempenho do sistema com base em dados que representam fielmente o ambiente de produção.

### Cenários de Teste

#### Teste 1: Login de Usuário

1. **Cenário**: Login com credenciais válidas
   - **Ação**: Inserir email e senha corretos no formulário de login
   - **Resultado esperado**: Autenticação bem-sucedida e redirecionamento para dashboard
   - **Status**: Aprovado

2. **Cenário**: Login com credenciais inválidas
   - **Ação**: Inserir email e/ou senha incorretos
   - **Resultado esperado**: Mensagem de erro indicando credenciais inválidas
   - **Status**: Aprovado

3. **Cenário**: Acesso a rotas protegidas sem autenticação
   - **Ação**: Tentar acessar diretamente uma URL protegida sem login prévio
   - **Resultado esperado**: Redirecionamento para página de login
   - **Status**: Aprovado

4. **Cenário**: Persistência de sessão
   - **Ação**: Fazer login e recarregar a página
   - **Resultado esperado**: Sessão mantida, sem necessidade de novo login
   - **Status**: Aprovado

#### Teste 2: Funcionalidades do Requisitante

1. **Cenário**: Visualização de projetos disponíveis
   - **Ação**: Acessar a página inicial após login como requisitante
   - **Resultado esperado**: Lista de projetos exibida com informações corretas
   - **Status**: Aprovado

2. **Cenário**: Criação de nova requisição
   - **Ação**: Preencher formulário de criação com dados válidos
   - **Resultado esperado**: Requisição criada com sucesso e visível na listagem
   - **Status**: Aprovado

3. **Cenário**: Edição de requisição existente
   - **Ação**: Modificar dados de uma requisição já criada
   - **Resultado esperado**: Alterações salvas corretamente e refletidas na visualização
   - **Status**: Aprovado

#### Teste 3: Funcionalidades do Consolidador

1. **Cenário**: Criação de novo projeto
   - **Ação**: Preencher formulário de criação de projeto com dados válidos
   - **Resultado esperado**: Projeto criado com sucesso e visível na listagem
   - **Status**: Aprovado

2. **Cenário**: Visualização de carros gerados pelo algoritmo
   - **Ação**: Acessar a página de visualização de automóveis
   - **Resultado esperado**: Lista de carros exibida com especificações e testes associados
   - **Status**: Aprovado

3. **Cenário**: Visualização detalhada de veículo
   - **Ação**: Clicar em um veículo na lista
   - **Resultado esperado**: Página de detalhes exibida com informações completas
   - **Status**: Aprovado

#### Teste 4: Integração Frontend-Backend

1. **Cenário**: Comunicação com API em operações de leitura
   - **Ação**: Carregar listas de projetos, requisições e veículos
   - **Resultado esperado**: Dados carregados corretamente do backend
   - **Status**: Aprovado

2. **Cenário**: Comunicação com API em operações de escrita
   - **Ação**: Criar, editar ou excluir entidades (projetos, requisições)
   - **Resultado esperado**: Alterações persistidas no backend e refletidas no frontend
   - **Status**: Aprovado

3. **Cenário**: Tratamento de erros de API
   - **Ação**: Simular falha na comunicação com o backend
   - **Resultado esperado**: Mensagem de erro apropriada exibida ao usuário
   - **Status**: Aprovado

### Resultados dos Testes

&emsp;Todos os cenários de teste foram executados com sucesso, demonstrando o funcionamento correto da aplicação em todos os casos de uso principais. Pequenos ajustes de interface foram necessários durante o processo, mas foram resolvidos antes da conclusão dos testes.

## Guia de Execução

### Requisitos

- Node.js (v18 ou superior)
- Python 3.8+ (para execução dos algoritmos)
- Docker e Docker Compose (para execução do algoritmo final)

### Iniciando o Backend

1. Navegue até a pasta do backend:
   ```
   cd /apps/backend
   ```

2. Instale as dependências:
   ```
   npm install
   ```

3. Coloque o .env dentro de back-end, veja como o arquivo deve estar configurado, para assim conseguir acessar o banco de dados que está em um servidor do render:
```bash
port=5432
host=dpg-d1cpmper433s73857c2g-a.oregon-postgres.render.com
username_db=db_project_volks_user
password=sZQhWNkM9Fk2hd3dxL3EP8NTAeFKy6Iv
database=db_project_volks
```

4. Inicie o servidor:
   ```
   npm run start:dev
   ```

5. O backend estará disponível em `http://localhost:3000`

### Iniciando o Frontend

1. Navegue até a pasta do frontend:
   ```
   cd /apps/frontend
   ```

2. Instale as dependências:
   ```
   npm install
   ```

3. Inicie o servidor de desenvolvimento:
   ```
   npm run dev
   ```

5. O frontend estará disponível em `http://localhost:3001`

### Executando o Algoritmo

1. **Opção 1: Com Docker (Recomendado)**
   
   Navegue até a pasta do algoritmo:
   ```
   cd /apps/algoritmo
   ```

   Execute o Docker Compose:
   ```
   docker-compose up --build
   ```

   O serviço estará disponível em `http://localhost:5002`

2. **Opção 2: Sem Docker (Desenvolvimento)**
   
   Navegue até a pasta do algoritmo:
   ```
   cd /apps/algoritmo
   ```

   Instale as dependências:
   ```
   pip install -r requirements.txt
   ```

   Configure as variáveis de ambiente:
   ```
   export API_HOST=http://localhost:3000
   export FLASK_ENV=development
   export FLASK_DEBUG=1
   ```

   Execute o serviço:
   ```
   python -m app.main
   ```

   O serviço estará disponível em `http://localhost:5002`

3. **Executando o Algoritmo via API**

   Para executar o algoritmo para um projeto específico, acesse:
   ```
   http://localhost:5002/run-greedy-algorithm/[project_id]?classifications=[class_ids]
   ```
   
   Exemplo para executar o algoritmo no projeto ID 1 com classificação TE-Pool (ID 1):
   ```
   http://localhost:5002/run-greedy-algorithm/1?classifications=1
   ```

### Testando as Versões Anteriores do Algoritmo

Para executar versões anteriores do algoritmo para fins de comparação, para rodar os algoritmos anteriores basta adicionar o .csv da base de demandas de teste na raiz da pasta:

1. **Algoritmo V0**:
   ```
   cd /apps/algoritmo_v0
   python algoritmo_v0.py
   ```

2. **Algoritmo V1 - Guloso**:
   ```
   cd /apps/algoritmo_v1/guloso
   python scriptGreedy.py
   ```

3. **Algoritmo V2**:
   ```
   cd /apps/algoritmo_v2
   python algoritmo_v2.py
   ```

## Conclusão

&emsp;A aplicação desenvolvida atende a todos os requisitos funcionais estabelecidos, demonstrando integração eficiente entre frontend e backend.

&emsp;O sistema apresenta uma interface intuitiva e implementa boas práticas de segurança na autenticação e autorização de usuários.