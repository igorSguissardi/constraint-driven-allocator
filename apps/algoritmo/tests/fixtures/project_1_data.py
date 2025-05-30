"""
Fixtures para testes do algoritmo guloso - Projeto ID 1
"""

# Informações do projeto ID 1
PROJECT_1_INFO = {
    "id": 1,
    "name": "Projeto T-Cross 2026",
    "model": "T-Cross",
    "local": "Brazil",
    "phasesTimeArray": [200, 180, 140, 70],
    "status": "active"
}

# Constraints do projeto ID 1
PROJECT_1_CONSTRAINTS = {
    "engines": [
        {"id": 1, "name": "MPI", "status": True},
        {"id": 2, "name": "TSI", "status": True},
        {"id": 3, "name": "Flex", "status": True}
    ],
    "displacements": [
        {"id": 1, "name": "1.0", "status": True},
        {"id": 2, "name": "1.4", "status": True},
        {"id": 3, "name": "2.0", "status": True}
    ],
    "powers": [
        {"id": 1, "name": "100", "status": True},
        {"id": 2, "name": "150", "status": True},
        {"id": 3, "name": "200", "status": True}
    ],
    "exchanges": [
        {"id": 1, "name": "Manual", "status": True},
        {"id": 2, "name": "Automático", "status": True},
        {"id": 3, "name": "CVT", "status": True}
    ],
    "emissions": [
        {"id": 1, "name": "EU4", "status": True},
        {"id": 2, "name": "EU5", "status": True},
        {"id": 3, "name": "EU6", "status": True}
    ]
}

# Demandas de teste do projeto ID 1
PROJECT_1_REQUESTS = [
    {
        "id": 1,
        "workingDays": 15,
        "description": "Teste de emissões básico",
        "phase": 0,
        "classification": "TE-Pool",
        "carbody": True,
        "local": "Brazil",
        "destructive": False,
        "displacement": {"id": 1, "name": "1.0"},
        "emission": {"id": 1, "name": "EU4"},
        "engine": {"id": 1, "name": "MPI"},
        "exchange": {"id": 1, "name": "Manual"},
        "power": {"id": 1, "name": "100"},
        "test": {"id": 101, "name": "Teste Emissões", "status": "active"}
    },
    {
        "id": 2,
        "workingDays": 25,
        "description": "Teste de performance",
        "phase": 1,
        "classification": "TE-Pool",
        "carbody": True,
        "local": "Brazil",
        "destructive": False,
        "displacement": {"id": 1, "name": "1.0"},
        "emission": {"id": 1, "name": "EU4"},
        "engine": {"id": 1, "name": "MPI"},
        "exchange": {"id": 1, "name": "Manual"},
        "power": {"id": 1, "name": "100"},
        "test": {"id": 102, "name": "Teste Performance", "status": "active"}
    },
    {
        "id": 3,
        "workingDays": 30,
        "description": "Teste destrutivo",
        "phase": 0,
        "classification": "TE-Pool",
        "carbody": True,
        "local": "Brazil",
        "destructive": True,
        "displacement": {"id": 2, "name": "1.4"},
        "emission": {"id": 2, "name": "EU5"},
        "engine": {"id": 2, "name": "TSI"},
        "exchange": {"id": 2, "name": "Automático"},
        "power": {"id": 2, "name": "150"},
        "test": {"id": 103, "name": "Teste Destrutivo", "status": "active"}
    },
    {
        "id": 4,
        "workingDays": 20,
        "description": "Teste com especificações indiferentes",
        "phase": 1,
        "classification": "TE-Pool",
        "carbody": False,
        "local": "Brazil",
        "destructive": False,
        "displacement": None,  # Será mapeado para 'indiferente'
        "emission": None,
        "engine": {"id": 1, "name": "MPI"},
        "exchange": None,
        "power": None,
        "test": {"id": 104, "name": "Teste Indiferente", "status": "active"}
    },
    {
        "id": 5,
        "workingDays": 10,
        "description": "Teste rápido",
        "phase": 2,
        "classification": "TE-Pool",
        "carbody": False,
        "local": "Brazil",
        "destructive": False,
        "displacement": {"id": 1, "name": "1.0"},
        "emission": {"id": 1, "name": "EU4"},
        "engine": {"id": 1, "name": "MPI"},
        "exchange": {"id": 1, "name": "Manual"},
        "power": {"id": 1, "name": "100"},
        "test": {"id": 105, "name": "Teste Rápido", "status": "active"}
    }
]

# Resposta simulada da API de criação de carros
CREATED_CARS_RESPONSE = [
    {
        "id": 1001,
        "projectId": 1,
        "phase": 0,
        "classification": "TE-Pool",
        "engineId": 1,
        "displacementId": 1,
        "powerId": 1,
        "exchangeId": 1,
        "emissionId": 1,
        "qtd": 1,
        "testIds": [101, 105],
        "createdAt": "2025-05-30T10:00:00Z"
    },
    {
        "id": 1002,
        "projectId": 1,
        "phase": 0,
        "classification": "TE-Pool",
        "engineId": 2,
        "displacementId": 2,
        "powerId": 2,
        "exchangeId": 2,
        "emissionId": 2,
        "qtd": 1,
        "testIds": [103],
        "createdAt": "2025-05-30T10:00:00Z"
    }
]
