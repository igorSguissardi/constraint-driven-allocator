import pandas as pd
import sys

# --- 1. Definição dos Prazos Máximos (Espelha o algoritmo principal) ---
PRAZOS_MAXIMOS = {
    'Brazil': {
        'Protótipo': 200,
        'Pré-serie 1': 180,
        'Pré-serie 2': 140,
        'Pré-serie 3': 70
    },
    'Germany': {
        'Protótipo': 200,
        'Pré-serie 1': 150,
        'Pré-serie 2': 110,
        'Pré-serie 3': 40
    },
    'Argentina': {
        'Protótipo': 200,
        'Pré-serie 1': 180,
        'Pré-serie 2': 140,
        'Pré-serie 3': 70
    }
}

csv_directory = 'apps/algoritmo_v2/dados/validacaoAlgoritmo-base_dadosV3.csv'
def validate_combo_rules(csv_directory: str):
    """
    Valida o arquivo CSV de saída do algoritmo de alocação de combos
    contra as regras de negócio, incluindo o tratamento do 'indiferente' como curinga.
    """
    try:
        df = pd.read_csv(csv_directory)
    except FileNotFoundError:
        print(f"Erro: Arquivo '{csv_directory}' não encontrado. Por favor, verifique o caminho.")
        sys.exit(1) # Sai do script se o arquivo não for encontrado
    except Exception as e:
        print(f"Erro ao carregar o arquivo CSV: {e}")
        sys.exit(1)

    print(f"Iniciando validação do arquivo: {csv_directory}")
    print(f"Total de linhas no CSV: {len(df)}")

    # --- Pré-processamento e padronização de colunas ---
    df['Dias[úteis]'] = pd.to_numeric(df['Dias [úteis]'], errors='coerce').fillna(0).astype(int)
    #Comentei pois acho que não faz sentido pra mim, ja que teoricamente eu ja fiz essa validação anteriormente
    # Ambas as linhas abaixo ja foram tratadas na rodagem do algoritmo em si
    # talvez voltar nesse ponto posteriormente 
    df['Destrutivo?[S/N]'] = df['Destrutivo? [S/N]'].fillna('N').str.upper()
    #df['Classificação'] = df['Classificação'].fillna('Other_Class').astype(str)

    # Colunas de simulação/bancada para verificação de exclusão
    # simul_bancada_cols = ['Simulação virtual? [S/N]', 'Simulação física? [S/N]', 'Teste de bancada? [S/N]']
    
    # Colunas para verificar homogeneidade de atributos (use nomes, não índices para robustez)
    # Estes são os atributos que podem ter 'indiferente' como curinga
    attributes_for_homogeneity_with_wildcard = [
        'Modelo', 'Fase', 'Local', 'Car/Body', 'Cilindrada', 'Modelo Motor',
        'Potência[kW]', 'Câmbio', 'Emissões'
    ]

    # Garante que as colunas de simulação existem e preenche NaN com 'N'
    """    for col in simul_bancada_cols:
            if col not in df.columns:
                print(f"Aviso: Coluna '{col}' não encontrada no CSV. Assumindo 'N' para esta validação.")
                df[col] = 'N' # Adiciona a coluna com 'N' para não falhar a validação
            else:
                df[col] = df[col].fillna('N').str.upper()
    """
    # --- Regra 1: Testes de Simulação/Bancada não devem estar no CSV de saída ---
    """    mask_simul_in_output = df[simul_bancada_cols].eq('S').any(axis=1)
        if mask_simul_in_output.any():
            simul_test_ids = df[mask_simul_in_output].index.tolist()
            raise ValueError(f"ERRO DE REGRA 1: Testes de simulação/bancada encontrados no CSV de saída. "
                            f"Estes testes deveriam ter sido filtrados. IDs dos testes: {simul_test_ids}")
        print("Regra 1 (Filtragem inicial de simulações) verificada: OK")
    """
    # Agrupando por 'ID do Combo' para validar cada combo
    # Acredito que essa coluna se refere ao ID no geral
    id_combo_col = 'carro'
    if id_combo_col not in df.columns:
        raise ValueError(f"Erro: Coluna '{id_combo_col}' não encontrada no CSV. Verifique o nome da coluna do ID do Combo.")

    unique_combo_ids = df[id_combo_col].unique()

    total_errors = 0

    for combo_id in unique_combo_ids:
        combo_df = df[df[id_combo_col] == combo_id].copy() # Usar .copy() para evitar SettingWithCopyWarning
        
        # Pega a fase e local do combo (todos os testes no combo devem ter o mesmo)
        combo_fase = combo_df['Fase'].iloc[0]
        combo_local = combo_df['Local'].iloc[0]
        
        # --- Regra 5: Homogeneidade de Atributos Específicos (COM TRATAMENTO DE 'INDIFFERENTE') ---
        for attr in attributes_for_homogeneity_with_wildcard:
            if attr not in combo_df.columns:
                print(f"Aviso: Coluna de atributo '{attr}' não encontrada para o Combo ID {combo_id}. Pulando verificação de homogeneidade para este atributo.")
                continue

            # Converte os valores para string e minúsculas para padronização
            # Isso é crucial se 'indiferente' pode vir de NaN ou strings diferentes
            attr_vals_normalized = combo_df[attr].astype(str).str.lower().tolist()
            
            # Filtra os valores que NÃO são 'indiferente' (os valores específicos)
            specific_vals = [val for val in attr_vals_normalized if val != 'indiferente']
            
            # Verifica a homogeneidade dos valores específicos
            if len(set(specific_vals)) > 1:
                total_errors += 1
                print(f"ERRO DE REGRA 5 (Homogeneidade - ATRIBUTO): Combo ID {combo_id} tem valores inconsistentes para '{attr}'. "
                      f"Valores específicos encontrados: {list(set(specific_vals))}. (Valores originais: {list(set(attr_vals_normalized))})")
            # Se não há valores específicos (todos são 'indiferente'), então é homogêneo por definição
            # Se há apenas um valor específico e o resto é 'indiferente', também é homogêneo
            # Essa lógica agora reflete o comportamento de curinga.

        # --- Regra 3: Limite de Testes Destrutivos ---
        num_destrutivos = (combo_df['Destrutivo?[S/N]'] == 'S').sum()
        if num_destrutivos > 1:
            total_errors += 1
            print(f"ERRO DE REGRA 3 (Destrutivos): Combo ID {combo_id} contém {num_destrutivos} testes destrutivos. Máximo permitido é 1.")

        # --- Regra 4: Limite de Dias (Duração do Combo) ---
        total_dias_combo = combo_df['Dias[úteis]'].sum()
        max_dias_permitidos = PRAZOS_MAXIMOS.get(combo_local, {}).get(combo_fase, 0)

        if max_dias_permitidos == 0:
            if total_dias_combo > 0:
                print(f"AVISO: Combo ID {combo_id} tem Fase '{combo_fase}' e Local '{combo_local}' "
                      f"sem prazo máximo definido (ou 0 dias). Dias ocupados: {total_dias_combo}.")
        elif total_dias_combo > max_dias_permitidos:
            total_errors += 1
            print(f"ERRO DE REGRA 4 (Duração): Combo ID {combo_id} ({combo_fase}/{combo_local}) excede o prazo. "
                  f"Ocupado: {total_dias_combo} dias, Permitido: {max_dias_permitidos} dias.")

        # --- Regra 2 & 6: Exclusividade de Durability e Homogeneidade de Classificação ---
        """        classifications_in_combo = combo_df['Classificação'].unique().tolist()
                
                has_durability = 'Durability' in classifications_in_combo
                has_other_class = 'Other_Class' in classifications_in_combo
                has_te_pool_or_exclusive = any(c in ['TE-Pool', 'Exclusive'] for c in classifications_in_combo)

                if has_durability:
                    if len(classifications_in_combo) > 1 or len(combo_df) > 1:
                        total_errors += 1
                        print(f"ERRO DE REGRA 2 (Durability): Combo ID {combo_id} contém 'Durability' "
                                f"mas tem outros testes ou classificações: {classifications_in_combo}, Testes: {len(combo_df)}.")
                else: # Combos que não são Durability
                    if has_other_class and (has_te_pool_or_exclusive or len(classifications_in_combo) > 1):
                        total_errors += 1
                        print(f"ERRO DE REGRA 6 (Classificação): Combo ID {combo_id} com 'Other_Class' misturado com outras classificações: {classifications_in_combo}.")
                    elif (has_te_pool_or_exclusive and has_other_class): # Como segurança, embora a condição acima já deva pegar
                            total_errors += 1
                            print(f"ERRO DE REGRA 6 (Classificação): Combo ID {combo_id} contém 'TE-Pool'/'Exclusive' misturado com 'Other_Class': {classifications_in_combo}.")
                    elif (has_te_pool_or_exclusive) and not all(c in ['TE-Pool', 'Exclusive'] for c in classifications_in_combo):
                        total_errors += 1
                        print(f"ERRO DE REGRA 6 (Classificação): Combo ID {combo_id} deveria conter apenas 'TE-Pool' ou 'Exclusive' (ou ambos), mas contem: {classifications_in_combo}.")
        """
    if total_errors == 0:
        print("\nTodos os combos verificados com sucesso! Nenhuma violação de regras encontrada.")
        return True
    else:
        print(f"\nValidação concluída com {total_errors} erro(s).")
        return False


if __name__ == '__main__':

    validation_successful = validate_combo_rules(csv_directory)

    if validation_successful:
        print("\nResultado da validação: SUCESSO!")
    else:
        print("\nResultado da validação: FALHA! Verifique os erros acima.")