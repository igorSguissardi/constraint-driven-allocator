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
import { useState, useEffect } from 'react';
import Layout from './layout';
import ListContainer, { DoubleListContainer } from './components/listcontainer';
import { ProjectCard } from './components/cards';


export default function Home() {
  const [projetos, setProjetos] = useState([]);
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    const fetchProjetos = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/projects");
        const data = await response.json();
        setProjetos(data);
        console.log(data);
      } catch (error) {
        console.error("Erro ao buscar projetos:", error);
      }
    };

    fetchProjetos();
  }, []);

  return (
<Layout>
  <ListContainer title= {`Projetos (${projetos.length})`} buttonLabel="+ Criar Projeto" onButtonClick={() => console.log('Projeto Criado!')}>
          <div className="list">
            {projetos.map((projeto, index) => (
              <ProjectCard 
                data="01/01/2026" 
                id={projeto.id}
                nome={projeto.name}
                pais={projeto.local}
                familia={projeto.model}
                motores={projeto.projectsEngines.map(m => m.engine.name)}
                emissoes={projeto.projectsEmissions.map(m => m.emission.name)}
                responsavel={projeto.user.name}
                >
              </ProjectCard>
            ))}
            {projetos.length <= 0 && (
              <div className="hbox align-center" style={{color:"white", width:"100%"}}>Nenhum projeto ainda!</div>
            )}
          </div>
  </ListContainer>
</Layout>
  );
}
