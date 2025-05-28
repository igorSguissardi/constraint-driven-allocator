import Head from 'next/head';
import styles from '../styles/homeRequisitante.css';
import { useState, useEffect } from 'react';
import Layout from './layout'; 
import CardProjetos from './components/card_projetos';

export default function Home() {
  const [projetos, setProjetos] = useState([]);
  const [year, setYear] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const doRefresh = localStorage.getItem('doRefresh');
      if (doRefresh === 'true') {
        localStorage.removeItem('doRefresh');
        window.location.reload();
      }
    }
  }, []);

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
      <div className='container'>
        <div>
          <h2>Projetos ({projetos.length})</h2>
        </div>

        <div 
          className='card-container' 
          style={{ overflowY: 'auto', height: '70vh', maxHeight: '70vh' }}
        >
          {projetos.map((projeto, index) => (
            <CardProjetos key={index} projetoData={projeto} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
