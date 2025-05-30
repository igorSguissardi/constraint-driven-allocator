# Sumário

- [Sumário](#sumário)
- [Front-End Aplicado](#front-end-aplicado)
  - [Introdução](#introdução)
- [Alterações realizadas nas páginas](#alterações-realizadas-nas-páginas)
  - [Mudança páginas do requisitante](#mudança-páginas-do-requisitante)
    - [Login](#login)
    - [Home requisitante](#home-requisitante)
    - [Requisições do pojeto selecionado](#requisições-do-pojeto-selecionado)
    - [Criar requisição](#criar-requisição)
    - [Conclusão requisitante](#conclusão-requisitante)
  - [Mudança páginas do Consolidador](#mudança-páginas-do-consolidador)
    - [Criar Projetos](#criar-projetos)
- [Fluxos de Utilização da Aplicação e User Storys](#fluxos-de-utilização-da-aplicação-e-user-storys)
  - [Visão do Consolidador](#visão-do-consolidador)
    - [Especificações necessárias para os testes](#especificações-necessárias-para-os-testes)
    - [Outras Funcionalidades da página de Projeto](#outras-funcionalidades-da-página-de-projeto)
    - [Visualização dos carros criado pelo algoritmo](#visualização-dos-carros-criado-pelo-algoritmo)
  - [Visão Requisitante](#visão-requisitante)
    - [Visualizar requisições ja realizadas e criar novas](#visualizar-requisições-ja-realizadas-e-criar-novas)
    - [Editar requisições](#editar-requisições)
  - [Link do Figma com os fluxos ideializados e com alta qualidade de imagem:](#link-do-figma-com-os-fluxos-ideializados-e-com-alta-qualidade-de-imagem)
- [Conclusão](#conclusão)


# Front-End Aplicado
## Introdução
&emsp; No contexto de desenvolvimento web, o front-end refere-se à parte da aplicação que interage diretamente com o usuário final. Isso inclui tudo o que é visualizado e experienciado no navegador, como interfaces, layouts, botões e formulários, sendo desenvolvido  com tecnologias como HTML, CSS e JavaScript, utilizando framework Next.js. Quando se diz que o 'front-end já está implementado', significa que as páginas e elementos visuais da aplicação foram desenvolvidos e estão funcionais, permitindo que os usuários naveguem, interajam e utilizem as funcionalidades previstas no design do projeto.

&emsp; A documentação a seguir descreve as páginas que foram implementadas no projeto, detalhando suas funcionalidades e características. Além disso, menciona as User Stories que deram origem a essas páginas, conectando as necessidades dos usuários aos elementos desenvolvidos no front-end, de modo a contextualizar as decisões de design e implementação tomadas durante o processo.


# Alterações realizadas nas páginas 
&emsp; No decorrer dessa sprint, fizemos algumas alterações sutis no front, a fim de melhorar a experiência do usuário, além de respeitar ulgumas regras de negócio presente em nosso banco de dados, dessa forma, obtivemos um bom resultado para esse primeiro momento, uma vez que conseguimos, não só fazer o front, mas também estar integrando algumas páginas, o que alinha com as mudanças da qual citamos anteriormente, das quais foram aplicadas com intuito de respeitar a arquitetura proposta em nosso backend.

## Mudança páginas do requisitante

### Login
&emsp; Na tela de login, temos uma tela padrão para tanto consolidador, quanto requisitante, mas com base em seu nível de acesso, é levado para páginas diferentes dentro da aplicação. Primeiramente vale destacar que criamos um sistema de autenticação no fronte, que já conta com um sistema de token, do qual libera para acesso. Nas mudanças tiramos a parte de criar conta e esqueceu a senha. Uma vez que acreditamos que esses será um papel do consolidador e já colocamos como plano futuro, criar um tela de adicionar membros. com isso deixamos somente o botão fazer login. E não criamos a tela de criar conta.

<div align="center">

<sub>Figura 1 - Tela de login - Visão requisitante</sub>

![Screenshot wireframe tela criação de conta](assets/UX/login.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Home requisitante

&emsp; Por meio da inserção de suas credenciais, como e-mail e senha, o usuário consegue realizar o login e é direcionado diretamente à página Inicial da aplicação, onde ele poderá visualizar os projetos existes, estejam eles abertos ou fechados. Caso o usuário não tenha feito login, ele não consegue acesar as outras páginas da aplicação. 

&emsp; O processo de login desempenha um papel importante na segurança da aplicação, pois garante que apenas usuários autorizados tenham acesso às funcionalidades e dados protegidos. Até o momento, o cadastro dessas informações de e-mail e senha precisa ser realizado diretamente pelo back-end, pois não foi implementada a funcionalidade de cadastro.

&emsp; Vamos começar pelas alterações das quais tivemos na página de requisitante, que foi mudar de quantos dias faltam, para data da qual irá encerrar a fase de submissão daquele projeto. Além disso adicionamos uma nova coluna de status para ficar mais claro se o projeto ainda está em andamento ou não. 
<div align="center">

<sub>Figura 1 - Tela de Projetos - Visão requisitante</sub>

![Screenshot wireframe tela criação de conta](assets/UX/requisitante-projetos.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Requisições do pojeto selecionado

&emsp; Nessa tela terão todas as requisições relacionadas ao projeto selecionado. A unica mudança que tivemos foi a posição do botão, que decidimos deixar a funcionalidade do botão editar mais aparente, uma vez que essa funcionalidade é fundamental e caso de erros, com isso ele consegue alterar os dias utei, motor e o tipo de teste. 

<div align="center">

<sub>Figura 2 - Tela de Requisições - Visão requisitante</sub>

![Screenshot wireframe tela criação de conta](assets/UX/requisição_projeto.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Criar requisição

&emsp; Com intuito de já implementar a funcionalidade de criar requisições de teste por parte do requisitante, criamos um formularario do qual comtempla todas as características que devem ser preenchidas para criar uma requisição real, com base nos dados que o cliente nos disponibilizou, essa tela é igual ao que o consolidaor pode vizualizar também. Com isso a fim de não repetir, não vou citar ela novamente no futuro.

&emsp; Nela pode ser visto, que campos como fase, classificação do teste, local, tipo da carroceria, motor, cilindrada, potência, câmbio e emissão. Informações essas que são fundamentais para a aplicação das restrições dentro do nosso algoritmo. Por isso, mudamos o formulário, levando em consideração o formulário passado.

<div align="center">

<sub>Figura 3 - Tela de  criar Requisições - Visão requisitante</sub>

![Screenshot wireframe tela criação de conta](assets/UX/popup_criar_requisicao.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Conclusão requisitante

&emsp; Por ultimo vale destacar a parte dos níveis de acesso, que faz com que o loyount do requisitante tenha somente a funcionalidade de ver projetos, e requisições criadas por ele em cada projeto. Para além disso vale destacar o botão sair que redireciona para a página de login, com isso acreditamos que todas essas implementações sejam fundamentais para o projeto, levando em consideração a parte de segurança do login e principalmente o formulario para criação de requisições de testes.

## Mudança páginas do Consolidador

&emsp; O consolidador tem algumas funcionalidades a mais, quando levamos em consideração o requisitante, são elas de criar novos projetos, criar novos carros, vizualizar todos carros gerados a partir do algoritmo, remover testes de cada um dos carros e ver todas as requisições criadas, ou seja, com essas alterações citadas anteriormente, ele consegue aplicar seu papel como consolidador que é de criar, e gerenciar projetos, conseguindo mexer no output gerado do pelo algoritmo e realocar testes de maneira manual. 

### Criar Projetos

&emsp;

<div align="center">

<sub>Figura 3 - Tela de  criar Requisições - Visão requisitante</sub>

![Screenshot wireframe tela criação de conta](assets/UX/popup_criar_requisicao.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

&emsp;






# Fluxos de Utilização da Aplicação e User Storys

## Visão do Consolidador
	
### Especificações necessárias para os testes
<div align="center">

<sub>Figura XX - Fluxo user story 4 e outras features</sub>

![ Fluxo user story 4 e outras features](assets/UX/fluxoUserStory04.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>
&emsp;*Features referentes à user story 4: "Como consolidador, eu quero visualizar rapidamente todos os equipamentos �necessários para cada teste, para garantir que as aprovações sejam feitas de forma precisa e eficiente."*

&emsp;A primeira página que é visualizada é a de Login, por meio da inserção de suas credenciais, como e-mail e senha, o usuário consegue realizar o login e é direcionado diretamente à página home ou página de Projetos.

&emsp;A qual ele consegue ver todos os projetos que ja foram criados, algumas informações desses projetos como dados sobre quantidade de testes requisitados, data de início, data de encerramento, nacionalidade, nome do projeto,família a qual o protótipo irá pertencer e status do projeto.

&emsp;Ao clicar em um desses projetos, o usuário é direcionado à página de requisições, onde ele conseguirá ver mais detalhadamente quais tipos de testes ja foram requisitados para aquele projeto, a data de requisição e os dias úteis necessário. É importante também informar que o usuário poderá ir novamente para a página de Requisições clicando no índice "requisições" na barra lateral, esse índice sempre leva o usuário pra dentro da página de requisições do último projeto que ele acessou.


### Outras Funcionalidades da página de Projeto
<div align="center">

<sub>Figura XX - Outras Funcionalidades da página de Projeto</sub>

![ Outras Funcionalidades da página de Projeto](assets/UX/paginaProjetoOutrasFuncionalidades.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>
&emsp; Na página de Projeto o Consolidador também possui o poder de criar novo projetos, quando ele clica no botão azul superior "Criar Página" o formulário de criação de um novo projeto aparece. Assim que todo o espaços forem preenchidos com os dados do projeto, o botão de criar projeto no fim do formulário pode ser apertado e o projeto estará criado.

&emsp;Outra funcionalidade, o consolidador consegue escrever uma descrição adicional a cada projeto, e essa descrição aparece no card do projeto, basta o ícone cinza de flecha ser clicado e um dropdown contendo a descrição aparece.

### Visualização dos carros criado pelo algoritmo
<div align="center">

<sub>Figura XX - Fluxo de visualização dos carros criado pelo algoritmo</sub>

![ Fluxo de visualização dos carros criado pelo algoritmo](assets/UX/paginaUserStory7.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>
&emsp;*Features referentes à user story 7: "Como consolidador, eu quero visualizar facilmente quais carros definidos�no _output_ do algoritmo, serão responsáveis por executar quais testes que foram requeridos pelos requisitantes, o _input_ do algoritmo"*

&emsp;Ao clicar no índice referente à Lista de Veículos na aba lateral, o consolidador será direcionado para essa página, onde podem ser visualizados todos os carros que foram gerados a partir da rodagem do algoritmo. Tal página contém informações sobre todos os testes que estão contidos em cada carro e algumas informações técnicas sobre o carro em si. Mais na parte direira da tela é possível visualizar os testes que foram movidos manualmente para fora de outros protótipos decarros. Essa página de veículos ainda não tem muita interações funcionais, mas as features visuais estão implementadas.

&emsp;Além disso, ao clicar no índice de "Sair", também na aba lateral, o usuário será deslogado da aplicação. Clicar nesse índice é a única forma do usuário ser desconectado, e sem ele se desconetar, ele não consegue voltar pra página de login.


## Visão Requisitante

### Visualizar requisições ja realizadas e criar novas
<div align="center">

<sub>Figura XX - Visualizar requisições ja realizadas e criar novas</sub>

![ Visualizar requisições ja realizadas e criar novas](assets/UX/paginaUserStory06e02.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>
&emsp;*Features referentes às User Storys:02: Como requisitante, eu quero fazer uma requisição para um teste, especificando os �recursos necessários, para assim receber tudo que preciso para realizá-lo.*
&emsp;*E User Story 06: Como requisitante, eu quero rapidamente visualizar quais requisições já foram realizadas�, e as informações de cada uma, para poder me organizar melhor e fazer as requisições de forma mais eficiente, evitando erros.*

&emsp;Após se logar na aplicação, o usuário também se depara com a página de projeto, mas na visualização dele ele não consegue criar projetos novos. Também, pra ele aparecem apenas os índices "Projetos" e "Sair" em sua barra lateral.

&emsp;Para criar uma nova requisição de teste, o requisitante pode clicar no botão de "Adicionar requisição", no canto direito superior da tela. Quando essa ação é efetuada, um formulário de criação de requisição aparece na tela para que seja preenchido com várias informações necesárias para a criação do teste, assim que todos os campos forem preenchidos, o usuário pode confirmar a nova requisição ao fim do formulário.




### Editar requisições
<div align="center">

<sub>Figura XX - Visualizar requisições ja realizadas e criar novas</sub>

![ Visualizar requisições ja realizadas e criar novas](assets/UX/paginaUserStory09.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>
*Features referentes à user story 9: "Como requisitante, eu quero alterar uma das requisições que foi enviada anteriormente, para corrigir  um erro ou adicionar uma nova informação."*

Ja dentro da página de Lista de Requisições, o usuário consegue ver a lista de todas as requisições que ja forma realizadas por ele anteriormente. Assim como, ele pode clicar no botão "Editar" do card e a opção de editar as informações do card estará disponível, assim ele pode editar as variáveis do teste que ele havia escolhido. Para salvar as alterações, basta o usuário clicar no botão azul "Salvar". 

Outra opção adicionada é o botão de "Excluir Requisição", no qual ele pode pressionar caso queira excluir a requisição que havia feito

## Link do Figma com os fluxos ideializados e com alta qualidade de imagem:

[Link do Figma](https://www.figma.com/design/0yYKtn3YuFmIDZVy2IsJJZ/Golbolinha---Desenvolvimento-Front?node-id=562-287&t=yRNP1PBoWSLOKDX2-1)



# Conclusão 