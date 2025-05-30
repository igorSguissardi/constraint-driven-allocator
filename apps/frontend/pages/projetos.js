/**
 * @module Projetos
 * @description
 * Página que exibe a lista de projetos disponíveis.
 * Permite visualização e gerenciamento dos projetos,
 * incluindo criação de novos projetos e acesso aos detalhes.
 */

/**
 * @component
 * @description
 * Componente principal da página de projetos.
 * Funcionalidades:
 * - Listagem de projetos
 * - Criação de novos projetos
 * - Integração com API para busca de dados
 * - Exibição através de cards personalizados
 * 
 * @returns {JSX.Element} Página com lista de projetos em formato de cards
 */

import Head from 'next/head';
import styles from '../styles/veiculos.module.css';
import { useState, useEffect } from 'react';
import Layout from './layout';
import ListContainer, { DoubleListContainer } from './components/listcontainer';
import CardProjetos from './components/card_projetos';
import CardReq, { ProjectCard } from './components/cards';
import VehicleCard from './components/cards';


export default function Home() {
  const [year, setYear] = useState('');
  const [projetos, setProjetos] = useState([]); // Adicione esta linha

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    const fetchProjetos = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/projects");
        const data = await response.json();
        setProjetos(data);
      } catch (error) {
        console.error("Erro ao buscar projetos:", error);
      }
    };

    fetchProjetos();
  }, []);

  return (
<Layout>
  <body>
  <ListContainer title="Projetos (2)" buttonLabel="+ Criar Projeto" onButtonClick={() => console.log('Projeto Criado!')}>
          {projetos.map((projeto, index) => (
            <ProjectCard key={index} projetoData={projeto} />
          ))}
  </ListContainer>
</body>

</Layout>
  );
}
