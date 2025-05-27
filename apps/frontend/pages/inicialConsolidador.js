import Head from 'next/head';
import styles from '../styles/projetos.module.css';
import { useState, useEffect } from 'react';
import Layout from './layout'; 
import CardProjetos from './components/card-projeto-consolidador.js';

export default function Home() {
  const [year, setYear] = useState('');
  const [projetos, setProjetos] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [contadorID, setContadorID] = useState(1); // ID incremental
  const [formulario, setFormulario] = useState({
    titulo: '',
    familia: '',
    local: '',
    dataInicio: '',
    dataFim: ''
  });

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleChangeFormulario = (e) => {
    const { name, value } = e.target;
    setFormulario(prev => ({ ...prev, [name]: value }));
  };

  const adicionarProjeto = () => {
    const novoProjeto = {
      id: contadorID,
      projeto: `Projeto ${String(contadorID).padStart(2, '0')}`,
      familia: formulario.familia,
      pais: formulario.local,
      dataFim: formulario.dataFim,
      numeroTestes: 0,
      status: 'Em andamento',
      tempoResate: calcularTempoRestante(formulario.dataFim),
      descrição: '',
    };

    setProjetos(prev => [...prev, novoProjeto]);
    setContadorID(prev => prev + 1);
    setFormulario({
      titulo: '',
      familia: '',
      local: '',
      dataInicio: '',
      dataFim: ''
    });
    setMostrarModal(false);
  };

  const calcularTempoRestante = (dataFim) => {
    const fim = new Date(dataFim);
    const hoje = new Date();
    const diff = Math.ceil((fim - hoje) / (1000 * 60 * 60 * 24));
    return diff > 0 ? `${diff} dias` : `Encerrado`;
  };

  return (
    <Layout>
      <div className={styles.container}>
        <div style={{ width: '100%' }}>
          <h2>Projetos ({projetos.length})</h2>
        </div>

        <div className={styles.cardContainer}>
          <button
            onClick={() => setMostrarModal(true)}
            className={styles.botaoAdicionar}
          >
            + Novo Projeto
          </button>

          {projetos.map(projeto => (
            <CardProjetos
              key={projeto.id}
              projeto={projeto}
            />
          ))}
        </div>

        {mostrarModal && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <h3>Novo Projeto</h3>
              <input
                type="text"
                name="titulo"
                placeholder="Título"
                value={formulario.titulo}
                onChange={handleChangeFormulario}
              />
              <input
                type="text"
                name="familia"
                placeholder="Família"
                value={formulario.familia}
                onChange={handleChangeFormulario}
              />
              <select
                name="local"
                value={formulario.local}
                onChange={handleChangeFormulario}
                className="select-local"
              >
                <option value="">Selecione o local</option>
                <option value="Brasil">Brasil</option>
                <option value="Argentina">Argentina</option>
                <option value="Alemanha">Alemanha</option>
              </select>
              <div className={styles.periodo}>
                <label>
                  Início:
                  <input
                    type="date"
                    name="dataInicio"
                    value={formulario.dataInicio}
                    onChange={handleChangeFormulario}
                  />
                </label>
                <label>
                  Fim:
                  <input
                    type="date"
                    name="dataFim"
                    value={formulario.dataFim}
                    onChange={handleChangeFormulario}
                  />
                </label>
              </div>
              <div className={styles.botoesModal}>
                <button onClick={adicionarProjeto}>Salvar</button>
                <button onClick={() => setMostrarModal(false)}>Cancelar</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
