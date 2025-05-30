# Dinâmica de Artefato: Entendimento da Experiência do Usuário

&emsp;Esse documento contém o entendimento de UX desenvolvido inicialmente na Sprint 01. Ele possui as Personas, User Stories e Jornadas de usuário do projeto.

## Sumário

1. [Introdução ao Problema e Personas](#sec-introproblema)<br>
2. [Personas](#sec-persona)<br>
   2.1. [Introdução](#sec-introducao)<br>
   2.2. [Persona 01: Consolidador](#sec-persona-01)<br>
   2.3. [Persona 02: Requisitante](#sec-persona-02)<br>
3. [User Stories](#sec-user-stories)<br>
   [Referências](#sec-referencias)<br>

## <a id="sec-introproblema"></a> 1. Introdução ao Problema e Personas

&emsp;Atualmente, quando surge a necessidade de realizar testes específicos com veículos da frota, os responsáveis pelas diferentes áreas (os requisitantes) enviam individualmente suas demandas, detalhando os recursos necessários, como motor ou equipamentos específicos, por exemplo. Essas informações costumam estar dispersas em diferentes planilhas Excel ou mesmo distribuídas em e-mails trocados internamente, dificultando um entendimento sobre todas as requisições.

&emsp;Após o envio dessas demandas, há a tarefa realizada pelo consolidador, que precisa agrupar, validar e configurar uma frota de carros que ficará responsável pelos testes. Como não há atualmente nenhum sistema inteligente, o processo é feito de maneira totalmente manual, exigindo grande esforço operacional e tempo, além de ser sujeito a erros e desperdícios.

## <a id="sec-persona"></a> 2. Personas

### <a id="sec-introducao"></a> 2.1 Introdução

&emsp;Uma Persona é uma representação fictícia e detalhada do usuário típico de uma solução, criada com base em dados reais e pesquisa. Ela tem o propósito de facilitar a compreensão de suas necessidades, dores e comportamentos durante o processo de desenvolvimento de um produto ou serviço (COOPER, 2007). A importância de entender e criar personas para o desenvolvimento do projeto tem como objetivo auxiliar a equipe no entendimento desse processo, na forma com a qual é feito atualmente e como nosso produto pode ser desenvolvido a fim de atender especificamente o nosso usuário final.

#### <a id="sec-persona-01"></a> 2.2 Persona do Consolidador

<div align="center">
  <p>Figura 1: Persona do Consolidador</p>
  <img src="assets/ux/PersonaConsolidador.png" width="100%"/>
  <p><small>Fonte: Material produzido pelos autores em 2025</small></p>
</div>

&emsp;Primeiramente, é importante afirmar que as informações/dados que originaram a persona foram retirados do TAPI e das falas e informações compartilhadas conosco pelos parceiros em momentos de encontro como o _Onboarding_ e _Workshop_.

&emsp;A persona do consolidador, no contexto atual, tem como responsabilidade dentro do processo da Volkswagen a revisão de requerimentos de testes que devem ser feitos com diferentes partes de carros e a configuração de uma frota de carros responsável. Ao desenvolver a persona do Edson, podemos identificar que nosso público de "consolidadores" que vão utilizar nosso produto está insatisfeito por ser uma tarefa repetitiva e demandosa, que toma seu tempo de trabalho que poderia estar sendo destinado a outras tarefas. Além disso, a respeito do perfil do usuário, podemos levar em conta que são pessoas de alta escolaridade (ensino superior completo), majoritariamente engenheiros (sendo mecânica a maior parcela deles) e habituados ao uso de tecnologia no seu dia a dia. Essas informações serão valiosas no momento de desenvolver nosso produto, uma vez que sabemos quais são as demandas de nosso público-alvo, o que eles consideram como valor e, conhecendo seu perfil, podemos apresentar nossa solução para eles da melhor forma.

---

#### <a id="sec-persona-02"></a> 2.3 Persona do Requisitor

<div align="center">
  <p>Figura 2: Figura do Requisitante</p>
  <img src="assets/ux/PersonaRequisitante.png" alt="Descrição da Imagem" width="100%"/>
  <p><small>Fonte: Material produzido pelos autores em 2025</small></p>
</div>

&emsp;Novamente considerando o contexto em que o projeto se aplica, a persona formulada para o requisitante está na posição de gerenciador de projeto na Volkswagen, sendo então encarregado em determinar e requisitar diversos testes de determinado projeto, apontando as especificidades dos veículos necessários, o tipo de teste, sua localização, a quantidade de dias úteis necessários para o teste. Desse modo, a persona de Wanderley foi criada de forma a refletir sobre as dificuldades enfrentadas ao exercer essa profissão, e assim fomos capazes de identificar que, devido à maneira desorganizada e descentralizada que as requisições são feitas atualmente, o trabalho torna-se muito desgastante e demoroso, exigindo altíssimo nível de organização e cautela por parte do profissional. Semelhante à persona do consolidador, as pessoas nesse cargo são de alto nível de escolaridade, majoritariamente engenheiros, que interagem constantemente com tecnologia, o que tornaria o projeto sendo desenvolvido não apenas viável, mas também preferível sobre a solução atual.

---

### <a id="sec-user-stories"></a> 3. User Stories Consolidador e Requisitante

**US01**: Como consolidador, eu quero receber sugestões automáticas de agrupamento de carros e datas, para diminuir o tempo gasto na apuração das requisições.

**US02**: Como requisitante, eu quero fazer uma requisição para um teste, especificando os recursos necessários, para assim receber tudo que preciso para realizá-lo.

**US03**: Como consolidador, eu quero visualizar rapidamente todos os equipamentos necessários para cada teste, para garantir que as aprovações sejam feitas de forma precisa e eficiente.

**US04**: Como consolidador, eu quero editar/revisar facilmente as sugestões recebidas pela solução, para ajustar os carros conforme minha análise.

**US05**: Como requisitante, eu quero fazer múltiplas requisições para diferentes testes, para reduzir o tempo gasto enviando requisições individualmente.

**US06**: Como requisitante, eu quero rapidamente visualizar quais requisições já foram realizadas, e as informações de cada uma, para poder me organizar melhor e fazer as requisições de forma mais eficiente, evitando erros.

**US07**: Como consolidador, eu quero visualizar facilmente quais carros definidos no _output_ do algoritmo, serão responsáveis por executar quais testes que foram requeridos pelos requisitantes, o _input_ do algoritmo.

1**US08**: Como consolidador, eu quero gerar relatórios de desempenho sobre o tempo, eficiência e economia financeira das aprovações realizadas, seguindo KPI's previamente definidos.

**US09**: Como requisitante, eu quero alterar uma das requisições que foi enviada anteriormente, para corrigir um erro ou adicionar uma nova informação.

**US10**: Como requisitante, eu quero visualizar outras requisições além das minhas, para evitar que eu faça a requisição de um teste que já exista ou que seja muito similar no sistema.

---

## <a id="sec-referencias"></a> Referências

COOPER, Alan; REIMANN, Robert; CRONIN, David. About Face 3: The Essentials of Interaction Design. Indianapolis: Wiley Publishing, 2007.
