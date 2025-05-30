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

# Carregar variáveis de ambiente
load_dotenv()

API_HOST = os.getenv('API_HOST', 'http://localhost:3000')

def create_car(car_data):
    """
    Função para criar um único carro - mantida para compatibilidade, mas recomenda-se usar create_multiple_cars
    """
    return create_multiple_cars([car_data])

def create_multiple_cars(cars_list):
    """
    Cria múltiplos carros usando a nova API de batch
    
    Args:
        cars_list (list): Lista de dicionários com dados dos carros
        
    Returns:
        list: Lista de carros criados com sucesso
    """
    if not cars_list:
        print("Lista de carros vazia")
        return []
    
    try:
        url = f"{API_HOST}/api/cars/batch"
        headers = {
            'Content-Type': 'application/json'
        }
        
        # Preparar dados no formato esperado pela API de batch
        batch_data = {
            "cars": []
        }
        
        for car_data in cars_list:
            # Filtrar apenas os campos necessários para a API
            api_car_data = {k: v for k, v in car_data.items() if k not in ['totalWorkingDays', 'testDetails']}
            batch_data["cars"].append(api_car_data)
        
        print(f"Enviando {len(batch_data['cars'])} carros para API em batch")
        print(f"Dados enviados: {batch_data}")
        
        response = requests.post(url, json=batch_data, headers=headers, timeout=60)
        
        if response.status_code >= 400:
            error_message = f"Status: {response.status_code}"
            try:
                error_detail = response.json()
                error_message += f", Resposta: {error_detail}"
                print(f"Detalhes do erro da API: {error_detail}")
            except:
                error_text = response.text
                error_message += f", Texto: {error_text}"
                print(f"Texto do erro da API: {error_text}")
                
            print(f"Erro ao criar carros em batch: {error_message}")
            print(f"Dados enviados que causaram erro: {batch_data}")
            return []
            
        response.raise_for_status()
        result = response.json()
        
        # A API de batch deve retornar uma lista de carros criados
        if isinstance(result, dict) and 'cars' in result:
            created_cars = result['cars']
        elif isinstance(result, list):
            created_cars = result
        else:
            print(f"Formato de resposta inesperado: {result}")
            created_cars = []
        
        print(f"Carros criados com sucesso: {len(created_cars)}")
        return created_cars
        
    except requests.exceptions.RequestException as e:
        print(f"Erro de conexão ao criar carros em batch: {e}")
        return []
    except Exception as e:
        print(f"Erro inesperado ao criar carros em batch: {e}")
        return []