import pandas as pd
import random

df = pd.read_csv("../dados/dadosvolks.csv")

def limpeza(df):
    """
    Função para limpar o dataframe.
    """
    # Lê o arquivo CSV
    df = df[(df["Simulação virtual? [S/N]"] == "N") & (df["Simulação física? [S/N]"] == "N") & (df["Teste de bancada? [S/N]"] == "N")]
    df = df[df["Classificação"] == "TE-Pool"]
    df = df[df["Car/Body"] == "Car"]
    df = df.drop(columns=["Simulação virtual? [S/N]", "Simulação física? [S/N]", "Teste de bancada? [S/N]", "Car/Body", "Classificação"])

    return df

def greedyCar(df):
    """
    Função para aplicar o algoritmo guloso.
    """
    df["grupo"] = df.groupby(["Fase", "Local", "Cilindrada", "Modelo Motor", "Potência [kW]", "Câmbio", "Emissões"]).ngroup() + 1
    df = df.sort_values(by="Dias [úteis]")

    controle = 0
    for grupo in df["grupo"].unique():
        valortotal = 0
        i = 1
        controle += 1
        for index, row in df[df["grupo"] == grupo].iterrows():
            if valortotal + row["Dias [úteis]"] < 200 * i:
                valortotal += row["Dias [úteis]"]
                df.loc[index, "carro"] = controle
            else:
                controle += 1
                i += 1
                valortotal = row["Dias [úteis]"]
                df.loc[index, "carro"] = controle

    return df

def organizeTests(df):
    """
    Organiza os testes em uma estrutura de dados eficiente.
    Retorna um dicionário aninhado com a seguinte estrutura:
    {
        grupo_id: {
            carro_id: {
                "testes": [
                    {'index': idx, 'dias': dias},
                    ...
                ],
                "somatoria": somatoria_dos_dias
            },
            ...
        },
        ...
    }
    """
    organized_tests = {}
    
    for grupo in df['grupo'].unique():
        organized_tests[grupo] = {}
        
        for carro in df[df['grupo'] == grupo]['carro'].unique():
            carro_data = df[(df['grupo'] == grupo) & (df['carro'] == carro)]
            
            testes_list = [
                {'index': idx, 'dias': row['Dias [úteis]']}
                for idx, row in carro_data.iterrows()
            ]
            soma_dias = sum(item['dias'] for item in testes_list)
            
            organized_tests[grupo][carro] = {
                "testes": testes_list,
                "somatoria": soma_dias
            }
    
    return organized_tests

def local_search(organized_tests, max_iter_per_group=10000):
    """
    organized_tests: dict no formato
    {
      grupo_id: {
        carro_id: {
          "testes": [ {'index': idx, 'dias': dias}, ... ],
          "somatoria": somatoria_dos_dias
        },
        ...
      },
      ...
    }
    max_iter_per_group: número máximo de tentativas de swap por grupo
    """
    for grupo, carros in organized_tests.items():
        it = 0
        # enquanto todas as listas de testes tiverem ao menos 1 teste e não exceder max iter
        while it < max_iter_per_group and all(len(info["testes"]) > 0 for info in carros.values()):
            # escolhe aleatoriamente dois carros distintos
            a, b = random.sample(list(carros.keys()), 2)
            info_a = carros[a]
            info_b = carros[b]

            # pula se algum carro estiver sem testes
            if not info_a["testes"] or not info_b["testes"]:
                break

            # escolhe um teste de cada carro
            teste_a = random.choice(info_a["testes"])
            teste_b = random.choice(info_b["testes"])

            # calcula as somatórias após o swap
            nova_soma_a = info_a["somatoria"] - teste_a["dias"] + teste_b["dias"]
            nova_soma_b = info_b["somatoria"] - teste_b["dias"] + teste_a["dias"]

            # verifica restrição de 200 dias
            if nova_soma_a <= 200 and nova_soma_b <= 200:
                # realiza o swap
                info_a["testes"].remove(teste_a)
                info_b["testes"].remove(teste_b)
                info_a["testes"].append(teste_b)
                info_b["testes"].append(teste_a)
                # atualiza as somatórias
                info_a["somatoria"] = nova_soma_a
                info_b["somatoria"] = nova_soma_b

            it += 1

    return organized_tests