import Head from 'next/head';
import { useState, useEffect } from 'react';
import Layout from './layout';
import ListContainer, { DoubleListContainer } from './components/listcontainer';
import { ReqCard } from './components/cards';


export default function Home() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
<Layout>
  <ListContainer title="Projeto 1 - Requisições (5)" buttonLabel="+ Criar Requisição" onButtonClick={() => console.log('Projeto Criado!')}>
          <div className="list">
            {Array.from({ length: 5 }).map((_, i) => (
              <ReqCard></ReqCard>
            ))}
          </div>
  </ListContainer>
</Layout>
  );
}
