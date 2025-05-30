"""
Testes unitários para as funções auxiliares do algoritmo guloso
"""
import pytest
import pandas as pd
from unittest.mock import Mock, patch

# Importar as funções que vamos testar
from app.algorithm import (
    extract_capacity_limits_from_project,
    extract_location_from_project,
    convert_boolean_to_sn,
    map_api_specification_to_algorithm,
    limpeza,
    separar_definidos_indiferente,
    convert_api_data_to_dataframe,
    extract_component_ids,
    map_specification_to_id
)

from tests.fixtures.project_1_data import PROJECT_1_INFO, PROJECT_1_CONSTRAINTS, PROJECT_1_REQUESTS


class TestExtractFunctions:
    """Testes para funções de extração de dados do projeto"""
    
    def test_extract_capacity_limits_success(self):
        """Testa extração bem-sucedida dos limites de capacidade"""
        result = extract_capacity_limits_from_project(PROJECT_1_INFO)
        
        expected = {"0": 200, "1": 180, "2": 140, "3": 70}
        assert result == expected
    
    def test_extract_capacity_limits_fallback_json(self):
        """Testa fallback para string JSON"""
        project_info = {
            "phasesTime": '[150, 120, 100, 50]'
        }
        result = extract_capacity_limits_from_project(project_info)
        
        expected = {"0": 150, "1": 120, "2": 100, "3": 50}
        assert result == expected
    
    def test_extract_capacity_limits_default(self):
        """Testa valores padrão quando não há dados válidos"""
        project_info = {}
        result = extract_capacity_limits_from_project(project_info)
        
        expected = {"0": 200, "1": 180, "2": 140, "3": 70}
        assert result == expected
    
    def test_extract_location_success(self):
        """Testa extração bem-sucedida da localização"""
        result = extract_location_from_project(PROJECT_1_INFO)
        assert result == "Brazil"
    
    def test_extract_location_different_fields(self):
        """Testa extração de localização com diferentes campos"""
        project_info = {"location": "Germany"}
        result = extract_location_from_project(project_info)
        assert result == "Germany"
        
        project_info = {"country": "Japan"}
        result = extract_location_from_project(project_info)
        assert result == "Japan"
    
    def test_extract_location_default(self):
        """Testa valor padrão para localização"""
        project_info = {}
        result = extract_location_from_project(project_info)
        assert result == "Brazil"


class TestConversionFunctions:
    """Testes para funções de conversão de dados"""
    
    def test_convert_boolean_to_sn_true_values(self):
        """Testa conversão de valores verdadeiros"""
        assert convert_boolean_to_sn(True) == 'S'
        assert convert_boolean_to_sn('true') == 'S'
        assert convert_boolean_to_sn('S') == 'S'
        assert convert_boolean_to_sn('sim') == 'S'
        assert convert_boolean_to_sn('yes') == 'S'
        assert convert_boolean_to_sn('1') == 'S'
        assert convert_boolean_to_sn(1) == 'S'
    
    def test_convert_boolean_to_sn_false_values(self):
        """Testa conversão de valores falsos"""
        assert convert_boolean_to_sn(False) == 'N'
        assert convert_boolean_to_sn('false') == 'N'
        assert convert_boolean_to_sn('N') == 'N'
        assert convert_boolean_to_sn('não') == 'N'
        assert convert_boolean_to_sn('no') == 'N'
        assert convert_boolean_to_sn('0') == 'N'
        assert convert_boolean_to_sn(0) == 'N'
        assert convert_boolean_to_sn(None) == 'N'
    
    def test_map_api_specification_null_values(self):
        """Testa mapeamento de valores nulos"""
        assert map_api_specification_to_algorithm(None) == 'indiferente'
        assert map_api_specification_to_algorithm("") == 'indiferente'
        assert map_api_specification_to_algorithm("null") == 'indiferente'
        assert map_api_specification_to_algorithm("undefined") == 'indiferente'
    
    def test_map_api_specification_dict_values(self):
        """Testa mapeamento de valores de dicionário da API"""
        api_value = {"id": 1, "name": "MPI"}
        result = map_api_specification_to_algorithm(api_value)
        assert result == "MPI"
        
        api_value = {"id": 1, "name": ""}  # Nome vazio
        result = map_api_specification_to_algorithm(api_value)
        assert result == "indiferente"
    
    def test_map_api_specification_numeric_values(self):
        """Testa mapeamento de valores numéricos"""
        assert map_api_specification_to_algorithm(5) == "5"
        assert map_api_specification_to_algorithm(3.0) == "3"
        assert map_api_specification_to_algorithm(0) == "indiferente"  # Zero não é válido
    
    def test_map_api_specification_string_values(self):
        """Testa mapeamento de valores string"""
        assert map_api_specification_to_algorithm("Manual") == "Manual"
        assert map_api_specification_to_algorithm("  TSI  ") == "TSI"  # Com espaços
        assert map_api_specification_to_algorithm("indiferente") == "indiferente"


class TestDataProcessing:
    """Testes para funções de processamento de dados"""
    
    def test_convert_api_data_to_dataframe(self):
        """Testa conversão de dados da API para DataFrame"""
        df = convert_api_data_to_dataframe(PROJECT_1_REQUESTS, PROJECT_1_CONSTRAINTS, "Brazil")
        
        assert len(df) == 5
        assert list(df.columns) == [
            'test_id', 'test_name', 'request_id', 'description', 'phase', 'workingDays',
            'displacement', 'emission', 'engine', 'exchange', 'power', 'location',
            'destructive', 'classification'
        ]
        
        # Verificar conversões
        assert df.iloc[0]['destructive'] == 'N'  # False -> 'N'
        assert df.iloc[2]['destructive'] == 'S'  # True -> 'S'
        assert df.iloc[3]['displacement'] == 'indiferente'  # None -> 'indiferente'
        assert df.iloc[0]['engine'] == 'MPI'  # Dict -> nome
    
    def test_limpeza_basic_filtering(self):
        """Testa limpeza básica de dados"""
        df = convert_api_data_to_dataframe(PROJECT_1_REQUESTS, PROJECT_1_CONSTRAINTS, "Brazil")
        df_clean = limpeza(df)
        
        # Deve manter todos os registros válidos
        assert len(df_clean) == 5
        assert all(df_clean['workingDays'] > 0)
        assert all(df_clean['phase'].notna())
    
    def test_limpeza_with_classification_filter(self):
        """Testa limpeza com filtro de classificação"""
        df = convert_api_data_to_dataframe(PROJECT_1_REQUESTS, PROJECT_1_CONSTRAINTS, "Brazil")
        
        # Filtrar por ID de classificação
        df_clean = limpeza(df, [1])  # 1 = TE-Pool
        assert len(df_clean) == 5  # Todos são TE-Pool
        
        # Filtrar por nome de classificação
        df_clean = limpeza(df, ["TE-Pool"])
        assert len(df_clean) == 5
        
        # Filtrar por classificação inexistente
        df_clean = limpeza(df, ["Exclusive"])
        assert len(df_clean) == 0
    
    def test_separar_definidos_indiferente(self):
        """Testa separação de dados definidos vs indiferentes"""
        df = convert_api_data_to_dataframe(PROJECT_1_REQUESTS, PROJECT_1_CONSTRAINTS, "Brazil")
        df_clean = limpeza(df)
        
        df_defined, df_indifferent = separar_definidos_indiferente(df_clean)
        
        # Verificar separação
        assert len(df_defined) == 4  # 4 registros com todas especificações definidas
        assert len(df_indifferent) == 1  # 1 registro com especificações indiferentes
        
        # Verificar grupos para dados definidos
        if not df_defined.empty:
            assert 'grupo' in df_defined.columns
            assert df_defined['grupo'].notna().all()


class TestUtilityFunctions:
    """Testes para funções utilitárias"""
    
    def test_extract_component_ids_success(self):
        """Testa extração bem-sucedida de IDs de componentes"""
        result = extract_component_ids(PROJECT_1_CONSTRAINTS, 'engines', [1])
        expected = [1, 2, 3]
        assert result == expected
    
    def test_extract_component_ids_fallback(self):
        """Testa fallback para IDs padrão"""
        constraints = {}
        result = extract_component_ids(constraints, 'engines', [10, 20])
        assert result == [10, 20]
    
    def test_map_specification_to_id_indiferente(self):
        """Testa mapeamento de especificação indiferente"""
        available_ids = [1, 2, 3]
        result = map_specification_to_id('indiferente', available_ids)
        assert result in available_ids
        
        result = map_specification_to_id('', available_ids)
        assert result in available_ids
    
    def test_map_specification_to_id_numeric(self):
        """Testa mapeamento de especificação numérica"""
        available_ids = [1, 2, 3]
        result = map_specification_to_id('2', available_ids)
        assert result == 2
        
        # ID não disponível deve retornar aleatório
        result = map_specification_to_id('5', available_ids)
        assert result in available_ids
    
    def test_map_specification_to_id_empty_list(self):
        """Testa mapeamento com lista vazia de IDs"""
        result = map_specification_to_id('test', [])
        assert result == 1  # Fallback padrão


class TestEdgeCases:
    """Testes para casos extremos"""
    
    def test_empty_dataframe_processing(self):
        """Testa processamento com DataFrame vazio"""
        empty_df = pd.DataFrame()
        
        # Limpeza deve retornar DataFrame vazio
        result = limpeza(empty_df)
        assert result.empty
        
        # Separação deve retornar DataFrames vazios
        df_defined, df_indifferent = separar_definidos_indiferente(empty_df)
        assert df_defined.empty
        assert df_indifferent.empty
    
    def test_invalid_working_days(self):
        """Testa processamento com dias de trabalho inválidos"""
        invalid_requests = [
            {
                "id": 99,
                "workingDays": 0,  # Inválido
                "description": "Teste inválido",
                "phase": 0,
                "classification": "TE-Pool",
                "test": {"id": 999, "name": "Teste Inválido"}
            }
        ]
        
        df = convert_api_data_to_dataframe(invalid_requests, PROJECT_1_CONSTRAINTS, "Brazil")
        df_clean = limpeza(df)
        
        # Deve filtrar registros com workingDays <= 0
        assert len(df_clean) == 0
    
    def test_missing_test_data(self):
        """Testa processamento com dados de teste ausentes"""
        invalid_requests = [
            {
                "id": 98,
                "workingDays": 10,
                "description": "Teste sem dados",
                "phase": 0,
                "classification": "TE-Pool"
                # Sem campo 'test'
            }
        ]
        
        df = convert_api_data_to_dataframe(invalid_requests, PROJECT_1_CONSTRAINTS, "Brazil")
        
        # Deve filtrar registros sem dados de teste válidos
        assert len(df) == 0
