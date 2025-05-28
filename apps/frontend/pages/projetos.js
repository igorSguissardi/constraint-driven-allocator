import Head from 'next/head';
import styles from '../styles/veiculos.css';
import { useState, useEffect } from 'react';
import Layout from './layout';
import ListContainer, { DoubleListContainer } from './components/listcontainer';
import { ProjectCard } from './components/cards';


export default function Home() {
  const [projetos, setProjetos] = useState([]);
  const [year, setYear] = useState('');

  // useEffect(() => {
  //   if (typeof window !== 'undefined') {
  //     const doRefresh = localStorage.getItem('doRefresh');
  //     if (doRefresh === 'true') {
  //       localStorage.removeItem('doRefresh');
  //       window.location.reload();
  //     }
  //   }
  // }, []);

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
  <body>
  <ListContainer title= {`Projetos (${projetos.length})`} buttonLabel="+ Criar Projeto" onButtonClick={() => console.log('Projeto Criado!')}>
          <div className="list">
            {projetos.map((projeto, index) => (
              <ProjectCard 
                data="01/01/2026" 
                id={projeto.id}
                nome={projeto.name}
                país={projeto.local}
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
</body>

</Layout>
  );
}
