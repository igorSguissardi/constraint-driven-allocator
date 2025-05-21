import Head from 'next/head';
import Image from 'next/image';
import styles from '../styles/Veiculo.module.css';   // ajuste o path se necessário

export default function Veiculo() {
  return (
    <>
      <Head>
        <title>Projeto XX – Veículo XX</title>
      </Head>

      {/* Layout principal */}
      <div className={styles.layout}>
        {/* ─────────── Sidebar */}
        <aside className={styles.sidebar}>
          {/* Logo + navegação principal */}
          <div>
            <div className={styles.sidebarLogo}>
              <Image src="/vw.svg" alt="VW Logo" width={40} height={40} />
            </div>

            <nav className={styles.nav}>
              <a href="#" className={styles.navLink}>Projetos</a>
              <a href="#" className={styles.navLink}>Lista de Veículos</a>
              <a href="#" className={`${styles.navLink} ${styles['navLink--active']}`}>Veículo</a>
            </nav>
          </div>

          {/* Links auxiliares */}
          <div className={styles.sidebarFooter}>
            <a href="#" className={styles.navLink}>Ajuda</a>
            <a href="#" className={styles.navLink}>Sobre</a>
          </div>
        </aside>

        {/* ─────────── Conteúdo */}
        <main className={styles.main}>
          {/* Top bar */}
          <div className={styles.topBar}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#475569', fontWeight: 500 }}>
              <button type="button" className={styles.backButton}>&larr;</button>
              <span role="img" aria-label="Alemanha">🇩🇪</span>
              <h2>Projeto XX – Veículos (22) – Veículo</h2>
            </div>

            {/* Avatar */}
            <Image src="/avatar.svg" alt="Avatar" width={32} height={32} className={styles.avatar} />
          </div>

          {/* Painel do veículo */}
          <div className={styles.vehiclePanel}>
            <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '2rem' }}>
              <div className={styles.carIcon}>🚗</div>

              <div className={styles.vehicleInfo}>
                <h1 className={styles.vehicleTitle}>Projeto XX – Veículo XX</h1>
                <p><strong>ID:</strong> 13</p>
                <p><strong>Produzido:</strong> 01/01/2026</p>
                <p><strong>Cor:</strong> Branco</p>
                <p><strong>Localização atual:</strong> Indisponível</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}