"""
@module algoritmo_v2
@description
Algoritmo de otimização para alocação de testes automotivos em veículos (carros) baseado em restrições de capacidade, fases e características técnicas.
O fluxo principal inclui:
- Limpeza e filtragem dos dados de entrada
- Agrupamento por critérios técnicos
- Alocação gulosa de tarefas em veículos
- Inserção de tarefas "indiferentes" de forma compatível
- Cálculo do número mínimo de veículos por grupo
- Busca local aleatória para otimização fina da alocação

@functions
- limpeza: Remove entradas indesejadas e prepara o DataFrame
- separaDFindf: Separa linhas com critérios "indiferente"
- greedyCar: Aloca tarefas em carros respeitando capacidade máxima
- concatenaDFs: Insere tarefas "indiferente" nos grupos compatíveis
- adicionaColunaMinCarros: Calcula o número mínimo de carros por grupo
- randomLocalSearch: Otimiza a alocação via busca local aleatória

@usage
Execute este script para processar o arquivo base_dadosV2.csv e gerar a alocação otimizada de testes em veículos.
"""

import pandas as pd
import math
import random

df = pd.read_csv('apps/algoritmo_v2/dados/base_dadosV2.csv')

valor_max_serie = {
    "Brazil": {"Protótipo": 200, "Pré-serie 1": 180, "Pré-serie 2": 140, "Pré-serie 3": 70},
    "Germany": {"Protótipo": 200, "Pré-serie 1": 150, "Pré-serie 2": 110, "Pré-serie 3": 40}
}

def limpeza(df):
    """
    Filtra o DataFrame removendo entradas de simulações e classificações indesejadas.

    Args:
        df (pd.DataFrame): DataFrame original com todas as entradas.

    Returns:
        pd.DataFrame: DataFrame filtrado e limpo.
    """
    df = df[(df["Simulação virtual? [S/N]"] == "N") &
            (df["Simulação física? [S/N]"] == "N") &
            (df["Teste de bancada? [S/N]"] == "N")]
    df = df[df["Classificação"] == "TE-Pool"]
    df = df[df["Car/Body"] == "Car"]
    df = df.drop(columns=[
        "Simulação virtual? [S/N]", "Simulação física? [S/N]",
        "Teste de bancada? [S/N]", "Car/Body",
        "Classificação", "Área Solicitante", "Modelo"
    ])
    df = df[df["Fase"] != "z"]
    return df

def separaDFindf(df):
    """
    Separa do DataFrame original as linhas com critérios 'indiferente'
    em colunas específicas, criando um second_df.

    Args:
        df (pd.DataFrame): DataFrame limpo da função limpeza.

    Returns:
        tuple(pd.DataFrame, pd.DataFrame):
            - df: DataFrame sem as linhas 'indiferente', com coluna 'grupo' numerada.
            - second_df: DataFrame contendo apenas as linhas 'indiferente'.
    """
    second_df = pd.DataFrame(columns=df.columns)
    rows_to_move = []
    collumnsvar = [
        "Cilindrada", "Modelo Motor", "Potência[kW]",
        "Câmbio", "Emissões"
    ]
    for row in df.iterrows():
        for col in collumnsvar:
            if row[1][col] == "indiferente" and row[0] not in rows_to_move:
                rows_to_move.append(row[0])
    for idx in rows_to_move:
        second_df = pd.concat([second_df, df.loc[[idx]]])
        df = df.drop(idx, axis=0)
    df["grupo"] = (
        df.groupby([
            "Fase", "Local", "Cilindrada", "Modelo Motor",
            "Potência[kW]", "Câmbio", "Emissões"
        ]).ngroup() + 1
    )
    df = df.sort_values(by="Dias[úteis]", ascending=True)
    return df, second_df

def greedyCar(df):
    """
    Aplica algoritmo guloso para distribuir tarefas em carros
    respeitando a capacidade máxima por grupo.

    Args:
        df (pd.DataFrame): DataFrame com coluna 'grupo' pré-definida.

    Returns:
        pd.DataFrame: DataFrame com coluna 'carro' atribuída.
    """
    controle = 0
    for grupo in df["grupo"].unique():
        valortotal = 0
        controle += 1
        grupo_df = df[df["grupo"] == grupo]
        capacidade = valor_max_serie[
            grupo_df.iloc[0]["Local"]
        ][
            grupo_df.iloc[0]["Fase"]
        ]
        for idx, row in grupo_df.iterrows():
            if row["Destrutivo[S/N]"] == "N":
                if valortotal + row["Dias[úteis]"] <= capacidade:
                    valortotal += row["Dias[úteis]"]
                else:
                    controle += 1
                    valortotal = row["Dias[úteis]"]
            else:
                if (
                    valortotal + row["Dias[úteis]"] <= capacidade and
                    df[df["carro"] == controle]["Destrutivo[S/N]"].eq("S").sum() == 0
                ):
                    valortotal += row["Dias[úteis]"]
                else:
                    controle += 1
                    valortotal = row["Dias[úteis]"]
            df.loc[idx, "carro"] = controle
    return df

def concatenaDFs(df, second_df):
    """
    Insere linhas de second_df em df de forma gulosa,
    agrupando por compatibilidade e respeitando capacidade.

    Args:
        df (pd.DataFrame): DataFrame principal com colunas 'grupo' e 'carro'.
        second_df (pd.DataFrame): DataFrame de linhas 'indiferente'.

    Returns:
        pd.DataFrame: DataFrame atualizado com todas as linhas.
    """
    df = df.copy()
    second_df = second_df.sort_values(by="Dias[úteis]", ascending=True)
    collumnsvar = [
        "Cilindrada", "Modelo Motor", "Potência[kW]",
        "Câmbio", "Emissões"
    ]
    for idx, row in second_df.iterrows():
        nao_indiferentes = [c for c in collumnsvar if row[c] != "indiferente"]
        keys = ["Local", "Fase"] + nao_indiferentes
        mask = (df[keys] == row[keys]).all(axis=1)
        grupos = df.loc[mask, "grupo"].unique()
        index_melhor_carro = None
        index_melhor_grupo = None
        for g in grupos:
            grupo_df = df[df["grupo"] == g]
            cap = valor_max_serie[
                grupo_df.iloc[0]["Local"]
            ][
                grupo_df.iloc[0]["Fase"]
            ]
            melhor_prop = float("inf")
            for carro_val in grupo_df["carro"].unique():
                soma_dias = grupo_df.loc[
                    grupo_df["carro"] == carro_val, "Dias[úteis]"
                ].sum()
                if row["Destrutivo[S/N]"] == "S" and (
                    grupo_df.loc[
                        grupo_df["carro"] == carro_val,
                        "Destrutivo[S/N]"
                    ] == "S"
                ).any():
                    continue
                if soma_dias / cap < melhor_prop and soma_dias + row["Dias[úteis]"] <= cap:
                    melhor_prop = soma_dias / cap
                    index_melhor_carro = carro_val
                    index_melhor_grupo = g
        novo = second_df.loc[[idx]].copy()
        if index_melhor_carro is not None:
            novo["carro"] = index_melhor_carro
            novo["grupo"] = index_melhor_grupo
        else:
            novo["carro"] = df["carro"].max() + 1
            novo["grupo"] = df["grupo"].max() + 1
        df = pd.concat([df, novo], ignore_index=True)
    return df

def adicionaColunaMinCarros(df):
    """
    Calcula o número mínimo de carros necessários por grupo
    com base na soma de dias e capacidade máxima.

    Args:
        df (pd.DataFrame): DataFrame com coluna 'grupo' e 'Dias[úteis]'.

    Returns:
        pd.DataFrame: DataFrame com nova coluna 'minCarros'.
    """
    df["minCarros"] = 0
    for grupo in df["grupo"].unique():
        grupo_df = df[df["grupo"] == grupo]
        capacidade = valor_max_serie[
            grupo_df.iloc[0]["Local"]
        ][
            grupo_df.iloc[0]["Fase"]
        ]
        df.loc[
            df["grupo"] == grupo, "minCarros"
        ] = math.ceil(grupo_df["Dias[úteis]"].sum() / capacidade)
    return df

def randomLocalSearch(df, maxIterations=1000):
    """
    Aplica busca local aleatória para otimizar a alocação de tarefas
    entre carros em cada grupo.

    Args:
        df (pd.DataFrame): DataFrame com colunas 'grupo' e 'carro'.
        maxIterations (int): Número máximo de iterações por grupo.

    Returns:
        pd.DataFrame: DataFrame com alocação de 'carro' possivelmente ajustada.
    """
    for grupo in df["grupo"].unique():
        grupo_df = df[df["grupo"] == grupo]
        iteration_count = 0
        while iteration_count < maxIterations:
            if grupo_df.empty or len(grupo_df) <= 1:
                break
            if grupo_df.iloc[0]["minCarros"] == grupo_df["carro"].nunique():
                break
            carros = list(grupo_df["carro"].unique())
            carro1, carro2 = random.sample(carros, 2)
            dias_c2 = grupo_df[grupo_df["carro"] == carro2]["Dias[úteis]"].sum()
            idx = random.choice(list(grupo_df[grupo_df["carro"] == carro1].index))
            dias_c1 = float(grupo_df.loc[idx, "Dias[úteis]"])
            capacidade = valor_max_serie[
                grupo_df.iloc[0]["Local"]
            ][
                grupo_df.iloc[0]["Fase"]
            ]
            if dias_c1 + dias_c2 <= capacidade:
                df.loc[idx, "carro"] = carro2
            iteration_count += 1
            grupo_df = df[df["grupo"] == grupo]
    return df


df = limpeza(df)
df, second_df = separaDFindf(df)
df = greedyCar(df)
df = concatenaDFs(df, second_df)
df = adicionaColunaMinCarros(df)
df = randomLocalSearch(df)
  
# df.to_csv("apps/algoritmo_v2/dados/base_dadosV3.csv", index=False)
