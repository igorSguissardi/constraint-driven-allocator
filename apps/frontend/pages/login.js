import Head from 'next/head';
import styles from '../styles/Home.module.css';
import { useState, useEffect } from 'react';
import Layout from './layout'; 

export default function Home() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <Layout>
      <div className={styles.container}>
        <Head>
            <title>Home Page</title>
            <meta name="description" content="oi tudo bem?" />
        </Head>
        <main className={styles.main}>
            <h1 className={styles.title}>Login</h1>
            <p className={styles.description}>
            Esta é a página inicial do seu projeto Next.js.
            </p>
        </main>
        <footer className={styles.footer}>
            © {year} Seu Projeto
        </footer>
      </div>
    </Layout>
  );
}
