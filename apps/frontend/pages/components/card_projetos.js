/**
 * @module CardProjetos
 * @description 
 * Componente responsável por exibir informações detalhadas de um projeto em formato de card.
 * Apresenta dados como data de início e término, localização, nome do projeto, família,
 * quantidade de testes requisitados e status. Permite expandir para mostrar informações
 * adicionais como usuário responsável, fases e motores do projeto.
 */

/**
 * @component
 * @param {Object} props
 * @param {Object} props.projetoData - Dados completos do projeto
 * @param {number} props.projetoData.id - ID único do projeto
 * @param {string} props.projetoData.name - Nome do projeto
 * @param {string} props.projetoData.local - Localização do projeto
 * @param {string} props.projetoData.model - Modelo/família do veículo
 * @param {number} props.projetoData.testesRequisitados - Número de testes já requisitados
 * @param {boolean} props.projetoData.status - Status atual do projeto
 * @param {string} props.projetoData.startInvestigationTime - Data de início do projeto
 * @param {string} props.projetoData.endInvestigationTime - Data de término do projeto
 * @param {string} props.projetoData.phasesTime - JSON string com as fases do projeto
 * @param {Object} props.projetoData.user - Dados do usuário responsável
 * @param {Array} props.projetoData.projectsEngines - Lista de motores associados ao projeto
 * @returns {JSX.Element} Card do projeto com todas as informações e interatividade
 */

import { useState } from "react";
import { useRouter } from 'next/router';
import "../../styles/componentes/card_projeto.css";

export default function CardProjetos({ projetoData }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleCardClick = () => {
    localStorage.setItem('projetoId', projetoData.id); // salva o id
    router.push('/requisicoes'); // navega para a rota sem o id
  };

  const numeroTestes = projetoData?.testesRequisitados ?? 0;
  const statusTexto = projetoData?.status ? "Em andamento" : "Concluído";

  const startDate = new Date(projetoData?.startInvestigationTime).toLocaleDateString();
  const endDate = new Date(projetoData?.endInvestigationTime).toLocaleDateString();

  const phases = projetoData?.phasesTime ? JSON.parse(projetoData.phasesTime) : [];
  
  // Função para rodar o algoritmo
  const runAlgorithm = async () => {
    try {
      setLoading(true);
      // Pega o ID do projeto do localStorage ou usa o ID do projeto atual
      const projectId = localStorage.getItem('projetoId') || projetoData.id;
      console.log('Executando algoritmo para o projeto ID:', projectId);
      
      // Em vez de abrir em nova janela, chamamos nossa API route que funciona como proxy
      const response = await fetch(`/api/run-algorithm?projectId=${projectId}&classifications=1`);
      
      if (!response.ok) {
        // Tratamento de erro mais robusto
        let errorMessage = 'Falha ao executar o algoritmo';
        
        try {
          const errorData = await response.json();
          console.error('Resposta de erro completa:', errorData);
          if (errorData.message) {
            errorMessage = errorData.message;
          }
        } catch (jsonError) {
          console.error('Erro ao analisar resposta JSON:', jsonError);
          // Se falhar o parse JSON, tentamos obter o texto bruto
          const errorText = await response.text().catch(() => '');
          if (errorText) {
            errorMessage += `: ${errorText}`;
          }
        }
        
        throw new Error(errorMessage);
      }
      
      const result = await response.json();
      alert('Algoritmo executado com sucesso!');
      console.log('Resultado:', result);
    } catch (error) {
      console.error('Erro ao executar o algoritmo:', error);
      
      // Mensagem de erro mais amigável e detalhada
      let mensagemErro = `Erro ao executar o algoritmo: ${error.message}`;
      
      // Verificações adicionais para erros comuns
      if (error.message.includes('status: 400')) {
        mensagemErro += '\n\nPossíveis causas: formato de dados incorreto ou parâmetros inválidos.';
      } else if (error.message.includes('status: 404')) {
        mensagemErro += '\n\nPossíveis causas: endpoint não encontrado ou projeto não existe.';
      } else if (error.message.includes('status: 5')) {
        mensagemErro += '\n\nPossíveis causas: erro no servidor do algoritmo. Verifique se o serviço está rodando na porta 5002.';
      }
      
      alert(mensagemErro);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card clickable" onClick={handleCardClick}>
      <div className="card-content">
        <div className="card-start-data" >
          <p>Início: {startDate}</p>
        </div>
        <p className="vertical-bar">|</p>
        <div className="card-header">
          <span className="flag" title={projetoData?.local}>
            🇧🇷
          </span>
        </div>
        <p className="vertical-bar">|</p>
        <div className="card-name">
          <p>Projeto: {projetoData?.name}</p>
        </div>
        <p className="vertical-bar">|</p>
        <div className="card-data">
          <p>Família: {projetoData?.model}</p>
        </div>
        <p className="vertical-bar">|</p>
        <div className="card-numero-testes ">
          <p>Testes já requisitados: {numeroTestes}</p>
        </div>
        <p className="vertical-bar">|</p>
        <div className="card-header">
          {projetoData?.status && (
            <span className="status-dot" title="Em andamento"></span>
          )}
        </div>
        <p className="vertical-bar">|</p>
        <div className="card-status">
          <p>Status: {statusTexto}</p>
        </div>
        <p className="vertical-bar">|</p>
        <div className="card-tempo-resate">
          <p>Término: {endDate}</p>
        </div>

        <button
          className="dropdown-btn"
          onClick={(e) => {
            e.stopPropagation();
            setOpen((prev) => !prev);
          }}
          aria-label="Mostrar descrição"
        >
          <img
            src={open ? "/dropicon.svg" : "/dropicon_open.svg"}
            alt="Abrir descrição"
            className="dropicon"
            style={{ width: 20, height: 20 }}
          />
        </button>
      </div>

      {open && (
        <div className="descricao-dropdown">
          <p>Usuário responsável: {projetoData?.user?.name}</p>
          <p>Fases: {phases.join(", ")}</p>

          {projetoData?.projectsEngines.length > 0 && (
            <p>
              Motores: {projetoData.projectsEngines.map(pe => pe.engine.name).join(", ")}
            </p>
          )}
          
          {/* Botão para rodar o algoritmo */}
          <div className="algorithm-button-container">
            <button 
              className="algorithm-button"
              onClick={(e) => {
                e.stopPropagation(); // Previne que o clique propague para o card
                runAlgorithm();
              }}
              disabled={loading}
            >
              {loading ? 'Processando...' : 'Rodar Algoritmo'}
            </button>
          </div>
        </div>
      )}
      
      {/* Estilos adicionais para o botão */}
      <style jsx>{`
        .algorithm-button-container {
          display: flex;
          justify-content: flex-end;
          margin-top: 15px;
        }
        
        .algorithm-button {
          background-color: #4A7DCF;
          color: white;
          border: none;
          border-radius: 4px;
          padding: 10px 15px;
          cursor: pointer;
          font-size: 14px;
          transition: background-color 0.2s;
        }
        
        .algorithm-button:hover {
          background-color: #3A6CBF;
        }
        
        .algorithm-button:disabled {
          background-color: #cccccc;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}
