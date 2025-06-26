/**
 * @module Veiculos
 * @description
 * Página que lista e gerencia todos os veículos do sistema.
 * Permite visualização dos veículos gerados pelo algoritmo de 
 * otimização e seus testes associados. Fornece funcionalidades
 * para gerenciamento de alocação e desalocação de testes.
 */

/**
 * @component
 * @description
 * Componente principal da página de veículos.
 * Funcionalidades:
 * - Listagem de todos os veículos
 * - Visualização de testes alocados
 * - Gerenciamento de alocações
 * - Filtragem e busca de veículos
 * - Navegação para detalhes do veículo
 * 
 * @returns {JSX.Element} Página com lista de veículos e suas funcionalidades
 */

import Head from 'next/head';
import { useState, useEffect } from 'react';
import Layout from './layout';
import ListContainer, { DoubleListContainer } from './components/listcontainer';
import VehicleCard from './components/cards';
import { useRouter } from 'next/router';



export default function Home() {
  const [year, setYear] = useState('');
  const [veiculos, setVeiculos] = useState([]);
  const [testes, setTestes] = useState([]);
  const router = useRouter();
  const [project, setProject] = useState(null);
  
  const fetchData = async () => {
    if (!project) return;
    try {
      // Fetch vehicles
      const response = await fetch(`http://localhost:3000/api/cars/project/${project}`);
      if (!response.ok) {
        throw new Error("Erro ao buscar veículos");
      }
      const data = await response.json();
      setVeiculos(data);
      
      // Fetch tests without vehicles
      const responseTestes = await fetch(`http://localhost:3000/api/requests/project/${project}`);
      if (!responseTestes.ok) {
        throw new Error("Erro ao buscar testes");
      }
      const dataTestes = await responseTestes.json();
      const filteredTestes = dataTestes.filter(test => !test.car);
      setTestes(filteredTestes);
    } catch (error) {
      console.error("Erro ao buscar dados:", error);
    }
  };

  useEffect(() => {
    // Recupera o projeto do localStorage ao montar o componente
    const storedProject = localStorage.getItem('projetoId');
    setProject(storedProject);
  }, []);

  useEffect(() => {
    fetchData();
  }, [project]);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleCardClick = (veiculoId) => {
    localStorage.setItem('veiculoId', veiculoId);
    router.push('/veiculo');
  };
  
  // Handle test coupled event - refresh the data
  const handleTestCoupled = () => {
    fetchData();
  };

  return (
    <Layout>
        <DoubleListContainer 
          title={`Projeto ${project || ''}`} 
          buttonLabel="+ Criar veículo" 
          onButtonClick={() => console.log('Button clicked!')} 
          testes={testes}
          onTestCoupled={handleTestCoupled}
        >
          <div className="list">
            {veiculos.map((veiculo) => (
              <div
                key={veiculo.id}
                onClick={() => handleCardClick(veiculo.id)}
                style={{ width: "100%", cursor: "pointer" }}
              >
                <VehicleCard veiculo={veiculo} onTestCoupled={handleTestCoupled} />
              </div>
            ))}
          </div>
        </DoubleListContainer>
    </Layout>
  );
}
