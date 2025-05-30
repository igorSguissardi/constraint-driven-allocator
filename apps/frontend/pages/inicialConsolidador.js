/**
 * @module InicialConsolidador
 * @description
 * Página inicial específica para usuários com perfil de consolidador.
 * Apresenta uma visão geral dos projetos e permite acesso às funcionalidades
 * exclusivas do consolidador, como criação de projetos e gestão de requisições.
 */

/**
 * @component
 * @description
 * Componente principal da página inicial do consolidador.
 * Funcionalidades:
 * - Lista de projetos ativos
 * - Criação de novos projetos
 * - Acesso à gestão de veículos
 * - Gerenciamento de requisições
 * 
 * @returns {JSX.Element} Dashboard do consolidador com todas as funcionalidades disponíveis
 */

import Head from 'next/head';
import styles from '../styles/projetos.module.css';
import { useState, useEffect } from 'react';
import CardProjetos from './components/card_projetos';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';
import { get, post } from '../lib/api';

export default function HomeRequisitante() {
  const [projetos, setProjetos] = useState([]);
  const [year, setYear] = useState('');
  const [mostrarModal, setMostrarModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingProjetos, setLoadingProjetos] = useState(true);
  
  // Estados para as opções das APIs
  const [engines, setEngines] = useState([]);
  const [displacements, setDisplacements] = useState([]);
  const [powers, setPowers] = useState([]);
  const [exchanges, setExchanges] = useState([]);
  const [emissions, setEmissions] = useState([]);
  
  // Estado do formulário
  const [formulario, setFormulario] = useState({
    name: '',
    model: '',
    startInvestigationTime: '',
    endInvestigationTime: '',
    phasesTime: ['', '', '', ''],
    local: '',
    engines: [],
    displacements: [],
    powers: [],
    exchanges: [],
    emissions: []
  });
  
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Verificar autenticação
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    if (typeof window !== 'undefined') {
      const doRefresh = localStorage.getItem('doRefresh');
      if (doRefresh === 'true') {
        localStorage.removeItem('doRefresh');
        window.location.reload();
      }
    }
  }, [router, isAuthenticated]);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    const fetchProjetos = async () => {
      try {
        setLoadingProjetos(true);
        const response = await get('projects');
        
        if (response && response.ok) {
          const data = await response.json();
          setProjetos(data);
        }
      } catch (error) {
        console.error("Erro ao buscar projetos:", error);
      } finally {
        setLoadingProjetos(false);
      }
    };

    // Só busca projetos se estiver autenticado
    if (isAuthenticated()) {
      fetchProjetos();
    }
  }, [isAuthenticated]);

  // Buscar dados das APIs de opções
  useEffect(() => {
    const fetchOptions = async () => {
      if (!isAuthenticated()) return;
      
      try {
        const [engRes, displRes, powRes, exchRes, emisRes] = await Promise.all([
          get('engines'),
          get('displacements'), 
          get('powers'),
          get('exchanges'),
          get('emissions')
        ]);

        if (engRes?.ok) {
          const engData = await engRes.json();
          setEngines(engData);
        }
        
        if (displRes?.ok) {
          const displData = await displRes.json();
          setDisplacements(displData);
        }
        
        if (powRes?.ok) {
          const powData = await powRes.json();
          setPowers(powData);
        }
        
        if (exchRes?.ok) {
          const exchData = await exchRes.json();
          setExchanges(exchData);
        }
        
        if (emisRes?.ok) {
          const emisData = await emisRes.json();
          setEmissions(emisData);
        }
      } catch (error) {
        console.error('Erro ao buscar opções:', error);
      }
    };

    fetchOptions();
  }, [isAuthenticated]);

  const handleChangeFormulario = (e) => {
    const { name, value, type } = e.target;
    
    if (name.startsWith('phase_')) {
      const index = parseInt(name.split('_')[1]);
      setFormulario(prev => ({
        ...prev,
        phasesTime: prev.phasesTime.map((phase, i) => 
          i === index ? (value ? parseInt(value) : '') : phase
        )
      }));
    } else if (type === 'select-multiple') {
      const selectedValues = Array.from(e.target.selectedOptions, option => ({ id: parseInt(option.value) }));
      setFormulario(prev => ({ ...prev, [name]: selectedValues }));
    } else {
      setFormulario(prev => ({ ...prev, [name]: value }));
    }
  };

  const criarProjeto = async () => {
    try {
      setLoading(true);
      
      // Validação básica
      if (!formulario.name || !formulario.model || !formulario.startInvestigationTime || 
          !formulario.endInvestigationTime || !formulario.local) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
      }

      // Preparar dados para envio
      const projetoData = {
        name: formulario.name,
        model: formulario.model,
        startInvestigationTime: new Date(formulario.startInvestigationTime).toISOString(),
        endInvestigationTime: new Date(formulario.endInvestigationTime).toISOString(),
        phasesTime: formulario.phasesTime.filter(phase => phase !== '').map(phase => parseInt(phase)),
        status: true,
        local: formulario.local,
        engines: formulario.engines.length > 0 ? formulario.engines : [{ id: 1 }],
        displacements: formulario.displacements.length > 0 ? formulario.displacements : [{ id: 1 }],
        powers: formulario.powers.length > 0 ? formulario.powers : [{ id: 1 }],
        exchanges: formulario.exchanges.length > 0 ? formulario.exchanges : [{ id: 1 }],
        emissions: formulario.emissions.length > 0 ? formulario.emissions : [{ id: 1 }]
      };

      const response = await post('projects', projetoData);

      if (response?.ok) {
        const novoProjeto = await response.json();
        setProjetos(prev => [...prev, novoProjeto]);
        
        // Resetar formulário
        resetFormulario();
        setMostrarModal(false);
        alert('Projeto criado com sucesso!');
      } else {
        const errorData = response ? await response.json() : { message: 'Erro desconhecido' };
        alert(`Erro ao criar projeto: ${errorData.message || 'Erro desconhecido'}`);
      }
    } catch (error) {
      console.error('Erro na requisição:', error);
      alert('Erro ao criar projeto. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const resetFormulario = () => {
    setFormulario({
      name: '',
      model: '',
      startInvestigationTime: '',
      endInvestigationTime: '',
      phasesTime: ['', '', '', ''],
      local: '',
      engines: [],
      displacements: [],
      powers: [],
      exchanges: [],
      emissions: []
    });
  };

  const fecharModal = () => {
    resetFormulario();
    setMostrarModal(false);
  };

  return (
    <div className={styles.container}>
      <div>
        <h2 className={styles.title}>Projetos ({projetos.length})</h2>
      </div>

      <div 
        className={styles['card-container']} 
        style={{ overflowY: 'auto', height: '70vh', maxHeight: '70vh' }}
      >
        <div
          className={styles['button-container']}
          style={{ display: "flex", justifyContent: "flex-end", width: "100%", marginBottom: "1rem", paddingRight: "5rem" }}
        >
          <button 
            onClick={() => setMostrarModal(true)}
            className={styles.criarProjetoBtn}
          >
            + Criar Projeto
          </button>
        </div>
        
        {loadingProjetos ? (
          <div className={styles.loading}></div>
        ) : (
          projetos.map((projeto, index) => (
            <CardProjetos key={projeto.id || index} projetoData={projeto} />
          ))
        )}
      </div>

      {/* Modal de Criação de Projeto */}
      {mostrarModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",  
          background: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          backdropFilter: "blur(4px)"
        }}
        onClick={(e) => {
          // Fechar modal se clicar no overlay
          if (e.target === e.currentTarget) {
            fecharModal();
          }
        }}>
          <div style={{
            width: '800px',
            maxWidth: '90vw',
            maxHeight: '80vh',
            overflow: 'auto',
            background: '#001E50',
            borderRadius: '20px',
            padding: '2rem',
            color: 'white'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '2rem'
            }}>
              <h2 style={{ margin: 0, color: 'white', fontSize: '1.5rem' }}>Criar Novo Projeto</h2>
              <button
                onClick={fecharModal}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'white',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  padding: '0.5rem'
                }}
              >
                ×
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); criarProjeto(); }}>
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                {/* Primeira fileira - Nome e Modelo */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                      Nome do Projeto *
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Ex: Projeto T-Cross 2026"
                      value={formulario.name}
                      onChange={handleChangeFormulario}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'white',
                        color: '#333',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                      Modelo/Família *
                    </label>
                    <input
                      type="text"
                      name="model"
                      placeholder="Ex: T-Cross"
                      value={formulario.model}
                      onChange={handleChangeFormulario}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'white',
                        color: '#333',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                </div>

                {/* Segunda fileira - Local */}
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                    Local *
                  </label>
                  <select
                    name="local"
                    value={formulario.local}
                    onChange={handleChangeFormulario}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: 'white',
                      color: '#333',
                      fontSize: '1rem'
                    }}
                  >
                    <option value="">Selecione o local</option>
                    <option value="Brasil">Brasil</option>
                    <option value="Argentina">Argentina</option>
                    <option value="Alemanha">Alemanha</option>
                  </select>
                </div>

                {/* Terceira fileira - Datas */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                      Data de Início *
                    </label>
                    <input
                      type="datetime-local"
                      name="startInvestigationTime"
                      value={formulario.startInvestigationTime}
                      onChange={handleChangeFormulario}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'white',
                        color: '#333',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                      Data de Fim *
                    </label>
                    <input
                      type="datetime-local"
                      name="endInvestigationTime"
                      value={formulario.endInvestigationTime}
                      onChange={handleChangeFormulario}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'white',
                        color: '#333',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                </div>

                {/* Fases do Projeto */}
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                    Fases do Projeto (em dias)
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                    <input
                      type="number"
                      name="phase_0"
                      placeholder="Protótipo"
                      value={formulario.phasesTime[0]}
                      onChange={handleChangeFormulario}
                      min="1"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'white',
                        color: '#333',
                        fontSize: '1rem'
                      }}
                    />
                    <input
                      type="number"
                      name="phase_1"
                      placeholder="Pré-série 1"
                      value={formulario.phasesTime[1]}
                      onChange={handleChangeFormulario}
                      min="1"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'white',
                        color: '#333',
                        fontSize: '1rem'
                      }}
                    />
                    <input
                      type="number"
                      name="phase_2"
                      placeholder="Pré-série 2"
                      value={formulario.phasesTime[2]}
                      onChange={handleChangeFormulario}
                      min="1"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'white',
                        color: '#333',
                        fontSize: '1rem'
                      }}
                    />
                    <input
                      type="number"
                      name="phase_3"
                      placeholder="Pré-série 3"
                      value={formulario.phasesTime[3]}
                      onChange={handleChangeFormulario}
                      min="1"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'white',
                        color: '#333',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                </div>

                {/* Primeira linha de selects múltiplos */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                      Motores
                    </label>
                    <select
                      name="engines"
                      multiple
                      size="4"
                      value={formulario.engines.map(e => e.id)}
                      onChange={handleChangeFormulario}
                      style={{
                        width: '100%',
                        padding: '0.5rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'white',
                        color: '#333',
                        fontSize: '1rem',
                        minHeight: '120px'
                      }}
                    >
                      {engines.map((engine) => (
                        <option key={engine.id} value={engine.id} style={{ padding: '4px 8px', margin: '2px 0' }}>
                          {engine.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                      Cilindradas
                    </label>
                    <select
                      name="displacements"
                      multiple
                      size="4"
                      value={formulario.displacements.map(d => d.id)}
                      onChange={handleChangeFormulario}
                      style={{
                        width: '100%',
                        padding: '0.5rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'white',
                        color: '#333',
                        fontSize: '1rem',
                        minHeight: '120px'
                      }}
                    >
                      {displacements.map((displacement) => (
                        <option key={displacement.id} value={displacement.id} style={{ padding: '4px 8px', margin: '2px 0' }}>
                          {displacement.name || displacement.value}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Segunda linha de selects múltiplos */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                      Potências
                    </label>
                    <select
                      name="powers"
                      multiple
                      size="4"
                      value={formulario.powers.map(p => p.id)}
                      onChange={handleChangeFormulario}
                      style={{
                        width: '100%',
                        padding: '0.5rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'white',
                        color: '#333',
                        fontSize: '1rem',
                        minHeight: '120px'
                      }}
                    >
                      {powers.map((power) => (
                        <option key={power.id} value={power.id} style={{ padding: '4px 8px', margin: '2px 0' }}>
                          {power.name || power.value}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                      Câmbios
                    </label>
                    <select
                      name="exchanges"
                      multiple
                      size="4"
                      value={formulario.exchanges.map(e => e.id)}
                      onChange={handleChangeFormulario}
                      style={{
                        width: '100%',
                        padding: '0.5rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'white',
                        color: '#333',
                        fontSize: '1rem',
                        minHeight: '120px'
                      }}
                    >
                      {exchanges.map((exchange) => (
                        <option key={exchange.id} value={exchange.id} style={{ padding: '4px 8px', margin: '2px 0' }}>
                          {exchange.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Emissões - linha completa */}
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                    Emissões
                  </label>
                  <select
                    name="emissions"
                    multiple
                    size="4"
                    value={formulario.emissions.map(e => e.id)}
                    onChange={handleChangeFormulario}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '8px',
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: 'white',
                      color: '#333',
                      fontSize: '1rem',
                      minHeight: '120px'
                    }}
                  >
                    {emissions.map((emission) => (
                      <option key={emission.id} value={emission.id} style={{ padding: '4px 8px', margin: '2px 0' }}>
                        {emission.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Botões */}
              <div style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '1rem',
                marginTop: '2rem',
                paddingTop: '1rem',
                borderTop: '1px solid rgba(255,255,255,0.1)'
              }}>
                <button
                  type="button"
                  onClick={fecharModal}
                  disabled={loading}
                  style={{
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    fontSize: '1rem'
                  }}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    border: 'none',
                    background: 'white',
                    color: '#001E50',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    fontSize: '1rem',
                    fontWeight: '600'
                  }}
                >
                  {loading ? 'Criando...' : 'Criar Projeto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}    
      </div>
  );
}