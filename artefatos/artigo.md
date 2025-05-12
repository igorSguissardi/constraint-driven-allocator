# Otimização Combinatória Aplicada à Gestão de Frota de Veículos na Volkswagen

### Autores

* Felipe Elgenneni
* Gustavo Colombini
* Igor Oliveira
* Mateus Beppler Pereira
* Pedro Rodrigues
* Yanoma Konwski

---

## Sumário

* [Materiais e Métodos](#materiais-e-métodos)
* [Trabalhos Relacionados](#trabalhos-relacionados)
* [Referências Bibliográficas](#referências-bibliográficas)

---

## Materiais e Métodos

### Materiais

 Os materiais que serão utilizados neste estudo incluem:

 - **Banco de Dados Centralizado**: Será desenvolvido especificamente para conter informações unificadas sobre os veículos disponíveis e os testes demandados. Pretende-se incluir características como cilindrada, modelo do motor, potência, câmbio e emissões.

 - **Dados dos Testes**: Serão coletadas informações sobre as demandas específicas dos testes a serem realizados, incluindo classificação dos testes (TE-Pool, Durability e Exclusive), localização, divisão de carroceria e carro (Car/Body), cilindrada, modelo do motor, potência, câmbio, emissões e período em dias úteis necessários para execução.

 - **Ferramentas Computacionais**: Serão utilizadas ferramentas compatíveis com MS Office 365 e algoritmos implementados em Python, especificamente técnicas de programação linear e inteira para otimização combinatória.

### Métodos

 A metodologia proposta contempla diversas etapas, descritas a seguir:

#### Pré-processamento dos Dados

 Inicialmente, será realizada uma análise detalhada dos dados recebidos para identificar e remover possíveis inconsistências ou redundâncias, como testes simulados ou realizados em bancadas que não exigem veículos físicos. Pretende-se também realizar a extração de combinações possíveis para as características técnicas dos veículos.

#### Desenvolvimento do Algoritmo de Otimização

 Será desenvolvido um algoritmo baseado em técnicas de pesquisa operacional, especificamente programação linear e inteira. O algoritmo considerará diversas restrições operacionais definidas pelo parceiro, tais como:

 - Agrupamento dos veículos por fases específicas;

 - Combinação dos testes baseada em localização e características técnicas (Car/Body, cilindrada, modelo do motor, potência, câmbio e emissões);

 - Gerenciamento específico para testes de durabilidade e testes destrutivos (Exclusive);

 - Determinação de um prazo máximo fixo para cada fase dos projetos;

 - Sugestões para otimização temporal, especialmente em casos de testes exclusivos.

#### Implementação do Sistema

 A solução será projetada para atender dois perfis principais de usuários internos na Volkswagen:

 - **Requisitante**: Usuários que registrarão as demandas específicas dos testes;

 - **Consolidador**: Usuários responsáveis pela validação e aprovação das demandas inseridas.

 Uma interface web, integrada à intranet corporativa da empresa, será proposta para facilitar a interação destes usuários com o sistema, permitindo o registro claro e eficiente das demandas e visualização dos resultados otimizados.

#### Avaliação e Monitoramento

 A eficiência do algoritmo a ser desenvolvido será avaliada comparativamente ao método manual atualmente utilizado pela Volkswagen, considerando KPIs específicos, tais como número de veículos necessários por projeto, percentual de uso dos veículos e redução no número total de veículos empregados. Pretende-se implementar um dashboard visual para acompanhar essas métricas e fornecer insights contínuos sobre a eficiência operacional do sistema.

---

## Trabalhos Relacionados

## Referências Bibliográficas
