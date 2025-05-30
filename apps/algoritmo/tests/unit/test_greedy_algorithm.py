"""
Testes para as funções principais do algoritmo guloso
"""
import pytest
import pandas as pd
from unittest.mock import Mock, patch

from app.algorithm import (
    aplicar_guloso_dados_definidos,
    concatenar_dados_indiferente,
    adicionar_coluna_min_carros,
    executar_algoritmo_guloso_completo,
    convert_greedy_result_to_cars
)

from tests.fixtures.project_1_data import PROJECT_1_CONSTRAINTS


class TestGreedyAlgorithm:
    """Testes para o algoritmo guloso principal"""
    
    def setup_method(self):
        """Setup para cada teste"""
        self.capacity_limits = {"0": 200, "1": 180, "2": 140, "3": 70}
        
        # DataFrame de exemplo com dados definidos
        self.df_defined = pd.DataFrame([
            {
                'test_id': 101, 'request_id': 1, 'phase': 0, 'workingDays': 15,
                'displacement': '1.0', 'emission': 'EU4', 'engine': 'MPI',
                'exchange': 'Manual', 'power': '100', 'location': 'Brazil',
                'destructive': 'N', 'classification': 'TE-Pool', 'grupo': 1
            },
            {
                'test_id': 102, 'request_id': 2, 'phase': 0, 'workingDays': 25,
                'displacement': '1.0', 'emission': 'EU4', 'engine': 'MPI',
                'exchange': 'Manual', 'power': '100', 'location': 'Brazil',
                'destructive': 'N', 'classification': 'TE-Pool', 'grupo': 1
            },
            {
                'test_id': 103, 'request_id': 3, 'phase': 0, 'workingDays': 30,
                'displacement': '1.4', 'emission': 'EU5', 'engine': 'TSI',
                'exchange': 'Automático', 'power': '150', 'location': 'Brazil',
                'destructive': 'S', 'classification': 'TE-Pool', 'grupo': 2
            }
        ])
        
        # DataFrame de exemplo com dados indiferentes
        self.df_indifferent = pd.DataFrame([
            {
                'test_id': 104, 'request_id': 4, 'phase': 1, 'workingDays': 20,
                'displacement': 'indiferente', 'emission': 'indiferente', 'engine': 'MPI',
                'exchange': 'indiferente', 'power': 'indiferente', 'location': 'Brazil',
                'destructive': 'N', 'classification': 'TE-Pool'
            }
        ])
    
    def test_aplicar_guloso_dados_definidos_basic(self):
        """Testa aplicação básica do algoritmo guloso"""
        df_result = aplicar_guloso_dados_definidos(self.df_defined.copy(), self.capacity_limits)
        
        # Verificar se carros foram atribuídos
        assert 'carro' in df_result.columns
        assert df_result['carro'].notna().all()
        
        # Verificar número de carros únicos
        num_cars = df_result['carro'].nunique()
        assert num_cars >= 1
        
        # Verificar que testes do mesmo grupo com especificações iguais
        # foram agrupados no mesmo carro quando possível
        grupo_1 = df_result[df_result['grupo'] == 1]
        if len(grupo_1) > 1:
            # Se couberem na capacidade, devem estar no mesmo carro
            total_days_grupo_1 = grupo_1['workingDays'].sum()
            if total_days_grupo_1 <= 200:  # Capacidade da fase 0
                assert grupo_1['carro'].nunique() == 1
    
    def test_aplicar_guloso_teste_destrutivo(self):
        """Testa tratamento de testes destrutivos"""
        df_result = aplicar_guloso_dados_definidos(self.df_defined.copy(), self.capacity_limits)
        
        # Teste destrutivo (ID 103) deve estar sozinho em um carro
        teste_destrutivo = df_result[df_result['test_id'] == 103]
        carro_destrutivo = teste_destrutivo['carro'].iloc[0]
        
        # Verificar que só há um teste destrutivo por carro
        testes_no_carro = df_result[df_result['carro'] == carro_destrutivo]
        testes_destrutivos_no_carro = testes_no_carro[testes_no_carro['destructive'] == 'S']
        assert len(testes_destrutivos_no_carro) == 1
    
    def test_adicionar_coluna_min_carros(self):
        """Testa adição da coluna de carros mínimos"""
        df_result = aplicar_guloso_dados_definidos(self.df_defined.copy(), self.capacity_limits)
        df_with_min = adicionar_coluna_min_carros(df_result, self.capacity_limits)
        
        assert 'minCarros' in df_with_min.columns
        assert df_with_min['minCarros'].notna().all()
        assert all(df_with_min['minCarros'] >= 1)
    
    def test_concatenar_dados_indiferente_empty(self):
        """Testa concatenação com dados indiferentes vazios"""
        df_defined = aplicar_guloso_dados_definidos(self.df_defined.copy(), self.capacity_limits)
        empty_indifferent = pd.DataFrame()
        
        result = concatenar_dados_indiferente(df_defined, empty_indifferent, self.capacity_limits)
        
        # Deve retornar apenas os dados definidos
        assert len(result) == len(df_defined)
        pd.testing.assert_frame_equal(result, df_defined)
    
    def test_concatenar_dados_indiferente_integration(self):
        """Testa integração de dados indiferentes"""
        df_defined = aplicar_guloso_dados_definidos(self.df_defined.copy(), self.capacity_limits)
        
        result = concatenar_dados_indiferente(
            df_defined, 
            self.df_indifferent.copy(), 
            self.capacity_limits
        )
        
        # Deve ter mais registros que apenas os definidos
        assert len(result) > len(df_defined)
        
        # Todos os registros devem ter carro atribuído
        assert result['carro'].notna().all()
        
        # Verificar que dados indiferentes foram incluídos
        test_ids_result = set(result['test_id'].tolist())
        test_ids_indifferent = set(self.df_indifferent['test_id'].tolist())
        assert test_ids_indifferent.issubset(test_ids_result)
    
    def test_executar_algoritmo_guloso_completo_empty(self):
        """Testa algoritmo completo com DataFrame vazio"""
        empty_df = pd.DataFrame()
        result = executar_algoritmo_guloso_completo(empty_df, self.capacity_limits)
        assert result.empty
    
    def test_executar_algoritmo_guloso_completo_full(self):
        """Testa execução completa do algoritmo guloso"""
        # Combinar dados definidos e indiferentes
        df_complete = pd.concat([self.df_defined, self.df_indifferent], ignore_index=True)
        
        result = executar_algoritmo_guloso_completo(df_complete, self.capacity_limits)
        
        # Verificações gerais
        assert not result.empty
        assert 'carro' in result.columns
        assert 'grupo' in result.columns
        assert 'minCarros' in result.columns
        
        # Todos os registros devem ter valores válidos
        assert result['carro'].notna().all()
        assert result['grupo'].notna().all()
        assert result['minCarros'].notna().all()
        
        # Número de carros deve ser razoável
        num_cars = result['carro'].nunique()
        assert num_cars >= 1
        assert num_cars <= len(result)  # Não pode ter mais carros que testes


class TestCarConversion:
    """Testes para conversão de resultados em carros"""
    
    def setup_method(self):
        """Setup para cada teste"""
        self.df_result = pd.DataFrame([
            {
                'test_id': 101, 'carro': 1, 'phase': 0, 'workingDays': 15,
                'displacement': '1.0', 'emission': 'EU4', 'engine': 'MPI',
                'exchange': 'Manual', 'power': '100'
            },
            {
                'test_id': 102, 'carro': 1, 'phase': 0, 'workingDays': 25,
                'displacement': '1.0', 'emission': 'EU4', 'engine': 'MPI',
                'exchange': 'Manual', 'power': '100'
            },
            {
                'test_id': 103, 'carro': 2, 'phase': 0, 'workingDays': 30,
                'displacement': '1.4', 'emission': 'EU5', 'engine': 'TSI',
                'exchange': 'Automático', 'power': '150'
            }
        ])
    
    def test_convert_greedy_result_to_cars_basic(self):
        """Testa conversão básica de resultados para carros"""
        cars = convert_greedy_result_to_cars(self.df_result, 1, PROJECT_1_CONSTRAINTS)
        
        assert len(cars) == 2  # 2 carros únicos
        
        # Verificar estrutura dos carros
        for car in cars:
            assert 'projectId' in car
            assert 'phase' in car
            assert 'classification' in car
            assert 'engineId' in car
            assert 'displacementId' in car
            assert 'powerId' in car
            assert 'exchangeId' in car
            assert 'emissionId' in car
            assert 'qtd' in car
            assert 'testIds' in car
            
            assert car['projectId'] == 1
            assert car['qtd'] == 1
            assert car['classification'] == 'TE-Pool'
            assert isinstance(car['testIds'], list)
            assert len(car['testIds']) >= 1
    
    def test_convert_greedy_result_to_cars_test_grouping(self):
        """Testa agrupamento correto de testes por carro"""
        cars = convert_greedy_result_to_cars(self.df_result, 1, PROJECT_1_CONSTRAINTS)
        
        # Carro 1 deve ter testes 101 e 102
        car_1 = next(car for car in cars if set(car['testIds']) == {101, 102})
        assert car_1 is not None
        
        # Carro 2 deve ter teste 103
        car_2 = next(car for car in cars if set(car['testIds']) == {103})
        assert car_2 is not None
    
    def test_convert_greedy_result_to_cars_empty(self):
        """Testa conversão com DataFrame vazio"""
        empty_df = pd.DataFrame()
        cars = convert_greedy_result_to_cars(empty_df, 1, PROJECT_1_CONSTRAINTS)
        assert cars == []
    
    def test_convert_greedy_result_to_cars_specification_mapping(self):
        """Testa mapeamento correto de especificações"""
        cars = convert_greedy_result_to_cars(self.df_result, 1, PROJECT_1_CONSTRAINTS)
        
        # Verificar que IDs foram mapeados corretamente
        for car in cars:
            assert car['engineId'] in [1, 2, 3]  # IDs válidos de engines
            assert car['displacementId'] in [1, 2, 3]  # IDs válidos de displacements
            assert car['powerId'] in [1, 2, 3]  # IDs válidos de powers
            assert car['exchangeId'] in [1, 2, 3]  # IDs válidos de exchanges
            assert car['emissionId'] in [1, 2, 3]  # IDs válidos de emissions


class TestCapacityLimits:
    """Testes para limites de capacidade"""
    
    def test_capacity_limits_different_phases(self):
        """Testa aplicação de limites diferentes por fase"""
        df_multi_phase = pd.DataFrame([
            {
                'test_id': 201, 'request_id': 21, 'phase': 0, 'workingDays': 180,
                'displacement': '1.0', 'emission': 'EU4', 'engine': 'MPI',
                'exchange': 'Manual', 'power': '100', 'location': 'Brazil',
                'destructive': 'N', 'classification': 'TE-Pool', 'grupo': 1
            },
            {
                'test_id': 202, 'request_id': 22, 'phase': 0, 'workingDays': 30,
                'displacement': '1.0', 'emission': 'EU4', 'engine': 'MPI',
                'exchange': 'Manual', 'power': '100', 'location': 'Brazil',
                'destructive': 'N', 'classification': 'TE-Pool', 'grupo': 1
            },
            {
                'test_id': 203, 'request_id': 23, 'phase': 3, 'workingDays': 60,
                'displacement': '1.0', 'emission': 'EU4', 'engine': 'MPI',
                'exchange': 'Manual', 'power': '100', 'location': 'Brazil',
                'destructive': 'N', 'classification': 'TE-Pool', 'grupo': 2
            },
            {
                'test_id': 204, 'request_id': 24, 'phase': 3, 'workingDays': 20,
                'displacement': '1.0', 'emission': 'EU4', 'engine': 'MPI',
                'exchange': 'Manual', 'power': '100', 'location': 'Brazil',
                'destructive': 'N', 'classification': 'TE-Pool', 'grupo': 2
            }
        ])
        
        capacity_limits = {"0": 200, "3": 70}
        
        result = aplicar_guloso_dados_definidos(df_multi_phase, capacity_limits)
        
        # Fase 0: 180 + 30 = 210 > 200, então devem estar em carros separados
        fase_0_tests = result[result['phase'] == 0]
        assert fase_0_tests['carro'].nunique() == 2
        
        # Fase 3: 60 + 20 = 80 > 70, então devem estar em carros separados
        fase_3_tests = result[result['phase'] == 3]
        assert fase_3_tests['carro'].nunique() == 2
    
    def test_capacity_limits_exact_fit(self):
        """Testa casos onde os testes cabem exatamente na capacidade"""
        df_exact = pd.DataFrame([
            {
                'test_id': 301, 'request_id': 31, 'phase': 1, 'workingDays': 90,
                'displacement': '1.0', 'emission': 'EU4', 'engine': 'MPI',
                'exchange': 'Manual', 'power': '100', 'location': 'Brazil',
                'destructive': 'N', 'classification': 'TE-Pool', 'grupo': 1
            },
            {
                'test_id': 302, 'request_id': 32, 'phase': 1, 'workingDays': 90,
                'displacement': '1.0', 'emission': 'EU4', 'engine': 'MPI',
                'exchange': 'Manual', 'power': '100', 'location': 'Brazil',
                'destructive': 'N', 'classification': 'TE-Pool', 'grupo': 1
            }
        ])
        
        capacity_limits = {"1": 180}  # Exatamente 90 + 90 = 180
        
        result = aplicar_guloso_dados_definidos(df_exact, capacity_limits)
        
        # Devem estar no mesmo carro pois cabem exatamente
        assert result['carro'].nunique() == 1
