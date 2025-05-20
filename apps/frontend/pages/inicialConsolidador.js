import Head from 'next/head';
import Image from 'next/image';
import styles from '../styles/Consolidador.module.css';

export default function Consolidador() {
  return (
    <div className={styles.wrapper}>
      <Head>
        <title>Consolidador de Projetos</title>
      </Head>

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <Image src="/logoVW.png" alt="VW" width={40} height={40} />
        </div>
        <div className={styles.user}>
          <Image src="/avatar.png" alt="Usuário" width={32} height={32} />
        </div>
      </header>

      {/* Sidebar */}
      <nav className={styles.sidebar}>
        <ul>
          <li className={styles.active}>Projetos</li>
          <li>Ajuda</li>
          <li>Sobre</li>
        </ul>
      </nav>

      {/* Main Content */}
      <main className={styles.main}>
        <div className={styles.topBar}>
          <h2>Projetos (2)</h2>
          <button className={styles.newBtn}>+ Criar novo Projeto</button>
        </div>

        <div className={styles.list}>
          {/* Card de projeto */}
          {[1, 2].map((_, idx) => (
            <div key={idx} className={styles.card}>
              <div className={styles.cardRow}>
                <div className={styles.cardRowText}>01/01/2026</div>
                <Image src="/alemanha.png" alt="DE" width={24} height={16} />
                <div className={styles.cardRowText}>ID: 23</div>
                <div className={styles.cardRowText}>Projeto XX</div>
                <div className={styles.cardRowText}>Família <strong>VW222/2</strong></div>
                <div className={styles.cardRowText}>Testes já requisitados: <strong>144</strong></div>
                {/* Indicador de status */}
                <div className={idx === 0 ? styles.statusError : styles.statusOk} />
                <div className={styles.cardRowText}>Tempo restante: <strong>20 dias</strong></div>
                <div className={styles.expand}>&#x25BE;</div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}