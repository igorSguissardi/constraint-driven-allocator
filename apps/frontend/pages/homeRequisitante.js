/**
 * @module HomeRequisitante
 * @description
 * Página inicial para usuários com perfil de requisitante.
 * Exibe a lista de projetos disponíveis com suas respectivas informações.
 * Gerencia a autenticação, carregamento de dados e atualização da interface.
 */

/**
 * @component
 * @description
 * Componente principal da página inicial do requisitante.
 * Funcionalidades:
 * - Verificação de autenticação
 * - Busca e exibição de projetos
 * - Atualização automática após ações
 * - Navegação para detalhes do projeto
 * 
 * @returns {JSX.Element} Página com lista de projetos disponíveis
 */

import Head from 'next/head';
import styles from '../styles/homeRequisitante.module.css';
import { useState, useEffect } from 'react';
import CardProjetos from './components/card_projetos';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';
import { get } from '../lib/api';

export default function HomeRequisitante() {
  const [projetos, setProjetos] = useState([]);
  const [year, setYear] = useState('');
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Verificar autenticação
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    if (typeof window !== 'undefined') {
      const doRefresh = localStorage.getItem('doRefresh');
      if (doRefresh === 'true') {
        localStorage.removeItem('doRefresh');
        window.location.reload();
      }
    }
  }, [router, isAuthenticated]);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    const fetchProjetos = async () => {
      try {
        // Usar o utilitário de API para buscar projetos
        const response = await get('projects');
        
        if (response && response.ok) {
          const data = await response.json();
          setProjetos(data);
        }
      } catch (error) {
        console.error("Erro ao buscar projetos:", error);
      }
    };

    // Só busca projetos se estiver autenticado
    if (isAuthenticated()) {
      fetchProjetos();
    }
  }, [isAuthenticated]);

  return (
    <div className={styles.container}>
      <div>
        <h2 className={styles.title}>Projetos ({projetos.length})</h2>
      </div>

      <div 
        className={styles['card-container']} 
        style={{ overflowY: 'auto', height: '70vh', maxHeight: '70vh' }}
      >
        {projetos.map((projeto, index) => (
          <CardProjetos key={index} projetoData={projeto} />
        ))}
      </div>
    </div>
  );
}
