import pandas as pd
import math

df = pd.read_csv('./dados/base_dadosV2.csv')

valor_max_serie = {}
valor_max_serie["Brazil"] = {"Protótipo": 200, "Pré-serie 1": 180, "Pré-serie 2": 140, "Pré-serie 3": 70}
valor_max_serie["Germany"] = {"Protótipo": 200, "Pré-serie 1": 150, "Pré-serie 2": 110, "Pré-serie 3": 40}

def limpeza(df):
    df = df[(df["Simulação virtual? [S/N]"] == "N") & (df["Simulação física? [S/N]"] == "N") & (df["Teste de bancada? [S/N]"] == "N")]
    # df = df[(df["Classificação"] == "TE-Pool") | (df["Classificação"] == "Exclusive")]
    df = df[(df["Classificação"] == "TE-Pool")]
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

    return df

def greedy(df, valor_max_serie):
    df, second_df = separaDFindf(df)
    df = greedyCar(df)
    df = concatenaDFs(df, second_df)
    df = adicionaColunaMinCarros(df)

    return df

df = greedy(df, valor_max_serie)
