"""
API de Interface para o Algoritmo Guloso de Alocação de Testes

Este módulo implementa uma API Flask que serve como interface para o algoritmo guloso,
permitindo a execução do algoritmo via HTTP e retornando os resultados em formato JSON.

Funcionalidades principais:
- Endpoint de verificação de saúde da API
- Endpoint para execução do algoritmo guloso com filtros de classificação
- Tratamento de erros para diferentes cenários (validação, conexão, etc.)
- Configuração da aplicação com variáveis de ambiente
"""

from flask import Flask, request, jsonify
import os
from dotenv import load_dotenv
from .algorithm import run_greedy_algorithm

# Carregar variáveis de ambiente
load_dotenv()

app = Flask(__name__)

@app.route('/health', methods=['GET'])
def health_check():
    """Endpoint de verificação de saúde da API"""
    return jsonify({
        "status": "healthy",
        "environment": {
            "api_host": os.getenv('API_HOST', 'not_configured')
        }
    }), 200

@app.route('/', methods=['GET'])
def root():
    return jsonify({
        "message": "API do Algoritmo",
        "endpoints": {
            "health": "/health",
            "algorithm": "/run-greedy-algorithm/<project_id>?classifications=<ids>"
        }
    }), 200

@app.route('/run-greedy-algorithm/<int:project_id>', methods=['GET'])
def run_greedy_algorithm_endpoint(project_id):
    try:
        # Extrair parâmetros de classificação da query string
        classifications = request.args.get('classifications', '1')  # Default: TE-Pool
        classification_list = [int(c.strip()) for c in classifications.split(',') if c.strip().isdigit()]
        
        if not classification_list:
            classification_list = [1]
        
        # Extrair IDs das requisições
        request_ids_param = request.args.get('request_ids', '')
        request_ids = [int(r.strip()) for r in request_ids_param.split(',') if r.strip().isdigit()]
        
        # Passar os IDs das requisições para o algoritmo
        result = run_greedy_algorithm(project_id, classification_list, request_ids)
        
        return jsonify({
            "success": True,
            "project_id": project_id,
            "data": result,
            "message": "Algoritmo guloso executado com sucesso"
        }), 200
        
    except ValueError as ve:
        return jsonify({
            "error": "Erro de validação",
            "message": str(ve)
        }), 400
        
    except ConnectionError as ce:
        return jsonify({
            "error": "Erro de conexão",
            "message": "Não foi possível conectar com a API externa"
        }), 503
        
    except Exception as e:
        return jsonify({
            "error": "Erro interno do servidor",
            "message": str(e)
        }), 500

@app.errorhandler(404)
def not_found(error):
    return jsonify({
        "error": "Endpoint não encontrado",
        "message": "A rota solicitada não existe"
    }), 404

@app.errorhandler(405)
def method_not_allowed(error):
    return jsonify({
        "error": "Método não permitido",
        "message": "O método HTTP utilizado não é permitido para esta rota"
    }), 405

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5002, debug=True)