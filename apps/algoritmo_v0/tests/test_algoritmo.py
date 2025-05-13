import unittest
import pandas as pd
import sys
import os
import time
from io import StringIO
import random
from collections import Counter

# Definir caminho da raiz do projeto
PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../"))
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from algoritmo_v0 import limpeza, greedyCar, organizeTests, local_search, re_organize_df

class TestAlgoritmo(unittest.TestCase):
    """
    Testes unitários para o algoritmo de otimização.
    """
    def setUp(self):
        """
        Prepara dados simulados para os testes.
        """
        # Dados de exemplo para testes
        self.data = {
            'Simulação virtual? [S/N]': ['N', 'N', 'N', 'S', 'N'],
            'Simulação física? [S/N]': ['N', 'N', 'N', 'N', 'S'],
            'Teste de bancada? [S/N]': ['N', 'N', 'N', 'N', 'N'],
            'Classificação': ['TE-Pool', 'TE-Pool', 'Outros', 'TE-Pool', 'TE-Pool'],
            'Car/Body': ['Car', 'Car', 'Car', 'Body', 'Car'],
            'Fase': ['A', 'A', 'B', 'A', 'C'],
            'Local': ['X', 'X', 'Y', 'Z', 'X'],
            'Cilindrada': [1.0, 1.0, 2.0, 1.5, 1.0],
            'Modelo Motor': ['ABC', 'ABC', 'DEF', 'GHI', 'ABC'],
            'Potência [kW]': [100, 100, 150, 120, 100],
            'Câmbio': ['Manual', 'Manual', 'Auto', 'Manual', 'Manual'],
            'Emissões': ['Euro6', 'Euro6', 'Euro5', 'Euro6', 'Euro6'],
            'Dias [úteis]': [50, 80, 100, 70, 60]
        }
        self.df = pd.DataFrame(self.data)

        # Dados para teste de desempenho com dataset maior (10.000 linhas)
        self.create_large_dataset(10000)

    def create_large_dataset(self, n_rows):
        """
        Cria um conjunto de dados maior para testes de desempenho.
        """
        fases = ['A', 'B', 'C', 'D']
        locais = ['X', 'Y', 'Z']
        cilindradas = [1.0, 1.5, 2.0, 2.5]
        modelos = ['ABC', 'DEF', 'GHI', 'JKL']
        potencias = [80, 100, 120, 150, 180]
        cambios = ['Manual', 'Auto', 'DSG']
        emissoes = ['Euro5', 'Euro6', 'Euro7']
        
        large_data = {
            'Simulação virtual? [S/N]': ['N'] * n_rows,
            'Simulação física? [S/N]': ['N'] * n_rows,
            'Teste de bancada? [S/N]': ['N'] * n_rows,
            'Classificação': ['TE-Pool'] * n_rows,
            'Car/Body': ['Car'] * n_rows,
            'Fase': [random.choice(fases) for _ in range(n_rows)],
            'Local': [random.choice(locais) for _ in range(n_rows)],
            'Cilindrada': [random.choice(cilindradas) for _ in range(n_rows)],
            'Modelo Motor': [random.choice(modelos) for _ in range(n_rows)],
            'Potência [kW]': [random.choice(potencias) for _ in range(n_rows)],
            'Câmbio': [random.choice(cambios) for _ in range(n_rows)],
            'Emissões': [random.choice(emissoes) for _ in range(n_rows)],
            'Dias [úteis]': [random.randint(10, 150) for _ in range(n_rows)]
        }
        self.large_df = pd.DataFrame(large_data)

    def test_limpeza(self):
        """
        Teste 1: Verifica se a função de limpeza está filtrando corretamente os dados.
        """
        print("\nTESTE 1: Verificação da função de limpeza")
        print("="*80)
        
        result = limpeza(self.df)
        
        # Verifica se colunas foram removidas corretamente
        self.assertNotIn("Simulação virtual? [S/N]", result.columns)
        self.assertNotIn("Simulação física? [S/N]", result.columns)
        self.assertNotIn("Teste de bancada? [S/N]", result.columns)
        self.assertNotIn("Car/Body", result.columns)
        self.assertNotIn("Classificação", result.columns)
        
        print("\nResultado da limpeza:")
        print("-"*80)
        print(f"Colunas originais: {list(self.df.columns)}")
        print(f"Colunas após limpeza: {list(result.columns)}")
        print(f"Linhas originais: {len(self.df)}")
        print(f"Linhas após limpeza: {len(result)}")
        
        print("\nTESTE 1: A função de limpeza está filtrando os dados corretamente.")
        print("="*80)

    def test_greedyCar_respects_constraints(self):
        """
        Teste 2: Verifica se o algoritmo guloso respeita a restrição de 200 dias por carro.
        """
        print("\nTESTE 2: Verificação de restrições do algoritmo guloso")
        print("="*80)
        
        cleaned_df = limpeza(self.df)
        greedy_result = greedyCar(cleaned_df)
        
        # Agrupa por carro para verificar se a restrição de 200 dias é respeitada
        car_groups = greedy_result.groupby('carro')['Dias [úteis]'].sum()
        
        print("\nUtilização de dias por carro:")
        print("-"*80)
        print(f"{'Carro':<10} | {'Dias utilizados':<15} | {'Limite':<10} | {'Status':<10}")
        print("-"*80)
        
        for carro, soma in car_groups.items():
            status = "OK" if soma <= 200 else "EXCEDE"
            print(f"{carro:<10} | {soma:<15.2f} | {'200':<10} | {status:<10}")
            self.assertLessEqual(soma, 200, f"Carro com {soma} dias, excede o limite de 200 dias")

        print("\nTESTE 2: O algoritmo guloso respeita a restrição de 200 dias por carro.")
        print("="*80)

    def test_algorithm_performance(self):
        """
        Teste 3: Mede o desempenho do algoritmo com a base de dados real vs. simulada.
        """
        print("\nTESTE 3: Comparação de desempenho entre base simulada e real")
        print("="*80)
        
        # Carregar a base real
        real_data = pd.read_csv(os.path.join(PROJECT_ROOT, "dados/dadosvolks.csv"))
        
        # Conjunto de dados simulado
        cleaned_large = limpeza(self.large_df)
        cleaned_real = limpeza(real_data)
        
        print(f"\nComparativo de desempenho entre base simulada ({len(cleaned_large)} linhas) e base real ({len(cleaned_real)} linhas):")
        print("-"*80)
        
        # Base simulada
        # Medir tempo de execução para o algoritmo guloso
        start_time = time.time()
        greedy_result_sim = greedyCar(cleaned_large)
        greedy_time_sim = time.time() - start_time
        
        # Medir tempo de organização dos testes
        start_time = time.time()
        organized_sim = organizeTests(greedy_result_sim)
        organize_time_sim = time.time() - start_time
        
        # Medir tempo da busca local com iterações reduzidas
        start_time = time.time()
        local_search(organized_sim, max_iter_per_group=1000)
        local_time_sim = time.time() - start_time
        
        # Base real
        # Medir tempo de execução para o algoritmo guloso
        start_time = time.time()
        greedy_result_real = greedyCar(cleaned_real)
        greedy_time_real = time.time() - start_time
        
        # Medir tempo de organização dos testes
        start_time = time.time()
        organized_real = organizeTests(greedy_result_real)
        organize_time_real = time.time() - start_time
        
        # Medir tempo da busca local com iterações reduzidas
        start_time = time.time()
        local_search(organized_real, max_iter_per_group=1000)
        local_time_real = time.time() - start_time
        
        # Exibir resultados comparativos em formato de tabela
        fmt = "{:<25} | {:<20} | {:<20}"
        print("\nTempos de execução por etapa:")
        print("-"*80)
        print(fmt.format("Etapa", "Base Simulada (s)", "Base Real (s)"))
        print("-"*80)
        print(fmt.format("Algoritmo guloso", f"{greedy_time_sim:.4f}", f"{greedy_time_real:.4f}"))
        print(fmt.format("Organização dos testes", f"{organize_time_sim:.4f}", f"{organize_time_real:.4f}"))
        print(fmt.format("Busca local", f"{local_time_sim:.4f}", f"{local_time_real:.4f}"))
        print(fmt.format("Tempo total", f"{greedy_time_sim + organize_time_sim + local_time_sim:.4f}", 
                        f"{greedy_time_real + organize_time_real + local_time_real:.4f}"))
        
        print("\nTESTE 3: Comparação de desempenho entre base simulada e real realizada com sucesso.")
        print("="*80)
        
    def test_visual_metrics_comparison(self):
        """
        Teste 4: Realiza uma comparação visual entre dados simulados e reais,
        focando em métricas relevantes para o agrupamento de carros.
        """
        print("\nTESTE 4: Comparação visual entre dados simulados e reais")
        print("="*80)
        
        # Carregar a base real
        real_data = pd.read_csv(os.path.join(PROJECT_ROOT, "dados/dadosvolks.csv"))
        
        # Processar dados simulados e reais
        cleaned_large = limpeza(self.large_df)
        cleaned_real = limpeza(real_data)
        
        # Aplicar algoritmo guloso em ambos os conjuntos
        greedy_result_sim = greedyCar(cleaned_large)
        greedy_result_real = greedyCar(cleaned_real)
        
        # Métricas para dados simulados usando diretamente o DataFrame após o algoritmo guloso
        sim_metrics = self._calculate_metrics_df(greedy_result_sim, "Simulado")
        
        # Métricas para dados reais usando diretamente o DataFrame após o algoritmo guloso
        real_metrics = self._calculate_metrics_df(greedy_result_real, "Real")
        
        # Exibir comparação lado a lado
        print("\nComparação de métricas entre dados simulados e reais:")
        print("="*80)
        fmt = "{:<25} | {:<25} | {:<25}"
        print(fmt.format("Métrica", "Dados Simulados", "Dados Reais"))
        print("="*80)
        
        all_keys = set(sim_metrics.keys()) | set(real_metrics.keys())
        for key in sorted(all_keys):
            sim_val = sim_metrics.get(key, "N/A")
            real_val = real_metrics.get(key, "N/A")
            print(fmt.format(key, sim_val, real_val))
        
        print("\nTESTE 4: Comparação visual entre dados simulados e reais concluída com sucesso.")
        print("="*80)
        
    def _calculate_metrics_df(self, df, data_type):
        """
        Calcula métricas relevantes para um dataframe que contém uma coluna 'carro'.
        Função adaptada para trabalhar diretamente com o DataFrame retornado pelo algoritmo guloso.
        """
        metrics = {}
        
        # Número total de testes
        metrics["Total de Testes"] = len(df)
        
        # Número de carros utilizados
        num_carros = df['carro'].nunique()
        metrics["Número de Carros"] = num_carros
        
        # Média de testes por carro
        metrics["Média de Testes por Carro"] = f"{len(df) / num_carros:.2f}"
        
        # Cálculos por agrupamento de carro
        car_groups = df.groupby('carro')['Dias [úteis]'].agg(['sum', 'count', 'mean'])
        
        # Dias por carro
        dias_por_carro = car_groups['sum']
        metrics["Média de Dias por Carro"] = f"{dias_por_carro.mean():.2f}"
        metrics["Min Dias por Carro"] = f"{dias_por_carro.min():.2f}"
        metrics["Max Dias por Carro"] = f"{dias_por_carro.max():.2f}"
        metrics["Mediana de Dias por Carro"] = f"{dias_por_carro.median():.2f}"
        
        # Taxa de utilização (% do limite de 200 dias)
        taxa_utilizacao = (dias_por_carro / 200) * 100
        metrics["Taxa Média de Utilização"] = f"{taxa_utilizacao.mean():.2f}%"
        metrics["Taxa Min de Utilização"] = f"{taxa_utilizacao.min():.2f}%"
        metrics["Taxa Max de Utilização"] = f"{taxa_utilizacao.max():.2f}%"
        
        # Distribuição da utilização
        utilizacao_ranges = [0, 25, 50, 75, 90, 100]
        for i in range(len(utilizacao_ranges)-1):
            lower = utilizacao_ranges[i]
            upper = utilizacao_ranges[i+1]
            count = ((taxa_utilizacao >= lower) & (taxa_utilizacao < upper)).sum()
            metrics[f"Carros com {lower}%-{upper}% de utilização"] = count
            
        return metrics
        
    def _calculate_metrics(self, organized_tests, data_type):
        """
        Esta é a implementação original que esperava trabalhar com uma estrutura
        diferente. Mantida para compatibilidade caso seja chamada.
        """
        metrics = {}
        
        # Extrair métricas da estrutura organizada
        total_testes = 0
        num_carros = 0
        dias_por_carro = []
        
        # Percorrer a estrutura organizada
        for grupo_id, carros in organized_tests.items():
            num_carros += len(carros)
            
            for carro_id, info in carros.items():
                total_testes += len(info["testes"])
                dias_por_carro.append(info["somatoria"])
        
        metrics["Total de Testes"] = total_testes
        metrics["Número de Carros"] = num_carros
        
        if num_carros > 0:
            # Média de testes por carro
            metrics["Média de Testes por Carro"] = f"{total_testes / num_carros:.2f}"
            
            # Estatísticas de dias por carro
            metrics["Média de Dias por Carro"] = f"{sum(dias_por_carro) / num_carros:.2f}"
            metrics["Min Dias por Carro"] = f"{min(dias_por_carro):.2f}" if dias_por_carro else "N/A"
            metrics["Max Dias por Carro"] = f"{max(dias_por_carro):.2f}" if dias_por_carro else "N/A"
            
            # Mediana (ordenar e pegar o elemento do meio)
            dias_ordenados = sorted(dias_por_carro)
            mid = len(dias_ordenados) // 2
            mediana = dias_ordenados[mid] if len(dias_ordenados) % 2 == 1 else (dias_ordenados[mid-1] + dias_ordenados[mid]) / 2
            metrics["Mediana de Dias por Carro"] = f"{mediana:.2f}"
            
            # Taxa de utilização (% do limite de 200 dias)
            taxas_utilizacao = [(dias / 200) * 100 for dias in dias_por_carro]
            metrics["Taxa Média de Utilização"] = f"{sum(taxas_utilizacao) / len(taxas_utilizacao):.2f}%"
            metrics["Taxa Min de Utilização"] = f"{min(taxas_utilizacao):.2f}%" if taxas_utilizacao else "N/A"
            metrics["Taxa Max de Utilização"] = f"{max(taxas_utilizacao):.2f}%" if taxas_utilizacao else "N/A"
            
            # Distribuição da utilização
            utilizacao_ranges = [0, 25, 50, 75, 90, 100]
            for i in range(len(utilizacao_ranges)-1):
                lower = utilizacao_ranges[i]
                upper = utilizacao_ranges[i+1]
                count = sum(1 for taxa in taxas_utilizacao if lower <= taxa < upper)
                metrics[f"Carros com {lower}%-{upper}% de utilização"] = count
        
        return metrics
        
if __name__ == '__main__':
    unittest.main()