# Value Proposition Canvas

&emsp;A proposta de valor define como o projeto soluciona, na prática, os desafios da Volkswagen no gerenciamento de sua frota de veículos de teste. Focamos em automatizar, centralizar e otimizar a criação e a alocação desses veículos, reduzindo esforço operacional, minimizando custos e apoiando decisões estratégicas fundamentadas em dados.

&emsp;Essa proposta alinha toda a equipe às necessidades reais das áreas requisitantes e consolidadoras, servindo como referência para funcionalidades e entregáveis.

<img src="assets\value_proposition_canvas.png"  class="img-responsive" alt="parâmetros simulação" width="700">

| Elemento              | Descrição                                                                                                                                                                                          |
|-----------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Pains**             | Processo manual de agrupamento de testes, decisões estratégicas pouco suportadas, dados dispersos, risco de perda de informações e baixa eficiência operacional.                                     |
| **Gains**             | Alocação automática fundamentada em critérios técnicos, dados centralizados, redução de esforço e custos, dashboards com KPIs para decisões rápidas.                                                |
| **Jobs dos Clientes** | Planejar a frota, organizar o cronograma de uso dos veículos, registrar e validar requisições de teste, consolidar essas requisições para análise.                                                  |
| **Pain Relievers**    | Base de dados única para veículos/testes, algoritmo de alocação que considera fases, locais e sinergias, controle de versões e rastreabilidade de alterações.                                        |
| **Gain Creators**     | Aplicação web com dashboards e gatilhos para rodar o algoritmo, relatórios de otimização de frota, repositório de histórico de alocações para aprendizado contínuo.                                 |
| **Products/Services** | Algoritmo de otimização das alocações, banco de dados relacional hospedado na infraestrutura VW, aplicação web corporativa acessível na intranet.                                                    |

## Customer

### Pains

#### 1. Gestão Manual e Ineficiente da Frota
&emsp;Agrupar testes em um mesmo carro exige múltiplas planilhas e validações manuais, além de refazer cálculos sempre que surgem novas demandas.

#### 2. Dificuldade na Tomada de Decisão Estratégica
&emsp;Sem um algoritmo que indique a melhor combinação teste-veículo, as equipes dependem de experiência individual, arriscando escolhas subótimas.

#### 3. Pouca Visibilidade e Controle de Dados
&emsp;Especificações de motor, emissões e fases do projeto estão espalhadas em fontes distintas; isso dificulta consultas rápidas para verificar compatibilidades.

#### 4. Dificuldade para Análise Estratégica
&emsp;Identificar sinergias (ex.: agrupar TE-Pool com durabilidade na mesma rota) demanda análise linha a linha, consumindo tempo e elevando custos.

#### 5. Risco de Perda de Dados ou Informações Duplicadas
&emsp;Planilhas diferentes podem conter versões conflitantes de um mesmo teste, gerando retrabalho na consolidação.

### Gains

#### 1. Otimização da Alocação de Veículos
&emsp;O algoritmo respeita fase, local, Car/Body e demais restrições, devolvendo a lista mínima de carros que cobre todas as demandas do período de investigação.

#### 2. Centralização e Facilidade de Acesso às Informações
&emsp;Veículos, testes e histórico de alocações ficam em um só repositório, permitindo filtros por projeto, fase ou KPIs, e exportações para apresentações executivas.

#### 3. Redução de Esforço Operacional
&emsp;As equipes requisitantes cadastram os testes; o consolidador aprova e dispara o algoritmo, eliminando reconciliações manuais.

#### 4. Redução de Custos Operacionais
&emsp;Menos veículos montados, rotas unificadas e reuso de carros entre fases diminuem gastos com montagem, logística e manutenção.

#### 5. Suporte na Tomada de Decisão Estratégica
&emsp;Dashboards exibem KPIs (ex.: % de ocupação por fase) e simulam cenários “e se”, auxiliando a diretoria a priorizar projetos.

### Jobs dos Clientes

#### 1. Planejamento da Criação da Frota
&emsp;Selecionar o conjunto mínimo de veículos que atenda às demandas dentro dos prazos de cada fase.

#### 2. Organização da Ordem de Utilização do Carro
&emsp;Sequenciar equipes e testes em cada veículo para aproveitar janelas de disponibilidade.

#### 3. Envio das Requisições de Testes
&emsp;Registrar requisitos técnicos (cilindrada, rota, durabilidade) em um formulário único e padronizado.

#### 4. Organização das Requisições Manualmente
&emsp;Substituído pelo painel de aprovação do consolidador, que consolida tudo antes de rodar o algoritmo.

## Products

### Pain Relievers

#### 1. Centralização e Integração dos Dados da Frota e Demandas
&emsp;Todas as colunas críticas da planilha atual (fase, local, Car/Body, rota, motor, câmbio, dias úteis) são normalizadas em tabelas relacionais, permitindo que o algoritmo consulte compatibilidades em tempo real.

#### 2. Suporte Inteligente para Tomadas de Decisão Estratégica
 &emsp;Relatórios destacam: carros ociosos por fase, testes “exclusivos” que inviabilizam outros e rotas duplicadas; sugerem ajustes antes do congelamento do cronograma.

#### 3. Redução do Risco de Perda ou Duplicidade de Dados
&emsp;Versões de cada teste ficam auditáveis; o sistema rejeita uploads duplicados e registra quem alterou o quê e quando.

### Gain Creators

#### 1. Aplicação Integrada ao Algoritmo e Visualização de Dados
&emsp;O usuário requisitante submete testes; o consolidador aprova; um serviço agenda a execução do algoritmo ao fim do período de investigação; resultados aparecem em dashboards com KPIs e exportação para PowerPoint.

#### 2. Repositório de Dados Corporativo
&emsp;O banco hospeda tabelas **vehicles**, **tests**, **allocations** e **projects**, além de tabelas de referência (fases, locais). Esse repositório é a fonte única de verdade para relatórios corporativos.

### Products and Services

#### 1. Algoritmo de Otimização
&emsp;Implementado em Python, utiliza heurísticas de pesquisa operacional (matching, decomposição por fases) para criar veículos, respeitando rotas, exclusividades e limites de dias úteis. Gera também a ordem sugerida de testes dentro de cada carro.

#### 2. Aplicação
&emsp;Frontend desenvolvido para autenticação corporativa; permissões para Requisitante e Consolidador; dashboards embutidos (Chart.js) mostram KPIs e histórico de otimizações.
