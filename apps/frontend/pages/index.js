import Head from 'next/head';
import styles from '../styles/Home.module.css';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { hasToken, isTokenExpired, getHomePageByRole } from '../lib/token';

export default function Home() {
  const [year, setYear] = useState('');
  const router = useRouter();

  // Redirecionar com base na autenticação e role
  useEffect(() => {
    // Verificar se o usuário está autenticado
    const isAuthenticated = hasToken() && !isTokenExpired(hasToken());
    
    if (isAuthenticated) {
      // Se estiver autenticado, redirecionar para a página inicial com base na role
      const homePage = getHomePageByRole();
      router.replace(homePage);
    } else {
      // Se não estiver autenticado, redirecionar para a página de login
      router.replace('/login');
    }
  }, [router]);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  // Página de carregamento enquanto redireciona
  return (
    <div className={styles.container}>
      <Head>
        <title>Redirecionando...</title>
        <meta name="description" content="Redirecionando para a página apropriada" />
      </Head>
      <main className="loading-container">
        <div className="loading-spinner"></div>
        <h2 style={{ marginLeft: '20px' }}>Redirecionando para sua página inicial...</h2>
      </main>
    </div>
  );
}
