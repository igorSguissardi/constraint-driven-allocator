import pandas as pd
import random

data = pd.read_csv("../../dados/dadosvolks.csv")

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
        controle += 1
        for index, row in df[df["grupo"] == grupo].iterrows():
            if valortotal + row["Dias [úteis]"] <= 200:
                valortotal += row["Dias [úteis]"]
                df.loc[index, "carro"] = controle
            else:
                controle += 1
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

def local_search(organized_tests, max_iter_per_group=100000):
    """
    Função para aplicar a busca local.
    Realiza trocas de testes entre carros do mesmo grupo, respeitando a restrição de 200 dias.
    """
    for grupo, carros in organized_tests.items():
        # Verifica se há apenas um carro no grupo
        if len(carros) <= 1:
            continue
        it = 0

        while it < max_iter_per_group and all(len(info["testes"]) > 0 for info in carros.values()):

            a, b = random.sample(list(carros.keys()), 2)
            info_a = carros[a]
            info_b = carros[b]

            if info_b["somatoria"] == 0 or info_a["somatoria"] == 0:
                continue

            if not info_a["testes"]:
                break

            teste_a = random.choice(info_a["testes"])

            nova_soma_a = info_a["somatoria"] - teste_a["dias"]
            nova_soma_b = info_b["somatoria"] + teste_a["dias"]

            if nova_soma_a <= 200 and nova_soma_b <= 200:
                info_a["testes"].remove(teste_a)
                info_b["testes"].append(teste_a)
                info_a["somatoria"] = nova_soma_a
                info_b["somatoria"] = nova_soma_b

            it += 1

    return organized_tests

def re_organize_df(organized_tests, original_df):
    """
    Reorganiza o DataFrame original com base na estrutura de dados organizada,
    atualizando as informações de acordo com os índices.
    """
    # Criar cópia do DataFrame original
    new_df = original_df.copy()
    
    # Atualizar as atribuições no DataFrame
    for grupo, carros in organized_tests.items():
        for carro, info in carros.items():
            for teste in info["testes"]:
                # Obter o índice original do teste
                idx = teste['index']
                # Atualizar a atribuição de carro no DataFrame
                new_df.loc[idx, 'carro'] = carro
                # Garantir que o grupo se mantenha o mesmo
                new_df.loc[idx, 'grupo'] = grupo
    
    return new_df

def main():
    """
    Função principal para executar o algoritmo.
    """
    df = data.copy()
    df = limpeza(df)
    df = greedyCar(df)
    organized_tests = organizeTests(df)
    organized_tests = local_search(organized_tests)

    # Exibir os resultados e salvar em arquivo txt
    output_lines = []
    for grupo, carros in organized_tests.items():
        output_lines.append(f"Grupo {grupo}:")
        for carro, info in carros.items():
            output_lines.append(f"  Carro {carro}:")
            output_lines.append(f"    Somatória: {info['somatoria']}")
            output_lines.append(f"    Testes: {info['testes']}")
        output_lines.append("")

    # Print no terminal
    for line in output_lines:
        print(line)

    # Salvar em arquivo txt na pasta dados
    with open("../../dados/output_algoritmo.txt", "w", encoding="utf-8") as f:
        for line in output_lines:
            f.write(line + "\n")

if __name__ == "__main__":
    main()
