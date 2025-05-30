"""
Testes para os endpoints da API Flask
"""
import pytest
import json
from unittest.mock import patch, Mock

from app.main import app
from tests.fixtures.project_1_data import CREATED_CARS_RESPONSE


class TestFlaskAPI:
    """Testes para a API Flask"""
    
    @pytest.fixture
    def client(self):
        """Cliente de teste Flask"""
        app.config['TESTING'] = True
        with app.test_client() as client:
            yield client
    
    def test_health_endpoint(self, client):
        """Testa endpoint de health check"""
        response = client.get('/health')
        
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['status'] == 'healthy'
        assert 'environment' in data
    
    def test_root_endpoint(self, client):
        """Testa endpoint raiz"""
        response = client.get('/')
        
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['message'] == 'API do Algoritmo'
        assert 'endpoints' in data
    
    @patch('app.main.run_greedy_algorithm')
    def test_run_greedy_algorithm_endpoint_success(self, mock_algorithm, client):
        """Testa endpoint de execução do algoritmo - sucesso"""
        
        # Configurar mock
        mock_result = {
            "success": True,
            "project_id": 1,
            "algorithm_type": "Guloso",
            "cars_quantity": 2,
            "created_cars": CREATED_CARS_RESPONSE
        }
        mock_algorithm.return_value = mock_result
        
        # Fazer requisição
        response = client.get('/run-greedy-algorithm/1')
        
        assert response.status_code == 200
        data = json.loads(response.data)
        
        # Verificar resposta
        assert data['success'] is True
        assert data['project_id'] == 1
        assert 'data' in data
        assert data['message'] == 'Algoritmo guloso executado com sucesso'
        
        # Verificar que algoritmo foi chamado corretamente
        mock_algorithm.assert_called_once_with(1, [1])  # Default: TE-Pool
    
    @patch('app.main.run_greedy_algorithm')
    def test_run_greedy_algorithm_endpoint_with_classifications(self, mock_algorithm, client):
        """Testa endpoint com parâmetros de classificação"""
        
        mock_result = {
            "success": True,
            "project_id": 1,
            "algorithm_type": "Guloso",
            "cars_quantity": 1,
            "created_cars": []
        }
        mock_algorithm.return_value = mock_result
        
        # Testar com múltiplas classificações
        response = client.get('/run-greedy-algorithm/1?classifications=1,2,3')
        
        assert response.status_code == 200
        mock_algorithm.assert_called_once_with(1, [1, 2, 3])
    
    @patch('app.main.run_greedy_algorithm')
    def test_run_greedy_algorithm_endpoint_invalid_classifications(self, mock_algorithm, client):
        """Testa endpoint com classificações inválidas"""
        
        mock_result = {
            "success": True,
            "project_id": 1,
            "algorithm_type": "Guloso",
            "cars_quantity": 1,
            "created_cars": []
        }
        mock_algorithm.return_value = mock_result
        
        # Testar com classificações inválidas (deve usar default)
        response = client.get('/run-greedy-algorithm/1?classifications=abc,xyz')
        
        assert response.status_code == 200
        mock_algorithm.assert_called_once_with(1, [1])  # Default
    
    @patch('app.main.run_greedy_algorithm')
    def test_run_greedy_algorithm_endpoint_value_error(self, mock_algorithm, client):
        """Testa tratamento de erro de validação"""
        
        # Configurar mock para lançar ValueError
        mock_algorithm.side_effect = ValueError("Projeto não encontrado")
        
        response = client.get('/run-greedy-algorithm/1')
        
        assert response.status_code == 400
        data = json.loads(response.data)
        assert data['error'] == 'Erro de validação'
        assert 'Projeto não encontrado' in data['message']
    
    @patch('app.main.run_greedy_algorithm')
    def test_run_greedy_algorithm_endpoint_connection_error(self, mock_algorithm, client):
        """Testa tratamento de erro de conexão"""
        
        # Configurar mock para lançar ConnectionError
        mock_algorithm.side_effect = ConnectionError("Falha na conexão com API")
        
        response = client.get('/run-greedy-algorithm/1')
        
        assert response.status_code == 503
        data = json.loads(response.data)
        assert data['error'] == 'Erro de conexão'
        assert data['message'] == 'Não foi possível conectar com a API externa'
    
    @patch('app.main.run_greedy_algorithm')
    def test_run_greedy_algorithm_endpoint_generic_error(self, mock_algorithm, client):
        """Testa tratamento de erro genérico"""
        
        # Configurar mock para lançar Exception genérica
        mock_algorithm.side_effect = Exception("Erro inesperado")
        
        response = client.get('/run-greedy-algorithm/1')
        
        assert response.status_code == 500
        data = json.loads(response.data)
        assert data['error'] == 'Erro interno do servidor'
        assert 'Erro inesperado' in data['message']
    
    def test_404_error_handler(self, client):
        """Testa handler de erro 404"""
        response = client.get('/endpoint-inexistente')
        
        assert response.status_code == 404
        data = json.loads(response.data)
        assert data['error'] == 'Endpoint não encontrado'
    
    def test_405_error_handler(self, client):
        """Testa handler de erro 405 (método não permitido)"""
        response = client.post('/health')  # GET endpoint chamado com POST
        
        assert response.status_code == 405
        data = json.loads(response.data)
        assert data['error'] == 'Método não permitido'
    
    @patch('app.main.run_greedy_algorithm')
    def test_run_greedy_algorithm_project_1_realistic(self, mock_algorithm, client):
        """Teste realístico para projeto ID 1"""
        
        # Simular resultado realístico
        realistic_result = {
            "success": True,
            "project_id": 1,
            "algorithm_type": "Guloso",
            "cars_quantity": 3,
            "created_cars": [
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
                    "testIds": [101, 105]
                },
                {
                    "id": 1002,
                    "projectId": 1,
                    "phase": 1,
                    "classification": "TE-Pool",
                    "engineId": 1,
                    "displacementId": 1,
                    "powerId": 1,
                    "exchangeId": 1,
                    "emissionId": 1,
                    "qtd": 1,
                    "testIds": [102, 104]
                },
                {
                    "id": 1003,
                    "projectId": 1,
                    "phase": 0,
                    "classification": "TE-Pool",
                    "engineId": 2,
                    "displacementId": 2,
                    "powerId": 2,
                    "exchangeId": 2,
                    "emissionId": 2,
                    "qtd": 1,
                    "testIds": [103]
                }
            ]
        }
        mock_algorithm.return_value = realistic_result
        
        # Fazer requisição para projeto 1
        response = client.get('/run-greedy-algorithm/1?classifications=1')
        
        assert response.status_code == 200
        data = json.loads(response.data)
        
        # Verificações específicas
        assert data['success'] is True
        assert data['project_id'] == 1
        assert len(data['data']['created_cars']) == 3
        
        # Verificar que todos os carros pertencem ao projeto 1
        for car in data['data']['created_cars']:
            assert car['projectId'] == 1
            assert car['classification'] == 'TE-Pool'
            assert len(car['testIds']) >= 1
        
        # Verificar que algoritmo foi chamado com projeto 1
        mock_algorithm.assert_called_once_with(1, [1])
