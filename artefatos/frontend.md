# Sumário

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

<sub>Figura 2 - Tela de Projetos - Visão requisitante</sub>

![Screenshot wireframe tela criação de conta](assets/UX/requisitante-projetos.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Requisições do pojeto selecionado

&emsp; Nessa tela terão todas as requisições relacionadas ao projeto selecionado. A unica mudança que tivemos foi a posição do botão, que decidimos deixar a funcionalidade do botão editar mais aparente, uma vez que essa funcionalidade é fundamental e caso de erros, com isso ele consegue alterar os dias utei, motor e o tipo de teste. 

<div align="center">

<sub>Figura 3 - Tela de Requisições - Visão requisitante</sub>

![Screenshot wireframe tela criação de conta](assets/UX/requisição_projeto.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Criar requisição

&emsp; Com intuito de já implementar a funcionalidade de criar requisições de teste por parte do requisitante, criamos um formularario do qual comtempla todas as características que devem ser preenchidas para criar uma requisição real, com base nos dados que o cliente nos disponibilizou, essa tela é igual ao que o consolidaor pode vizualizar também. Com isso a fim de não repetir, não vou citar ela novamente no futuro.

&emsp; Nela pode ser visto, que campos como fase, classificação do teste, local, tipo da carroceria, motor, cilindrada, potência, câmbio e emissão. Informações essas que são fundamentais para a aplicação das restrições dentro do nosso algoritmo. Por isso, mudamos o formulário, levando em consideração o formulário passado.

<div align="center">

<sub>Figura 4 - Tela de  criar Requisições - Visão requisitante</sub>

![Screenshot wireframe tela criação de conta](assets/UX/popup_criar_requisicao.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Comclusão requisitante

&emsp; Por ultimo vale destacar a parte dos níveis de acesso, que faz com que o loyount do requisitante tenha somente a funcionalidade de ver projetos, e requisições criadas por ele em cada projeto. Para além disso vale destacar o botão sair que redireciona para a página de login, com isso acreditamos que todas essas implementações sejam fundamentais para o projeto, levando em consideração a parte de segurança do login e principalmente o formulario para criação de requisições de testes.

## Mudança páginas do Consolidador

&emsp; O consolidador tem algumas funcionalidades a mais, quando levamos em consideração o requisitante, são elas de criar novos projetos, criar novos carros, vizualizar todos carros gerados a partir do algoritmo, remover testes de cada um dos carros e ver todas as requisições criadas, ou seja, com essas alterações citadas anteriormente, ele consegue aplicar seu papel como consolidador que é de criar, e gerenciar projetos, conseguindo mexer no output gerado do pelo algoritmo e realocar testes de maneira manual. 

### Tela de Projetos Consolidador

&emsp; Nessa tela é possível vizualisar somente um botão a mais com relação ao do requisitante que é a de criar um novo projeto, botão esse que não mudou, caso seja levado em consideração o protótipo de alta fidelidade.

<div align="center">

<sub>Figura 5 - Tela de  criar Requisições - Visão requisitante</sub>

![Screenshot wireframe tela criação de conta](assets/UX/tela-criar_projeto.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Popup Projetos

&emsp;Nessa figura como pode ser observada houve uma mudança com relação a original, nela é possível visualizar que apresenta campos como de nome de projeto, data de inicio e data de fim, fases do projeto, motores dos quais podem ser selcionados, cilindrada, etc. Com isso há uma cobertura completa de tudo que pode haver ou não em um porjeto, ou seja, quais os motores o requisitante pode selecionar para seu teste por exemplo, com isso é possível limitar o escopo do projeto para as características das quais o consolidador deseja que exista no projeto. Sendo esse o principal motivo para a mudança do popup de criar projeto presente no protótipo.

<div align="center">

<sub>Figura 6 - Popup de criação de projeto - Visão consolidador</sub>

![Screenshot wireframe tela criação de conta](assets/UX/criar_projeto.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Tela de Visualização de Automóveis

&emsp; Nessa tela é possível visualizar todos os automóveis criados. Identificamos que poderíamos criar uma tela antes dessa para visualizar os carros por projeto e não todos ao mesmo tempo, com isso devemos implementar essa nova tela para próxima sprint. Com isso, ao invés de colocar o nome do carro, estamos colocando o projeto ao qual ele pertence, para facilitar nessa visualização. Para além disso, na parte dos testes que mostram quais estão relacionados ao carro, mudamos a exibição do card com relação ao protótipo, colocando o ID do teste e, além disso, o nome dele, o que ajuda o consolidador identificar quais tipos de testes serão feitos no carro, e possibilitando uma mudança caso haja alguma inconformidade, levando em consideração a sinergia. Já nos testes sem veículo, tiramos os dias úteis, por ser uma informação que não consideramos fundamental para esses testes sem veículo.

<div align="center">

<sub>Figura 7 - Tela de Visualização de Automóveis - Visão consolidador</sub>

![Screenshot wireframe tela criação de conta](assets/UX/tela_visualizar_carros.png)

<sup>Fonte: Material produzido pelo Grupo 5 (2025)</sup>

</div>

### Tela de Veículo

&emsp; Nessa última tela, não houve mudanças quando relacionada à do protótipo, sendo possível ao consolidador desacoplar os testes do carro, sendo essa a função principal, além disso visualizar as informações do carro que foi selecionado.

### Conclusão Consolidador

Com isso finalizamos todas as telas do consolidador, que apresenta 3 fluxos disponíveis em seu layout, sendo eles Projeto, Lista de veículos e Requisições. Não foi mostrado a parte de requisições e login para não ficar repetitivo, pois apresenta as mesmas características se levarmos em consideração as telas do requisitante. Para além disso, foram apresentadas todas as informações. Vale ressaltar que o front só deve rodar localmente nesse primeiro momento por conta da limitação do CodeSpace, assunto esse que já foi conversado com a professora Bruna. Para rodar localmente, deve seguir as instruções do README e executar o backend antes do front.




# Fluxos de Utilização da Aplicação e User Storys

## Visão do Consolidador
	
&emsp; 
### Especificações de um projeto 
 ...

### Entrada em um projeto



### Fluxo de desconexão


## Visão Requisitante

### Entrada Por Meio do Login




# Conclusão