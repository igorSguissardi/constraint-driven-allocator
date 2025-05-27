import Head from 'next/head';
import styles from '../styles/Home.module.css';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className={styles.container}>
      <Head>
        <title>Home Page</title>
        <meta name="description" content="Bem-vindo à Home Page" />
      </Head>
      <main className={styles.main}>
        <h1 className={styles.title}>Bem-vindo à Home Page!</h1>
        <p className={styles.description}>
          Esta é a página inicial do seu projeto Next.js.
        </p>
        <Link href="/login">
          Acessar Login
        </Link>
        <Link href="/inicialConsolidador">
          Acessar cons
        </Link>
      </main>
      <footer className={styles.footer}>
        © {year} Seu Projeto
      </footer>
    </div>
  );
}
