"""
Módulo de Integração com a API de Carros

Este módulo gerencia a comunicação com a API externa para criação de carros,
facilitando a persistência dos resultados do algoritmo guloso no banco de dados.

Funcionalidades principais:
- Criação individual de carros na API (compatibilidade)
- Criação em lote (batch) de múltiplos carros para melhor performance
- Tratamento de erros de comunicação com a API
- Formatação dos dados para o formato esperado pela API
"""

import os
import requests
from dotenv import load_dotenv
import json
import logging

# Configuração do logger
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Carregar variáveis de ambiente
load_dotenv()

API_HOST = os.getenv('API_HOST', 'http://localhost:3000')

def create_car(car_data):
    """
    Função para criar um único carro - mantida para compatibilidade, mas recomenda-se usar create_multiple_cars
    """
    return create_multiple_cars([car_data])

def create_multiple_cars(cars_data):
    """
    Cria múltiplos carros através da API de carros
    
    Args:
        cars_data (list): Lista de dicionários com dados dos carros
        
    Returns:
        list: Lista de carros criados com sucesso
    """
    try:
        api_host = os.getenv('API_HOST', 'http://localhost:3000')
        endpoint = f"{api_host}/api/cars/batch"
        
        # Log detalhado para depuração
        logger.info(f"Enviando requisição para: {endpoint}")
        logger.info(f"Dados enviados: {json.dumps(cars_data, indent=2)}")
        
        # Fazer a requisição para a API
        response = requests.post(
            endpoint,
            json={"cars": cars_data},
            headers={"Content-Type": "application/json"},
            timeout=30
        )
        
        # Log detalhado da resposta
        logger.info(f"Status code: {response.status_code}")
        logger.info(f"Resposta: {response.text[:1000]}...")  # Mostra os primeiros 1000 caracteres
        
        # Verificar se a requisição foi bem-sucedida
        if response.status_code >= 200 and response.status_code < 300:
            return response.json()
        else:
            logger.error(f"Erro ao criar carros: {response.status_code} - {response.text}")
            return []
            
    except Exception as e:
        logger.error(f"Exceção ao criar carros: {e}")
        return []