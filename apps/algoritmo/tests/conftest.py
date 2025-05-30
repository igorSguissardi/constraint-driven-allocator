"""
Configurações globais para pytest
"""
import pytest
import os
import sys
from unittest.mock import patch

# Adicionar o diretório raiz ao Python path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

@pytest.fixture(autouse=True)
def setup_env():
    """Setup automático do ambiente para todos os testes"""
    with patch.dict(os.environ, {
        'API_HOST': 'http://localhost:3000',
        'FLASK_ENV': 'testing',
        'FLASK_DEBUG': '0'
    }):
        yield

@pytest.fixture
def project_1_id():
    """Fixture que retorna o ID do projeto de teste"""
    return 1

@pytest.fixture
def capacity_limits():
    """Fixture com limites de capacidade padrão"""
    return {"0": 200, "1": 180, "2": 140, "3": 70}

@pytest.fixture
def classification_filter():
    """Fixture com filtro de classificação padrão"""
    return [1]  # TE-Pool
