import pandas as pd
import math
import random

df = pd.read_csv('apps/algoritmo_v1/dados/base_dadosV2.csv')

valor_max_serie = {}
valor_max_serie["Brazil"] = {"Protótipo": 200, "Pré-serie 1": 180, "Pré-serie 2": 140, "Pré-serie 3": 70}
valor_max_serie["Germany"] = {"Protótipo": 200, "Pré-serie 1": 150, "Pré-serie 2": 110, "Pré-serie 3": 40}

def limpeza(df):
    df = df[(df["Simulação virtual? [S/N]"] == "N") & (df["Simulação física? [S/N]"] == "N") & (df["Teste de bancada? [S/N]"] == "N")]
    df = df[(df["Classificação"] == "TE-Pool") | (df["Classificação"] == "Exclusive")]
    # df = df[(df["Classificação"] == "TE-Pool")]
    df = df[df["Car/Body"] == "Car"]
    df = df.drop(columns=["Simulação virtual? [S/N]", "Simulação física? [S/N]", "Teste de bancada? [S/N]", "Car/Body", "Classificação", "Área Solicitante", "Modelo"])
    df = df.drop(df[df["Fase"] == "z"].index)

    return df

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

    df["grupo"] = df.groupby(["Fase", "Local", "Cilindrada", "Modelo Motor", "Potência[kW]", "Câmbio", "Emissões"]).ngroup() + 1
    df = df.sort_values(by="Dias[úteis]", ascending=True)

    return df, second_df

def greedyCar(df):
    """
    Função para aplicar o algoritmo guloso.
    """

    controle = 0
    for grupo in df["grupo"].unique():
        valortotal = 0
        controle += 1

        capacidade_grupo = valor_max_serie[df[df["grupo"] == grupo].iloc[0]["Local"]][df[df["grupo"] == grupo].iloc[0]["Fase"]]

        for index, row in df[df["grupo"] == grupo].iterrows():
            if row["Destrutivo[S/N]"] == "N":
                if valortotal + row["Dias[úteis]"] <= capacidade_grupo:
                    valortotal += row["Dias[úteis]"]
                    df.loc[index, "carro"] = controle
                else:
                    controle += 1
                    valortotal = row["Dias[úteis]"]
                    df.loc[index, "carro"] = controle
            else:
                if valortotal + row["Dias[úteis]"] <= capacidade_grupo and df[df["carro"] == controle]["Destrutivo[S/N]"].eq("S").sum() == 0:
                    valortotal += row["Dias[úteis]"]
                    df.loc[index, "carro"] = controle
                else:
                    controle += 1
                    valortotal = row["Dias[úteis]"]
                    df.loc[index, "carro"] = controle

    return df

def concatenaDFs(df, second_df):
    second_df.sort_values(by="Dias[úteis]", ascending=True, inplace=True)

    collumnsvar = ["Cilindrada", "Modelo Motor", "Potência[kW]", "Câmbio", "Emissões"]

    valor_max_serie = {}
    valor_max_serie["Brazil"] = {"Protótipo": 200, "Pré-serie 1": 180, "Pré-serie 2": 140, "Pré-serie 3": 70}
    valor_max_serie["Germany"] = {"Protótipo": 200, "Pré-serie 1": 150, "Pré-serie 2": 110, "Pré-serie 3": 40}

    for row in second_df.iterrows():
        colunas_nao_indiferentes = []
        for col in collumnsvar:
            if row[1][col] != "indiferente":
                colunas_nao_indiferentes.append(col)

        df_grupos_compativeis = df.groupby(["Local", "Fase"] + colunas_nao_indiferentes)

        index_melhor_grupo = -1
        index_melhor_carro = -1

        for grupo_key, grupo_df in df_grupos_compativeis:
            
            capacidade_grupo = valor_max_serie[grupo_df.iloc[0]["Local"]][grupo_df.iloc[0]["Fase"]]

            propocao_atual = float("inf")
            for carro_val in grupo_df["carro"].unique():
                soma_carro = grupo_df[grupo_df["carro"] == carro_val]["Dias[úteis]"].sum()

                if row[1]["Destrutivo[S/N]"] == "S" and grupo_df[grupo_df["carro"] == carro_val]["Destrutivo[S/N]"].eq("S").sum() > 0:
                    continue


                if soma_carro/capacidade_grupo < propocao_atual and soma_carro + row[1]["Dias[úteis]"] <= capacidade_grupo:
                    propocao_atual = soma_carro/capacidade_grupo
                    index_melhor_carro = carro_val
                    index_melhor_grupo = grupo_df["grupo"].iloc[0]
        
        if index_melhor_carro != -1:
            row[1]["carro"] = index_melhor_carro
            row[1]["grupo"] = index_melhor_grupo
            df = pd.concat([df, second_df.loc[[row[0]]]])
        else:
            row[1]["carro"] = df["carro"].max() + 1
            row[1]["grupo"] = df["grupo"].max() + 1
            df = pd.concat([df, second_df.loc[[row[0]]]])

    return df

def adicionaColunaMinCarros(df):
    df["minCarros"] = 0

    for grupo in df["grupo"].unique():
        grupo_df = df[df["grupo"] == grupo]
        if not grupo_df.empty:
            capacidade_grupo = valor_max_serie[grupo_df.iloc[0]["Local"]][grupo_df.iloc[0]["Fase"]]
            df.loc[df["grupo"] == grupo, "minCarros"] = math.ceil(grupo_df["Dias[úteis]"].sum() / capacidade_grupo)

    for grupo in df["grupo"].unique():
        grupo_df = df[df["grupo"] == grupo]
        if not grupo_df.empty and grupo_df.iloc[0]["minCarros"] != len(grupo_df["carro"].unique()):
          print(f"Grupo {grupo} tem {df[df['grupo'] == grupo]['carro'].nunique()} carros, mas poderia ter {df[df['grupo'] == grupo].iloc[0]['minCarros']} carros.")

    print(len(df["carro"].unique()), "carros foram alocados após o algoritmo guloso.")

    return df

def randomLocalSearch(df, maxIterations=1000):
    """
    Aplica busca local aleatória para otimizar a distribuição das tarefas entre carros em cada grupo.
    Para cada grupo, tenta realocar uma tarefa de um carro para outro, respeitando a capacidade máxima.
    """
    print("Iniciando busca local aleatória...")
    for grupo in df["grupo"].unique():
        grupo_df = df[df["grupo"] == grupo]
        iteration_count = 0

        while iteration_count < maxIterations:

            if grupo_df.empty or len(grupo_df) <= 1:
                break

            if grupo_df.iloc[0]["minCarros"] == grupo_df["carro"].nunique():
                break

            unique_carros = list(grupo_df["carro"].unique())
            carro1, carro2 = random.sample(unique_carros, 2)

            dias_c2 = grupo_df[grupo_df["carro"] == carro2]["Dias[úteis]"].sum()

            indices_carro1 = grupo_df[grupo_df["carro"] == carro1].index
            random_idx = random.choice(list(indices_carro1))
            dias_carro1 = float(grupo_df.loc[random_idx, "Dias[úteis]"])

            capacidade = valor_max_serie[grupo_df.iloc[0]["Local"]][grupo_df.iloc[0]["Fase"]]

            if dias_carro1 + dias_c2 <= capacidade:
                df.loc[random_idx, "carro"] = carro2

            iteration_count += 1
            grupo_df = df[df["grupo"] == grupo]
    
    for grupo in df["grupo"].unique():
            grupo_df = df[df["grupo"] == grupo]
            if not grupo_df.empty and grupo_df.iloc[0]["minCarros"] != len(grupo_df["carro"].unique()):
                print(f"Grupo {grupo} tem {df[df['grupo'] == grupo]['carro'].nunique()} carros, mas poderia ter {df[df['grupo'] == grupo].iloc[0]['minCarros']} carros.")

    print("Busca local aleatória concluída.")
    print(len(df["carro"].unique()), "carros foram alocados após a busca local aleatória.")

    return df

def greedy(df):
    df = limpeza(df)
    df, second_df = separaDFindf(df)
    df = greedyCar(df)
    df = concatenaDFs(df, second_df)
    df = adicionaColunaMinCarros(df)
    df = randomLocalSearch(df)

    return df

df = greedy(df)
