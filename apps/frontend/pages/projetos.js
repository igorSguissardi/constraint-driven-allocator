import Head from 'next/head';
import styles from '../styles/veiculos.module.css';
import { useState, useEffect } from 'react';
import Layout from './layout';
import ListContainer, { DoubleListContainer } from '../components/listcontainer';
import CardProjetos from './componentes/card_projetos';
import CardReq, { ProjectCard } from '../components/cards';
import VehicleCard from '../components/cards';


export default function Home() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
<Layout>
  <body>
  <ListContainer title="Projetos (2)" buttonLabel="+ Criar Projeto" onButtonClick={() => console.log('Projeto Criado!')}>
          <div className="list">
            {Array.from({ length: 3 }).map((_, i) => (
              <ProjectCard></ProjectCard>
            ))}
          </div>
  </ListContainer>
</body>

</Layout>
  );
}
