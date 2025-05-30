import pandas as pd
import numpy as np
import heapq, time
from simplex import resolver_simplex

def limpeza(df):
    df = df[(df["Simulação virtual? [S/N]"] == "N") & (df["Simulação física? [S/N]"] == "N") & (df["Teste de bancada? [S/N]"] == "N")]
    df = df[(df["Classificação"] == "TE-Pool")]
    df = df[df["Car/Body"] == "Car"]
    df = df.drop(columns=["Simulação virtual? [S/N]", "Simulação física? [S/N]", "Teste de bancada? [S/N]", "Car/Body", "Classificação", "Área Solicitante", "Modelo"])
    df = df.drop(df[df["Fase"] == "z"].index)
    return df

def div_por_fase(df, fase):
    df_fase = df[df["Fase"] == fase]
    df_fase = df_fase.drop(columns=["Fase"])
    return df_fase

def separaDFindf(df):
    second_df = pd.DataFrame(columns=df.columns)
    rows_to_move = []
    collumnsvar = ["Cilindrada", "Modelo Motor", "Potência[kW]", "Câmbio", "Emissões"]

    for row in df.iterrows():
        for collumn in collumnsvar:
            if row[1][collumn] == "indiferente" and row[0] not in rows_to_move:
                rows_to_move.append(row[0])

    for row in rows_to_move:
        second_df = pd.concat([second_df, df.loc[[row]]])
        df = df.drop(row, axis=0)

    return df, second_df

def matriz_sinergias(df, df_indf):
    num_synergies = df["Sinergia"].max() + 1
    num_items = df.shape[0] + df_indf.shape[0]
    df_unido = pd.concat([df, df_indf], ignore_index=False)
    matriz = [[0 for _ in range(num_items)] for _ in range(num_synergies)]
    collumnsvar = ["Cilindrada", "Modelo Motor", "Potência[kW]", "Câmbio", "Emissões", "Local"]

    for j in range(df.shape[0]):
        synergy = df["Sinergia"].iloc[j]
        if 0 <= synergy < num_synergies:
            matriz[synergy][j] = 1

    for j in range(df.shape[0], num_items):
        j_indf = j - df.shape[0]
        for i in range(num_synergies):
            equal = True
            for column in collumnsvar:
                celula_val = df_indf[column].iloc[j_indf]
                rows_for_synergy = df[df["Sinergia"] == i]
                if rows_for_synergy.empty:
                    equal = False
                    break
                expected_val = rows_for_synergy[column].iloc[0]
                if celula_val != "indiferente" and celula_val != expected_val:
                    equal = False
                    break
            if equal:
                matriz[i][j] = 1
                
    return matriz, df_unido

def cria_capacidades(df, valor_max_serie):
    df["capacidade"] = 0
    for sinergia in df["Sinergia"].unique():
        df_sinergia = df[df["Sinergia"] == sinergia]
        if not df_sinergia.empty:
            val = valor_max_serie[df_sinergia["Local"].iloc[0]][df_sinergia["Fase"].iloc[0]]
            df.loc[df_sinergia.index, "capacidade"] = val

    return df

def criacao_conjuntos(matriz_sinergias, df_unido, capacidade_por_sin):
    dias = df_unido['Dias[úteis]'].astype(float).tolist()

    if not isinstance(capacidade_por_sin, (list, tuple)):
        capacidade_por_sin = [capacidade_por_sin[i] 
                              for i in range(len(matriz_sinergias))]

    conjuntos = {}

    for i, row in enumerate(matriz_sinergias):
        capacidade = capacidade_por_sin[i]

        elegiveis = [j for j, flag in enumerate(row) if flag]
        if not elegiveis:
            conjuntos[i] = []
            continue

        itens = sorted(elegiveis, key=lambda j: dias[j], reverse=True)

        bins = []                      
        for j in itens:
            dur = dias[j]
            if dur > capacidade:
                continue
            for b in bins:
                if sum(dias[x] for x in b) + dur <= capacidade:
                    b.append(j)
                    break
            else:
                bins.append([j])       

        usados = {j for bin in bins for j in bin}

        candidatos_novos = sorted([j for j in elegiveis if j not in usados],
                                  key=lambda j: dias[j])
        candidatos_todos = sorted(elegiveis, key=lambda j: dias[j])

        for b in bins:
            while True:
                resto = capacidade - sum(dias[x] for x in b)
                if resto == 0:
                    break

                candidato = next(
                    (j for j in candidatos_novos
                     if dias[j] <= resto and j not in b),
                    None
                )
                if candidato is None:
                    candidato = next(
                        (j for j in candidatos_todos
                         if dias[j] <= resto and j not in b),
                        None
                    )

                if candidato is None:
                    break

                b.append(candidato)

                if candidato in candidatos_novos:
                    candidatos_novos.remove(candidato)

        conjuntos[i] = bins

    return conjuntos

def montar_problema_simplex(conjuntos, num_testes):
    var_map, lista_bins, c = {}, [], []
    v = 0
    for i, bins in conjuntos.items():
        for k, bin_k in enumerate(bins):
            var_map[v] = (i, k)
            lista_bins.append(bin_k)
            c.append(1.0)
            v += 1
    num_vars = len(lista_bins)

    A = [[0.0]*num_vars for _ in range(num_testes)]
    for v, bin_k in enumerate(lista_bins):
        for j in bin_k: A[j][v] = 1.0
    b = [1.0]*num_testes
    return c, A, b, var_map

def _aplicar_fixacoes(c, A, b, fix0, fix1):
    A2, b2 = [row[:] for row in A], b[:]
    n = len(c)
    for var in fix0:
        linha = [0.0]*n; linha[var] = -1.0
        A2.append(linha); b2.append(0.0)
    for var in fix1:
        linha = [0.0]*n; linha[var] = 1.0
        A2.append(linha); b2.append(1.0)
    for var in fix1:
        linha = [0.0]*n; linha[var] = 1.0
        A2.append(linha); b2.append(1.0)
    return c, A2, b2

def branch_and_bound(conjuntos, df_unido, time_limit_sec=60, tol=1e-8):
    c, A, b, var_map = montar_problema_simplex(conjuntos, len(df_unido))
    res_root = resolver_simplex(c, A, b)
    if res_root['status'] != 'ótima':
        return {'status': 'inviável'}

    heap = []
    heapq.heappush(heap, (res_root['obj_val'], 0, [], []))
    best_val, best_x = np.inf, None
    node_id, t0 = 1, time.time()

    while heap and time.time() - t0 < time_limit_sec:
        bound, _, fix0, fix1 = heapq.heappop(heap)
        if bound >= best_val - tol: continue

        c_lp, A_lp, b_lp = _aplicar_fixacoes(c, A, b, fix0, fix1)
        res = resolver_simplex(c_lp, A_lp, b_lp)
        if res['status'] != 'ótima': continue
        val, x = res['obj_val'], res['x']
        if val >= best_val - tol: continue

        fracs = [i for i, xi in enumerate(x) if tol < xi < 1-tol]
        if not fracs:
            best_val, best_x = val, x
            continue

        var = fracs[0]
        heapq.heappush(heap, (val, node_id, fix0+[var], fix1)); node_id += 1
        heapq.heappush(heap, (val, node_id, fix0,     fix1+[var])); node_id += 1

    status = 'ótima' if best_x is not None else 'limite_tempo'
    return {'status': status, 'obj_val': best_val, 'x': best_x,
            'var_map': var_map}

def exportar_testes_com_conjunto(conjuntos_fase, resultados_bnb,
                                 df_unidos_fase, caminho_csv):
    """
    Gera CSV apenas para fases com solução ótima.
    """
    registros = []
    id_global = 1

    for fase, bnb in resultados_bnb.items():
        if bnb.get('status') != 'ótima':       
            continue

        conj_phase = conjuntos_fase[fase]
        df_u       = df_unidos_fase[fase]
        ativos     = [idx for idx, v in enumerate(bnb['x']) if v > 0.5]

        for idx in ativos:
            sin, k     = bnb['var_map'][idx]
            for j in conj_phase[sin][k]:
                linha = df_u.iloc[j].to_dict()
                linha.update({
                    'Fase':        fase,
                    'Sinergia':    sin,
                    'Conjunto':    k,
                    'Conjunto_ID': id_global
                })
                registros.append(linha)
            id_global += 1

    pd.DataFrame(registros).to_csv(caminho_csv, index=False)
    print(f"\nArquivo salvo em: {caminho_csv}")

def main():
    # ------------------------------------------------ parâmetros fixos
    valor_max_serie = {
        "Brazil":  {"Protótipo": 200, "Pré-serie 1": 180,
                    "Pré-serie 2": 140, "Pré-serie 3":  70},
        "Germany": {"Protótipo": 200, "Pré-serie 1": 150,
                    "Pré-serie 2": 110, "Pré-serie 3":  40}
    }
    fases = ["Pré-serie 1", "Pré-serie 2", "Pré-serie 3", "Protótipo"]

    # ------------------------------------------------ leitura + limpeza
    df = pd.read_csv("apps/algoritmo_v1/dados/base_dadosV2.csv")
    df = limpeza(df)
    df_sep, df_indf = separaDFindf(df)
    df_sep["Sinergia"] = df_sep.groupby(
        ["Fase","Local","Cilindrada","Modelo Motor","Potência[kW]","Câmbio","Emissões"]
    ).ngroup()
    df_sep = cria_capacidades(df_sep, valor_max_serie)

    # dicionários para usar depois na exportação
    resultados            = {}
    conjuntos_all         = {}
    dfunidos_all          = {}

    soma_total_conjuntos  = 0

    # ------------------------------------------------ loop por fase
    for fase in fases:
        df_phase      = div_por_fase(df_sep,   fase)
        df_indf_phase = div_por_fase(df_indf,  fase)

        matriz, df_unido = matriz_sinergias(df_phase, df_indf_phase)

        # lista de capacidades alinhada às sinergias (linhas da matriz)
        num_sin  = len(matriz)
        cap_list = [0.0] * num_sin
        for sin_id, cap in (df_phase
                            .groupby('Sinergia')['capacidade']
                            .first()
                            .items()):
            cap_list[int(sin_id)] = float(cap)

        conjuntos = criacao_conjuntos(matriz, df_unido, cap_list)

        # guarda para exportação
        conjuntos_all[fase] = conjuntos
        dfunidos_all[fase]  = df_unido

        # Branch-and-Bound
        bnb = branch_and_bound(conjuntos, df_unido, time_limit_sec=6000)
        resultados[fase] = bnb

        # ------------------------- impressão de resultados
        print(f"\n=== {fase} ===")
        print("Status:", bnb['status'])

        conjuntos_fase = 0
        if bnb['status'] == 'ótima':
            print("Ótimo (nº conjuntos):", bnb['obj_val'])
            # contar e listar os conjuntos escolhidos
            for idx, val in enumerate(bnb['x']):
                if val > 0.5:
                    sin,k = bnb['var_map'][idx]
                    print(f"  • Sinergia {sin}, Conjunto {k}")
                    conjuntos_fase += 1
        else:
            print("Problema inviável ou não resolvido no tempo-limite.")

        soma_total_conjuntos += conjuntos_fase
        print(f"Total de conjuntos na fase {fase}: {conjuntos_fase}")

    print(f"\nSoma total de conjuntos em todas as fases: {soma_total_conjuntos}")

    # ------------------------------------------------ exporta CSV final
    exportar_testes_com_conjunto(conjuntos_all,
                                 resultados,
                                 dfunidos_all,
                                 "apps/algoritmo_v1/dados/teste_por_conjunto.csv")

if __name__ == "__main__":
    main()