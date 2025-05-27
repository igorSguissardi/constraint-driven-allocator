import Head from 'next/head';
import styles from '../styles/projetos.module.css';
import { useState, useEffect } from 'react';
import Layout from './layout'; 
import CardProjetos from './components/card-projeto-consolidador.js';

export default function Home() {
  const [year, setYear] = useState('');
  const [projetos, setProjetos] = useState([
    { id: 1, titulo: '', descricao: '' }
  ]);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleChangeProjeto = (id, name, value) => {
    setProjetos(prev =>
      prev.map(p => p.id === id ? { ...p, [name]: value } : p)
    );
  };

  const adicionarProjeto = () => {
    const novoProjeto = {
      id: Date.now(),
      titulo: '',
      descricao: ''
    };
    setProjetos(prev => [...prev, novoProjeto]);
  };

  return (
    <Layout>
      <div className={styles.container}>
        <div style={{ width: '100%' }}>
          <h2>Projetos ({projetos.length})</h2>
        </div>
        
        

        <div className={styles.cardContainer}>
          <button onClick={adicionarProjeto} className={styles.botaoAdicionar}>
          + Novo Projeto
        </button>
        
          {projetos.map(projeto => (
            <CardProjetos
              key={projeto.id}
              projeto={projeto}
              onChange={(name, value) => handleChangeProjeto(projeto.id, name, value)}
            />
          ))}
        </div>
      </div>
    </Layout>
  );
}
