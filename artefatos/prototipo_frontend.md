# Protótipo Front-End

## Sumário

- [Protótipo Front-End](#protótipo-front-end)
  - [Sumário](#sumário)
  - [ 1. Wireframe](#1-wireframe)
    - [ 1.1 Tela de login](#11-tela-de-login)
    - [ 1.2 Tela de criação de conta](#12-tela-de-criação-de-conta)
    - [ 1.3 Visão do consolidador](#13-visão-do-consolidador)
    - [ 1.3.1 Tela inicial (Consolidador)](#131-tela-inicial-consolidador)
    - [ 1.3.2 Tela do dashboard v.1](#132-tela-do-dashboard-v1)
    - [ 1.3.3 Tela do dashboard v.2](#133-tela-do-dashboard-v2)
    - [ 1.3.4 Tela Edição dos Testes do Carro (referente à Tela do dashboard v.2)](#134-tela-edição-dos-testes-do-carro-referente-à-tela-do-dashboard-v2)
    - [ 1.4 Visão do requisitante](#14-visão-do-requisitante)
    - [ 1.4.1 Tela de home page (requisitante)](#141-tela-de-home-page-requisitante)
    - [ 1.4.2 Tela de requisição](#142-tela-de-requisição)
    - [Conclusão](#conclusão)
- [2. Protótipo de Alta Fidelidade](#2-protótipo-de-alta-fidelidade)
  - [2.1 Introdução](#21-introdução)
  - [2.2 Descrição das Telas](#22-descrição-das-telas)
    - [2.2.1 Tela de login](#221-tela-de-login)
    - [2.2.1 Tela de criação de conta](#221-tela-de-criação-de-conta)
  - [2.3 Visão do consolidador](#23-visão-do-consolidador)
    - [2.3.1 Telas Inicial](#231-telas-inicial)
    - [2.3.2 Tela Inicial aberta](#232-tela-inicial-aberta)
    - [2.3.3 Tela do resultado do algoritmo/ Lista de veículos](#233-tela-do-resultado-do-algoritmo-lista-de-veículos)
    - [2.3.4 Tela do Veículo](#234-tela-do-veículo)
  - [2.4 Visão do requisitante](#24-visão-do-requisitante)
    - [2.4.1 Tela de home page/requisitante](#241-tela-de-home-page/requisitante)
    - [2.4.2 Tela de home page/requisitante Aberta](#242-tela-de-home-page/requisitante-aberta)
    - [2.4.3 Tela de requisições](#243-tela-de-requisições)
    - [2.4.4 Tela de criação de requisição](#244-tela-de-criação-de-requisição)
  - [Link de visualização](#link-de-visualização)
  - [Conclusão](#conclusão-1)


## 1. Wireframe

&ensp;Esta seção apresenta os wireframes iniciais do front-end do sistema, com o objetivo de ilustrar visualmente a estrutura e o fluxo das principais páginas da aplicação. Eles servem como guia para o desenvolvimento, permitindo definir as funcionalidades essenciais de cada tela, validar a experiência do usuário e alinhar as expectativas da equipe para as próximas etapas do projeto. Além disso, são fundamentais para a visualização do que foi proposto nas user stories, uma vez que é essencial alinhar as ideias abordadas nelas com os wireframes, que representam o primeiro passo para a criação de toda a aplicação.

### <a id="c1.1"></a> 1.1 Tela de login

<div align="center">

<sub>Figura 1 - Tela de login</sub>

![Screenshot wireframe tela login](assets/UX/wireframe-telaLogin.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&ensp;Essa tela de login será utilizada para que os consolidadores e requisitantes consigam entrar na pagina, ela tem um desing simples e intuitivo, com dois campos de escrita para o nome do usuario e sua senha, caso o usuario não tenha uma conta existe um botão para que ele crie uma nova

### <a id="c1.2"></a> 1.2 Tela de criação de conta

<div align="center">

<sub>Figura 2 - Tela de criação de conta</sub>

![Screenshot wireframe tela criação de conta](assets/UX/wireframe-telaCriacaoConta.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&ensp;Essa tela de criação de conta será utilizada para que um novo funcioario consiga se cadastrar, ela é bem similar a tela de login com a adição de um campo para colocar o email do funcionario

### <a id="c1.3"></a> 1.3 Visão do consolidador

### <a id="c1.3.1"></a> 1.3.1 Tela inicial (Consolidador)

<div align="center">

<sub>Figura 3 - Homepage v.2</sub>

![Screenshot wireframe homepage](assets/UX/wireframe-telaDeHomebase.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&emsp;A tela inicial, exibida logo após o login, tem como principal objetivo centralizar o acesso rápido e direto aos projetos existentes ou permitir a criação de novos projetos. Ela apresenta uma interface organizada, com uma barra de navegação lateral posicionada à esquerda, possibilitando que o usuário se desloque entre diferentes páginas no sistema. Na parte superior, o header contém a logo da empresa Vowskwagen, mais ao lado esquerdo, e botões adicionais que, apesar de ainda não terem suas funções definidas, poderão desempenhar funções complementares de suporte e navegação.

&emsp;Na área principal da tela, título é “Projetos abertos”, seguido de uma listagem dos projetos já iniciados, nesse wireframe foi representado apenas um projeto aberto de nome "Projeto XX", representados por caixas clicáveis. Abaixo, está representado um botão que indica a possibilidade de criar novos projetos.

&emsp;Tendo em vista a User Story 4 (US4), onde o Consolidador quer editar quais testes foram alocados em cada protótipo de carro, o consolidador irá entrar nesse projeto aberto (Projeto XX) para que ele veja quais foram os protótipos montados pelo algoritmo;

### <a id="c1.3.2"></a> 1.3.2 Tela do dashboard v.1

<div align="center">

<sub>Figura 4 - Tela de criação de conta</sub>

![Screenshot wireframe tela dashboard](assets/UX/wireframe-telaDashboard.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&ensp;Essa tela de dashboard serve para o consolidador visualizar as informações sobre os projetos como quantidade de carros que serão feitos e como se compara com a media, os tipos de carro que serão feitos e uma tabela com cada linha sendo um teste e as colunas sendo informações sobre o teste após a alocação, como o carro ou carroceria ao qual o teste está vinculado, data e duração do teste, local de realização e área responsável pela requisição.

### <a id="c1.3.3"></a> 1.3.3 Tela do dashboard v.2

<div align="center">

<sub>Figura 5 - Tela do dashboard v.2</sub>

![Screenshot wireframe tela dashboard v2](assets/UX/wireframe-dashboardV2.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&emsp;Essa tela apresenta a visão do usuário após o algoritmo ter sido executado, quando os protótipos de carros já foram processados e os testes correspondentes agrupados em cada protótipo. O objetivo principal da tela é listar os protótipos existentes, juntamente com suas características básicas e os testes que foram designados automaticamente pelo algoritmo. Essa listagem centraliza o fluxo de trabalho do Consolidador, permitindo análise e manipulação manual desses dados.

&emsp;No centro da página, há uma listagem vertical dos protótipos, onde cada item apresenta informações resumidas, como as características principais de cada protótipo e os testes designados automaticamente pelo algoritmo. Para lidar com a potencial extensão dessa lista, um recurso de scroll vertical foi implementado. Acima da listagem, uma barra de busca facilita a localização de protótipos específicos, otimizando o acesso em casos de projetos com alta quantidade de dados. Ao lado da área de busca, o botão "Export Output" permite ao usuário exportar os dados exibidos no formato CSV para fins de análise externa ou geração de relatórios.

&emsp;Na extremidade direita da página, estão representados retângulos cinzas, que simbolizam testes que foram manualmente retirados de seus protótipos originais e estão em processo de realocação. Essa interface permite ao Consolidador ajustar manualmente o agrupamento que foi previamente feito pelo algoritmo, contribuindo para maior customização e controle.

### <a id="c1.3.4"></a> 1.3.4 Tela Edição dos Testes do Carro (referente à Tela do dashboard v.2)

<div align="center">

<sub>Figura 6 - Tela de Edição de Testes v.2</sub>

![Screenshot wireframe tela de edição de testes v2](assets/UX/wireframe-TelaDeEdiçãoDeTestes.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&emsp;Essa tela apresenta uma visualização expandida de um protótipo de carro e é exibida ao usuário quando ele seleciona um protótipo específico da lista. O principal objetivo dessa tela é fornecer detalhes mais aprofundados sobre o protótipo selecionado, incluindo informações ampliadas sobre suas características e uma listagem mais detalhada dos testes associados, acompanhados pelas descrições fornecidas pelos requisitantes.

&emsp;Na parte superior central da tela, destacam-se as características do carro protótipo, apresentadas de forma clara e em maior destaque (se comparada a tela normal do Dashboard), permitindo que o usuário visualize rapidamente informações essenciais. Logo abaixo, encontra-se uma listagem vertical com os testes designados ao protótipo. Cada teste é exibido com o nome em destaque e a descrição detalhada abaixo, oferecendo maior contexto sobre o que será avaliado. Além disso, um recurso de scroll foi implementado para que o usuário possa navegar facilmente pela lista, especialmente em casos de grande volume de informações.

&emsp;No canto superior esquerdo, há um botão de voltar, que permite retornar à tela anterior com a listagem geral de todos os protótipos. Essa funcionalidade facilita a navegação do usuário entre os diferentes níveis de detalhe do sistema. A tela é estruturada de maneira simples e funcional, garantindo que os dados mais relevantes sejam apresentados de forma lógica e acessível, com foco em facilitar o entendimento e a manipulação das informações associadas a cada protótipo. A barra de navegação lateral e o cabeçalho permanecem visíveis, mantendo a consistência visual do sistema e proporcionando atalhos para outras funcionalidades.


### <a id="c1.4"></a> 1.4 Visão do requisitante

### <a id="c1.4.1"></a> 1.4.1 Tela de home page (requisitante)

<div align="center">

<sub>Figura 7 - Tela de requisição</sub>

![Screenshot wireframe homepage requisitante](assets/UX/wireframe-telaHomeRequisitante.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&ensp;Agora, levando em consideração o perfil do requisitante, a construção da página de home não é muito diferente da outra persona, uma vez que para o requisitante o acesso aos diferentes projetos também é importante. Dito isso, uma diferença notável é a ausência de um botão de criação de projeto, já que esse cargo não consta com essa responsabilidade. Mas além disso, outros elementos como o header e a sidebar são exatamente iguais. Essa página serve mais como uma maneira de transicionar o usuário da tela de login para o seu ambiente de trabalho, dependendo do projeto no qual irá realizar as requisições.

### <a id="c1.4.2"></a> 1.4.2 Tela de requisição

<div align="center">

<sub>Figura 8 - Tela de requisição</sub>

![Screenshot wireframe tela de requisição](assets/UX/wireframe-telaRequisicao.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&ensp;Ao clicar em um dos projetos, o requisitante é levado para esta tela, que fornece a ele uma maneira simples e centralizada de cumprir suas funções, permitindo a criação de uma nova requisição, assim como a visualização e alteração de requisições já enviadas. O ideal é que o usuário tenha acesso ao máximo de ferramentas possível em um só lugar, sem que a experiência torne-se confusa ou complexa, então é essencial que essa página seja construída de forma simples porém efetiva. A página consta então com uma lista de todas as requisições de determinado projeto, exibindo brevemente as informações relevantes de cada uma. Acima, o usuário tem acesso à uma barra de pesquisa para a lista, assim como um botão que permite a criação de uma requisição. Desse modo, é possível atender as User Stories US02, US05, e US09 em apenas uma página, e ainda assim mantendo a página fácil de entender e utilizar.

&emsp;Segue o link de visualização do wireframe:

[Link do Figma](https://www.figma.com/design/0yYKtn3YuFmIDZVy2IsJJZ/Golbolinha---Desenvolvimento-Front?node-id=0-1&p=f&t=FKhxI63JqxI5F0j7-0)


### Conclusão


&ensp;Os wireframes apresentados neste documento desempenham um papel fundamental no processo de desenvolvimento do sistema, pois permitem visualizar, planejar e alinhar as funcionalidades essenciais de cada tela antes do início da implementação. Eles facilitam a comunicação entre a equipe de desenvolvimento e os stakeholders, garantindo que as expectativas estejam claras e que as necessidades do usuário final sejam priorizadas desde as etapas iniciais do projeto. Com base nesses protótipos, será possível avançar para as próximas fases de design detalhado e desenvolvimento, reduzindo retrabalho e aumentando a eficiência na entrega da solução final.

# 2. Protótipo de Alta Fidelidade

## 2.1 Introdução

&emsp;As user stories: US01, US02, US03, US04, US07 e US09, foram contempladas e representadas no protótipo de alta fidelidade do projeto. O protótipo foi desenvolvido com foco na experiência do usuário, refletindo as principais necessidades tanto dos consolidadores quanto dos requisitantes, conforme identificado nas etapas de levantamento de requisitos.

&emsp;Com base nas user stories implementadas, os requisitantes terão a possibilidade de registrar e editar requisições de testes, incluindo informações detalhadas sobre recursos e objetivos. Os consolidadores, por sua vez, conseguirão visualizar sugestões automáticas de agrupamento, revisar e ajustar alocações de veículos, acessar listas de equipamentos por teste e acompanhar relatórios de desempenho baseados em indicadores-chave (KPIs). Dessa forma, o sistema proporciona um fluxo de trabalho ágil, eficiente e baseado em dados, otimizando tanto a tomada de decisão quanto o uso de recursos.

## 2.2 Descrição das Telas

###  2.2.1 Tela de login

<div align="center">

<sub>Figura 9 - Tela de login</sub>

![Screenshot protótipo tela de login](assets/UX/Tela%20de%20Login.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>


&emsp;A tela de login Apresenta fundo branco como grande parte do projeto do protótipo e contém um elemento central em azul escuro onde estão localizadas as suas funcionalidades principais. Nela está reprensentado o espaço de colocar o e-mail do usuário e a senha que está vinculada a ele. Caso o usuário ainda não tenha uma senha na plataforma, ele pode clicar no botão de criar senha. Caso o usuário seja um requisitante, ele pode clicar no botão mais inferior que irá direcioná-lo para a visulização do login de requisitante.

### 2.2.1 Tela de criação de conta



<div align="center">

<sub>Figura 10 - Tela de criação de conta</sub>

![Screenshot protótipo tela de criação de conta](assets/UX/TelaCriarConta.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&emsp;A tela de criação de conta é parecida com a tela de login, nela você pode colocar seu nome, e-mail e senha para fazer o cadastro do usuário que está entrando pela primeira vez na plataforma.

## 2.3 Visão do consolidador

### 2.3.1 Telas Iniciais 


<div align="center">

<sub>Figura 11 - Tela Inicial</sub>

![Screenshot protótipo tela inicial consolidador](assets/UX/CriaçãoDeProjetos-Consolidador.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&emsp;A tela inicial é a tela de visualização dos projetos, nela o usuário pode visualizar os projetos abertos ou também criar um projeto novo clicando no botão azul escrito "Criar Novo Projeto". No projeto ja aberto, é possível visualizar informações referentes ao projeto, que são:  ID,  nome, país de execução, família pertencente, testes ja requisitados até o momento pelos requisitantes, status do projeto (se ele está aberto ou não ), e tempo restante no qual ele ainda ficará aberto.

### 2.3.2 Tela Inicial aberta

<div align="center">

<sub>Figura 12 - Tela Inicial aberta</sub>

![Screenshot protótipo tela inicial consolidador com projeto aberto](assets/UX/TelaInicialAberta-Consolidador.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>


&emsp;Essa é a mesma tela inicial, no entanto mostra a visualização do elemento central, quando ele é pressionado é possível ver a descrição do projeto que foi adicionado pelo consolidador, também aparecerá um botão para que o consolidador feche o projeto antes do contador de tempo chegar ao fim, assim ele tem mais controle sobre quando ele deseja fechar um projeto. 

&emsp;É bom também frizar que quando o consolidador fechar o projeto manualmente, ou o projeto ser fechado automaticamente pelo contador de tempo que está correndo desde o momento que o consolidador cria o projeto, o algoritmo será rodado e os protótipos de carros serão gerados.

### 2.3.3 Tela do resultado do algoritmo/ Lista de veículos

<div align="center">

<sub>Figura 13 - Tela resultado do algoritmo/ Lista de veículos</sub>

![Screenshot protótipo lista de veículos](assets/UX/PáginadoResultadodoAlgoritmo-consolidador.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&emsp;Quando o consolidador entrar pela página inicial em um projeto existente, que ja foi fechado, ele cairá direto nessa página. Nela ele pode ver todos os protótipos que foram gerados por meio do algoritmo, cada protótipo possuem algumas informações sendo mostradas como a fase, dias úteis de utilização e testes que serão executados naquele protótipo. 

&emsp;Também, acima da descrição dos protótipos existe uma barra de busca para que o consolidador consiga pesquisar pelo nome dos protótipos caso ele queira achar um protótipo específico. Existe também um botão de exportar os dados do veículo em arquivo .CSV.

&emsp;Mais à direita na tela ficam contidos os testes que forma retirados manualmente pelo consolidador de cada veículo, visando dar a ele a possibilidade de editar os testes contidos nos protótipos caso necessário.


### 2.3.4 Tela do Veículo

<div align="center">

<sub>Figura 14 - Tela do Veículo</sub>

![Screenshot protótipo tela do veículo](assets/UX/PáginadoVeículo-consolidador.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&emsp;Assim que o consolidador clicar em um dos protótipos gerados, com objetivo de ver informações mais detalhadamente, ele entra nessa tela do Veículo, na qual ele irá conseguir visualizar com mais detalhes as específicação do protótipo, assim como, ele poderá visualizar todos os testes que serão visualizados e suas respectivas descrições escritas pelo requisitante


## 2.4 Visão do requisitante

###  2.4.1 Tela de home page/requisitante

<div align="center">

<sub>Figura 15 - Tela de home page (requisitante)</sub>

![Screenshot protótipo tela inicial requisitante](/artefatos/assets/UX/Seleção_de_Projeto.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&emsp; A ideia é que o requisitante visualize todos os projetos que estão em andamento e para os quais ele tem permissão de fazer requisições. Para isso, criamos a seguinte tela, na qual é possível visualizar todos os projetos abertos, permitindo que ele realize suas solicitações de demanda.

&emsp; Além disso, é possível visualizar informações do projeto, como, por exemplo, a família (que representa uma subclassificação dos projetos que pode ser criada), o número de testes já requisitados por todos os requisitantes e o tempo restante em que o projeto permanecerá aberto, para que ele possa solicitar todas as suas requisições dentro do prazo.

###  2.4.2 Tela de home page/requisitante Aberta


<div align="center">

<sub>Figura 16 - Tela de home page (requisitante) aberta</sub>

![Screenshot protótipo tela inicial requisitante com projeto aberto](/artefatos/assets/UX/Seleção_de_Projeto_Aberto.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&emsp; Alinhada ao objetivo da tela apresentada anteriormente, esta nova tela é exibida após a interação do usuário com o dropdown de cada projeto listado. Nela, é apresentado um campo de descrição que fornece um briefing sobre o propósito do projeto, além de informações adicionais, que podem variar conforme o conteúdo definido pelo consolidador, sendo ele o responsável por indicar quais dados são relevantes para o requisitante, que é o usuário que terá acesso a visualização da tela em questão.

###  2.4.3 Tela de requisições

<div align="center">

<sub>Figura 17 - Tela de requisições</sub>

![Screenshot protótipo tela de requisições](/artefatos/assets/UX/Página_de_Requisições.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&emsp;Seguindo a estrutura determinada no wireframe, a tela de requisições pode ser formulada de modo a atender as necessidades do requisitante, permitindo uma maneira centralizada e eficiente de criar e enviar requisições. A tela é extremamente simples, exibindo uma grande lista com todas as requisições que o usuário fez para o projeto selecionado, cada uma com sua data de criação, nome do teste, especificações do veículo necessário para o teste, e a quantidade de dias úteis para a finalização do teste. Acima, o usuário possui acesso à uma barra de pesquisa, caso deseje procurar por algum teste em específico, assim como um botão para a criação de uma requisição. Observa-se que as requisições possuem uma seta para baixo, indicando que podem ser clicadas com função de drop-down.

<div align="center">

<sub>Figura 18 - Tela de requisições com requisição aberta</sub>

![Screenshot protótipo tela de requisições com requisição aberta](/artefatos/assets/UX/Página_de_Requisições_Aberta.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&emsp;Ao clicar em uma requisição já existente (e o projeto ainda aceitar requisições), ela expande e permite que o usuário edite suas informações, possibilitando a alteração do teste, da especificação do veículo necessário, e a quantidade de dias úteis necessários. Além disso, há um botão para excluir a requisição, dando ao requisitante liberdade e controle sobre todas as requisições que já fez e que fará futuramente.

###  2.4.4 Tela de criação de requisição

<div align="center">

<sub>Figura 19 - Tela de criação de requisição</sub>

![Screenshot protótipo tela de requisições com pop-up de criação de requisição](/artefatos/assets/UX/Criar_Requisição.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&emsp;Interação com o botão de criar requisição traz uma janela pop-up acima do ambiente de trabalho, com caixas de dropdown para o preenchimento das informações da nova requisição. O objetivo é que a interface seja o mais simples suficiente, para garantir que o requisitante não enfrente obstáculos ao realizar essa tarefa, uma vez que ele terá de faze-la repetidas vezes. O usuário então seleciona o tipo de teste a ser realizado, o período de teste, a especificação do veículo, e possivelmente até a localização do teste. Inserindo as informações e clicando o botão "Criar" faz com que essa nova requisição seja exibida na lista das requisições, tanto para o requisitante quanto para o consolidador.

## Link de visualização 
&emsp;Segue o link de visualização do Protótipo de Alta Fidelidade realizado do aplicativo Figma,interaja com ele e veja como o front-end deverá funcinar:

[Link do Figma](https://www.figma.com/design/0yYKtn3YuFmIDZVy2IsJJZ/Golbolinha---Desenvolvimento-Front?node-id=108-2702&t=Uw7w5SOOgGWjMIoi-1)

## Conclusão 

&emsp;O desenvolvimento do protótipo de alta fidelidade apresentado neste documento representa um passo fundamental para o alinhamento entre as necessidades dos usuários e as soluções propostas pela equipe do projeto. Através da representação visual detalhada das principais telas e fluxos, foi possível validar e refinar os requisitos levantados nas user stories, garantindo que tanto consolidadores quanto requisitantes tenham suas demandas atendidas de forma clara, intuitiva e eficiente.

&emsp;O protótipo evidencia a preocupação com a experiência do usuário, priorizando a simplicidade na navegação, a centralização das informações relevantes. A separação clara entre as visões de consolidador e requisitante, bem como a inclusão de funcionalidades como exportação de dados, busca, edição e acompanhamento de projetos, reforça o compromisso com a usabilidade e a produtividade dos diferentes perfis de usuários.




