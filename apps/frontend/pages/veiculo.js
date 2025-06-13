/**
 * @module Veiculo
 * @description
 * Página de detalhes de um veículo específico.
 * Exibe informações detalhadas sobre o veículo selecionado,
 * incluindo testes associados e permite gerenciamento dos mesmos.
 */

/**
 * @component
 * @description
 * Componente que mostra os detalhes de um veículo específico.
 * Funcionalidades:
 * - Exibição de informações do veículo
 * - Lista de testes associados
 * - Gerenciamento de testes (desacoplamento)
 * - Histórico de alterações
 * 
 * @returns {JSX.Element} Página com detalhes do veículo e suas funcionalidades
 */

import Image from 'next/image';
import styles from '../styles/Veiculo.module.css';
import Layout from './layout';
import CardVeiculo from './components/cardVeiculo';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

export default function Veiculo() {
    const [veiculo, setVeiculo] = useState(null);
    const [testes, setTestes] = useState([]);
    const router = useRouter();

    useEffect(() => {
        const veiculoId = localStorage.getItem('veiculoId');
        if (!veiculoId) return;

        async function fetchVeiculo() {
            try {
                const response = await fetch(`http://localhost:3000/api/cars/${veiculoId}`);
                if (!response.ok) {
                    throw new Error("Erro ao buscar veículo");
                }
                const data = await response.json();

                setVeiculo(data);
                const responseTestes = await fetch(`http://localhost:3000/api/cars/${veiculoId}/requests`);
                if (!responseTestes.ok) {
                    throw new Error("Erro ao buscar testes do veículo");
                }
                const dataTestes = await responseTestes.json();
                setTestes(dataTestes);
            } catch (error) {
                console.error("Erro ao buscar veículo:", error);
            }
        }

        fetchVeiculo();
    }
        , []);

    return (
        <Layout>
            {/* Layout principal */}
            {/* ─────────── Conteúdo */}
            <main className={styles.main}>

                {/* Top bar */}
                <div className={styles.topBar}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: '#475569',
                        fontWeight: 500,
                        fontFamily: 'Inter',
                        fontSize: '1.5rem'
                    }}>
                        <button
                            type="button"
                            className={styles.backButton}
                            onClick={() => router.push('/veiculos')}
                        >
                            &larr;
                        </button>
                        <p style={{ width: "400px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            <strong>{veiculo?.project.name || "Nome não encontrado"}</strong>
                        </p>
                    </div>
                </div>

                {/* Painel do veículo */}
                <div className={styles.vehiclePanel}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <h2>Projeto {veiculo?.project.id} - Veiculo {veiculo?.id}</h2>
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
                                <p style={{ marginTop: '0', marginBottom: '0', whiteSpace: 'pre-line' }}>
                                    <strong>#</strong> {veiculo?.id}{'\n'}
                                    <strong>Produzido:</strong> {veiculo?.createdAt ? veiculo.createdAt.slice(0, 10) : ""}{'\n'}
                                    <strong>Fase:</strong> {veiculo?.phase.name || "Pré-Serie 2"}{'\n'}
                                    <strong>Motor do carro:</strong> {veiculo?.engine.name}{'\n'}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'strech', marginTop: '1rem', width: '100%' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', alignSelf: 'center' }}>
                            Requisições ({veiculo?.testsCars?.length || 0})
                        </h3>
                        <div style={{ width: '91%' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '0.5rem' }}>
                                {testes.map((test, index) => (
                                    <CardVeiculo
                                        key={index}
                                        id={test.id}
                                        type={test.test?.name || "Sem nome"}
                                        workdaysLeft={test.workdaysLeft || 0}
                                        handleDesacoplarTeste={(id) => {
                                            fetch(`http://localhost:3000/api/cars/${veiculo.id}/uncouple-request/${id}`, {
                                                method: 'GET',
                                                headers: {
                                                    'Content-Type': 'application/json',
                                                    'Accept': 'application/json'
                                                },
                                            })
                                                .then(response => {
                                                    if (!response.ok) {
                                                        throw new Error("Erro ao desacoplar teste");
                                                    }
                                                    return response.json();
                                                })
                                                .then(() => {
                                                    setTestes(testes.filter(t => t.id !== id));
                                                })
                                                .catch(error => console.error("Erro ao desacoplar teste:", error));
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </Layout>
    );
}
