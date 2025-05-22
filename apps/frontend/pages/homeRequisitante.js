import Head from 'next/head';
import styles from '../styles/homeRequisitante.css';
import { useState, useEffect } from 'react';
import Layout from './layout'; 
import CardProjetos from './componentes/card_projetos';

export default function Home() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <Layout>
        <div className='container'>
            <div>
                <h2>Projetos(2)</h2>
            </div>
            <div className='card-container'>
                <CardProjetos />    
                <CardProjetos />
                <CardProjetos />
            </div>
        </div>
    </Layout>
  );
}
