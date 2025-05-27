import Head from 'next/head';
import styles from '../styles/veiculos.css';
import { useState, useEffect } from 'react';
import Layout from './layout';
import ListContainer, { DoubleListContainer } from '../components/listcontainer';
import CardProjetos from './componentes/card_projetos';
import CardReq, { ProjectCard } from '../components/cards';
import { ReqCard } from '../components/cards';


export default function Home() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
<Layout>
  <body>
  <ListContainer title="Projeto 1 - Requisições (3)" buttonLabel="+ Criar Requisição" onButtonClick={() => console.log('Projeto Criado!')}>
          <div className="list">
            {Array.from({ length: 5 }).map((_, i) => (
              <ReqCard></ReqCard>
            ))}
          </div>
  </ListContainer>
</body>

</Layout>
  );
}
