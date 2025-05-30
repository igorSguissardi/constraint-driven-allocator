import numpy as np

def preparar_dados(c, A, b):
    """
    Prepara os dados iniciais do problema de otimização linear.
    
    Args:
        c (list/array): Coeficientes da função objetivo a ser minimizada
        A (list/array): Matriz de coeficientes das restrições (formato: A * x >= b)
        b (list/array): Vetor do lado direito das restrições
    
    Returns:
        tuple: (c_processado, A_expandida, b_expandido, num_vars, num_restricoes_orig, num_restricoes_total)
    """
    # Converte entradas para arrays numpy com tipo float
    c = np.array(c, dtype=float)  # vetor_custos: coeficientes da função objetivo
    A = np.array(A, dtype=float)  # matriz_restricoes: coeficientes das restrições
    b = np.array(b, dtype=float)  # vetor_rhs: lado direito das restrições
    
    num_vars = len(c)             # numero_variaveis: quantidade de variáveis de decisão
    num_restricoes = len(b)       # numero_restricoes_originais: quantidade de restrições originais

    # Valida se as dimensões da matriz A são consistentes
    if A.shape != (num_restricoes, num_vars):
        raise ValueError(f"Entrada inválida! Formato do A: {A.shape}; Número de restrições: {num_restricoes}; Número de variáveis: {num_vars}")

    # Adiciona restrições de limite superior (x <= 1) para cada variável
    # Transforma x_i <= 1 em -x_i >= -1
    A_com_limites = np.vstack([A, -np.eye(num_vars)])       # matriz_expandida: inclui restrições de limite
    b_com_limites = np.concatenate([b, -np.ones(num_vars)]) # vetor_expandido: inclui limites superiores
    num_restricoes_total = num_restricoes + num_vars        # total_restricoes: originais + limites

    return c, A_com_limites, b_com_limites, num_vars, num_restricoes, num_restricoes_total

def construir_tableau_inicial(c, A, b, num_vars, num_restricoes_total):
    """
    Constrói o tableau inicial do método Simplex em formato padrão.
    
    Args:
        c (array): Coeficientes da função objetivo
        A (array): Matriz expandida de restrições
        b (array): Vetor expandido do lado direito
        num_vars (int): Número de variáveis originais
        num_restricoes_total (int): Número total de restrições (originais + limites)
    
    Returns:
        array: Tableau inicial do Simplex
    """
    num_total = num_vars + num_restricoes_total  # total_colunas: variáveis + folgas
    
    # Cria tableau zerado: (restrições + 1) x (variáveis + folgas + 1)
    # Primeira linha: função objetivo, demais linhas: restrições
    tableau = np.zeros((num_restricoes_total + 1, num_total + 1))
    
    # Primeira linha: coeficientes da função objetivo (minimização)
    tableau[0, 1:num_vars+1] = c  # linha_objetivo: z - c₁x₁ - c₂x₂ - ... = 0

    # Preenche as linhas das restrições
    for i in range(num_restricoes_total):
        tableau[i+1, 0] = b[i]                    # coluna_rhs: lado direito
        tableau[i+1, 1:num_vars+1] = A[i]        # colunas_variaveis: coeficientes das variáveis

    # Transforma restrições Ax >= b em -Ax + s = -b (forma padrão)
    # Adiciona variáveis de folga para cada restrição
    for i in range(num_restricoes_total):
        tableau[i+1, 0] *= -1                    # inverte_sinal_rhs: -b
        tableau[i+1, 1:num_vars+1] *= -1         # inverte_coeficientes: -A
        tableau[i+1, num_vars+i+1] = 1           # variavel_folga: coeficiente 1

    return tableau

def fase1_simplex(tableau, num_vars, num_restricoes_total, num_total, tolerancia):
    """
    Executa a Fase 1 do método Simplex para encontrar uma solução básica viável inicial.
    
    Args:
        tableau (array): Tableau inicial
        num_vars (int): Número de variáveis originais
        num_restricoes_total (int): Número total de restrições
        num_total (int): Número total de colunas (variáveis + folgas)
        tolerancia (float): Tolerância numérica para comparações
    
    Returns:
        dict: Resultado da Fase 1 com status, tableau atualizado, variáveis básicas e iterações
    """
    num_artificiais = num_restricoes_total  # vars_artificiais: uma para cada restrição
    
    # Cria tableau expandido incluindo variáveis artificiais
    # Tamanho: (restrições + 1) x (total + artificiais + 1)
    tableau_fase1 = np.zeros((num_restricoes_total + 1, num_total + num_artificiais + 1))
    tableau_fase1[:, :num_total+1] = tableau  # copia_tableau_original
    
    # Adiciona variáveis artificiais (coeficiente 1 na diagonal)
    for i in range(num_restricoes_total):
        tableau_fase1[i+1, num_total+i+1] = 1  # matriz_identidade_artificial
    
    # Configura função objetivo da Fase 1: minimizar soma das variáveis artificiais
    tableau_fase1[0, :] = 0                           # zera_linha_objetivo
    tableau_fase1[0, num_total+1:] = 1                # coef_vars_artificiais = 1
    
    # Elimina variáveis artificiais da função objetivo (operações de linha)
    for i in range(num_restricoes_total):
        tableau_fase1[0, :] -= tableau_fase1[i+1, :]  # eliminacao_gaussiana
    
    # Inicializa variáveis básicas como as artificiais
    vars_basicas = list(range(num_total, num_total + num_artificiais))  # base_inicial
    iteracoes_fase1 = 0  # contador_iteracoes
    
    # Loop principal do Simplex - Fase 1
    while True:
        # Teste de otimalidade: todos os custos reduzidos >= 0
        if np.all(tableau_fase1[0, 1:] >= -tolerancia):
            break  # solucao_otima_fase1
        
        # Escolha da variável que entra na base (regra de Dantzig)
        coluna_pivo = np.argmin(tableau_fase1[0, 1:]) + 1  # variavel_entrante
        
        # Teste de solução ilimitada
        if np.all(tableau_fase1[1:, coluna_pivo] <= tolerancia):
            return {'status': 'inviável', 'iterations': iteracoes_fase1}
        
        # Teste da razão mínima para escolher variável que sai da base
        razoes = []  # lista_razoes_minimas
        for i in range(1, num_restricoes_total + 1):
            if tableau_fase1[i, coluna_pivo] > tolerancia:  # denominador_positivo
                razao = tableau_fase1[i, 0] / tableau_fase1[i, coluna_pivo]  # razao_b_sobre_a
                razoes.append((razao, i))
        
        if not razoes:  # sem_razoes_validas
            return {'status': 'inviável', 'iterations': iteracoes_fase1}
        
        # Escolhe a linha com menor razão (regra de Bland para desempate)
        linha_pivo = min(razoes)[1]  # variavel_sainte
        vars_basicas[linha_pivo - 1] = coluna_pivo - 1  # atualiza_base
        
        # Operação de pivoteamento
        elemento_pivo = tableau_fase1[linha_pivo, coluna_pivo]  # valor_pivo
        tableau_fase1[linha_pivo] /= elemento_pivo  # normaliza_linha_pivo
        
        # Elimina coluna do pivô nas outras linhas
        for i in range(num_restricoes_total + 1):
            if i != linha_pivo:
                fator = tableau_fase1[i, coluna_pivo]  # multiplicador_eliminacao
                tableau_fase1[i] -= fator * tableau_fase1[linha_pivo]  # operacao_linha
        
        iteracoes_fase1 += 1
    
    # Verifica se a Fase 1 encontrou solução viável
    if abs(tableau_fase1[0, 0]) > tolerancia:  # valor_objetivo_fase1_nao_zero
        return {'status': 'inviável', 'iterations': iteracoes_fase1}
    
    # Verifica se alguma variável artificial permanece na base com valor não-zero
    for i in range(num_restricoes_total):
        if vars_basicas[i] >= num_total and abs(tableau_fase1[i+1, 0]) > tolerancia:
            return {'status': 'inviável', 'iterations': iteracoes_fase1}
    
    return {
        'tableau': tableau_fase1,      # tableau_pos_fase1
        'basic_vars': vars_basicas,    # variaveis_basicas_atuais
        'iterations': iteracoes_fase1, # numero_iteracoes_fase1
        'status': None                 # sem_erro_fase1
    }

def fase2_simplex(tableau_fase1, vars_basicas, num_vars, num_restricoes_total, num_total, c, tolerancia, iteracoes_fase1):
    """
    Executa a Fase 2 do método Simplex para otimizar a função objetivo original.
    
    Args:
        tableau_fase1 (array): Tableau resultante da Fase 1
        vars_basicas (list): Lista das variáveis básicas atuais
        num_vars (int): Número de variáveis originais
        num_restricoes_total (int): Número total de restrições
        num_total (int): Número total de colunas originais
        c (array): Coeficientes da função objetivo original
        tolerancia (float): Tolerância numérica
        iteracoes_fase1 (int): Número de iterações da Fase 1
    
    Returns:
        dict: Resultado da Fase 2 com status, tableau final, variáveis básicas e iterações totais
    """
    # Remove colunas das variáveis artificiais e restaura função objetivo original
    tableau_fase2 = tableau_fase1[:, :num_total+1].copy()  # tableau_sem_artificiais
    tableau_fase2[0, :] = 0                                # zera_linha_objetivo
    tableau_fase2[0, 1:num_vars+1] = c                     # restaura_custos_originais
    
    # Ajusta função objetivo para variáveis básicas (elimina custos reduzidos das básicas)
    for i in range(num_restricoes_total):
        if vars_basicas[i] < num_total:  # variavel_basica_original
            coluna = vars_basicas[i] + 1  # indice_coluna_ajustado
            if abs(tableau_fase2[0, coluna]) > tolerancia:  # custo_reduzido_nao_zero
                fator = tableau_fase2[0, coluna]  # fator_eliminacao
                tableau_fase2[0, :] -= fator * tableau_fase2[i+1, :]  # eliminacao_custo_reduzido
    
    iteracoes_fase2 = 0  # contador_iteracoes_fase2
    
    # Loop principal do Simplex - Fase 2
    while True:
        # Teste de otimalidade: todos os custos reduzidos >= 0
        if np.all(tableau_fase2[0, 1:] >= -tolerancia):
            break  # solucao_otima_encontrada
        
        # Escolha da variável que entra na base (menor custo reduzido)
        coluna_pivo = np.argmin(tableau_fase2[0, 1:]) + 1  # variavel_entrante
        
        # Teste de solução ilimitada
        if np.all(tableau_fase2[1:, coluna_pivo] <= tolerancia):
            return {
                'status': 'ilimitada',
                'obj_val': float('-inf'),          # valor_objetivo_infinito
                'iterations': iteracoes_fase1 + iteracoes_fase2
            }
        
        # Teste da razão mínima
        razoes = []  # lista_razoes_fase2
        for i in range(1, num_restricoes_total + 1):
            if tableau_fase2[i, coluna_pivo] > tolerancia:  # coeficiente_positivo
                razao = tableau_fase2[i, 0] / tableau_fase2[i, coluna_pivo]  # calculo_razao
                razoes.append((razao, i))
        
        if not razoes:  # problema_ilimitado
            return {
                'status': 'ilimitada',
                'obj_val': float('-inf'),
                'iterations': iteracoes_fase1 + iteracoes_fase2
            }
        
        # Escolhe linha com menor razão
        linha_pivo = min(razoes)[1]  # linha_sainte
        vars_basicas[linha_pivo - 1] = coluna_pivo - 1  # atualiza_variaveis_basicas
        
        # Operação de pivoteamento
        elemento_pivo = tableau_fase2[linha_pivo, coluna_pivo]  # valor_pivo_fase2
        tableau_fase2[linha_pivo] /= elemento_pivo  # normaliza_linha_pivo_fase2
        
        # Elimina coluna do pivô
        for i in range(num_restricoes_total + 1):
            if i != linha_pivo:
                fator = tableau_fase2[i, coluna_pivo]  # multiplicador_fase2
                tableau_fase2[i] -= fator * tableau_fase2[linha_pivo]  # eliminacao_fase2
        
        iteracoes_fase2 += 1
    
    return {
        'tableau': tableau_fase2,                           # tableau_final
        'basic_vars': vars_basicas,                         # base_final
        'iterations': iteracoes_fase1 + iteracoes_fase2,    # total_iteracoes
        'status': None,                                     # sem_erro_fase2
        'obj_val': None                                     # valor_sera_calculado_depois
    }

def extrair_solucao(tableau, vars_basicas, num_vars, num_restricoes_total, num_restricoes, A, b, c, tolerancia):
    """
    Extrai e verifica a solução final do problema de otimização.
    
    Args:
        tableau (array): Tableau final após as duas fases
        vars_basicas (list): Lista das variáveis básicas finais
        num_vars (int): Número de variáveis originais
        num_restricoes_total (int): Número total de restrições
        num_restricoes (int): Número de restrições originais
        A (array): Matriz original de restrições
        b (array): Vetor original do lado direito
        c (array): Coeficientes da função objetivo
        tolerancia (float): Tolerância para verificação de viabilidade
    
    Returns:
        dict: Status da solução, vetor solução e valor da função objetivo
    """
    # Inicializa vetor solução com zeros
    x = np.zeros(num_vars)  # vetor_solucao
    
    # Extrai valores das variáveis básicas
    for i in range(num_restricoes_total):
        variavel = vars_basicas[i]  # indice_variavel_basica
        if variavel < num_vars:  # variavel_original (não é de folga)
            x[variavel] = tableau[i+1, 0]  # valor_variavel_basica
    
    # Força variáveis a estarem no intervalo [0, 1] (restrições de caixa)
    x = np.clip(x, 0, 1)  # aplicar_limites_caixa
    
    # Calcula valor da função objetivo
    valor_objetivo = np.dot(c, x)  # produto_escalar_custos_solucao
    
    # Verifica viabilidade da solução nas restrições originais
    solucao_viavel = True  # flag_viabilidade
    for i in range(num_restricoes):
        produto_restricao = np.dot(A[i], x)  # lado_esquerdo_restricao
        if produto_restricao < b[i] - tolerancia:  # violacao_restricao
            solucao_viavel = False
            break
    
    if solucao_viavel:
        return {
            'status': 'ótima',
            'x': x,                    # solucao_otima
            'obj_val': valor_objetivo  # valor_otimo
        }
    else:
        return {
            'status': 'erro: solução não satisfaz restrições',
            'x': None,
            'obj_val': None
        }

def resolver_simplex(c, A, b, tolerancia=1e-10):
    """
    Resolve um problema de otimização linear usando o método Simplex de duas fases.
    
    Resolve o problema:
        min c^T * x
        sujeito a: A * x >= b
                   0 <= x <= 1
    
    Args:
        c (list/array): Coeficientes da função objetivo (minimização)
        A (list/array): Matriz de coeficientes das restrições
        b (list/array): Lado direito das restrições
        tolerancia (float): Tolerância numérica para comparações (padrão: 1e-10)
    
    Returns:
        dict: Dicionário contendo:
            - 'status': Status da solução ('ótima', 'inviável', 'ilimitada', 'erro')
            - 'x': Vetor solução ótima (ou None se não encontrada)
            - 'obj_val': Valor ótimo da função objetivo (ou None se não aplicável)
            - 'num_iter': Número total de iterações do algoritmo
    """
    # Etapa 1: Preparação inicial dos dados
    c_proc, A_exp, b_exp, num_vars, num_rest_orig, num_rest_total = preparar_dados(c, A, b)
    
    # Etapa 2: Construção do tableau inicial
    tableau_inicial = construir_tableau_inicial(c_proc, A_exp, b_exp, num_vars, num_rest_total)
    num_colunas_total = num_vars + num_rest_total
    
    # Etapa 3: Fase 1 - Encontrar solução básica viável inicial
    resultado_fase1 = fase1_simplex(tableau_inicial, num_vars, num_rest_total, num_colunas_total, tolerancia)
    if resultado_fase1['status'] is not None:  # problema_inviavel_fase1
        return {
            'status': resultado_fase1['status'],
            'x': None,
            'obj_val': None,
            'num_iter': resultado_fase1['iterations']
        }
    
    # Etapa 4: Fase 2 - Otimização da função objetivo original
    resultado_fase2 = fase2_simplex(
        resultado_fase1['tableau'],      # tableau_pos_fase1
        resultado_fase1['basic_vars'],   # base_pos_fase1
        num_vars,
        num_rest_total,
        num_colunas_total,
        c_proc,                          # custos_originais
        tolerancia,
        resultado_fase1['iterations']
    )
    if resultado_fase2['status'] is not None:  # problema_ilimitado_fase2
        return {
            'status': resultado_fase2['status'],
            'x': None,
            'obj_val': resultado_fase2['obj_val'],
            'num_iter': resultado_fase2['iterations']
        }
    
    # Etapa 5: Extração e verificação da solução final
    solucao_final = extrair_solucao(
        resultado_fase2['tableau'],      # tableau_otimo
        resultado_fase2['basic_vars'],   # base_otima
        num_vars,
        num_rest_total,
        num_rest_orig,
        A_exp,                           # matriz_expandida
        b_exp,                           # vetor_expandido
        c_proc,                          # custos_processados
        tolerancia
    )
    
    return {
        'status': solucao_final['status'],
        'x': solucao_final['x'],
        'obj_val': solucao_final['obj_val'],
        'num_iter': resultado_fase2['iterations']
    }



# Caso queira testar o codigo é só descomentar essa parte aqui tem um exemplo de entrada e a saida
"""
def main():

    # Definição da função objetivo (minimização)
    coeficientes_objetivo = [1] * 15  # min z = x1 + x2 + ... + x15
    
    # Definição das restrições no formato A * x >= b
    matriz_restricoes = [
        [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],   # x1 + x2 >= 1
        [1, 0, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0],   # x1 + x3 + x4 + x7 + x8 >= 1
        [0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0],   # x6 + x9 + x10 + x11 >= 1
        [0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],   # x4 + x5 + x9 >= 1
        [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1],   # x5 + x6 + x7 + x14 + x15 >= 1
        [0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 0],   # x2 + x3 + x11 + x12 + x14 >= 1
        [0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0],   # x2 + x5 + x8 + x10 + x13 + x14 >= 1
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1],   # x12 + x13 + x15 >= 1
    ]
    
    # Lado direito das restrições (todas >= 1)
    vetor_lado_direito = [1] * 8
    
    # Resolve o problema usando o método Simplex
    resultado = resolver_simplex(coeficientes_objetivo, matriz_restricoes, vetor_lado_direito)
    
    # Exibe os resultados
    print("Status da solução:", resultado['status'])
    print("Solução ótima (relaxação linear):", resultado['x'])
    print("Valor ótimo da função objetivo:", resultado['obj_val'])
    print("Número total de iterações:", resultado['num_iter'])

if __name__ == "__main__":
    main()
"""