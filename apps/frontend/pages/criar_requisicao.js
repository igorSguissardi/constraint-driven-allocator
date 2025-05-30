/**
 * @module CriarRequisicao
 * @description
 * Página responsável pela criação de novas requisições de teste.
 * Fornece um formulário completo para inserção de todas as informações
 * necessárias para uma requisição de teste, incluindo tipo de teste,
 * motor, dias úteis, fase do projeto, classificação, local,
 * tipo de carroceria, cilindrada, potência, câmbio e emissão.
 * 
 * @property {Array} engines - Lista de motores disponíveis
 * @property {Array} displacements - Lista de cilindradas disponíveis
 * @property {Array} powers - Lista de potências disponíveis
 * @property {Array} exchanges - Lista de câmbios disponíveis
 * @property {Array} emissions - Lista de emissões disponíveis
 */

/**
 * @component CriarRequisicao
 * @description 
 * Componente de formulário para criação de requisições.
 * Gerencia estados múltiplos e integrações com APIs para:
 * - Carregamento dinâmico de opções
 * - Validação de campos
 * - Submissão de dados
 * - Integração com select2 para melhor UX
 * 
 * @returns {JSX.Element} Formulário interativo para criação de requisições de teste
 * 
 * @example
 * // A requisição criada inclui:
 * // - Informações básicas do teste
 * // - Especificações do motor
 * // - Configurações do veículo
 * // - Parâmetros de emissão
 */

import Head from 'next/head';
import { useState, useEffect } from 'react';
import { parseZonedDateTime } from "@internationalized/date";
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

    if (typeof window !== 'undefined') {
      Promise.all([
        import('jquery'),
        import('select2/dist/css/select2.min.css'),
        import('select2/dist/js/select2.min.js')
      ]).then(([{ default: $ }]) => {
        window.$ = window.jQuery = $;

        const tryInitSelect2 = () => {
          if (typeof $('.js-example-basic-multiple').select2 === 'function') {
            $('.js-example-basic-multiple').select2({
              placeholder: 'Selecione uma opção',
              allowClear: true,
              width: 'resolve',
              minimumResultsForSearch: 0
            });
          } else {
            setTimeout(tryInitSelect2, 50);
          }
        };

        tryInitSelect2();
      });
    }

    // Requisições para as APIs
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

  return (
    <div className={styles.container}>
      <Head>
        <title className={styles.titulo}>Criar Requisição</title>
      </Head>
      <div className={styles.mainContainer}>
        <h1 className={styles.titulo}>Criar Requisição</h1>
        <div className={styles.formContainer}>
          <form className='formulario-criar-projeto'>
            <div className={styles.formFields}>
              <div className={styles.primeiraFileira}>
                <div>
                  <label htmlFor="nomeProjeto">Descrição</label>
                  <input
                    id="nomeProjeto"
                    type="text"
                    placeholder="Ex: Projeto Teste1"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="diasUteis">Dias Úteis</label>
                  <input
                    id="diasUteis"
                    type="number"
                    placeholder="Ex: 10"
                    required
                  />
                </div>
              </div>

              <div className={styles.terceiraFileira}>
                <div>
                  <label>Fase do projeto</label>
                  <select className="js-example-basic-multiple" multiple style={{ width: '100%' }}>
                    <option value="fase1">Fase 1</option>
                    <option value="fase2">Fase 2</option>
                  </select>
                </div>

                <div>
                  <label>Classificação</label>
                  <select className="js-example-basic-multiple" multiple style={{ width: '100%' }}>
                    <option value="class1">Classificação 1</option>
                    <option value="class2">Classificação 2</option>
                  </select>
                </div>
              </div>

              <div className={styles.quartaFileira}>
                <div>
                  <label>Tipo do Teste</label>
                  <select className="js-example-basic-multiple" style={{ width: '100%' }}>
                    <option value="car">Car</option>
                    <option value="body">Body</option>
                  </select>
                </div>

                <div>
                  <label>Local</label>
                  <select className="js-example-basic-multiple" style={{ width: '100%' }}>
                    <option value="brasil">Brasil</option>
                  </select>
                </div>
              </div>

              <div className={styles.quartaFileira}>
                <div>
                  <label>Cilindradas associadas</label>
                  <select id="displacements" className="js-example-basic-multiple" multiple style={{ width: '100%' }}>
                    {displacements.map((item, index) => (
                      <option key={index} value={item.id}>{item.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label>Potências associadas</label>
                  <select id="powers" className="js-example-basic-multiple" multiple style={{ width: '100%' }}>
                    {powers.map((item, index) => (
                      <option key={index} value={item.id}>{item.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.quintaFileira}>
                <div>
                  <label>Câmbios associados</label>
                  <select id="exchanges" className="js-example-basic-multiple" multiple style={{ width: '100%' }}>
                    {exchanges.map((item, index) => (
                      <option key={index} value={item.id}>{item.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label>Emissões associadas</label>
                  <select id="emissions" className="js-example-basic-multiple" multiple style={{ width: '100%' }}>
                    {emissions.map((item, index) => (
                      <option key={index} value={item.id}>{item.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.terceiraFileira}>
                <div>
                  <label>Motores associados</label>
                  <select id="engines" className="js-example-basic-multiple" multiple style={{ width: '100%' }}>
                    {engines.map((item, index) => (
                      <option key={index} value={item.id}>{item.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className={styles.buttonRow}>
              <button className={styles.buttonCriarProjeto} type="submit">
                Criar Requisição
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
