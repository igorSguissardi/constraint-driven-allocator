import Head from 'next/head';
import styles from '../styles/veiculos.css';
import { useState, useEffect } from 'react';
import Layout from './layout';
import ListContainer, { DoubleListContainer } from '../components/listcontainer';
import CardProjetos from './componentes/card_projetos';
import CardReq from '../components/CardReq';


export default function Home() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
<Layout>
  <body>
  <DoubleListContainer title="Projeto 1" onButtonClick={() => alert('Button clicked!')}>
          <div className="list">
            {Array.from({ length: 10 }).map((_, i) => (
              <CardReq></CardReq>
            ))}
          </div>
  </DoubleListContainer>
</body>

</Layout>
  );
}
