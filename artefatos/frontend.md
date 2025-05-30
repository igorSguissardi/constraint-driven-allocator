# Sumário

# Front-End Aplicado
## Introdução
&emsp; No contexto do desenvolvimento web, o front-end refere-se à parte da aplicação que interage diretamente com o usuário final. Isso inclui tudo o que é visualizado e experienciado no navegador, como interfaces, layouts, botões e formulários, sendo desenvolvido com tecnologias como HTML, CSS e JavaScript, utilizando o framework Next.js. Quando se diz que o 'front-end já está implementado', significa que as páginas e elementos visuais da aplicação foram desenvolvidos e estão funcionais, permitindo que os usuários naveguem, interajam e utilizem as funcionalidades previstas no design do projeto.


&emsp; A documentação a seguir descreve as páginas que foram implementadas no projeto, detalhando suas funcionalidades e características. Além disso, menciona as User Stories que deram origem a essas páginas, conectando as necessidades dos usuários aos elementos desenvolvidos no front-end, de modo a contextualizar as decisões de design e implementação tomadas durante o processo.

# Alterações realizadas nas páginas 
&emsp; No decorrer desta sprint, realizamos ajustes sutis e estratégicos no front-end, sempre com o objetivo de aprimorar a experiência do usuário e, ao mesmo tempo, garantir o pleno atendimento às regras de negócio estabelecidas em nosso banco de dados. Com isso, não apenas desenvolvemos o front, mas também integramos as páginas-chave do sistema, alinhando todas as funcionalidades às mudanças previamente planejadas e respeitando a arquitetura definida para o backend. O resultado é uma solução coesa, funcional e totalmente integrada, pronta para atender às necessidades do projeto.

## Mudanças nas páginas do requisitante

### Login
&emsp; Na tela de login, temos uma tela padrão tanto para o consolidador quanto para o requisitante, mas, com base em seu nível de acesso, o usuário é levado para páginas diferentes dentro da aplicação. Primeiramente, vale destacar que criamos um sistema de autenticação no front, que já conta com um sistema de token, liberando o acesso. Nas mudanças, removemos a parte de criar conta e "esqueci a senha", pois acreditamos que isso será um papel do consolidador e já colocamos como plano futuro criar uma tela de adicionar membros. Com isso, deixamos somente o botão "Fazer login" e não criamos a tela de criar conta.

<div align="center">

<sub>Figura 1 - Tela de Login - Visão requisitante</sub>

![Screenshot wireframe tela login](assets/UX/login.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Home requisitante

&emsp; Por meio da inserção de suas credenciais, como e-mail e senha, o usuário consegue realizar o login e é direcionado diretamente à página inicial da aplicação, onde poderá visualizar os projetos existentes, estejam eles abertos ou fechados. Caso o usuário não tenha feito login, ele não consegue acessar as outras páginas da aplicação.

&emsp; O processo de login desempenha um papel importante na segurança da aplicação, pois garante que apenas usuários autorizados tenham acesso às funcionalidades e dados protegidos. Até o momento, o cadastro dessas informações de e-mail e senha precisa ser realizado diretamente pelo back-end, pois não foi implementada a funcionalidade de cadastro.

&emsp; Vamos começar pelas alterações feitas na página do requisitante, que foi mudar de "quantos dias faltam" para a data em que irá encerrar a fase de submissão daquele projeto. Além disso, adicionamos uma nova coluna de status para ficar mais claro se o projeto ainda está em andamento ou não.

<div align="center">

<sub>Figura 2 - Tela de Projetos - Visão requisitante</sub>

![Screenshot wireframe tela projetos requisitante](assets/UX/requisitante-projetos.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Requisições do projeto selecionado

&emsp; Nessa tela estarão todas as requisições relacionadas ao projeto selecionado. A única mudança que tivemos foi a posição do botão, pois decidimos deixar a funcionalidade do botão editar mais aparente, uma vez que essa funcionalidade é fundamental em caso de erros. Com isso, o usuário consegue alterar os dias úteis, motor e o tipo de teste.

<div align="center">

<sub>Figura 3 - Tela de Requisições - Visão requisitante</sub>

![Screenshot wireframe tela requisições projeto](assets/UX/requisição_projeto.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Criar requisição

&emsp; Com o intuito de já implementar a funcionalidade de criar requisições de teste por parte do requisitante, criamos um formulário que contempla todas as características que devem ser preenchidas para criar uma requisição real, com base nos dados que o cliente nos disponibilizou. Essa tela é igual à que o consolidador pode visualizar também. Com isso, a fim de não repetir, não vou citá-la novamente no futuro.

&emsp; Nela pode ser visto que campos como fase, classificação do teste, local, tipo da carroceria, motor, cilindrada, potência, câmbio e emissão são obrigatórios. Informações essas que são fundamentais para a aplicação das restrições dentro do nosso algoritmo. Por isso, mudamos o formulário, levando em consideração o formulário passado.

<div align="center">

<sub>Figura 4 - Tela de Criar Requisições - Visão requisitante</sub>

![Screenshot wireframe popup criar requisição](assets/UX/popup_criar_requisicao.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Conclusão requisitante

&emsp; Por último, vale destacar a parte dos níveis de acesso, que faz com que o layout do requisitante tenha somente a funcionalidade de ver projetos e requisições criadas por ele em cada projeto. Além disso, vale destacar o botão sair, que redireciona para a página de login. Com isso, acreditamos que todas essas implementações sejam fundamentais para o projeto, levando em consideração a parte de segurança do login e principalmente o formulário para criação de requisições de testes.

## Mudanças nas páginas do Consolidador

&emsp; O consolidador tem algumas funcionalidades a mais quando comparado ao requisitante, como criar novos projetos, criar novos carros, visualizar todos os carros gerados a partir do algoritmo, remover testes de cada um dos carros e ver todas as requisições criadas. Ou seja, com essas alterações citadas anteriormente, ele consegue aplicar seu papel como consolidador, que é criar e gerenciar projetos, conseguindo mexer no output gerado pelo algoritmo e realocar testes de maneira manual.

### Tela de Projetos Consolidador

&emsp; Nessa tela é possível visualizar somente um botão a mais em relação à do requisitante, que é o de criar um novo projeto. Esse botão não mudou, caso seja levado em consideração o protótipo de alta fidelidade.

<div align="center">

<sub>Figura 5 - Tela de Projetos - Visão consolidador</sub>

![Screenshot wireframe tela criar projeto](assets/UX/tela-criar_projeto.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Popup Projetos

&emsp; Nessa figura, como pode ser observado, houve uma mudança em relação à original. Nela é possível visualizar campos como nome do projeto, data de início e data de fim, fases do projeto, motores que podem ser selecionados, cilindrada, etc. Com isso, há uma cobertura completa de tudo que pode haver ou não em um projeto, ou seja, quais os motores o requisitante pode selecionar para seu teste, por exemplo. Assim, é possível limitar o escopo do projeto para as características que o consolidador deseja que existam no projeto. Esse é o principal motivo para a mudança do popup de criar projeto presente no protótipo.

<div align="center">

<sub>Figura 6 - Popup de criação de projeto - Visão consolidador</sub>

![Screenshot wireframe popup criar projeto](assets/UX/criar_projeto.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Tela de Visualização de Automóveis

&emsp; Nessa tela é possível visualizar todos os automóveis criados. Identificamos que poderíamos criar uma tela antes dessa para visualizar os carros por projeto e não todos ao mesmo tempo, por isso devemos implementar essa nova tela para a próxima sprint. Assim, ao invés de colocar o nome do carro, estamos colocando o projeto ao qual ele pertence, para facilitar essa visualização. Além disso, na parte dos testes que mostram quais estão relacionados ao carro, mudamos a exibição do card em relação ao protótipo, colocando o ID do teste e, além disso, o nome dele, o que ajuda o consolidador a identificar quais tipos de testes serão feitos no carro, possibilitando uma mudança caso haja alguma inconformidade, levando em consideração a sinergia. Já nos testes sem veículo, tiramos os dias úteis, por ser uma informação que não consideramos fundamental para esses testes sem veículo.

<div align="center">

<sub>Figura 7 - Tela de Visualização de Automóveis - Visão consolidador</sub>

![Screenshot wireframe tela visualizar carros](assets/UX/tela_visualizar_carros.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Tela de Veículo

&emsp; Nessa última tela, não houve mudanças em relação ao protótipo, sendo possível ao consolidador desacoplar os testes do carro, sendo essa a função principal, além de visualizar as informações do carro que foi selecionado.

### Conclusão Consolidador

&emsp; Com isso, finalizamos todas as telas do consolidador, que apresenta três fluxos disponíveis em seu layout: Projeto, Lista de veículos e Requisições. Não mostramos a parte de requisições e login para não ficar repetitivo, pois apresentam as mesmas características das telas do requisitante. Além disso, foram apresentadas todas as informações. Vale ressaltar que o front só deve rodar localmente neste primeiro momento por conta da limitação do CodeSpace, assunto já conversado com a professora Bruna. Para rodar localmente, deve-se seguir as instruções do README e executar o backend antes do front.

# Fluxos de Utilização da Aplicação e User Stories

## Visão do Consolidador

&emsp; 
### Especificações de um projeto 
 ...

### Entrada em um projeto

### Fluxo de desconexão

## Visão Requisitante

### Entrada por meio do login

# Conclusão