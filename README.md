# Inteli X Volkswagen

<div style="display: flex; justify-content: center; align-items: center;">
    <a href="https://www.inteli.edu.br/" style="width: 50%;">
        <img src="assets/readme/inteli.png" alt="Inteli - Instituto de Tecnologia e Liderança" style="width: 100%;">
    </a>
    <a href="https://www.inteli.edu.br/" style="width: 50%;">
        <img src="assets/readme/Volkswagen-Logo.png" alt="Volkswagen - Fabricante de veículos" style="width: 100%;">
    </a>
</div>

# Solução de problemas de otimização e pesquisa operacional

## Grupo 5

### Integrantes

<div align="center">
  <table>
     <tr>
      <td align="center"><a href="https://www.linkedin.com/in/igor-passo"><img style="border-radius: 50%;" src="assets/readme/igor.jpeg" width="200px;" height="120px;" alt="Foto de Igor"/><br>Igor Sguissardi</a></td>
      <td align="center"><a href="https://www.linkedin.com/in/yanom%C3%A3/"><img style="border-radius: 50%;" src="assets/readme/yanoma.jpeg" width="200px;" height="120px;" alt="Foto de Yanomã"/><br>Yanomã</a></td>
      <td align="center"><a href="https://www.linkedin.com/in/mbepplerp/"><img style="border-radius: 50%;" src="assets/readme/matheus.jpeg" width="200px;" height="120px;" alt="Foto de Mateus Beppler"/><br>Mateus Beppler</a></td>
      <td align="center"><a href="https://www.linkedin.com/in/gucolombini/"><img style="border-radius: 50%;" src="assets/readme/gustavo.jpeg" width="200px;" height="120px;" alt="Foto do Gustavo Colombini"/><br>Gustavo Colombini</a></td>
      <td align="center"><a href="https://www.linkedin.com/in/pedro-pinheiro-rodrigues-b129b62b7/"><img style="border-radius: 50%;" src="assets/readme/pedro.jpeg" width="200px;" height="120px;" alt="Foto de Pedro Pinheiro Rodrigues"/><br>Pedro Pinheiro Rodrigues</a></td>
      <td align="center"><a href="https://www.linkedin.com/in/felipe-elgenneni/"><img style="border-radius: 50%;" src="assets/readme/felipe.jpeg" width="200px;" height="120px;" alt="Foto de Felipe Elgenneni"/><br>Felipe Elgenneni</a></td>
    </tr>
  </table>
</div>

# Descrição

&nbsp;&nbsp;&nbsp;&nbsp; Atualmente, a Volkswagen realiza todas as sinergias dos testes de forma manual, ou seja, tenta encaixar todos os testes de modo que todos sejam atendidos, e com base nessa demanda, configura os carros conforme as restrições de cada teste. No entanto, esse processo se mostra ineficiente, tanto em termos operacionais quanto econômicos, uma vez que essas sinergias são suscetíveis a erros humanos e, nem sempre, resultam em uma solução ótima para o problema. Assim, o projeto tem como objetivo criar uma plataforma que atenda às necessidades de exibição para o usuário e que, principalmente, execute um algoritmo capaz de encontrar uma solução otimizada, reduzindo o número de carros necessários e, consequentemente, aumentando o aproveitamento dos veículos, que englobarão o máximo de testes possível.

# Execução do Projeto

Para executar o projeto siga os seguintes passos:



## Instalar o Visual Studio Code (VS Code)

1. Acesse o site oficial do VS Code: [VS Code](https://code.visualstudio.com/)
2. Baixe a versão correspondente ao seu sistema operacional (Windows, macOS ou Linux).
3. Instale o VS Code seguindo as instruções do instalador.

## Clonar o Repositório

Faça o clone do projeto em sua máquina:

```bash
git clone git@github.com:Inteli-College/2025-1B-T11-CC06-G05.git
cd 2025-1B-T11-CC06-G05
```

## Instalar o Python

1. Acesse o site oficial do Python: [Python](https://www.python.org/downloads/)
2. Baixe a versão mais recente do Python para seu sistema operacional.
3. Instale o Python e adicione o caminho do Python ao PATH do sistema (caso necessário).
4. Verifique a instalação abrindo o terminal (CMD ou bash) e digitando:

   ```bash
   python --version
   ```

   Você deve ver a versão do Python instalada.

## Como Rodar o Front-end

1. Certifique-se de que o Node.js esteja instalado:
   * **Windows**: Instale o Node.js a partir do [site oficial](https://nodejs.org/).
   * **Macbook**: Instale o Node.js via Homebrew:

     ```bash
     /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/master/install.sh)"
     ```
   * **Linux**: Instale o Node.js via gerenciador de pacotes ou nvm

     ```bash
     sudo apt update
     sudo apt install nodejs npm
     ```

2. Abra o terminal e navegue até a pasta do front-end:

   ```bash
   cd apps/frontend
   ```

3. Instale as dependências do projeto:

   ```bash
   npm install
   ```

4. Inicie o servidor local do front-end:

   ```bash
   npm run dev
   ```

## Como Rodar o Back-end

1. Abra o terminal e navegue até a pasta do back-end:

   ```bash
   cd apps/backend
   ```

2. Instale as dependências do projeto:

   ```bash
   npm install
   ```

   Ou, caso ainda não tenha o Nest.js instalado globalmente:

   ```bash
   npm install -g @nestjs/cli
   ```

3. Coloque o .env dentro de back-end, veja como o arquivo deve estar configurado, para assim conseguir acessar o banco de dados que está em um servidor do render:
```bash
port=5432
host=dpg-d1cpmper433s73857c2g-a.oregon-postgres.render.com
username_db=db_project_volks_user
password=sZQhWNkM9Fk2hd3dxL3EP8NTAeFKy6Iv
database=db_project_volks
```

4. Inicie o servidor local do back-end:

   ```bash
   npm run start:dev
   ```

## Como acessar o front a partir do login

### Opção 1: Usuário Consolidador
1. **Credenciais:**
   - **Email:** consolidador@example.com
   - **Senha:** senha123
2. **Permissões:**
   - Visualizar todos os projetos  
   - Criar novos projetos  
   - Visualizar todas as requisições de teste  
   - Visualizar carros de teste  

### Opção 2: Usuário Requisitante
1. **Credenciais:**
   - **Email:** requisitante@example.com
   - **Senha:** senha123
2. **Permissões:**
   - Visualizar projetos disponíveis  
   - Criar requisições de teste para projetos abertos  
   - Visualizar e editar suas próprias requisições  

## Como roda o algoritmo

### Opção 1: Com Docker (Recomendado)
1. **Pré-requisitos:**
   - Docker e Docker Compose instalados
   - Backend da aplicação rodando na porta 3000
2. **Executar o serviço:**
   ```bash
   cd apps/algoritmo
   docker-compose up --build
   ```
3. **O serviço estará disponível em:** `http://localhost:5002`

### Opção 2: Sem Docker (Desenvolvimento)
1. **Pré-requisitos:**
   - Python 3.8+
   - pip
2. **Instalar dependências:**
   ```bash
   cd apps/algoritmo
   pip install -r requirements.txt
   ```
3. **Configurar variáveis de ambiente:**
   ```bash
   export API_HOST=http://localhost:3000
   export FLASK_ENV=development
   export FLASK_DEBUG=1
   ```
4. **Executar a aplicação:**
   ```bash
   python -m app.main
   ```
5. **O serviço estará disponível em:** `http://localhost:5002`

6. **Para rodar o algoritmo, basta acessar na URL declarada acima a seguinte rota:** `/run-greedy-algorithm/1?classifications=1`

7. **Após isso, é necessário aguardar um tempo para que o algoritmo rode.**

## Algoritmo Branch and Bound

1. O algoritmo Branch and Bound ainda não foi implementado devido a dificuldades na execução e otimização, o que tem demandado muito tempo e, em alguns casos, causado falhas. Por isso, optamos por focar na melhoria do algoritmo já implementado. Na próxima sprint, iremos trabalhar para implementar essa abordagem de forma eficiente e rápida.

## Banco de dados

&nbsp; Para criar o banco de dados, foi desenvolvido um arquivo em /artefatos/banco_de_dados.md para explicar todas as tabelas e relacionamentos do banco, além disso contendo o código SQL para criar o banco de dados.

# Estrutura do Projeto

- **.github/workflows**  
  - GitHub Actions para automação de processos

- **apps**  
  - Contém os módulos principais da aplicação

- **artefatos**  
  - Documentação técnica e artefatos do projeto

- **assets**  
  - Arquivos estáticos (imagens, ícones, etc)

- **slides**  
  - Materiais de apresentação

- **.gitignore**  
  - Especifica arquivos ignorados pelo Git


## 📋 Licença/License

<img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/cc.svg?ref=chooser-v1"><img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/by.svg?ref=chooser-v1"><p xmlns:cc="http://creativecommons.org/ns#" xmlns:dct="http://purl.org/dc/terms/"><a property="dct:title" rel="cc:attributionURL" href="https://github.com/Inteli-College/2025-1A-T11-CC05-G04">Grupo 5</a> by <a href="https://www.inteli.edu.br/">Inteli</a> is licensed under <a href="http://creativecommons.org/licenses/by/4.0/?ref=chooser-v1" target="_blank" rel="license noopener noreferrer" style="display:inline-block;">Attribution 4.0 International</a>.</p>
