/**
 * @module Requisicoes
 * @description
 * Página que gerencia as requisições de testes de um projeto.
 * Permite visualização, criação e edição de requisições,
 * além de fornecer funcionalidades de filtragem e organização.
 */

/**
 * @component
 * @description
 * Componente principal da página de requisições.
 * Funcionalidades:
 * - Listagem de requisições do projeto
 * - Criação de novas requisições
 * - Edição de requisições existentes
 * - Filtragem e busca de requisições
 * - Integração com API para manipulação de dados
 * 
 * @returns {JSX.Element} Página com lista de requisições e funcionalidades de gerenciamento
 */

import Head from "next/head";
import { useState, useEffect } from "react";
import Layout from "./layout";
import CardRequisicao from "./components/card_requisicao";
import DropdownReq from "./components/dropdown_requisicoes";
import style from "../styles/PaginaRequisicoes.css";

// Componente do popup para criar requisição
function CriarRequisicaoPopup({ onClose, onCreate }) {
  const [tests, setTests] = useState([]);
  const [engines, setEngines] = useState([]);
  const [displacements, setDisplacements] = useState([]);
  const [powers, setPowers] = useState([]);
  const [exchanges, setExchanges] = useState([]);
  const [emissions, setEmissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [checkboxes, setCheckboxes] = useState({
    Virtual: false,
    Virtual: false,
    Bancada: false
  })

  // Estados do formulário
  const [formData, setFormData] = useState({
    testId: '',
    description: '',
    workingDays: '',
    phase: '',
    classification: '',
    carbody: false,
    local: '',
    engineId: '',
    displacementId: '',
    powerId: '',
    exchangeId: '',
    emissionId: '',
    destructive: false,
    simulacaoVirtual: false,
    simulacaoFisica: false,
    testeBancada: false,
  });

  useEffect(() => {
    // Carregar dados das APIs
    const fetchOptions = async () => {
      try {
        const [tst, eng, displ, pow, exch, emis] = await Promise.all([
          fetch('http://localhost:3000/api/tests').then(res => res.json()),
          fetch('http://localhost:3000/api/engines').then(res => res.json()),
          fetch('http://localhost:3000/api/displacements').then(res => res.json()),
          fetch('http://localhost:3000/api/powers').then(res => res.json()),
          fetch('http://localhost:3000/api/exchanges').then(res => res.json()),
          fetch('http://localhost:3000/api/emissions').then(res => res.json())
        ]);
        setTests(tst || []);
        setEngines(eng || []);
        setDisplacements(displ || []);
        setPowers(pow || []);
        setExchanges(exch || []);
        setEmissions(emis || []);
      } catch (error) {
        console.error('Erro ao buscar dados:', error);
        // Definir arrays vazios em caso de erro
        setTests([]);
        setEngines([]);
        setDisplacements([]);
        setPowers([]);
        setExchanges([]);
        setEmissions([]);
      }
    };

    fetchOptions();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Verificar se existe projetoId no localStorage
      const projetoId = typeof window !== 'undefined' ? localStorage.getItem('projetoId') : null;
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      
      if (!projetoId) {
        throw new Error('ID do projeto não encontrado');
      }
      
      const requestData = {
        testId: parseInt(formData.testId),
        projectId: parseInt(projetoId),
        workingDays: parseInt(formData.workingDays),
        description: formData.description,
        phase: parseInt(formData.phase), // Convertendo para número
        classification: formData.classification,
        carbody: formData.carbody,
        local: formData.local,
        engineId: parseInt(formData.engineId),
        displacementId: parseInt(formData.displacementId),
        powerId: parseInt(formData.powerId),
        exchangeId: parseInt(formData.exchangeId),
        emissionId: parseInt(formData.emissionId),
        destructive: formData.destructive,
        simulacaoVirtual: formData.simulacaoVirtual,
        simulacaoFisica: formData.simulacaoFisica,
        testeBancada: formData.testeBancada

      };

      const response = await fetch('http://localhost:3000/api/requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` })
        },
        body: JSON.stringify(requestData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Erro ao criar requisição');
      }

      const novaRequisicao = await response.json();
      onCreate(novaRequisicao);
      onClose();
    } catch (error) {
      console.error('Erro ao criar requisição:', error);
      alert(`Erro ao criar requisição: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  //Função para lidar com as mudanças das checkboxes;
  const handleCheckboxChange = (name, value) => {
    setCheckboxes(prev => ({
      ...prev, 
      [name]: value
    }))
  }

  const CheckboxSimNao = ({label, name, value, onChange}) => {
    return(
      <div className="mb-4">
        <div className="flex gap-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {label}
          </label>
          <label className="flex itemns-center cursor-pointer">
            <input
            type="radio"
            name={name}
            value="sim"
            checked={value ==='sim'}
            onChange={(e) => onChange(name, e.target.value)}
            className="mr-2 text-blue-600 focusring-blue-500"
            />
            <span className="text-sm">Sim</span>
          </label>
          <label className="flex items-center cursor-pointer">
            <input
            type="radio"
            name={name}
            value="nao"
            checked={value === 'nao'}
            onChange={(e) => onChange(name, e.target.value)}
            className="mr-2-text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm">Não</span>
          </label>
        </div>
      </div>
    )
  }

  return (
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
        <h2 style={{ margin: 0, color: 'white', fontSize: '1.5rem' }}>Criar Nova Requisição</h2>
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            fontSize: '1.5rem',
            cursor: 'pointer',
            padding: '0.5rem'
          }}
        >
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gap: '1.5rem' }}> 
          {/* Primeira fileira */}
          <div className="border-b-border-gray-200 pb-4 mb-4">
            
            <CheckboxSimNao
            label="Simulação Virtual?"
            name="Virtual"
            value={checkboxes.Virtual}
            onChange={handleCheckboxChange}
          />
          
          <CheckboxSimNao
            label="Requer aprovação?"
            name="Virtual"
            value={checkboxes.Virtual}
            onChange={handleCheckboxChange}
          />
          
          <CheckboxSimNao
            label="Executar em produção?"
            name="Bancada"
            value={checkboxes.Bancada}
            onChange={handleCheckboxChange}
          />
          </div>

          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Teste
              </label>
              <select
                name="testId"
                value={formData.testId}
                onChange={handleInputChange}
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
                <option value="">Selecione o teste</option>
                {tests.map((item) => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Dias Úteis
              </label>
              <input
                type="number"
                name="workingDays"
                placeholder="Ex: 10"
                value={formData.workingDays}
                onChange={handleInputChange}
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

          {/* Descrição - linha completa */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
              Descrição
            </label>
            <textarea
              name="description"
              placeholder="Ex: Teste de desempenho do motor XYZ"
              value={formData.description}
              onChange={handleInputChange}
              required
              rows={3}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'white',
                color: '#333',
                fontSize: '1rem',
                resize: 'vertical',
                fontFamily: 'inherit'
              }}
            />
          </div>

          {/* Segunda fileira */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Fase
              </label>
              <select
                name="phase"
                value={formData.phase}
                onChange={handleInputChange}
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
                <option value="">Selecione a fase</option>
                <option value="1">Tepoll</option>
                <option value="2">Exclusive</option>
                <option value="3">Durability</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Classificação
              </label>
              <input
                type="text"
                name="classification"
                placeholder="Ex: TE-Pool"
                value={formData.classification}
                onChange={handleInputChange}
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

          {/* Terceira fileira */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Local
              </label>
              <select
                name="local"
                value={formData.local}
                onChange={handleInputChange}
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
                <option value="México">México</option>
                <option value="Argentina">Argentina</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="checkbox"
                  name="carbody"
                  checked={formData.carbody}
                  onChange={handleInputChange}
                  id="carbody"
                  style={{ transform: 'scale(1.2)' }}
                />
                <label htmlFor="carbody" style={{ color: 'white', fontWeight: '600' }}>
                  Carbody
                </label>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="checkbox"
                  name="destructive"
                  checked={formData.destructive}
                  onChange={handleInputChange}
                  id="destructive"
                  style={{ transform: 'scale(1.2)' }}
                />
                <label htmlFor="destructive" style={{ color: 'white', fontWeight: '600' }}>
                  Destrutivo
                </label>
              </div>
            </div>
          </div>

          {/* Selects dos componentes */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Motor
              </label>
              <select
                name="engineId"
                value={formData.engineId}
                onChange={handleInputChange}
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
                <option value="">Selecione o motor</option>
                {engines.map((item) => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Cilindrada
              </label>
              <select
                name="displacementId"
                value={formData.displacementId}
                onChange={handleInputChange}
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
                <option value="">Selecione a cilindrada</option>
                {displacements.map((item) => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Potência
              </label>
              <select
                name="powerId"
                value={formData.powerId}
                onChange={handleInputChange}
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
                <option value="">Selecione a potência</option>
                {powers.map((item) => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Câmbio
              </label>
              <select
                name="exchangeId"
                value={formData.exchangeId}
                onChange={handleInputChange}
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
                <option value="">Selecione o câmbio</option>
                {exchanges.map((item) => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Emissão - linha completa */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
              Emissão
            </label>
            <select
              name="emissionId"
              value={formData.emissionId}
              onChange={handleInputChange}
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
              <option value="">Selecione a emissão</option>
              {emissions.map((item) => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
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
            onClick={onClose}
            style={{
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(255,255,255,0.1)',
              color: 'white',
              cursor: 'pointer',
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
            {loading ? 'Criando...' : 'Criar Requisição'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function PaginaRequisicoes() {
  const [year, setYear] = useState("");
  const [requisicoes, setRequisicoes] = useState([]);
  const [showCreatePopup, setShowCreatePopup] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Função para adicionar nova requisição à lista após criar
  const handleNovaRequisicao = (novaReq) => {
    setRequisicoes((prev) => [...prev, novaReq]);
    setShowCreatePopup(false);
  };

  useEffect(() => {
    // Aguardar o lado do cliente para acessar localStorage
    if (typeof window === 'undefined') return;
    
    const id = localStorage.getItem('projetoId');
    if (!id) {
      setError('ID do projeto não encontrado');
      setLoading(false);
      return;
    }

    async function fetchRequisicoes() {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`http://localhost:3000/api/requests/project/${id}`);
        if (!response.ok) {
          throw new Error(`Erro HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        console.log("Requisições recebidas:", data);
        
        // Garantir que data é um array
        setRequisicoes(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Erro ao buscar requisições:", error);
        setError(error.message);
        setRequisicoes([]);
      } finally {
        setLoading(false);
      }
    }

    fetchRequisicoes();
  }, []);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  // Renderizar estado de loading
  if (loading) {
    return (
      <Layout>
        <Head>
          <title>Requisições do Projeto</title>
        </Head>
        <main className="content">
          <div className="title">Carregando...</div>
          <section className="workspace">
            <div style={{ padding: '2rem', textAlign: 'center' }}>
 
            </div>
          </section>
        </main>
      </Layout>
    );
  }

  // Renderizar estado de erro
  if (error) {
    return (
      <Layout>
        <Head>
          <title>Requisições do Projeto</title>
        </Head>
        <main className="content">
          <div className="title">Erro</div>
          <section className="workspace">
            <div style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>
              Erro ao carregar requisições: {error}
            </div>
          </section>
        </main>
      </Layout>
    );
  }

  return (
    <Layout>
      <Head>
        <title>Requisições do Projeto</title>
      </Head>
      <main className="content">
        <div className="title">
          {requisicoes.length > 0 && requisicoes[0]?.project?.name 
            ? requisicoes[0].project.name 
            : "Projeto"}
        </div>
        <section className="workspace">
          <div className="top">
            <div className="topnav">
              <input type="text" placeholder="Buscar..." />
            </div>
            <button className="botao-requisicao" onClick={() => setShowCreatePopup(true)}>
              Adicionar Requisição
            </button>
          </div>
          
          {/* Modal Overlay */}
          {showCreatePopup && (
            <div
              style={{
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
                  setShowCreatePopup(false);
                }
              }}
            >
              <CriarRequisicaoPopup
                onClose={() => setShowCreatePopup(false)}
                onCreate={handleNovaRequisicao}
              />
            </div>
          )}
          
          <div className="listcollection">
            <div className="list">
              {requisicoes.length > 0 ? (
                requisicoes.map((req) => (
                  <CardRequisicao key={req.id} requisicao={req} />
                ))
              ) : (
                <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}