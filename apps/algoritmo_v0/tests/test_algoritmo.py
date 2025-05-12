import unittest
import pandas as pd
import sys
import os
import time
from io import StringIO
import random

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
        result = limpeza(self.df)
        
        # Verifica se colunas foram removidas corretamente
        self.assertNotIn("Simulação virtual? [S/N]", result.columns)
        self.assertNotIn("Simulação física? [S/N]", result.columns)
        self.assertNotIn("Teste de bancada? [S/N]", result.columns)
        self.assertNotIn("Car/Body", result.columns)
        self.assertNotIn("Classificação", result.columns)
        
        print("TESTE 1: A função de limpeza está filtrando os dados corretamente.")

    def test_greedyCar_respects_constraints(self):
        """
        Teste 2: Verifica se o algoritmo guloso respeita a restrição de 200 dias por carro.
        """
        cleaned_df = limpeza(self.df)
        greedy_result = greedyCar(cleaned_df)
        
        # Agrupa por carro para verificar se a restrição de 200 dias é respeitada
        car_groups = greedy_result.groupby('carro')['Dias [úteis]'].sum()
        for soma in car_groups:
            self.assertLessEqual(soma, 200, f"Carro com {soma} dias, excede o limite de 200 dias")

        print("TESTE 2: O Algoritmo guloso respeita a restrição de 200 dias por carro.")

    def test_algorithm_performance(self):
        """
        Teste 3: Mede o desempenho do algoritmo com a base de dados real vs. simulada.
        """
        # Carregar a base real
        real_data = pd.read_csv(os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))), "dados/dadosvolks.csv"))
        
        # Conjunto de dados simulado
        cleaned_large = limpeza(self.large_df)
        cleaned_real = limpeza(real_data)
        
        print(f"\nComparativo de desempenho entre base simulada ({len(cleaned_large)} linhas) e base real ({len(cleaned_real)} linhas):")
        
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
        
        # Exibir resultados comparativos
        print(f"Base simulada ({len(cleaned_large)} linhas):")
        print(f"  Algoritmo guloso: {greedy_time_sim:.4f} segundos")
        print(f"  Organização dos testes: {organize_time_sim:.4f} segundos")
        print(f"  Busca local: {local_time_sim:.4f} segundos")
        
        print(f"Base real ({len(cleaned_real)} linhas):")
        print(f"  Algoritmo guloso: {greedy_time_real:.4f} segundos")
        print(f"  Organização dos testes: {organize_time_real:.4f} segundos")
        print(f"  Busca local: {local_time_real:.4f} segundos")
        
        print("TESTE 3: Comparação de desempenho entre base simulada e real realizada com sucesso.")

if __name__ == '__main__':
    unittest.main()
