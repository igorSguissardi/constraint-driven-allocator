/**
 * @module CriarProjeto
 * @description
 * Página responsável pela criação de novos projetos.
 * Fornece um formulário completo para configuração de projetos, incluindo:
 * - Informações básicas (nome, família)
 * - Datas de agendamento e encerramento
 * - Configuração das fases do projeto
 * - Associação de motores, emissões, cilindradas, potências e câmbios
 */

/**
 * @component
 * @description
 * Componente principal para criação de projetos.
 * Gerencia estados múltiplos e integrações com APIs para:
 * - Carregamento de opções de configuração
 * - Validação de campos
 * - Submissão de dados do projeto
 * 
 * @returns {JSX.Element} Formulário interativo para criação de projetos
 */

import Head from 'next/head';
import { useState, useEffect } from 'react';
import styles from '../styles/criarProjeto.module.css';

export default function Home() {
  const [year, setYear] = useState('');
  const [engines, setEngines] = useState([]);
  const [displacements, setDisplacements] = useState([]);
  const [powers, setPowers] = useState([]);
  const [exchanges, setExchanges] = useState([]);
  const [emissions, setEmissions] = useState([]);

  useEffect(() => {
    setYear(new Date().getFullYear());

    const fetchOptions = async () => {
      try {
        const [eng, displ, pow, exch, emis] = await Promise.all([
          fetch('http://localhost:3000/api/engines').then(res => res.json()),
          fetch('http://localhost:3000/api/displacements').then(res => res.json()),
          fetch('http://localhost:3000/api/powers').then(res => res.json()),
          fetch('http://localhost:3000/api/exchanges').then(res => res.json()),
          fetch('http://localhost:3000/api/emissions').then(res => res.json())
        ]);
        setEngines(eng);
        setDisplacements(displ);
        setPowers(pow);
        setExchanges(exch);
        setEmissions(emis);
      } catch (error) {
        console.error('Erro ao buscar dados:', error);
      }
    };

    fetchOptions();
  }, []);

  useEffect(() => {
    fetch('http://localhost:3000/api/projects', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'name',
        family: 'model',
        scheduleDate: new Date().toISOString(),
        endDate: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        phases: {
          prototype: 10,
          preSeries1: 20,
          preSeries2: 30,
          preSeries3: 40,
        },
        staus: 'active',
        engines: engines.map(e => e.id),
        emissions: emissions.map(e => e.id),
        displacements: displacements.map(d => d.id),
        powers: powers.map(p => p.id),
        exchanges: exchanges.map(ex => ex.id),
      }),
    });
  }
  , []);

  return (
    <div className={styles.container}>
      <Head>
        <title>Criar Projeto</title>
      </Head>
      <div className={styles.mainContainer}>
        <h1 className={styles.titulo}>Criar Projeto</h1>
        <div className={styles.formContainer}>
          <form className={styles.formularioCriarProjeto}>
            <div className={styles.formFields}>
              <div className={styles.primeiraFileira}>
                <div>
                  <label htmlFor="nomeProjeto">Nome</label>
                  <input
                    id="nomeProjeto"
                    type="text"
                    placeholder="Ex: Projeto Teste1"
                    required
                  />
                </div>
                <div>
                  <label>Famílias</label>
                  <select
                    id="familias"
                    name="familias"
                    className={styles.selectField}
                  >
                    <option value="">Selecione uma família</option>
                    <option value="familia_mock_1">Brasil</option>
                  </select>
                </div>
              </div>

              <div className={styles.segundaFileira}>
                <div>
                  <label htmlFor="dataHoraAgendamento">Data e Horário do Agendamento</label>
                  <input
                    id="dataHoraAgendamento"
                    type="datetime-local"
                    name="dataHoraAgendamento"
                  />
                </div>

                <div>
                  <label htmlFor="dataHoraEncerramento">Data e Horário de encerramento</label>
                  <input
                    id="dataHoraEncerramento"
                    type="datetime-local"
                    name="dataHoraEncerramento"
                  />
                </div>
              </div>

              <div className={styles.wFull}>
                <label>Tempo das fases do projeto (em dias)</label>
                <div className={styles.flexRow}>
                  <input type="number" min="0" name="fase_prototipo" placeholder="Protótipo" />
                  <input type="number" min="0" name="fase_pre_serie_1" placeholder="Pré-série 1" />
                  <input type="number" min="0" name="fase_pre_serie_2" placeholder="Pré-série 2" />
                  <input type="number" min="0" name="fase_pre_serie_3" placeholder="Pré-série 3" />
                </div>
              </div>

              <div className={styles.terceiraFileira}>
                <div>
                  <label>Motores associados</label>
                  <select id="engines" name="engines" className={styles.selectField}>
                    {engines.map((item, index) => (
                      <option key={index} value={item.id}>{item.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label>Emissões associadas</label>
                  <select id="emissions" name="emissions" className={styles.selectField}>
                    {emissions.map((item, index) => (
                      <option key={index} value={item.id}>{item.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.quartaFileira}>
                <div>
                  <label>Cilindradas associadas</label>
                  <select id="displacements" name="displacements" className={styles.selectField} size="6">
                    {displacements.map((item, index) => (
                      <option key={index} value={item.id}>{item.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label>Potências associadas</label>
                  <select id="powers" name="powers" className={styles.selectField} size="6">
                    {powers.map((item, index) => (
                      <option key={index} value={item.id}>{item.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.quintaFileira}>
                <div>
                  <label>Câmbios associados</label>
                  <select id="exchanges" name="exchanges" className={styles.selectField} size="6">
                    {exchanges.map((item, index) => (
                      <option key={index} value={item.id}>{item.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className={styles.buttonRow}>
              <button className={styles.buttonCriarProjeto} type="submit">
                Criar Projeto
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
