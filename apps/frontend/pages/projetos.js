import Head from 'next/head';
import styles from '../styles/veiculos.css';
import { useState, useEffect } from 'react';
import Layout from './layout';
import ListContainer, { DoubleListContainer } from '../components/listcontainer';
import CardProjetos from './componentes/card_projetos';
import CardReq, { ProjectCard } from '../components/CardReq';
import VehicleCard from '../components/CardReq';


export default function Home() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
<Layout>
  <body>
  <ListContainer title="Projeto 1" buttonLabel="+ Criar Projeto" onButtonClick={() => console.log('Button clicked!')}>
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
