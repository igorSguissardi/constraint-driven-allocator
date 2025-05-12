# Protótipo Front-End

## Sumário

1. [Wireframe](#c1)

## <a name="c1"></a> 1. Wireframe

&ensp;Essa seção busca demonstrar os primeiros rascunhos do front-end, para conseguir delinear as funções base de cada pagina e servir de guia para as proximas etapas 

### 1.1 Tela de login

</div>

<div align="center">

<sub>Figura X - Tela de login</sub>

![Matriz de Risco](assets/desing/telaLogin.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&ensp;Essa tela de login será utilizada para que os consolidadores e requisitantes consigam entrar na pagina, ela tem um desing simples e intuitivo, com dois campos de escrita para o nome do usuario e sua senha, caso o usuario não tenha uma conta existe um botão para que ele crie uma nova

### 1.2 Tela de criação de conta

</div>

<div align="center">

<sub>Figura X - Tela de criação de conta</sub>

![Matriz de Risco](assets/desing/telaCriacaoConta.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&ensp;Essa tela de criação de conta será utilizada para que um novo funcioario consiga se cadastrar, ela é bem similar a tela de login com a adição de um campo para colocar o email do funcionario

### 1.3 Visão do consololidador

### 1.3.1 Tela de home page
<div align="center">

<sub>Figura X - Tela de homebase v.2</sub>

![Matriz de Risco](assets/UX/wireframe-telaDeHomebase.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

A tela inicial, exibida logo após o login, tem como principal objetivo centralizar o acesso rápido e direto aos projetos existentes ou permitir a criação de novos projetos. Ela apresenta uma interface organizada, com uma barra de navegação lateral posicionada à esquerda, possibilitando que o usuário se desloque entre diferentes páginas no sistema. Na parte superior, o header contém a logo da empresa Vowskwagen, mais ao lado esquerdo, e botões adicionais que, apesar de ainda não terem suas funções definidas, poderão desempenhar funções complementares de suporte e navegação.

Na área principal da tela, título é “Projetos abertos”, seguido de uma listagem dos projetos já iniciados, nesse wireframe foi representado apenas um projeto aberto de nome "Projeto XX", representados por caixas clicáveis. Abaixo, está representado um botão que indica a possibilidade de criar novos projetos.

Tendo em vista a User Story 4 (US4), onde o Consolidador quer editar quais testes foram alocados em cada protótipo de carro, o consolidador irá entrar nesse projeto aberto (Projeto XX) para que ele veja quais foram os protótipos montados pelo algoritmo;

### 1.3.2 Tela do dashboard v.1

</div>

<div align="center">

<sub>Figura X - Tela de criação de conta</sub>

![Matriz de Risco](assets/desing/telaDashboard.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&ensp;Essa tela de dashboard serve para o consolidador visualizar as informações sobre os projetos como quantidade de carros que serão feitos e como se compara com a media, os tipos de carro que serão feitos e uma tabela com cada linha sendo um teste e as colunas sendo informações sobre o teste após a alocação, como o carro ou carroceria ao qual o teste está vinculado, data e duração do teste, local de realização e área responsável pela requisição.

### 1.3.3 Tela do dashboard v.2

<div align="center">

<sub>Figura X - Tela do dashboard v.2</sub>

![Matriz de Risco](assets/UX/wireframe-dashboardV2.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

Essa tela apresenta a visão do usuário após o algoritmo ter sido executado, quando os protótipos de carros já foram processados e os testes correspondentes agrupados em cada protótipo. O objetivo principal da tela é listar os protótipos existentes, juntamente com suas características básicas e os testes que foram designados automaticamente pelo algoritmo. Essa listagem centraliza o fluxo de trabalho do Consolidador, permitindo análise e manipulação manual desses dados.

No centro da página, há uma listagem vertical dos protótipos, onde cada item apresenta informações resumidas, como as características principais de cada protótipo e os testes designados automaticamente pelo algoritmo. Para lidar com a potencial extensão dessa lista, um recurso de scroll vertical foi implementado. Acima da listagem, uma barra de busca facilita a localização de protótipos específicos, otimizando o acesso em casos de projetos com alta quantidade de dados. Ao lado da área de busca, o botão "Export Output" permite ao usuário exportar os dados exibidos no formato CSV para fins de análise externa ou geração de relatórios.

Na extremidade direita da página, estão representados retângulos cinzas, que simbolizam testes que foram manualmente retirados de seus protótipos originais e estão em processo de realocação. Essa interface permite ao Consolidador ajustar manualmente o agrupamento que foi previamente feito pelo algoritmo, contribuindo para maior customização e controle.

### 1.3.4 Tela Edição dos Testes do Carro (referente à Tela do dashboard v.2)

<div align="center">

<sub>Figura X - Tela de Edição de Testes v.2</sub>

![Matriz de Risco](assets/UX/wireframe-TelaDeEdiçãoDeTestes.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

Essa tela apresenta uma visualização expandida de um protótipo de carro e é exibida ao usuário quando ele seleciona um protótipo específico da lista. O principal objetivo dessa tela é fornecer detalhes mais aprofundados sobre o protótipo selecionado, incluindo informações ampliadas sobre suas características e uma listagem mais detalhada dos testes associados, acompanhados pelas descrições fornecidas pelos requisitantes.

Na parte superior central da tela, destacam-se as características do carro protótipo, apresentadas de forma clara e em maior destaque (se comparada a tela normal do Dashboard), permitindo que o usuário visualize rapidamente informações essenciais. Logo abaixo, encontra-se uma listagem vertical com os testes designados ao protótipo. Cada teste é exibido com o nome em destaque e a descrição detalhada abaixo, oferecendo maior contexto sobre o que será avaliado. Além disso, um recurso de scroll foi implementado para que o usuário possa navegar facilmente pela lista, especialmente em casos de grande volume de informações.

No canto superior esquerdo, há um botão de voltar, que permite retornar à tela anterior com a listagem geral de todos os protótipos. Essa funcionalidade facilita a navegação do usuário entre os diferentes níveis de detalhe do sistema. A tela é estruturada de maneira simples e funcional, garantindo que os dados mais relevantes sejam apresentados de forma lógica e acessível, com foco em facilitar o entendimento e a manipulação das informações associadas a cada protótipo. A barra de navegação lateral e o cabeçalho permanecem visíveis, mantendo a consistência visual do sistema e proporcionando atalhos para outras funcionalidades.


### 1.4 Visão do requisitante

### 1.4.1 Tela de requisição

### Conclusão
