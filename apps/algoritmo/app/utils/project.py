"""
Módulo de Acesso a Dados de Projetos

Este módulo é responsável por acessar a API externa para obter informações
sobre projetos e suas restrições, fornecendo dados essenciais para o algoritmo.

Funcionalidades principais:
- Obtenção das restrições de um projeto específico
- Obtenção das informações gerais de um projeto
- Tratamento de erros de comunicação com a API
- Configuração da conexão com a API via variáveis de ambiente
"""
import os
import requests
from dotenv import load_dotenv

# Carregar variáveis de ambiente
load_dotenv()

API_HOST = os.getenv('API_HOST', 'http://localhost:3000')

def get_project_constraints(project_id):
    try:
        url = f"{API_HOST}/api/projects/{project_id}/constraints"
        headers = {
            'Content-Type': 'application/json'
        }
        
        response = requests.get(url, headers=headers, timeout=60)
        response.raise_for_status()
        
        return response.json()
        
    except requests.exceptions.RequestException as e:
        print(f"Erro ao buscar restrições do projeto {project_id}: {e}")
        return None
    except Exception as e:
        print(f"Erro inesperado ao buscar restrições: {e}")
        return None

def get_project_infos(project_id):
    try:
        url = f"{API_HOST}/api/projects/{project_id}"
        headers = {
            'Content-Type': 'application/json'
        }
        
        response = requests.get(url, headers=headers, timeout=60)
        response.raise_for_status()
        
        return response.json()
        
    except requests.exceptions.RequestException as e:
        print(f"Erro ao buscar restrições do projeto {project_id}: {e}")
        return None
    except Exception as e:
        print(f"Erro inesperado ao buscar restrições: {e}")
        return None
