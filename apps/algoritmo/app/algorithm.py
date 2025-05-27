import random
from .utils.project import get_project_constraints
from .utils.requests import get_project_requests
from .utils.cars import create_multiple_cars

def run_algorithm(project_id, token_data, access_token):
    """
    Algoritmo mockado para criação de carros de teste.
    Busca restrições e demandas reais da API, mas gera carros com lógica simples.
    Cada carro terá pelo menos 2 testes associados.
    
    Args:
        project_id (int): ID do projeto
        token_data (dict): Dados do token de autenticação
        access_token (str): Token de acesso para a API
        
    Returns:
        dict: Resultado da execução do algoritmo incluindo restrições, demandas e carros criados
    """
    try:
        print(f"Executando algoritmo para projeto {project_id}...")
        
        # 1. Buscar restrições do projeto (que incluem os componentes)
        print(f"Buscando restrições e componentes do projeto {project_id}...")
        constraints = get_project_constraints(project_id, access_token)
        if not constraints:
            raise ConnectionError("Não foi possível buscar restrições do projeto")
        
        # 2. Buscar demandas de teste do projeto (requests)
        print(f"Buscando demandas de teste do projeto {project_id}...")
        test_requests = get_project_requests(project_id, access_token)
        
        # 3. Executar algoritmo mockado de criação de carros
        print("Executando algoritmo mockado de criação de carros...")
        cars_to_create = generate_mocked_cars(project_id, constraints, test_requests)
        
        # 4. Criar carros através da API
        print(f"Criando {len(cars_to_create)} carros...")
        created_cars = create_multiple_cars(cars_to_create, access_token)
        
        return {
            "project_id": project_id,
            "constraints": constraints,
            "test_requests": test_requests,
            "test_requests_count": len(test_requests) if test_requests else 0,
            "cars_generated": len(cars_to_create),
            "cars_created": len(created_cars),
            "created_cars": created_cars,
        }
        
    except Exception as e:
        print(f"Erro na execução do algoritmo: {e}")
        raise


def generate_mocked_cars(project_id, constraints, test_requests):
    """
    Gera carros com dados mockados, mas considerando as demandas de teste reais.
    
    IMPORTANTE: test_requests são DEMANDAS DE TESTE, não testes diretos.
    Cada request contém um campo 'test' que é o teste em si que deve ser usado.
    
    Args:
        project_id (int): ID do projeto
        constraints (dict): Restrições do projeto
        test_requests (list): Demandas de teste do projeto - cada item contém dados da demanda 
                             e um campo 'test' com informações do teste real
        
    Returns:
        list: Lista de carros a serem criados
    """
    cars_to_create = []
    
    # IDs mockados de componentes (em produção usaria os das constraints)
    mock_displacement_ids = [1, 2, 3, 4, 5]
    mock_emission_ids = [1, 2, 3, 4]
    mock_engine_ids = [1, 2, 3, 4, 5, 6]
    mock_exchange_ids = [1, 2, 3]
    mock_power_ids = [1, 2, 3, 4, 5]
    
    # Extrair IDs dos TESTES das demandas (requests)
    # Cada request tem um campo 'test' que contém o teste real
    test_ids = []
    if test_requests:
        for request in test_requests:
            test_data = request.get('test', {})
            if test_data and test_data.get('id'):
                test_ids.append(test_data['id'])
    
    # Se não temos test_ids reais, usar alguns IDs padrão
    if not test_ids:
        test_ids = [1, 2, 3, 4, 5, 6, 7, 8]
    
    print(f"Testes extraídos das demandas: {test_ids}")
    
    # Gerar entre 3 a 6 carros mockados
    num_cars = random.randint(3, 6)
    
    for i in range(num_cars):
        # Garantir pelo menos 2 testes por carro
        num_tests = random.randint(2, 4)
        selected_test_ids = random.sample(test_ids, min(num_tests, len(test_ids)))
        
        car_data = {
            "displacementId": random.choice(mock_displacement_ids),
            "emissionId": random.choice(mock_emission_ids),
            "engineId": random.choice(mock_engine_ids),
            "exchangeId": random.choice(mock_exchange_ids),
            "powerId": random.choice(mock_power_ids),
            "projectId": project_id,
            "phase": random.choice([0, 1, 2, 3]),
            "classification": "TE-Pool",
            "qtd": 1,
            "testIds": selected_test_ids
        }
        
        cars_to_create.append(car_data)
    
    return cars_to_create