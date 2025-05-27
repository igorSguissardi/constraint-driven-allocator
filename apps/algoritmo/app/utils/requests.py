import os
import requests
from dotenv import load_dotenv

# Carregar variáveis de ambiente
load_dotenv()

API_HOST = os.getenv('API_HOST', 'http://localhost:3000')

def get_project_requests(project_id, access_token):
    """
    Busca todas as demandas de teste de um projeto na API
    
    Args:
        project_id (int): ID do projeto
        access_token (str): Token de acesso JWT
        
    Returns:
        list: Lista de demandas de teste do projeto ou None em caso de erro
    """
    try:
        url = f"{API_HOST}/api/requests/project/{project_id}"
        headers = {
            'Authorization': f'Bearer {access_token}',
            'Content-Type': 'application/json'
        }
        
        response = requests.get(url, headers=headers, timeout=30)
        response.raise_for_status()
        
        return response.json()
        
    except requests.exceptions.RequestException as e:
        print(f"Erro ao buscar demandas do projeto {project_id}: {e}")
        return None
    except Exception as e:
        print(f"Erro inesperado ao buscar demandas: {e}")
        return None