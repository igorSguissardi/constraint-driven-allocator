import Image from 'next/image';
import styles from '../styles/Veiculo.module.css';
import Layout from './layout';
import CardVeiculo from './componentes/cardVeiculo';

export default function Veiculo() {
    return (
        <Layout>
            {/* Layout principal */}
            {/* ─────────── Conteúdo */}
            <main className={styles.main}>
                
                {/* Top bar */}
                <div className={styles.topBar}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#475569', fontWeight: 500, fontFamily: 'Inter', fontSize: '1.5rem' }}>
                        <button type="button" className={styles.backButton}>&larr;</button>
                        <span role="img" aria-label="Alemanha">🇩🇪</span>
                        <p><strong>Projeto XX</strong> – Veículos (22)</p>
                    </div>
                </div>

                {/* Painel do veículo */}
                <div className={styles.vehiclePanel}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                        <h2>Projeto XX - Veiculo XX</h2>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6rem', marginTop: '1rem' }}>
                        <Image
                            src="/Vector.png" 
                            alt="Imagem do veículo"
                            width={270}
                            height={125}
                            style={{ marginTop: '4rem' }}
                            className={styles.vehicleImage}
                        />

                        <div style={{}}>
                            <div style={{ marginTop: '3.5rem', fontFamily: 'Inter', fontSize: '1.5rem' }}>
                                <p style={{marginTop: '0', marginBottom: '0', whiteSpace: 'pre-line'}}>
                                    <strong>ID:</strong> 13{'\n'}
                                    <strong>Produzido:</strong> 01/01/2026{'\n'}
                                    <strong>Cor:</strong> Branco{'\n'}
                                    <strong>Localização atual:</strong> Indisponível{'\n'}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'strech', marginTop: '1rem', width: '100%' }}>
                        <h3 style={{fontSize: '1.5rem', marginBottom: '2rem', alignSelf: 'center'}}>Requisições (X)</h3>
                        <div style={{ width: '91%'  }}>
                            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '0.5rem' }}>
                                <CardVeiculo />
                                <CardVeiculo />
                                <CardVeiculo />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </Layout>
    );
}
