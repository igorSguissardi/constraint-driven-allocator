import os
import requests
from dotenv import load_dotenv

# Carregar variáveis de ambiente
load_dotenv()

API_HOST = os.getenv('API_HOST', 'http://localhost:3000')

def create_car(car_data, access_token):
    """
    Cria um carro através da API
    
    Args:
        car_data (dict): Dados do carro a ser criado
        access_token (str): Token de acesso JWT
        
    Returns:
        dict: Resposta da API ou None em caso de erro
    """
    try:
        url = f"{API_HOST}/api/cars"
        headers = {
            'Authorization': f'Bearer {access_token}',
            'Content-Type': 'application/json'
        }
        
        response = requests.post(url, json=car_data, headers=headers, timeout=30)
        response.raise_for_status()
        
        return response.json()
        
    except requests.exceptions.RequestException as e:
        print(f"Erro ao criar carro: {e}")
        return None
    except Exception as e:
        print(f"Erro inesperado ao criar carro: {e}")
        return None

def create_multiple_cars(cars_list, access_token):
    """
    Cria múltiplos carros através da API
    
    Args:
        cars_list (list): Lista de dados dos carros a serem criados
        access_token (str): Token de acesso JWT
        
    Returns:
        list: Lista com as respostas da API para cada carro criado
    """
    created_cars = []
    
    for car_data in cars_list:
        result = create_car(car_data, access_token)
        if result:
            created_cars.append(result)
        else:
            print(f"Falha ao criar carro: {car_data}")
    
    return created_cars