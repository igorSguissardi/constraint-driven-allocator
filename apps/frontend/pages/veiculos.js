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
import { CreateUserModal, CreateVehicleModal } from './components/popup_modal';



export default function Home() {
  const [year, setYear] = useState('');
  const [veiculos, setVeiculos] = useState([]);
  const [testes, setTestes] = useState([]);
  const router = useRouter();
  const [project, setProject] = useState(null);
  const [creatingVehicle, setCreatingVehicle] = useState(null);

  useEffect(() => {
    // Recupera o projeto do localStorage ao montar o componente
    const storedProject = localStorage.getItem('projetoId');
    setProject(storedProject);
  }, []);

  useEffect(() => {
    async function fetchVeiculos() {
      if (!project) return;
      try {
        const response = await fetch(`http://localhost:3000/api/cars/project/${project}`);
        if (!response.ok) {
          throw new Error("Erro ao buscar veículos");
        }
        const data = await response.json();
        setVeiculos(data);

        const responseTestes = await fetch("http://localhost:3000/api/requests/project/1");
        if (!responseTestes.ok) {
          throw new Error("Erro ao buscar testes");
        }
        const dataTestes = await responseTestes.json();
        const filteredTestes = dataTestes.filter(test => !test.car);
        setTestes(filteredTestes);
      } catch (error) {
        console.error("Erro ao buscar veículos:", error);
      }
    }
    fetchVeiculos();
  }, [project]);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleCardClick = (veiculoId) => {
    localStorage.setItem('veiculoId', veiculoId);
    router.push('/veiculo');
  };

  return (
    <Layout>
        <DoubleListContainer title="Projeto 1" buttonLabel="+ Criar veículo" onButtonClick={() => setCreatingVehicle(true)} testes={testes}>
          <div className="list">
            {veiculos.map((veiculo) => (
              <div
                key={veiculo.id}
                onClick={() => handleCardClick(veiculo.id)}
                style={{ width: "100%", cursor: "pointer" }}
              >
                <VehicleCard veiculo={veiculo} />
              </div>
            ))}
          </div>
        </DoubleListContainer>
        {creatingVehicle && (
                <CreateVehicleModal
                    onClose={() => setCreatingVehicle(null)}
                    onConfirm={() => {
                      console.log(`Veículo criado!`)
                      setCreatingVehicle(null)
                    }}
                />
        )}
    </Layout>
  );
}
