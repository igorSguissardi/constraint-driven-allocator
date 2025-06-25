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
    - [Comclusão requisitante](#comclusão-requisitante)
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
- [Guia de Execução](#guia-de-execução)
  - [Pré-requisitos](#pré-requisitos)
  - [Executando o Backend](#executando-o-backend)
  - [Executando o Frontend](#executando-o-frontend)
  - [Acessando a Aplicação](#acessando-a-aplicação)
  - [Credenciais de Acesso](#credenciais-de-acesso)
- [Conclusão](#conclusão)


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

&emsp; Com o intuito de já implementar a funcionalidade de criar requisições de teste por parte do requisitante, criamos um formulário que contempla todas as características que devem ser preenchidas para criar uma requisição real, com base nos dados que o cliente nos disponibilizou. Essa tela é igual à que o consolidador pode visualizar também. Com isso, a fim de não repetir, não iremos citá-la novamente no futuro.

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

### Tela de controle de usuários
&emsp; Essa tela foi criada com o objetivo de oferecer ao consolidador o controle e a visualização de todos os usuários que possuem credenciais para acessar a aplicação, juntamente com seus nomes e demais informações, exceto a senha.

&emsp; Vale destacar que, nesta mesma tela, o consolidador e o administrador têm a possibilidade de editar as credenciais e as informações dos usuários, adicionar novos usuários e remover outros.

&emsp; Ressalta-se que a remoção não implica a exclusão do usuário do banco de dados, apenas o campo active é alterado, podendo assumir os valores true ou false, sendo false quando o usuário está desativado. Nesse estado, ele não poderá acessar sua conta.

<div align="center">

<sub>Figura 8 - Tela de controle de usuários - Visão consolidador</sub>

![Screenshot wireframe tela visualizar carros](assets/UX/tela_edita_user.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Conclusão Consolidador

&emsp; Com isso, finalizamos todas as telas do consolidador, que apresenta três fluxos disponíveis em seu layout: Projeto, Lista de veículos e Requisições. Não mostramos a parte de requisições e login para não ficar repetitivo, pois apresentam as mesmas características das telas do requisitante. Além disso, foram apresentadas todas as informações. Vale ressaltar que o front só deve rodar localmente neste primeiro momento por conta da limitação do CodeSpace, assunto já conversado com a professora Bruna. Para rodar localmente, deve-se seguir as instruções do README e executar o backend antes do front.


# Fluxos de Utilização da Aplicação e User Stories

## Visão do Consolidador
	
### Especificações necessárias para os testes
<div align="center">

<sub>Figura 9 - Fluxo user story 4 e outras features</sub>

![ Fluxo user story 4 e outras features](assets/UX/fluxoUserStory04.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>
&emsp;*Features referentes à user story 4: "Como consolidador, eu quero visualizar rapidamente todos os equipamentos necessários para cada teste, para garantir que as aprovações sejam feitas de forma precisa e eficiente."*

&emsp;A primeira página que é visualizada é a de Login, por meio da inserção de suas credenciais, como e-mail e senha, o usuário consegue realizar o login e é direcionado diretamente à página home ou página de Projetos.

&emsp;A qual ele consegue ver todos os projetos que ja foram criados, algumas informações desses projetos como dados sobre quantidade de testes requisitados, data de início, data de encerramento, nacionalidade, nome do projeto,família a qual o protótipo irá pertencer e status do projeto.

&emsp;Ao clicar em um desses projetos, o usuário é direcionado à página de requisições, onde ele conseguirá ver mais detalhadamente quais tipos de testes ja foram requisitados para aquele projeto, a data de requisição e os dias úteis necessário. É importante também informar que o usuário poderá ir novamente para a página de Requisições clicando no índice "requisições" na barra lateral, esse índice sempre leva o usuário pra dentro da página de requisições do último projeto que ele acessou.


### Outras Funcionalidades da página de Projeto
<div align="center">

<sub>Figura 10 - Outras Funcionalidades da página de Projeto</sub>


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

<sub>Figura 11 - Visualizar requisições ja realizadas e criar novas</sub>

![ Visualizar requisições ja realizadas e criar novas](assets/UX/paginaUserStory06e02.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>
&emsp;*Features referentes às User Storys:02: Como requisitante, eu quero fazer uma requisição para um teste, especificando os �recursos necessários, para assim receber tudo que preciso para realizá-lo.*
&emsp;*E User Story 06: Como requisitante, eu quero rapidamente visualizar quais requisições já foram realizadas�, e as informações de cada uma, para poder me organizar melhor e fazer as requisições de forma mais eficiente, evitando erros.*

&emsp;Após se logar na aplicação, o usuário também se depara com a página de projeto, mas na visualização dele ele não consegue criar projetos novos. Também, pra ele aparecem apenas os índices "Projetos" e "Sair" em sua barra lateral.

&emsp;Para criar uma nova requisição de teste, o requisitante pode clicar no botão de "Adicionar requisição", no canto direito superior da tela. Quando essa ação é efetuada, um formulário de criação de requisição aparece na tela para que seja preenchido com várias informações necesárias para a criação do teste, assim que todos os campos forem preenchidos, o usuário pode confirmar a nova requisição ao fim do formulário.

### Editar requisições
<div align="center">

<sub>Figura 12 - Visualizar requisições ja realizadas e criar novas</sub>

![ Visualizar requisições ja realizadas e criar novas](assets/UX/paginaUserStory09.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>



</div>
*Features referentes à user story 9: "Como requisitante, eu quero alterar uma das requisições que foi enviada anteriormente, para corrigir  um erro ou adicionar uma nova informação."*

Ja dentro da página de Lista de Requisições, o usuário consegue ver a lista de todas as requisições que ja forma realizadas por ele anteriormente. Assim como, ele pode clicar no botão "Editar" do card e a opção de editar as informações do card estará disponível, assim ele pode editar as variáveis do teste que ele havia escolhido. Para salvar as alterações, basta o usuário clicar no botão azul "Salvar". 

Outra opção adicionada é o botão de "Excluir Requisição", no qual ele pode pressionar caso queira excluir a requisição que havia feito

## Link do Figma com os fluxos ideializados e com alta qualidade de imagem:

[Link do Figma](https://www.figma.com/design/0yYKtn3YuFmIDZVy2IsJJZ/Golbolinha---Desenvolvimento-Front?node-id=562-287&t=yRNP1PBoWSLOKDX2-1)

# Guia de Execução

Este guia fornece instruções detalhadas para executar a aplicação em ambiente local, incluindo tanto o backend quanto o frontend, com ênfase na ordem correta de inicialização dos serviços.

## Pré-requisitos

Antes de iniciar a execução da aplicação, certifique-se de que os seguintes requisitos estejam atendidos:

- Node.js (versão 16 ou superior)
- NPM (gerenciador de pacotes do Node.js)
- Conexão com a internet para instalar as dependências

## Executando o Backend

**IMPORTANTE:** O backend deve ser inicializado **ANTES** do frontend, pois a aplicação frontend depende diretamente dos serviços disponibilizados pela API do backend.

1. Abra um terminal e navegue até a pasta do backend:
   ```bash
   cd apps/backend
   ```

2. Instale as dependências do projeto:
   ```bash
   npm install
   ```

3. Verifique se o arquivo `.env` está configurado corretamente na pasta raiz do backend.

  ```markdown
    port=5432
    host=dpg-d1cpmper433s73857c2g-a.oregon-postgres.render.com
    username_db=db_project_volks_user
    password=sZQhWNkM9Fk2hd3dxL3EP8NTAeFKy6Iv
    database=db_project_volks
  ```

4. Inicie o servidor do backend:
   ```bash
   npm run start:dev
   ```

5. O backend estará disponível na porta 3000: http://localhost:3000
   
6. Você pode verificar se o backend está funcionando corretamente acessando a documentação Swagger em: http://localhost:3000/

## Executando o Frontend

Depois que o backend estiver em execução, você pode iniciar o frontend:

1. Abra um novo terminal (mantendo o terminal do backend em execução) e navegue até a pasta do frontend:
   ```bash
   cd apps/frontend
   ```

2. Instale as dependências do projeto:
   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento do frontend:
   ```bash
   npm run dev
   ```

4. O frontend estará disponível na porta 3001: http://localhost:3001

## Acessando a Aplicação

Após iniciar tanto o backend quanto o frontend, você pode acessar a aplicação através do navegador:

1. Abra seu navegador favorito (Chrome, Firefox, Safari, etc.)
2. Acesse o endereço: http://localhost:3001
3. Você será direcionado para a página de login da aplicação

## Credenciais de Acesso

A aplicação possui dois tipos de usuários com diferentes níveis de acesso e funcionalidades:

### Usuário Consolidador

O consolidador tem acesso a todas as funcionalidades da aplicação, incluindo criar projetos, gerenciar carros de teste, visualizar todas as requisições e administrar o sistema.

- **Email:** consolidador@example.com
- **Senha:** senha123

### Usuário Requisitante

O requisitante tem acesso limitado, podendo apenas visualizar projetos, criar e gerenciar suas próprias requisições de teste.

- **Email:** requisitante@example.com
- **Senha:** senha123

### Fluxos de Usuário

Os dois tipos de usuário têm acesso a diferentes funcionalidades dentro da aplicação:

1. **Consolidador**:
   - Visualizar todos os projetos
   - Criar novos projetos
   - Visualizar todas as requisições de teste
   - Visualizar carros de teste

2. **Requisitante**:
   - Visualizar projetos disponíveis
   - Criar requisições de teste para projetos abertos
   - Visualizar e editar suas próprias requisições


Link vídeo: https://drive.google.com/file/d/1k0h07tTktoyEASeH0Q4sDcl5I0ZwIN-M/view?usp=sharing

