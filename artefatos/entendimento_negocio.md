# Entendimento de negócio

## Sumário

[1. Matriz de Avaliação de Valor Oceano Azul](#1-matriz-de-avaliação-de-valor-oceano-azul)  
[2. Matriz de risco](#2-matriz-de-risco)  
[3. Value Proposition Canvas](#3-value-proposition-canvas)
[4.Análise financeira do projeto](#4-análise-financeira-do-projeto)

### 1. Matriz de Avaliação de Valor Oceano Azul

&emsp;A Matriz de Avaliação de Valor Oceano Azul é uma ferramenta estratégica essencial para identificar oportunidades de diferenciação e inovação em relação à concorrência. Ela permite avaliar atributos que os clientes valorizam e, com base nisso, tomar decisões estratégicas para **Reduzir**, **Eliminar**, **Aumentar** ou **Criar** elementos que aumentem o valor percebido pelo cliente. Aplicada ao projeto de otimização da frota de veículos de teste da Volkswagen, essa matriz revela os diferenciais da solução proposta em relação às práticas tradicionais de gestão.

<div align="center">

<sub>Tabela 1 - Tabela de Avaliação de Valor Oceano Azul</sub>

| Atributo de Valor                     | REAC (R/E/A/C) | Nosso Projeto | Gestão Manual | Software Genérico | Justificativa |
|--------------------------------------|----------------|----------------|----------------|--------------------|----------------|
| **Facilidade de Solicitação**        | Criar          | 10             | 3              | 5                  | Interface intuitiva para requisitantes, inexistente nas alternativas. |
| **Velocidade de Alocação**           | Aumentar       | 9              | 2              | 6                  | Algoritmo automatiza decisões em segundos. |
| **Confiabilidade na Alocação**       | Aumentar       | 9              | 4              | 5                  | Baseada em critérios técnicos e históricos, reduz erros. |
| **Centralização da Informação**      | Criar          | 10             | 2              | 4                  | Elimina dispersão entre planilhas e e-mails. |
| **Transparência do Processo**        | Aumentar       | 8              | 3              | 5                  | Dashboards e histórico detalhado disponíveis. |
| **Complexidade Operacional**         | Reduzir        | 2              | 8              | 6                  | Menos passos e menos intervenções humanas. |
| **Custo de Gestão Operacional**      | Reduzir        | 3              | 9              | 7                  | Redução de trabalho manual reduz custo. |
| **Sobrecarga de E-mails/Planilhas**  | Eliminar       | 0              | 9              | 6                  | Comunicação integrada ao sistema. |

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

<div align="center">

<sub>Imagem 1 - Gráfico de comparação, Oceano azul</sub>

![gaficoOceanoAzul](assets/negocio/graficoOceanoAzul.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

#### 1.1 Reduzir

- **Complexidade Operacional:** O fluxo de trabalho é simplificado, com menos etapas manuais e menos intervenções humanas, tornando todo o processo mais ágil e menos sujeito a gargalos.  
- **Custo de Gestão Operacional:** Ao substituir tarefas repetitivas por automações inteligentes, diminui-se significativamente o gasto com horas de equipe e retrabalho.

#### 1.2 Eliminar

- **Sobrecarga de E-mails/Planilhas:** Toda a comunicação e registro de demandas é feita diretamente no sistema, eliminando o uso paralelo de planilhas dispersas e caixas de e-mail lotadas.

#### 1.3 Aumentar

- **Velocidade de Alocação:** O algoritmo processa as regras de negócio em segundos, reduzindo drasticamente o tempo entre a solicitação e a confirmação do veículo certo.  
- **Confiabilidade na Alocação:** Critérios técnicos e históricos de uso garantem correspondências mais precisas, diminuindo falhas e retrabalhos.  
- **Transparência do Processo:** Dashboards em tempo real e relatórios detalhados permitem ao gestor acompanhar cada etapa e histórico de alocações sem “caixa-preta”.

#### 1.4 Criar

- **Facilidade de Solicitação:** Interface intuitiva para requisitantes, com formulários guiados e validações automáticas, simplificando o pedido de veículos.  
- **Centralização da Informação:** Um único repositório armazena todas as solicitações, regras e resultados de alocação, criando um “ponto único de verdade” para toda a operação.

### 2. Matriz de risco

&emsp;A Matriz de Riscos é uma ferramenta utilizada na gestão de projetos, permitindo a identificação, avaliação e priorização de eventos que possam impactar o alcance dos objetivos estabelecidos. Ao analisar as incertezas a partir das perspectivas de probabilidade e impacto, os gestores podem mensurar e ordenar os riscos, facilitando a tomada de decisões para mitigar ameaças e aproveitar oportunidades.

<div align="center">

<sub>Figura 2 - Matriz de Risco</sub>

![Matriz de Risco](assets/negocio/matrizDeRisco.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

#### 2.1 Ameaças e planos de ação

| **Descrição**                                   | **Probabilidade** | **Impacto**  | **Explicação**                                                                                                                                                                                                                  | **Plano de Ação**                                                                                                                        | **Responsável**                   | **Frequência**                   |
|-------------------------------------------------|-------------------|--------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------|----------------------------------|
| Atualização tecnológica inesperada              | 10%               | Baixo        | Atualizações não previstas na Microsoft 365 podem exigir ajustes na solução, pois a integração com essa plataforma é um requisito. Apesar de geralmente limitados, os impactos podem demandar esforço extra da equipe técnica. | Realizar testes de funcionamento com a plataforma Microsoft 365 quando ela for atualizada.                                                 | Pedro Rodrigues                    | Toda atualização da Microsoft 365 |
| Falta de comunicação                            | 30%               | Alto         | A ausência de alinhamento entre equipe, parceiro e orientador pode gerar expectativas divergentes, dificultar decisões e comprometer a entrega.                                                                                | Reuniões periódicas, uso de ferramentas de colaboração (ex: Slack) e definição clara de responsabilidades na equipe.                       | -                                  | -                                |
| Resistência à adoção da ferramenta pelos usuários| 50%               | Moderado     | Mudanças de processos manuais para soluções automatizadas podem encontrar resistência, principalmente se a ferramenta não for intuitiva.                                                                                        | Realizar testes de usabilidade com pessoas semelhantes ao usuário final.                                                                  | -                                  | -                                |
| Escopo inadequado                               | 10%               | Muito Alto   | Caso a solução não contemple adequadamente os requisitos do parceiro, pode não ser adotada, comprometendo os objetivos do projeto.                                                                                               | Envolvimento ativo do parceiro na definição e validação dos requisitos.                                                                   | Scrum Master da sprint             | Toda sprint review               |
| Qualidade e quantidade insuficiente de dados    | 10%               | Alto         | Inconsistência e dispersão nos dados atuais podem afetar a eficácia dos algoritmos de alocação e prejudicar o desempenho da solução.                                                                                              | Validação e limpeza dos dados antes do desenvolvimento, com mapeamento dos dados importantes e descarte dos irrelevantes.                    | Felipe                             | Sprint 2                       |

#### 2.2 Oportunidades

| **Descrição**                        | **Probabilidade** | **Impacto**   | **Explicação**                                                                                                                                                                                                   |
|-------------------------------------|-------------------|---------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Centralização das informações       | 90%               | Alto          | A substituição do controle descentralizado (planilhas e e-mails) por uma base de dados unificada permitirá maior confiabilidade nas informações, facilidade de acesso e melhor rastreabilidade.               |
| Otimização da alocação de veículos  | 90%               | Muito Alto    | Com a aplicação de algoritmos de Pesquisa Operacional, o projeto pode alcançar uma alocação mais eficiente da frota de veículos de teste, reduzindo custos e evitando subutilização ou sobrecarga.           |
| Redução do esforço operacional      | 50%               | Alto          | A automação do processo de alocação eliminará tarefas manuais repetitivas, liberando os analistas para atividades de maior valor agregado, além de reduzir erros humanos.                                      |
| Suporte à tomada de decisão         | 30%               | Alto          | Com dashboards e relatórios gerenciais, será possível acompanhar em tempo real o uso da frota e o andamento dos testes, melhorando o planejamento e a tomada de decisões estratégicas.                        |
| Escalabilidade da operação          | 50%               | Moderado      | A estrutura proposta permite expansão futura para outras áreas da empresa, aumentando o retorno sobre o investimento inicial e promovendo padronização nos processos.                                          |

#### 2.3 Conclusão

&emsp;Tendo em vista as ameaças identificadas, as oportunidades mapeadas e o plano de mitigação definido, o projeto está bem encaminhado, pois é possível estabelecer prioridades para guiar o andamento.

### 3. Value Proposition Canvas

&emsp;A proposta de valor define como o projeto soluciona, na prática, os desafios da Volkswagen no gerenciamento de sua frota de veículos de teste. Focamos em automatizar, centralizar e otimizar a criação e a alocação desses veículos, reduzindo esforço operacional, minimizando custos e apoiando decisões estratégicas fundamentadas em dados.

&emsp;Essa proposta alinha toda a equipe às necessidades reais das áreas requisitantes e consolidadoras, servindo como referência para funcionalidades e entregáveis.

<div align="center">

<sub>Figura 3 - Canvas Proposta de Valor</sub>

![Canvas Proposta de valor](assets/negocio/value_proposition_canvas.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

| Elemento              | Descrição                                                                                                                                                                                          |
|-----------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Pains**             | Processo manual de agrupamento de testes, decisões estratégicas pouco suportadas, dados dispersos, risco de perda de informações e baixa eficiência operacional.                                     |
| **Gains**             | Alocação automática fundamentada em critérios técnicos, dados centralizados, redução de esforço e custos, dashboards com KPIs para decisões rápidas.                                                |
| **Jobs dos Clientes** | Planejar a frota, organizar o cronograma de uso dos veículos, registrar e validar requisições de teste, consolidar essas requisições para análise.                                                  |
| **Pain Relievers**    | Base de dados única para veículos/testes, algoritmo de alocação que considera fases, locais e sinergias, controle de versões e rastreabilidade de alterações.                                        |
| **Gain Creators**     | Aplicação web com dashboards e gatilhos para rodar o algoritmo, relatórios de otimização de frota, repositório de histórico de alocações para aprendizado contínuo.                                 |
| **Products/Services** | Algoritmo de otimização das alocações, banco de dados relacional hospedado na infraestrutura VW, aplicação web corporativa acessível na intranet.                                                    |

### Customer

#### Pains

1. **Gestão Manual e Ineficiente da Frota**
    Agrupar testes em um mesmo carro exige múltiplas planilhas e validações manuais, além de refazer cálculos sempre que surgem novas demandas.
    
    Motivação emocional: frustração com retrabalhos e risco de erro humano.
    
    Variável objetiva: número de planilhas por projeto; tempo médio de consolidação.

2. **Dificuldade na Tomada de Decisão Estratégica**
    Sem um algoritmo que indique a melhor combinação teste-veículo, as equipes dependem de experiência individual, arriscando escolhas subótimas.
    
    Motivação comportamental: insegurança ao justificar decisões perante a gestão.
    
    Variável objetiva: percentual de decisões manuais alteradas posteriormente.

3. **Pouca Visibilidade e Controle de Dados**
    Especificações de motor, emissões e fases do projeto estão espalhadas em fontes distintas; isso dificulta consultas rápidas para verificar compatibilidades.
    
    Motivação emocional: ansiedade causada por perda de tempo e incerteza nas análises.
    
    Variável objetiva: número médio de fontes consultadas por tomada de decisão.

4. **Dificuldade para Análise Estratégica**
    Identificar sinergias (ex.: agrupar TE-Pool com durabilidade na mesma rota) demanda análise linha a linha, consumindo tempo e elevando custos.
    
    Motivação comportamental: sensação de sobrecarga analítica.
    
    Variável objetiva: tempo médio para identificar uma sinergia viável.

5. **Risco de Perda de Dados ou Informações Duplicadas**
    Planilhas diferentes podem conter versões conflitantes de um mesmo teste, gerando retrabalho na consolidação.
    
    Motivação emocional: medo de falhas operacionais e perda de confiança dos gestores.
    
    Variável objetiva: número de duplicidades por ciclo de planejamento.

#### Gains

1. **Otimização da Alocação de Veículos**
    O algoritmo respeita fase, local, Car/Body e demais restrições, devolvendo a lista mínima de carros que cobre todas as demandas do período de investigação.

    Motivação emocional: alívio ao garantir que todas as demandas foram atendidas com o menor esforço.

    Variável objetiva: quantidade de veículos utilizados vs. quantidade planejada.

2. **Centralização e Facilidade de Acesso às Informações**
    Veículos, testes e histórico de alocações ficam em um só repositório, permitindo filtros por projeto, fase ou KPIs, e exportações para apresentações executivas.

    Motivação comportamental: confiança e agilidade em reuniões de tomada de decisão.

    Variável objetiva: tempo médio de resposta a uma consulta estratégica.

3. **Redução de Esforço Operacional**
    As equipes requisitantes cadastram os testes; o consolidador aprova e dispara o algoritmo, eliminando reconciliações manuais.

    Motivação emocional: satisfação por automatizar uma tarefa repetitiva.

    Variável objetiva: número de tarefas manuais substituídas; tempo médio de aprovação.

4. **Redução de Custos Operacionais**
    Menos veículos montados, rotas unificadas e reuso de carros entre fases diminuem gastos com montagem, logística e manutenção.

    Motivação comportamental: reconhecimento por iniciativas de eficiência.

    Variável objetiva: percentual de redução de veículos e rotas por ciclo.

5. **Suporte na Tomada de Decisão Estratégica**
    Dashboards exibem KPIs (ex.: % de ocupação por fase) e simulam cenários “e se”, auxiliando a diretoria a priorizar projetos.

   Motivação emocional: segurança na priorização e na defesa de decisões frente à alta gestão.

    Variável objetiva: número de cenários simulados por fase; tempo médio de decisão.

#### Jobs dos Clientes

1. **Planejamento da Criação da Frota**
    Selecionar o conjunto mínimo de veículos que atenda às demandas dentro dos prazos de cada fase, evitando o desperdício de recursos e garantindo o cumprimento dos cronogramas.

    Variáveis objetivas: número de veículos necessários, dias úteis disponíveis.

2. **Organização da Ordem de Utilização do Carro**
    Sequenciar equipes e testes em cada veículo para aproveitar janelas de disponibilidade e evitar conflitos logísticos.

    Motivação comportamental: desejo de previsibilidade e controle sobre o uso da frota.

3. **Envio das Requisições de Testes**
    Registrar requisitos técnicos (cilindrada, rota, durabilidade) em um formulário único e padronizado, reduzindo ruídos de comunicação.
    
    Motivação emocional: evitar frustração causada por retrabalhos ou preenchimento duplicado.

    Variáveis objetivas: tempo médio para preenchimento, taxa de erro por campo incompleto.

4. **Organização das Requisições Manualmente**
    Substituído pelo painel de aprovação do consolidador, que consolida tudo antes de rodar o algoritmo.
    
    Motivação emocional: alívio com a eliminação de tarefas repetitivas e manuais.

    Variáveis objetivas: número de interações manuais eliminadas, tempo médio de consolidação antes e depois.



### Products

#### Pain Relievers

1. **Centralização e Integração dos Dados da Frota e Demandas**  
    Todas as colunas críticas da planilha atual (fase, local, Car/Body, rota, motor, câmbio, dias úteis) são normalizadas em tabelas relacionais, permitindo que o algoritmo consulte compatibilidades em tempo real.  
    
    Diferencial competitivo: essa estrutura foi modelada especificamente para refletir a lógica operacional da engenharia da VW, com maior precisão do que soluções genéricas.

2. **Suporte Inteligente para Tomadas de Decisão Estratégica**  
    Relatórios destacam: carros ociosos por fase, testes “exclusivos” que inviabilizam outros e rotas duplicadas; sugerem ajustes antes do congelamento do cronograma.  
    
    Diferencial competitivo: os relatórios foram desenhados com base em critérios reais de priorização e restrição, oferecendo insights que ferramentas de mercado não contemplam nativamente.

3. **Redução do Risco de Perda ou Duplicidade de Dados**  
    Versões de cada teste ficam auditáveis; o sistema rejeita uploads duplicados e registra quem alterou o quê e quando.  
    
    Diferencial competitivo: o controle de versões foi desenvolvido a partir dos riscos observados no processo atual da VW, aumentando a confiabilidade sem exigir adaptações externas.

#### Gain Creators

1. **Aplicação Integrada ao Algoritmo e Visualização de Dados**  
    O usuário requisitante submete testes; o consolidador aprova; um serviço agenda a execução do algoritmo ao fim do período de investigação; os resultados aparecem em dashboards com KPIs e exportação para PowerPoint.  
    
    Diferencial competitivo: a jornada do usuário foi cocriada com as áreas envolvidas, respeitando os papéis reais de Requisitante e Consolidador, o que amplia a aderência e reduz a curva de adoção.

2. **Repositório de Dados Corporativo**  
    O banco hospeda tabelas **vehicles**, **tests**, **allocations** e **projects**, além de tabelas de referência (fases, locais). Esse repositório é a fonte única de verdade para relatórios corporativos.  
    
    Diferencial competitivo: o modelo de dados reflete diretamente o domínio da engenharia de testes da VW, permitindo análises específicas e alinhadas ao contexto técnico do negócio.

#### Products and Services

1. **Algoritmo de Otimização**  
    Implementado em Python, utiliza heurísticas de pesquisa operacional (matching, decomposição por fases) para criar veículos, respeitando rotas, exclusividades e limites de dias úteis. Gera também a ordem sugerida de testes dentro de cada carro.  
    
    Diferencial competitivo: ao contrário de algoritmos genéricos, este foi calibrado com dados reais da VW e otimiza tanto o número de veículos quanto o encadeamento técnico dos testes, promovendo economia e eficiência estratégica.

2. **Aplicação**  
    Frontend desenvolvido para autenticação corporativa; permissões para Requisitante e Consolidador; dashboards embutidos (Chart.js) mostram KPIs e histórico de otimizações.  
    
    Diferencial competitivo: a interface foi desenhada com base em feedbacks diretos dos usuários finais, garantindo alinhamento funcional com os fluxos reais da engenharia da empresa.

### 4. Análise financeira do projeto

&emsp;A análise financeira do projeto tem como objetivo final agregar valor ao projeto produzido, ao calcular o Return on Investment (ROI). O ROI é calculado subtraindo-se o retorno gerado pelo projeto do investimento necessário, e dividindo-se esse resultado pelo investimento, chegando assim a uma porcentagem final. Esse processo pode ser dividido em três passos: definição de valores, aplicação da fórmula e análise dos resultados.

#### 4.1 Definição de valores

&emsp;Dentro da fórmula temos duas variáveis principais: Investimento e Retorno. Ambos requerem estimativas específicas para que o cálculo do ROI reflita a realidade do projeto.

#### 4.1.1 Investimento

Durante os encontros com o parceiro, não foi fornecido um valor específico de investimento. No entanto, é possível fazer uma aproximação, considerando:

* Equipe de 6 pessoas
* 2 horas por dia durante 50 dias = 100 horas por pessoa
* Custo médio de R\$ 80,00/hora por desenvolvedor freelancer

Investimento em pessoal:

* 6 pessoas × 100 horas × R\$ 80,00/hora = R\$ 48.000,00

Custos adicionais estimados:

* Servidores e infraestrutura (cloud, rede, banco de dados): R\$ 4.000,00
* Licenças de software e ferramentas (Ex: Office 365, ferramentas de BI, versionamento): R\$ 3.000,00
* Testes e garantia da qualidade (QA): R\$ 5.000,00

Taxa de manutenção anual detalhada (R\$ 20.000,00):

* Suporte técnico contínuo: R\$ 6.000,00
* Correções de bugs e ajustes menores: R\$ 5.000,00
* Atualizações evolutivas e melhorias incrementais: R\$ 9.000,00

Investimento total aproximado:

* R\$ 48.000,00 (pessoal)
* R\$ 12.000,00 (infraestrutura, licenças e QA)
* R\$ 20.000,00 (manutenção anual)
* Total: R\$ 80.000,00

#### 4.1.2 Retorno

O retorno do projeto é baseado na economia gerada pela redução do número de veículos necessários para testes, especialmente os de alto custo.

 A alocação manual realizada pelo parceiro resultava, no melhor cenário, em 393 carros/características, enquanto o modelo desenvolvido pelo grupo conseguiu otimizar esse número para 375 carros/características, uma redução de 18 unidades. Em comparação com o pior cenário (sem otimização), a redução chega a 290 unidades.

 Os custos de produção variam conforme o tipo de veículo utilizado nos testes. Protótipos exigem maior investimento por incluírem modificações específicas e instrumentação avançada, sendo considerados mais caros. Já os veículos de pré-fase, embora ainda sob desenvolvimento, são produzidos em maior volume e com menos customizações. Para fins de estimativa, consideramos o valor de **R\$ 80.000,00** por protótipo e **R\$ 50.000,00** por pré-fase.

Para estimar o retorno, consideramos que:

* 24% dos testes são em veículos protótipos, os quais custam em média **R\$ 80.000,00** por unidade
* Os demais 76% são veículos de pré-fase, com custo estimado em **R\$ 50.000,00** por unidade

Aplicando essa proporção sobre os 375 veículos otimizados, temos:

* Protótipos: 24% de 375 ≈ 90 veículos
* Pré-fase: 76% de 375 ≈ 285 veículos

Agora, comparando com o cenário anterior (393 veículos):

* Protótipos evitados: 24% de 18 ≈ 4 veículos
* Pré-fase evitados: 76% de 18 ≈ 14 veículos

**Economia estimada:**

* Protótipos: 4 × R\$ 80.000,00 = **R\$ 320.000,00**
* Pré-fase: 14 × R\$ 50.000,00 = **R\$ 700.000,00**

**Retorno total estimado:**
**R\$ 1.020.000,00**

#### 4.2 Aplicação da fórmula

Retorno estimado: R\$ 1.020.000,00
Investimento total atualizado: R\$ 80.000,00

$$
\text{ROI (\%)} = \left( \frac{1.020.000,00 - 80.000}{80.000} \right) \times 100
$$

$$
\text{ROI (\%)} = \left( \frac{940.000}{80.000} \right) \times 100
$$

$$
\text{ROI (\%)} \approx 11,75 \times 100 = 1.175\%
$$

#### Resultado final:

O ROI estimado do projeto é de aproximadamente 1.175%, o que indica um retorno extremamente elevado sobre o valor investido.
#### 4.3 Análise dos Resultados

O terceiro passo da análise de ROI consiste na interpretação crítica do valor obtido. O cálculo realizado indica um ROI estimado de 1.775%, um valor bastante elevado.

Esse número pode ser influenciado por dois fatores principais:

- Subestimação do investimento: O valor de R$ 80.000,00 considera não apenas a carga horária da equipe (100 horas por pessoa a R$ 80,00/h), mas também custos mais realistas com infraestrutura, licenças, qualidade (QA) e uma taxa anual de manutenção. Mesmo assim, ainda pode haver subestimação caso surjam custos ocultos ou esforços adicionais, como integração com sistemas legados da empresa, envolvimento de especialistas externos ou expansões futuras do escopo. Esses fatores podem elevar o investimento real ao longo do ciclo de vida do projeto.

- Superestimação do retorno:O retorno foi baseado em valores fictícios fornecidos pelo parceiro, considerando que um veículo protótipo custa R$ 80.000,00 e um de pré-fase R$ 50.000,00. Embora plausíveis, esses números não foram validados com dados contábeis reais. Além disso, a estimativa de economia se baseia em uma redução de apenas 18 veículos inicialmente — ou seja, o retorno imediato depende diretamente da acurácia dessas suposições.

No entanto, mesmo que esses valores estejam parcialmente superestimados, o potencial econômico do projeto permanece evidente. A natureza do problema — redução de redundância e melhor aproveitamento de recursos físicos extremamente caros — sugere que os ganhos podem se acumular com o tempo.

Ou seja, mesmo que o ROI real seja inferior ao estimado, o impacto de evitar a produção desnecessária de veículos de teste se multiplicaria a cada ciclo de planejamento e alocação, gerando economias contínuas. Isso torna o projeto muito lucrativo no curto e médio prazo, com grande potencial de escalabilidade para outras áreas da empresa.