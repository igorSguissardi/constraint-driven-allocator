# Estrutura do Banco de Dados

## Tabela: `users`

Armazena os dados dos usuários do sistema.

| Coluna         | Tipo       | Descrição                                |
|----------------|------------|------------------------------------------|
| id             | INT        | Identificador único do usuário           |
| name           | VARCHAR    | Nome do usuário                          |
| email          | VARCHAR    | Email único                              |
| password       | VARCHAR    | Senha criptografada                      |
| role           | INT    | Papel do usuário (admin, user etc)       |
| request_area   | INT (FK)   | Área de solicitação                      |
| created_at     | TIMESTAMP  | Data de criação do usuário               |

---

## Tabela: `request_areas`

Define as áreas de solicitação às quais usuários requisitantes pertencem.

| Coluna     | Tipo      | Descrição                     |
|------------|-----------|-------------------------------|
| id         | INT       | Identificador da área         |
| name       | VARCHAR   | Nome da área                  |
| created_at | TIMESTAMP | Data de criação da área       |

---

## Tabela: `requests`

Representa solicitações de testes feitas para um projeto.

| Coluna         | Tipo      | Descrição                                             |
|----------------|-----------|-------------------------------------------------------|
| id             | INT       | ID da solicitação                                     |
| test_id        | INT (FK)  | Referência ao teste                                   |
| project_id     | INT (FK)  | Referência ao projeto                                 |
| working_days   | INT       | Quantidade de dias úteis                              |
| phase          | INT       | Fase do projeto                                       |
| classification | VARCHAR   | Classificação                                         |
| carBody        | VARCHAR   | Tipo de carroceria                                    |
| local          | VARCHAR   | Local de execução                                     |
| engine_id      | INT (FK)  | Motor solicitado                                      |
| displacement_id| INT (FK)  | Cilindrada                                            |
| power_id       | INT (FK)  | Potência                                              |
| exchange_id    | INT (FK)  | Câmbio                                                |
| emission_id    | INT (FK)  | Emissão                                               |
| user_id        | INT (FK)  | Usuário solicitante                                   |
| destructive    | BOOLEAN   | Teste destrutivo?                                     |
| created_at     | TIMESTAMP | Criação                                               |
| updated_at     | TIMESTAMP | Atualização                                           |

---

## Tabela: `tests`

Define os tipos de testes que podem ser solicitados.

| Coluna     | Tipo      | Descrição                       |
|------------|-----------|---------------------------------|
| id         | INT       | ID do teste                     |
| name       | VARCHAR   | Nome do teste                   |
| status     | INT   | Status do teste (1 Ativo - 0 Desativo)|
| created_at | TIMESTAMP | Criação                         |
| updated_at | TIMESTAMP | Atualização                     |

---

## Tabela: `cars`

Representa os veículos de cada projeto.

| Coluna         | Tipo      | Descrição                         |
|----------------|-----------|-----------------------------------|
| id             | INT       | ID do carro                       |
| project_id     | INT (FK)  | Projeto ao qual pertence          |
| phase          | INT       | Fase                              |
| classification | VARCHAR   | Classificação                     |
| engine_id      | INT (FK)  | Motor                             |
| displacement_id| INT (FK)  | Cilindrada                        |
| power_id       | INT (FK)  | Potência                          |
| exchange_id    | INT (FK)  | Câmbio                            |
| emission_id    | INT (FK)  | Emissão                           |
| qtd            | INT       | Quantidade                        |
| created_at     | TIMESTAMP | Criação                           |

---

## Tabela: `tests_car`

Relaciona veículos aos testes que foram realizados.

| Coluna   | Tipo     | Descrição                        |
|----------|----------|----------------------------------|
| id       | INT      | ID da relação                    |
| car_id   | INT (FK) | Carro testado                    |
| test_id  | INT (FK) | Teste realizado                  |

---

## Tabela: `projects`

Armazena informações dos projetos automotivos.

| Coluna             | Tipo      | Descrição                        |
|--------------------|-----------|----------------------------------|
| id                 | INT       | ID do projeto                    |
| name               | VARCHAR   | Nome do projeto                  |
| model              | VARCHAR   | Modelo do carro                  |
| investigation_time | VARCHAR   | Tempo de investigação            |
| phases_time        | VARCHAR   | Tempo por fase: um array contendo os tempos de cada fase respectiva exemplo: [200, 200, 200, 200]              |
| status             | BOOLEAN   | Status do projeto   (1 - Ativo | 0 - Desativo)            |
| user_id            | INT (FK)  | Criador do projeto               |
| local              | VARCHAR   | Local         |
| created_at         | TIMESTAMP | Criação                          |
| updated_at         | TIMESTAMP | Atualização                      |

---

## Tabelas Técnicas: `engines`, `displacements`, `powers`, `exchanges`, `emissions`

Todas seguem a mesma estrutura:

| Coluna     | Tipo     | Descrição                          |
|------------|----------|------------------------------------|
| id         | INT      | Identificador                      |
| name       | VARCHAR  | Nome descritivo                    |
| status     | BOOLEAN  | Ativo/Inativo - 1/0                   |
| user_id    | INT (FK) | Criador                            |
| created_at | TIMESTAMP| Data de criação                    |
| updated_at | TIMESTAMP| Data de atualização                |

---

## Tabelas de Relacionamento Técnico por Projeto

Ex: `projects_engines`, `projects_displacements`, etc.

| Coluna        | Tipo     | Descrição                                 |
|---------------|----------|-------------------------------------------|
| id            | INT      | ID da relação                             |
| project_id    | INT (FK) | Projeto                                   |
| *_id          | INT (FK) | Técnica relacionada (engine, power, etc.) |

---

## SQL para Criação do Banco (PostgreSQL)

```sql

-- Áreas de Solicitação
CREATE TABLE request_areas (
    id SERIAL PRIMARY KEY,
    name VARCHAR,
    created_at TIMESTAMP
);

-- Usuários
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR,
    email VARCHAR UNIQUE,
    password VARCHAR,
    role INT,
    request_area INT REFERENCES request_areas(id),
    created_at TIMESTAMP
);

-- Tabela de Testes
CREATE TABLE tests (
    id SERIAL PRIMARY KEY,
    name VARCHAR,
    status VARCHAR,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Tabelas Técnicas
CREATE TABLE engines (
    id SERIAL PRIMARY KEY,
    name VARCHAR,
    status BOOLEAN,
    user_id INT REFERENCES users(id),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE TABLE displacements (
    id SERIAL PRIMARY KEY,
    name VARCHAR,
    status BOOLEAN,
    user_id INT REFERENCES users(id),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE TABLE powers (
    id SERIAL PRIMARY KEY,
    name VARCHAR,
    status BOOLEAN,
    user_id INT REFERENCES users(id),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE TABLE exchanges (
    id SERIAL PRIMARY KEY,
    name VARCHAR,
    status BOOLEAN,
    user_id INT REFERENCES users(id),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE TABLE emissions (
    id SERIAL PRIMARY KEY,
    name VARCHAR,
    status BOOLEAN,
    user_id INT REFERENCES users(id),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Projetos
CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    name VARCHAR,
    model VARCHAR,
    investigation_time VARCHAR,
    phases_time VARCHAR,
    status BOOLEAN,
    user_id INT REFERENCES users(id),
    local VARCHAR,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Carros
CREATE TABLE cars (
    id SERIAL PRIMARY KEY,
    project_id INT REFERENCES projects(id),
    phase INT,
    classification VARCHAR,
    engine_id INT REFERENCES engines(id),
    displacement_id INT REFERENCES displacements(id),
    power_id INT REFERENCES powers(id),
    exchange_id INT REFERENCES exchanges(id),
    emission_id INT REFERENCES emissions(id),
    qtd INT,
    created_at TIMESTAMP
);

-- Testes aplicados a carros
CREATE TABLE tests_car (
    id SERIAL PRIMARY KEY,
    car_id INT REFERENCES cars(id),
    test_id INT REFERENCES tests(id)
);

-- Solicitações
CREATE TABLE requests (
    id SERIAL PRIMARY KEY,
    test_id INT REFERENCES tests(id),
    project_id INT REFERENCES projects(id),
    working_days INT,
    phase INT,
    classification VARCHAR,
    carBody VARCHAR,
    local VARCHAR,
    engine_id INT REFERENCES engines(id),
    displacement_id INT REFERENCES displacements(id),
    power_id INT REFERENCES powers(id),
    exchange_id INT REFERENCES exchanges(id),
    emission_id INT REFERENCES emissions(id),
    user_id INT REFERENCES users(id),
    destructive BOOLEAN,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Relacionamento entre projetos e dados técnicos
CREATE TABLE projects_engines (
    id SERIAL PRIMARY KEY,
    project_id INT REFERENCES projects(id),
    engine_id INT REFERENCES engines(id)
);

CREATE TABLE projects_displacements (
    id SERIAL PRIMARY KEY,
    project_id INT REFERENCES projects(id),
    displacement_id INT REFERENCES displacements(id)
);

CREATE TABLE projects_powers (
    id SERIAL PRIMARY KEY,
    project_id INT REFERENCES projects(id),
    power_id INT REFERENCES powers(id)
);

CREATE TABLE projects_exchanges (
    id SERIAL PRIMARY KEY,
    project_id INT REFERENCES projects(id),
    exchange_id INT REFERENCES exchanges(id)
);

CREATE TABLE projects_emissions (
    id SERIAL PRIMARY KEY,
    project_id INT REFERENCES projects(id),
    emission_id INT REFERENCES emissions(id)
);
```