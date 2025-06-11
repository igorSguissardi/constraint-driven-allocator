import random
import pandas as pd
import math
import logging
"""
Módulo Principal do Algoritmo Guloso para Alocação de Testes em Carros

Este módulo implementa o algoritmo guloso para otimização da alocação de testes em veículos, 
minimizando o número de carros necessários e respeitando as restrições de capacidade por fase.

Funcionalidades principais:
- Extração de dados do projeto e requisições da API
- Conversão dos dados para o formato adequado ao algoritmo
- Separação entre demandas com especificações definidas e indiferentes
- Aplicação do algoritmo guloso para alocação ótima
- Conversão dos resultados para o formato da API de carros
"""

import random
import pandas as pd
import math
import logging
from .utils.project import get_project_constraints, get_project_infos
from .utils.requests import get_project_requests
from .utils.cars import create_multiple_cars

# Configurar logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


def extract_capacity_limits_from_project(project_infos):
    """
    Extrai os limites de capacidade por fase do projeto usando dados reais da API.
    
    Args:
        project_infos (dict): Informações do projeto da API
        
    Returns:
        dict: Limites de capacidade por fase
    """
    try:
        # Tentar extrair phasesTimeArray primeiro (formato novo)
        phases_time_array = project_infos.get('phasesTimeArray', [])
        
        if phases_time_array and isinstance(phases_time_array, list):
            capacity_limits = {}
            for i, time_limit in enumerate(phases_time_array):
                capacity_limits[str(i)] = time_limit
            
            return capacity_limits
        
        # Fallback: tentar phasesTime como string JSON
        phases_time_str = project_infos.get('phasesTime', '')
        if phases_time_str and isinstance(phases_time_str, str):
            try:
                import json
                phases_time_array = json.loads(phases_time_str)
                if isinstance(phases_time_array, list):
                    capacity_limits = {}
                    for i, time_limit in enumerate(phases_time_array):
                        capacity_limits[str(i)] = time_limit
                    
                    return capacity_limits
            except json.JSONDecodeError:
                logger.warning(f"Erro ao parsear phasesTime como JSON: {phases_time_str}")
        
        # Fallback para valores padrão se não houver dados válidos
        logger.warning("Usando limites de capacidade padrão - dados de fases não encontrados no projeto")
        return {"0": 200, "1": 180, "2": 140, "3": 70}
            
    except Exception as e:
        logger.error(f"Erro ao extrair limites de capacidade: {e}")
        # Retornar valores padrão em caso de erro
        return {"0": 200, "1": 180, "2": 140, "3": 70}


def extract_location_from_project(project_infos):
    """
    Extrai a localização do projeto dos dados da API.
    
    Args:
        project_infos (dict): Informações do projeto da API
        
    Returns:
        str: Localização do projeto
    """
    try:
        # Tentar extrair localização de diferentes campos possíveis
        location = (project_infos.get('local') or  # Campo principal usado no projeto
                   project_infos.get('location') or 
                   project_infos.get('country') or 
                   project_infos.get('region'))
        
        if location:
            logger.info(f"Localização extraída do projeto: {location}")
            return location
        else:
            # Fallback para Brazil se não especificado
            logger.warning("Localização não encontrada no projeto, usando 'Brazil' como padrão")
            return "Brazil"
            
    except Exception as e:
        logger.error(f"Erro ao extrair localização: {e}")
        return "Brazil"


def convert_boolean_to_sn(value):
    """
    Converte valor boolean para formato S/N usado pelo algoritmo.
    
    Args:
        value: Valor a ser convertido (boolean, string, etc.)
        
    Returns:
        str: 'S' para verdadeiro, 'N' para falso
    """
    if isinstance(value, bool):
        return 'S' if value else 'N'
    elif isinstance(value, str):
        if value.lower() in ['true', 's', 'sim', 'yes', '1']:
            return 'S'
        else:
            return 'N'
    elif value == 1:
        return 'S'
    else:
        return 'N'


def map_api_specification_to_algorithm(api_value, component_type=""):
    """
    Mapeia especificações da API para o formato usado pelo algoritmo.
    A API retorna objetos com {id, name} ou valores null.
    
    Args:
        api_value: Valor da especificação da API (pode ser objeto {id, name} ou null)
        component_type: Tipo do componente para logging
        
    Returns:
        str: Valor mapeado ou 'indiferente' se não especificado
    """
    # Verificar valores nulos, vazios ou indefinidos
    if (api_value is None or 
        api_value == "" or 
        api_value == "null" or
        api_value == "undefined"):
        return 'indiferente'
    
    # Se é um dicionário (objeto da API), extrair o campo 'name'
    if isinstance(api_value, dict):
        name_value = api_value.get('name')
        if name_value and isinstance(name_value, str) and name_value.strip():
            cleaned_name = name_value.strip()
            return cleaned_name
        else:
            return 'indiferente'
    
    # Se é um ID numérico, retornar como string
    if isinstance(api_value, (int, float)) and api_value > 0:
        return str(int(api_value))
    
    # Se é uma string, retornar como está (removendo espaços)
    if isinstance(api_value, str) and api_value.strip():
        cleaned_value = api_value.strip()
        if cleaned_value.lower() in ['null', 'undefined', 'indiferente', 'none']:
            return 'indiferente'
        return cleaned_value
    
    # Default para indiferente
    return 'indiferente'


def limpeza(df, classification_filter=None):
    """
    Função de limpeza baseada no algoritmo original - aplicar filtros similares
    
    Args:
        df (pd.DataFrame): DataFrame com dados das demandas
        classification_filter (list): Lista de classificações para filtrar (pode ser IDs [1,2,3] ou nomes ['TE-Pool', 'Exclusive'])
        
    Returns:
        pd.DataFrame: DataFrame limpo
    """
    if df.empty:
        logger.warning("DataFrame vazio recebido na função de limpeza")
        return df
    
    logger.info(f"Iniciando limpeza de dados com {len(df)} registros")
    logger.info(f"Classificações originais encontradas: {df['classification'].unique().tolist()}")
    
    # Aplicar filtro de classificação se fornecido
    if classification_filter and len(classification_filter) > 0:
        logger.info(f"Aplicando filtro de classificação: {classification_filter}")
        # Mapear IDs para nomes se necessário
        classification_map = {
            1: "TE-Pool",
            2: "Exclusive", 
            3: "Durability"
        }
        
        # Converter IDs para nomes se necessário
        filter_names = []
        for item in classification_filter:
            if isinstance(item, int) and item in classification_map:
                filter_names.append(classification_map[item])
            elif isinstance(item, str):
                filter_names.append(item)
        
        df = df[df['classification'].isin(filter_names)]
        logger.info(f"Após filtro de classificação: {len(df)} registros restantes")
    
    # Filtrar apenas registros válidos
    initial_count = len(df)
    df = df[df['workingDays'] > 0]  # Apenas testes com dias válidos
    logger.info(f"Removidos {initial_count - len(df)} registros com workingDays <= 0")
    
    # Dropar linhas com fase inválida (similar ao drop de fase 'z' no original)
    initial_count = len(df)
    df = df[df['phase'].notna()]
    logger.info(f"Removidos {initial_count - len(df)} registros com fase inválida")
        
    if not df.empty:
        logger.info(f"Classificações restantes: {df['classification'].unique().tolist()}")
        logger.info(f"Fases restantes: {df['phase'].unique().tolist()}")
        logger.info(f"Total de working days: {df['workingDays'].sum()}")
    
    logger.info(f"Limpeza concluída: {len(df)} registros válidos")
    return df


def separar_definidos_indiferente(df):
    """
    Separa dados com especificações definidas dos "indiferente" - baseado em separaDFindf do algoritmo original
    
    Args:
        df (pd.DataFrame): DataFrame com dados limpos
        
    Returns:
        tuple: (df_defined, df_indifferent)
    """
    logger.info("Iniciando separação de dados definidos vs indiferentes")
    
    spec_columns = ['displacement', 'engine', 'power', 'exchange', 'emission']
        
    # Verificar se as colunas existem
    missing_cols = [col for col in spec_columns if col not in df.columns]
    if missing_cols:
        logger.error(f"Colunas ausentes no DataFrame: {missing_cols}")
        return pd.DataFrame(), df  # Retornar tudo como indiferente se faltar colunas
    
    # Identificar linhas com pelo menos uma especificação "indiferente"
    indifferent_mask = df[spec_columns].eq('indiferente').any(axis=1)
    
    df_indifferent = df[indifferent_mask].copy()
    df_defined = df[~indifferent_mask].copy()
    
    logger.info(f"Dados definidos: {len(df_defined)} registros")
    logger.info(f"Dados indiferentes: {len(df_indifferent)} registros")
    
    # Criar grupos para dados definidos - baseado no groupby do algoritmo original
    if not df_defined.empty:
        logger.info("Criando grupos para dados definidos...")
        try:
            df_defined['grupo'] = df_defined.groupby([
                'phase', 'location', 'displacement', 'engine', 'power', 'exchange', 'emission'
            ]).ngroup() + 1
            df_defined = df_defined.sort_values(by='workingDays', ascending=True)
            logger.info(f"Criados {df_defined['grupo'].nunique()} grupos únicos para dados definidos")
        except Exception as e:
            logger.error(f"Erro ao criar grupos: {e}")
            return pd.DataFrame(), df
    
    return df_defined, df_indifferent


def aplicar_guloso_dados_definidos(df, capacity_limits):
    """
    Aplica algoritmo guloso aos dados com especificações definidas - baseado em greedyCar do algoritmo original
    
    Args:
        df (pd.DataFrame): DataFrame com dados definidos e grupos criados
        capacity_limits (dict): Limites de capacidade por fase
        
    Returns:
        pd.DataFrame: DataFrame com carros alocados
    """
    logger.info("Iniciando aplicação do algoritmo guloso para dados definidos")
    logger.info(f"Limites de capacidade por fase: {capacity_limits}")
    
    controle = 0
    
    for grupo in df['grupo'].unique():
        valortotal = 0
        controle += 1
        
        grupo_data = df[df['grupo'] == grupo]
        if grupo_data.empty:
            continue
            
        # Obter capacidade para este grupo
        phase = str(grupo_data.iloc[0]['phase'])
        location = grupo_data.iloc[0]['location']
        
        # Usar capacity_limits baseado na fase
        capacidade_grupo = capacity_limits.get(phase, 200)
        
        logger.info(f"Processando grupo {grupo}: fase {phase}, localização {location}, capacidade {capacidade_grupo}")
        logger.info(f"Grupo {grupo} possui {len(grupo_data)} testes")
        
        for index, row in grupo_data.iterrows():
            destructive = row.get('destructive', 'N')
            working_days = row['workingDays']
            
            if destructive == 'N':
                # Teste não destrutivo - verificar se carro atual já tem teste destrutivo
                if 'carro' in df.columns:
                    current_car_data = df[df['carro'] == controle]
                    current_car_destructive = current_car_data['destructive'].eq('S').sum() if not current_car_data.empty else 0
                else:
                    current_car_destructive = 0
                
                if (valortotal + working_days <= capacidade_grupo and current_car_destructive == 0):
                    valortotal += working_days
                    df.loc[index, 'carro'] = controle
                    logger.debug(f"Teste {row['test_id']} alocado ao carro {controle} (não destrutivo)")
                else:
                    controle += 1
                    valortotal = working_days
                    df.loc[index, 'carro'] = controle
                    logger.debug(f"Novo carro {controle} criado para teste {row['test_id']} (capacidade excedida ou conflito destrutivo)")
            else:
                # Teste destrutivo - verificar se carro atual já tem QUALQUER teste (destrutivo ou não)
                if 'carro' in df.columns:
                    current_car_data = df[df['carro'] == controle]
                    current_car_has_tests = len(current_car_data) > 0
                else:
                    current_car_has_tests = False
                
                # Testes destrutivos devem estar sempre sozinhos em um carro
                if (valortotal + working_days <= capacidade_grupo and not current_car_has_tests):
                    valortotal += working_days
                    df.loc[index, 'carro'] = controle
                    logger.debug(f"Teste destrutivo {row['test_id']} alocado ao carro {controle}")
                else:
                    controle += 1
                    valortotal = working_days
                    df.loc[index, 'carro'] = controle
                    logger.debug(f"Novo carro {controle} criado para teste destrutivo {row['test_id']}")
    
    logger.info(f"Algoritmo guloso concluído: {controle} carros criados para dados definidos")
    return df


def concatenar_dados_indiferente(df_defined, df_indifferent, capacity_limits):
    """
    Integra dados "indiferente" nos grupos existentes - baseado em concatenaDFs do algoritmo original
    
    Args:
        df_defined (pd.DataFrame): DataFrame com dados definidos processados
        df_indifferent (pd.DataFrame): DataFrame com dados indiferente
        capacity_limits (dict): Limites de capacidade por fase
        
    Returns:
        pd.DataFrame: DataFrame integrado
    """
    if df_indifferent.empty:
        logger.info("Nenhum dado indiferente para processar")
        return df_defined
    
    logger.info(f"Iniciando integração de {len(df_indifferent)} registros indiferentes")
    
    df_indifferent = df_indifferent.sort_values(by='workingDays', ascending=True)
    spec_columns = ['displacement', 'engine', 'power', 'exchange', 'emission']
    
    alocados_carros_existentes = 0
    novos_carros_criados = 0
        
    for index, row in df_indifferent.iterrows():
        # Identificar colunas não "indiferente" para este registro
        colunas_nao_indiferentes = []
        for col in spec_columns:
            if row[col] != 'indiferente':
                colunas_nao_indiferentes.append(col)
        
        # Encontrar grupos compatíveis
        df_grupos_compativeis = df_defined.groupby(['location', 'phase'] + colunas_nao_indiferentes)
        
        index_melhor_grupo = -1
        index_melhor_carro = -1
        proporcao_atual = float('inf')
        
        for grupo_key, grupo_df in df_grupos_compativeis:
            phase = str(grupo_df.iloc[0]['phase'])
            capacidade_grupo = capacity_limits.get(phase, 200)
            
            for carro_val in grupo_df['carro'].unique():
                carro_data = grupo_df[grupo_df['carro'] == carro_val]
                soma_carro = carro_data['workingDays'].sum()
                
                # Verificar restrições de teste destrutivo
                if (row['destructive'] == 'S' and 
                    carro_data['destructive'].eq('S').sum() > 0):
                    continue
                
                # Verificar se cabe no carro e tem melhor proporção
                if (soma_carro / capacidade_grupo < proporcao_atual and 
                    soma_carro + row['workingDays'] <= capacidade_grupo):
                    proporcao_atual = soma_carro / capacidade_grupo
                    index_melhor_carro = carro_val
                    index_melhor_grupo = grupo_df['grupo'].iloc[0]
        
        # Alocar ao melhor carro encontrado ou criar novo
        if index_melhor_carro != -1:
            df_indifferent.loc[index, 'carro'] = index_melhor_carro
            df_indifferent.loc[index, 'grupo'] = index_melhor_grupo
            alocados_carros_existentes += 1
            logger.debug(f"Teste indiferente {row['test_id']} alocado ao carro existente {index_melhor_carro}")
        else:
            # Criar novo carro
            max_car = df_defined['carro'].max() if not df_defined.empty else 0
            max_group = df_defined['grupo'].max() if not df_defined.empty else 0
            df_indifferent.loc[index, 'carro'] = max_car + 1
            df_indifferent.loc[index, 'grupo'] = max_group + 1
            novos_carros_criados += 1
            logger.debug(f"Novo carro {max_car + 1} criado para teste indiferente {row['test_id']}")
        
        # Adicionar ao DataFrame principal
        df_defined = pd.concat([df_defined, df_indifferent.loc[[index]]], ignore_index=True)
    
    logger.info(f"Integração concluída: {alocados_carros_existentes} testes alocados a carros existentes, {novos_carros_criados} novos carros criados")
    return df_defined


def adicionar_coluna_min_carros(df, capacity_limits):
    """
    Adiciona coluna com número mínimo de carros necessários por grupo - baseado em adicionaColunaMinCarros
    
    Args:
        df (pd.DataFrame): DataFrame processado
        capacity_limits (dict): Limites de capacidade por fase
        
    Returns:
        pd.DataFrame: DataFrame com coluna minCarros
    """
    df['minCarros'] = 0
        
    for grupo in df['grupo'].unique():
        grupo_data = df[df['grupo'] == grupo]
        if grupo_data.empty:
            continue
            
        phase = str(grupo_data.iloc[0]['phase'])
        capacidade_grupo = capacity_limits.get(phase, 200)
        
        total_days = grupo_data['workingDays'].sum()
        min_cars = math.ceil(total_days / capacidade_grupo)
        
        df.loc[df['grupo'] == grupo, 'minCarros'] = min_cars
    
    return df


def executar_algoritmo_guloso_completo(df, capacity_limits):
    """
    Função principal que executa o algoritmo guloso completo - baseado na função greedy do algoritmo original
    
    Args:
        df (pd.DataFrame): DataFrame com dados limpos
        capacity_limits (dict): Limites de capacidade por fase
        
    Returns:
        pd.DataFrame: DataFrame com resultado otimizado
    """
    if df.empty:
        logger.warning("DataFrame vazio recebido pelo algoritmo guloso")
        return df
    
    logger.info("Iniciando execução do algoritmo guloso completo")
    logger.info(f"Total de testes para processar: {len(df)}")
        
    # 1. Separar dados definidos vs indiferente
    df_defined, df_indifferent = separar_definidos_indiferente(df)
    
    # 2. Aplicar algoritmo guloso aos dados definidos
    if not df_defined.empty:
        df_defined = aplicar_guloso_dados_definidos(df_defined, capacity_limits)
    
    # 3. Integrar dados indiferente
    if not df_indifferent.empty:
        if not df_defined.empty:
            df_result = concatenar_dados_indiferente(df_defined, df_indifferent, capacity_limits)
        else:
            # Se só temos dados indiferente, criar grupos simples
            logger.info("Apenas dados indiferentes encontrados, criando grupos simples")
            df_indifferent['grupo'] = df_indifferent.groupby(['phase', 'location']).ngroup() + 1
            df_result = aplicar_guloso_dados_definidos(df_indifferent, capacity_limits)
    else:
        df_result = df_defined
    
    # 4. Adicionar coluna de carros mínimos
    if not df_result.empty:
        df_result = adicionar_coluna_min_carros(df_result, capacity_limits)
        logger.info(f"Algoritmo guloso concluído com sucesso: {df_result['carro'].nunique()} carros únicos gerados")
        
        # Log de estatísticas finais
        total_tests = len(df_result)
        total_working_days = df_result['workingDays'].sum()
        avg_tests_per_car = total_tests / df_result['carro'].nunique() if df_result['carro'].nunique() > 0 else 0
        avg_days_per_car = total_working_days / df_result['carro'].nunique() if df_result['carro'].nunique() > 0 else 0
        
        logger.info(f"Estatísticas finais:")
        logger.info(f"  - Total de testes: {total_tests}")
        logger.info(f"  - Total de working days: {total_working_days}")
        logger.info(f"  - Média de testes por carro: {avg_tests_per_car:.2f}")
        logger.info(f"  - Média de dias por carro: {avg_days_per_car:.2f}")
        
    return df_result


def convert_api_data_to_dataframe(test_requests, constraints, project_location):
    """
    Converte dados da API para DataFrame compatível com o algoritmo guloso.
    """
    data = []
        
    for request in test_requests:
        # Extrair dados do teste real
        test_data = request.get('test', {})
        if not test_data:
            logger.warning(f"Request {request.get('id')} não possui dados de teste válidos")
            continue
            
        # Extrair campo destructive da request e converter de boolean para S/N
        request_destructive = request.get('destructive', False)
        destructive_sn = convert_boolean_to_sn(request_destructive)
        
        # Mapear especificações da API para formato do algoritmo
        displacement = map_api_specification_to_algorithm(
            request.get('displacement'), "displacement"
        )
        emission = map_api_specification_to_algorithm(
            request.get('emission'), "emission"
        )
        engine = map_api_specification_to_algorithm(
            request.get('engine'), "engine"
        )
        exchange = map_api_specification_to_algorithm(
            request.get('exchange'), "exchange"
        )
        power = map_api_specification_to_algorithm(
            request.get('power'), "power"
        )
        
        # Extrair classificação real da API (com fallback para TE-Pool)
        request_classification = request.get('classification', 'TE-Pool')
        if not request_classification or request_classification.strip() == '':
            request_classification = 'TE-Pool'
        
        # Mapear campos da API para o formato esperado pelo algoritmo
        row = {
            'test_id': test_data.get('id'),
            'test_name': test_data.get('name'),
            'request_id': request.get('id'),
            'description': request.get('description', ''),
            'phase': request.get('phase', 0),
            'workingDays': request.get('workingDays', 0),
            'displacement': displacement,
            'emission': emission,
            'engine': engine,
            'exchange': exchange,
            'power': power,
            'location': project_location,
            'destructive': destructive_sn,
            'classification': request_classification
        }
        
        data.append(row)
    
    df = pd.DataFrame(data)
    
    return df


def convert_greedy_result_to_cars(df_result, project_id, constraints):
    """
    Converte resultado do algoritmo guloso para formato de criação de carros.
    """
    logger.info("Iniciando conversão do resultado guloso para formato de carros")
    
    cars_to_create = []
    
    if df_result.empty:
        logger.warning("DataFrame de resultados vazio - nenhum carro será criado")
        return cars_to_create
        
    logger.info(f"Resultado do algoritmo: {len(df_result)} registros, {df_result['carro'].nunique()} carros únicos")
        
    # Extrair IDs dos componentes das constraints
    logger.info("Extraindo IDs de componentes das constraints")
    displacement_ids = extract_component_ids(constraints, 'displacements', [1, 2, 3])
    emission_ids = extract_component_ids(constraints, 'emissions', [1, 2, 3])
    engine_ids = extract_component_ids(constraints, 'engines', [1, 2, 3])
    exchange_ids = extract_component_ids(constraints, 'exchanges', [1, 2, 3])
    power_ids = extract_component_ids(constraints, 'powers', [1, 2, 3])
    
    logger.info(f"IDs disponíveis - Displacement: {displacement_ids}, Emission: {emission_ids}")
    logger.info(f"IDs disponíveis - Engine: {engine_ids}, Exchange: {exchange_ids}, Power: {power_ids}")
    
    # Agrupar por carro
    for car_id in sorted(df_result['carro'].unique()):
        car_data = df_result[df_result['carro'] == car_id]
        if car_data.empty:
            continue
        
        logger.info(f"Processando carro {car_id}")
        
        # Extrair IDs dos REQUESTS para este carro (removendo duplicatas)
        request_ids = sorted(list(set(car_data['request_id'].dropna().astype(int).tolist())))
        logger.info(f"Carro {car_id}: {len(request_ids)} requisições únicas - IDs: {request_ids}")
        
        # Também guardar os IDs dos testes para logging
        test_ids = sorted(list(set(car_data['test_id'].dropna().astype(int).tolist())))
        logger.info(f"Carro {car_id}: {len(test_ids)} testes únicos - IDs: {test_ids}")
        
        # Usar primeira linha do carro para extrair especificações
        first_row = car_data.iloc[0]
        
        # Mapear especificações ou usar defaults
        displacement_id = map_specification_to_id(first_row['displacement'], displacement_ids)
        emission_id = map_specification_to_id(first_row['emission'], emission_ids)
        engine_id = map_specification_to_id(first_row['engine'], engine_ids)
        exchange_id = map_specification_to_id(first_row['exchange'], exchange_ids)
        power_id = map_specification_to_id(first_row['power'], power_ids)
        
        logger.info(f"Carro {car_id} - Especificações mapeadas:")
        logger.info(f"  - Engine: {first_row['engine']} -> ID {engine_id}")
        logger.info(f"  - Displacement: {first_row['displacement']} -> ID {displacement_id}")
        logger.info(f"  - Power: {first_row['power']} -> ID {power_id}")
        logger.info(f"  - Exchange: {first_row['exchange']} -> ID {exchange_id}")
        logger.info(f"  - Emission: {first_row['emission']} -> ID {emission_id}")
        
        # Calcular total de dias de trabalho do carro
        total_working_days = int(car_data['workingDays'].sum())
        logger.info(f"Carro {car_id}: {total_working_days} dias de trabalho total")
        
        car_to_create = {
            "projectId": int(project_id),
            "phase": int(first_row['phase']),
            "classification": "TE-Pool",
            "engineId": engine_id,
            "displacementId": displacement_id,
            "powerId": power_id,
            "exchangeId": exchange_id,
            "emissionId": emission_id,
            "qtd": 1,
            "testIds": request_ids  # MUDANÇA: enviar request_ids em testIds
        }
        
        logger.info(f"Carro {car_id} criado com sucesso: {len(request_ids)} requests, {total_working_days} dias, fase {first_row['phase']}")
        
        cars_to_create.append(car_to_create)
    
    logger.info(f"Conversão concluída: {len(cars_to_create)} carros preparados para criação")
    return cars_to_create


def run_greedy_algorithm(project_id, classification_filter=None, request_ids=None):
    """
    Algoritmo guloso real para otimização de alocação de testes em carros.
    Implementação literal baseada no algoritmo_v1 mas adaptado para trabalhar com dados da API.
    """
    try:
        logger.info(f"===== INICIANDO ALGORITMO GULOSO =====")
        logger.info(f"Project ID: {project_id}")
        logger.info(f"Classification Filter: {classification_filter}")
        logger.info(f"Request IDs Filter: {request_ids}")
        
        if classification_filter is None:
            classification_filter = ["TE-Pool"]  # Default: TE-Pool
        
        # 1. Buscar dados do projeto
        logger.info("Etapa 1: Buscando dados do projeto")
        project_infos = get_project_infos(project_id)
        if not project_infos:
            raise ValueError("Não foi possível obter informações do projeto")
        logger.info("Informações do projeto obtidas com sucesso")

        constraints = get_project_constraints(project_id)
        if not constraints:
            raise ValueError("Não foi possível obter as restrições do projeto")
        logger.info("Restrições do projeto obtidas com sucesso")

        test_requests = get_project_requests(project_id)
        if not test_requests:
            raise ValueError("Não foram encontradas demandas de teste para este projeto")
        logger.info(f"Demandas de teste obtidas: {len(test_requests)} registros")

        # Filtrar requisições específicas se fornecidas
        if request_ids and len(request_ids) > 0:
            test_requests = [req for req in test_requests if req.get('id') in request_ids]
            logger.info(f"Filtrando para requisições específicas: {len(test_requests)} registros")
            if not test_requests:
                raise ValueError(f"Nenhuma das requisições com IDs {request_ids} foi encontrada")

        # 2. Extrair capacity_limits e location do projeto
        logger.info("Etapa 2: Extraindo configurações do projeto")
        capacity_limits = extract_capacity_limits_from_project(project_infos)
        project_location = extract_location_from_project(project_infos)
        logger.info(f"Capacidades por fase: {capacity_limits}")
        logger.info(f"Localização do projeto: {project_location}")

        # 3. Converter dados da API para DataFrame
        logger.info("Etapa 3: Convertendo dados da API para DataFrame")
        df = convert_api_data_to_dataframe(test_requests, constraints, project_location)
        
        if df.empty:
            raise ValueError("Nenhuma demanda de teste válida encontrada após conversão de dados")
        logger.info(f"DataFrame criado com {len(df)} registros")

        # 4. Aplicar limpeza (com filtro de classificação)
        logger.info("Etapa 4: Aplicando limpeza de dados")
        df = limpeza(df, classification_filter)
        
        if df.empty:
            raise ValueError(f"Nenhuma demanda de teste válida encontrada após filtrar classificações {classification_filter}")
        logger.info(f"Dados limpos: {len(df)} registros válidos")
                
        # 5. Executar algoritmo guloso completo (baseado na função greedy original)
        logger.info("Etapa 5: Executando algoritmo guloso completo")
        df_result = executar_algoritmo_guloso_completo(df, capacity_limits)
        
        if df_result.empty:
            raise ValueError("Falha na execução do algoritmo guloso - nenhum resultado gerado")
        logger.info("Algoritmo guloso executado com sucesso")

        # 6. Converter resultado para formato de criação de carros
        logger.info("Etapa 6: Convertendo resultado para formato de carros")
        cars_to_create = convert_greedy_result_to_cars(df_result, project_id, constraints)
        
        if not cars_to_create:
            raise ValueError("Nenhum carro foi gerado pelo algoritmo de otimização")
        logger.info(f"Carros preparados para criação: {len(cars_to_create)}")

        # 7. Criar carros através da API
        logger.info("Etapa 7: Criando carros através da API")

        # Adicionar informações de logging para uso interno
        cars_to_create_with_logging = []
        car_ids_processed = set()
        
        for car in cars_to_create:
            car_with_logging = car.copy()
            
            # Encontrar dados para este carro
            car_tests = []
            total_days = 0
            
            for car_id, group in df_result.groupby('carro'):
                if car_id not in car_ids_processed:
                    request_ids_in_car = set(group['request_id'].astype(int).tolist())
                    request_ids_in_current_car = set(car['testIds'])  # testIds agora contém request_ids
                    
                    if request_ids_in_car == request_ids_in_current_car:
                        car_ids_processed.add(car_id)
                        
                        # Calcular total de dias
                        total_days = int(group['workingDays'].sum())
                        
                        # Criar detalhes dos testes
                        for _, test_row in group.drop_duplicates(subset=['request_id']).iterrows():
                            car_tests.append({
                                "testId": int(test_row['test_id']),
                                "requestId": int(test_row['request_id']),
                                "workingDays": int(test_row['workingDays'])
                            })
                        
                        break
            
            car_with_logging["totalWorkingDays"] = total_days
            car_with_logging["testDetails"] = car_tests
            cars_to_create_with_logging.append(car_with_logging)
        
        logger.info("Etapa 8: Criando carros na API")
        created_cars = create_multiple_cars(cars_to_create)
        logger.info(f"Carros criados com sucesso: {len(created_cars) if created_cars else 0}")
        
        # Adicionar detalhes de testes aos carros criados para melhor visualização
        for created_car in created_cars:
            car_id = created_car.get('id')
            # Buscar detalhes correspondentes nos carros com logging
            for car_with_details in cars_to_create_with_logging:
                if set(car_with_details.get('testIds', [])) == set([req.get('id') for req in created_car.get('requests', [])]):
                    created_car['testDetails'] = car_with_details.get('testDetails', [])
                    created_car['totalWorkingDays'] = car_with_details.get('totalWorkingDays', 0)
                    break
                
        result = {
            "success": True,
            "project_id": project_id,
            "algorithm_type": "Guloso",
            "cars_quantity": len(cars_to_create),
            "created_cars": created_cars,
            "cars_with_details": cars_to_create_with_logging  # Incluir detalhes completos para debugging
        }
        
        logger.info(f"===== ALGORITMO GULOSO CONCLUÍDO COM SUCESSO =====")
        logger.info(f"Resultado final: {len(created_cars)} carros criados")
        
        return result
        
    except Exception as e:
        logger.error(f"===== ERRO NA EXECUÇÃO DO ALGORITMO GULOSO =====")
        logger.error(f"Erro: {e}")
        logger.error(f"Project ID: {project_id}")
        logger.error(f"Classification Filter: {classification_filter}")
        raise

def extract_component_ids(constraints, component_key, default_ids):
    """
    Extrai IDs de componentes das constraints
    """
    try:
        components = constraints.get(component_key, [])
        if components and isinstance(components, list):
            return [comp.get('id') for comp in components if comp.get('id')]
        return default_ids
    except:
        return default_ids


def map_specification_to_id(specification, available_ids):
    """
    Mapeia especificação para ID de componente
    """
    if specification == 'indiferente' or not specification:
        selected_id = random.choice(available_ids) if available_ids else 1
        logger.debug(f"Especificação indiferente mapeada para ID {selected_id}")
        return selected_id
    
    # Se a especificação é um número, tentar usá-la diretamente
    try:
        spec_id = int(specification)
        if spec_id in available_ids:
            logger.debug(f"Especificação {specification} mapeada diretamente para ID {spec_id}")
            return spec_id
    except:
        pass
    
    # Caso contrário, usar um ID aleatório
    selected_id = random.choice(available_ids) if available_ids else 1
    logger.debug(f"Especificação {specification} mapeada aleatoriamente para ID {selected_id}")
    return selected_id