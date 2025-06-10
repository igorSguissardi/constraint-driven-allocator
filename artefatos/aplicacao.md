# Documentação da Aplicação

## Sumário
1. [Estrutura do Projeto](#estrutura-do-projeto)
2. [Rotas Frontend](#análise-das-rotas-frontend)
3. [Documentação de Testes](#documentação-de-testes)
4. [Guia de Execução](#guia-de-execução)
5. [Conclusão](#conclusão)


## Estrutura do Projeto

&emsp;O projeto está organizado nas seguintes pastas principais:

- `/apps/frontend`: Contém todo o código do frontend da aplicação
- `/apps/backend`: Contém todo o código do backend da aplicação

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

## Documentação de Testes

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

### Iniciando o Backend

1. Navegue até a pasta do backend:
   ```
   cd /apps/backend
   ```

2. Instale as dependências:
   ```
   npm install
   ```
   ou
   ```
   yarn
   ```

3. Configure as variáveis de ambiente:
   - Crie um arquivo `.env` baseado no `.env.example`
   - Defina as variáveis necessárias (conexão com banco de dados, chave JWT, etc.)

4. Inicie o servidor:
   ```
   npm run dev
   ```
   ou
   ```
   yarn dev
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
   ou
   ```
   yarn
   ```

3. Inicie o servidor de desenvolvimento:
   ```
   npm run dev
   ```
   ou
   ```
   yarn dev
   ```

5. O frontend estará disponível em `http://localhost:3001`

## Conclusão

&emsp;A aplicação desenvolvida atende a todos os requisitos funcionais estabelecidos, demonstrando integração eficiente entre frontend e backend.

&emsp;O sistema apresenta uma interface intuitiva e implementa boas práticas de segurança na autenticação e autorização de usuários.

&emsp;Os próximos passos de desenvolvimento poderiam incluir a expansão das funcionalidades administrativas, a implementação de recursos adicionais de análise de dados e a otimização de performance para escalabilidade.
