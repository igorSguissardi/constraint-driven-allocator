# Algoritmo

## Como Executar

### Opção 1: Com Docker (Recomendado)

1. **Pré-requisitos:**
   - Docker e Docker Compose instalados
   - Backend da aplicação rodando na porta 3000

2. **Executar o serviço:**
   ```bash
   docker-compose up --build
   ```

3. **O serviço estará disponível em:** `http://localhost:5002`

### Opção 2: Sem Docker (Desenvolvimento)

1. **Pré-requisitos:**
   - Python 3.11+
   - pip

2. **Instalar dependências:**
   ```bash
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

## Execução dos testes do algoritmo

1. **Pré-requisitos:**
   - Python 3.11+
   - pip

2. **Instalar dependências:**
   ```bash
   pip install -r requirements.txt

3. **Executar a aplicação:**
   ```bash
   python -m pytest -v
   ```