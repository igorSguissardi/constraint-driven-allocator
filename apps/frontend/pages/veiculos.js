import Head from 'next/head';
import styles from '../styles/veiculos.module.css';
import { useState, useEffect } from 'react';
import Layout from './layout';
import ListContainer, { DoubleListContainer } from '../components/listcontainer';
import CardProjetos from './componentes/card_projetos';
import CardReq from '../components/cards';
import VehicleCard from '../components/cards';


export default function Home() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
<Layout>
  <body>
  <DoubleListContainer title="Projeto 1" buttonLabel="+ Criar veículo" onButtonClick={() => console.log('Button clicked!')}>
          <div className="list">
            {Array.from({ length: 15 }).map((_, i) => (
              <VehicleCard></VehicleCard>
            ))}
          </div>
  </DoubleListContainer>
</body>

</Layout>
  );
}
