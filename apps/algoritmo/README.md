# Algoritmo

## Como Executar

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

## Estrutura de Dados

### 1. Restrições do Projeto

O algoritmo (em versão futura) irá consumir as restrições de um projeto via API no endpoint:
```
GET /api/projects/{project_id}/constraints
```

### 2. Demandas de Teste (Requests)

O algoritmo busca demandas de teste via API no endpoint:
```
GET /api/requests/project/{project_id}
```

**IMPORTANTE:** Um "request" é uma **demanda de teste**, não o teste em si. Cada request contém informações sobre a demanda e referencia um teste específico.

**Estrutura completa de uma demanda:**
```json
[
  {
    "id": 7,
    "workingDays": 10,
    "description": "Teste de desempenho do motor XYZ",
    "phase": 2,
    "classification": "TE-Pool",
    "carbody": true,
    "local": "Brasil",
    "destructive": false,
    "createdAt": "2025-05-23T18:41:38.039Z",
    "updatedAt": "2025-05-23T18:41:38.039Z",
    "displacement": {
      "id": 1,
      "name": "1.0",
      "status": true
    },
    "emission": {
      "id": 1,
      "name": "EU4",
      "status": true
    },
    "engine": {
      "id": 1,
      "name": "MPI",
      "status": true
    },
    "exchange": {
      "id": 1,
      "name": "Automático 1",
      "status": true
    },
    "power": {
      "id": 1,
      "name": "100",
      "status": true
    },
    "project": {
      "id": 1,
      "name": "Projeto T-Cross 2026",
      "model": "T-Cross"
    },
    "test": {
      "id": 2,
      "name": "Chassi",
      "status": "active"
    },
    "user": {
      "id": 1,
      "name": "João da Silva",
      "email": "joao.silva@email.com"
    }
  }
]
```

**Para obter o teste real de uma demanda:**
```javascript
// Em cada request, o teste está no campo 'test'
const testId = request.test.id;        // ID do teste: 2
const testName = request.test.name;    // Nome do teste: "Chassi"
const testStatus = request.test.status; // Status: "active"
```

**Campos importantes das demandas:**
- `id`: ID da demanda (não é o ID do teste)
- `test.id`: **ID do teste real** (este é o que deve ser usado nos carros)
- `test.name`: Nome do teste
- `description`: Descrição da demanda
- `phase`: Fase do projeto
- `workingDays`: Prazo para execução
- `displacement`, `emission`, `engine`, `exchange`, `power`: Componentes específicos solicitados


## API de Criação de Carros

### Endpoint Principal

```
POST /api/algorithm/run
```

**Headers necessários:**
```
Authorization: Bearer {access_token}
Content-Type: application/json
```

**Body da requisição:**
```json
{
  "project_id": 1
}
```

**Campos obrigatórios:**
- `displacementId`: ID da cilindrada
- `emissionId`: ID do nível de emissão
- `engineId`: ID do motor
- `exchangeId`: ID do câmbio
- `powerId`: ID da potência
- `projectId`: ID do projeto
- `phase`: Fase do teste (0, 1, 2, 3)
- `classification`: Classificação do carro (atualmente sempre "TE-Pool")
- `qtd`: Quantidade de carros a serem criados
- `testIds`: Array com pelo menos 2 IDs de testes

**Como o algoritmo extrai os testIds das demandas:**
```python
# O algoritmo busca as demandas via API
test_requests = get_project_requests(project_id, access_token)

# Para cada demanda, extrai o ID do teste real
test_ids = []
for request in test_requests:
    test_data = request.get('test', {})  # Campo 'test' da demanda
    if test_data and test_data.get('id'):
        test_ids.append(test_data['id'])  # ID do teste real

# Exemplo: se temos demandas com tests.id = [2, 5, 8]
# Os carros gerados terão testIds = [2, 5] ou [2, 8] ou [5, 8] etc.
```

### Resposta da API

```json
{
  "project_id": 1,
  "constraints": {
    "engines": [
      {
        "id": 1,
        "name": "MPI",
        "status": true
      }
    ],
    "displacements": [
      {
        "id": 1,
        "name": "1.0",
        "status": true
      }
    ],
    "powers": [
      {
        "id": 1,
        "name": "100",
        "status": true
      }
    ],
    "exchanges": [
      {
        "id": 1,
        "name": "Automático 1",
        "status": true
      }
    ],
    "emissions": [
      {
        "id": 1,
        "name": "EU4",
        "status": true
      }
    ]
  },
  "test_requests": [
    {
      "id": 7,
      "workingDays": 10,
      "description": "Teste de desempenho do motor XYZ",
      "phase": 2,
      "classification": "TE-Pool",
      "test": {
        "id": 2,
        "name": "Chassi",
        "status": "active"
      },
      "displacement": {
        "id": 1,
        "name": "1.0"
      },
      "emission": {
        "id": 1,
        "name": "EU4"
      }
    }
  ],
  "test_requests_count": 1,
  "cars_generated": 4,
  "cars_created": 4,
  "created_cars": [
    {
      "id": 101,
      "displacementId": 1,
      "emissionId": 1,
      "engineId": 1,
      "exchangeId": 1,
      "powerId": 1,
      "projectId": 1,
      "phase": 2,
      "classification": "TE-Pool",
      "qtd": 1,
      "testIds": [2],
      "createdAt": "2025-05-26T10:30:00Z"
    }
  ]
}
```


## Configuração

### Variáveis de Ambiente

| Variável | Descrição | Valor Padrão |
|----------|-----------|--------------|
| `API_HOST` | URL do backend da aplicação | `http://localhost:3000` |
| `FLASK_ENV` | Ambiente do Flask | `development` |
| `FLASK_DEBUG` | Modo debug do Flask | `1` |


## Guia - Demandas de Teste

### Estrutura Importante das Demandas

```python
def analyse_test_request(request):
    """
    Exemplo de como extrair informações úteis de uma demanda
    """
    # ID do teste real que deve ser associado ao carro
    test_id = request['test']['id']
    test_name = request['test']['name']
    
    # Componentes específicos solicitados na demanda
    required_displacement = request.get('displacement', {}).get('id')
    required_emission = request.get('emission', {}).get('id')
    required_engine = request.get('engine', {}).get('id')
    required_exchange = request.get('exchange', {}).get('id')
    required_power = request.get('power', {}).get('id')
    
    # Metadados da demanda
    working_days = request['workingDays']  # Prazo
    phase = request['phase']              # Fase do projeto
    classification = request['classification']  # Classificação
    is_destructive = request['destructive']     # Teste destrutivo?
    needs_carbody = request['carbody']          # Precisa de carroceria?
    location = request['local']                 # Local do teste
    
    return {
        'test_id': test_id,
        'components': {
            'displacement': required_displacement,
            'emission': required_emission,
            'engine': required_engine,
            'exchange': required_exchange,
            'power': required_power
        },
        'metadata': {
            'working_days': working_days,
            'phase': phase,
            'classification': classification,
            'destructive': is_destructive,
            'carbody': needs_carbody,
            'location': location
        }
    }
```