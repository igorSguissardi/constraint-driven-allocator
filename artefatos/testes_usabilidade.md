# Teste de Usabilidade

## Introdução

&emsp;Os testes de usabilidade constituem uma metodologia de avaliação que permite verificar como usuários reais interagem com sistema desenvolvido, identificando problemas de interface, dificuldades de navegação e oportunidades de melhoria na experiência do usuário. No contexto deste projeto acadêmico, a realização desses testes mostrou-se necessária para validar as decisões de design implementadas no software desenvolvido, garantindo que a solução atenda às necessidades dos usuários-alvo e proporcionando insights valiosos.

&emsp;Os testes foram conduzidos no dia 23 de junho de 2025, nas dependências do campus da faculdade Inteli, aproveitando o fluxo natural de pessoas que transitavam pelo local para garantir uma amostra diversificada de participantes. A metodologia adotada foi a de testes moderados e somativos, permitindo a observação direta das interações dos usuários com o software enquanto recebiam orientações quando necessário, além de coletar métricas sobre a eficácia da interface. Os participantes selecionados foram a Sophia, Luiza, Ryan, Vinicius e Rafael, representando diferentes perfis e níveis de familiaridade com tecnologia, o que enriqueceu a análise ao proporcionar perspectivas variadas sobre a usabilidade do sistema desenvolvido.

## Roteiro de Testes
### Tarefas para a Persona do Consolidador
#### User Stories envolvidas: [(US01, US03, US07)](./entendimento_ux.md#sec-user-stories)
&emsp;As primeiras três tarefas foram elaboradas para avaliar a experiência do usuário no papel de consolidador da Volkswagen, responsável pelo gerenciamento e supervisão dos projetos de teste. A Tarefa 1 consistiu em abrir um projeto existente para visualizar suas requisições, iniciando com o processo de login na aplicação e navegando até a seleção do projeto desejado na página inicial. A Tarefa 2 avaliou a capacidade do sistema em permitir a criação de novos projetos, exigindo que o usuário navegasse pela 'sidebar' lateral até a página de projetos, clicasse no botão de criar projeto, preenchesse o formulário com informações e restrições sobre tipos de requisições permitidas, finalizando com a confirmação de sucesso. Por fim, a Tarefa 3 testou a funcionalidade de visualização de veículos, onde o usuário deveria acessar a página de veículos através da barra lateral e selecionar um veículo específico para visualizar todos os testes alocados a ele.

### Tarefas para a Persona do Requisitante
#### User Stories envolvidas: [(US02, US06, US09)](./entendimento_ux.md#sec-user-stories)
&emsp;As duas últimas tarefas focaram na perspectiva do requisitante da Volkswagen, avaliando as funcionalidades para solicitação e gestão de testes. A Tarefa 4 simulou a criação de uma requisição de teste de desempenho em pista, exigindo que o usuário realizasse login, selecionasse um projeto e criasse uma nova requisição com todas as especificações técnicas necessárias para a avaliação do protótipo. A Tarefa 5 testou a capacidade de edição de requisições existentes, onde o engenheiro deveria expandir uma requisição já criada, alterar atributos específicos através dos menus drop-down disponíveis e salvar as mudanças realizadas, garantindo que o sistema permitisse correções e atualizações de forma eficiente.

### Detalhamento dos Resultados
&emsp;Para uma análise detalhada do desempenho de cada participante nas tarefas descritas, disponibilizamos abaixo o link para a tabela completa de resultados dos testes. Nesta tabela, cada tarefa possui uma seção específica contendo informações sobre os testadores participantes, o perfil/persona que cada um representou durante o teste, o resultado obtido (sucesso, conseguiu com dificuldades ou não conseguiu), além de uma breve descrição de como cada testador se saiu em cada etapa das tarefas propostas, incluindo dificuldades encontradas, tempo de execução e observações relevantes para a melhoria da interface.

[Link da Tabela](https://docs.google.com/spreadsheets/d/194unYfa3mEBTQHqe0qZjJF0zV9HF0fFfJ220o3MQ9KU/edit?usp=sharing)

## Tabela de Ocorrências e Resultado dos testes

&emsp;Durante a execução do teste, foram identificados cinco pontos principais de atenção relacionados à usabilidade e funcionalidade da aplicação. Os problemas detectados concentraram-se principalmente em aspectos de **affordance visual** (indicadores de elementos clicáveis), **clareza informacional** (campos obrigatórios e navegação), e **feedback do sistema** (edição de requisições). Adicionalmente, ocorreu uma questão técnica relacionada à expiração do banco de dados gratuito, que impactou temporariamente o acesso à aplicação durante o período de teste, mas também trouxe feedback sobre como os usuários reagiam aos casos de erro.

&emsp;A análise de priorização das melhorias identificadas revelou que a maioria dos problemas possui **baixa gravidade** e **baixo esforço** de implementação, caracterizando-se como ajustes de interface que podem ser resolvidos através de modificações no CSS e alterações na apresentação visual dos elementos. As melhorias sugeridas incluem a implementação de cursor pointer para elementos clicáveis, indicadores visuais para campos obrigatórios, aumento do contraste na navegação lateral e melhor sinalização de funcionalidades de edição. Estas modificações foram classificadas como **baixa prioridade** de mudança para o grupo devido a outras partes do projeto mais críticas ainda deveriam ser implementadas, relacionadas à implementações de features mais funcionais e retoques finais no algoritmo.

&emsp;**A ação implementada** foi a criação de um novo banco de dados gratuito, copiando todas as funcionalidades e dados do sistema anterior, garantindo a continuidade operacional da aplicação. Esta solução foi priorizada como crítica e executada com sucesso, restabelecendo o pleno funcionamento do sistema. As demais melhorias de interface ficam documentadas como **próximos passos** do projeto, com implementações possíveis para as futuras iterações de desenvolvimento, considerando que representam refinamentos que, embora relevantes para a experiência do usuário, não comprometem a funcionalidade core da aplicação.

&emsp;Para uma análise mais detalhada de cada ocorrência identificada durante o teste de usabilidade, incluindo descrições específicas dos problemas encontrados, melhorias sugeridas e classificações de severidade, acesse o link a seguir para acessar a tabela de ocorrências e ver mais detalhadamente cada caso documentado (é a segunda página do Google Sheets).

[Link Tabela de Ocorrências](https://docs.google.com/spreadsheets/d/194unYfa3mEBTQHqe0qZjJF0zV9HF0fFfJ220o3MQ9KU/edit?gid=700059903#gid=700059903)

## Conclusão
&emsp;Os resultados finais do teste de usabilidade demonstraram um desempenho satisfatório da plataforma, com a maioria das etapas de testagem sendo concluídas com sucesso pelos usuários participantes. Apesar dos pontos de melhoria identificados, que se caracterizam predominantemente como refinamentos de interface, o sistema demonstrou funcionalidade plena em suas operações principais, permitindo que os usuários completassem as tarefas essenciais propostas durante o teste. 

## Imagens dos testadores

<div align="center">

<sub>Imagem 1 - Testador Flakas</sub>

<img src="assets/UX/fotosTestadores/Flakas.jpg" alt="Testador Flakas" width="350">

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>


<div align="center">

<sub>Imagem 2 - Testador Luiza</sub>

<img src="assets/UX/fotosTestadores/Luiza.jpg" alt="Testador Luiza" width="350">

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>


<div align="center">

<sub>Imagem 3 - Testador Ryan</sub>

<img src="assets/UX/fotosTestadores/Ryan.jpg" alt="Testador Ryan" width="350">

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>


<div align="center">

<sub>Imagem 4 - Testador Sophia</sub>

<img src="assets/UX/fotosTestadores/Sophia.jpg" alt="Testador Sophia" width="350">

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>


<div align="center">

<sub>Imagem 5 - Testador Vinicius</sub>

<img src="assets/UX/fotosTestadores/vinicius.jpg" alt="Testador Vinicius" width="350">

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

## Termos de consentimento

&emsp;A seguir seguem os termos de consentimento disponibilizados em uma pasta no Google Drive, documentos nos quais os participantes do teste de usabilidade formalizaram sua concordância em compartilhar seus dados pessoais e autorizaram a coleta de fotografias durante o processo de testagem. Estes termos asseguram a conformidade ética da pesquisa e garantem que todos os aspectos relacionados à privacidade e proteção de dados dos usuários foram devidamente observados, estabelecendo as bases legais necessárias para a utilização das informações coletadas durante os testes para fins de análise e documentação do projeto.

[Link para os termos de consentimento](https://drive.google.com/drive/folders/1Xw83GgWsLXpMBZsOd3evlfVRt3OwB7FU?usp=sharing)
