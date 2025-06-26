/**
 * @module CardCarros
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

export default function CardCarros({ projetoData }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleCardClick = () => {
    localStorage.setItem('projetoId', projetoData.id); // salva o id
    router.push('/veiculos'); // navega para a rota sem o id
  };

  const numeroTestes = projetoData?.testesRequisitados ?? 0;
  const statusTexto = projetoData?.status ? "Em andamento" : "Concluído";

  const startDate = new Date(projetoData?.startInvestigationTime).toLocaleDateString();
  const endDate = new Date(projetoData?.endInvestigationTime).toLocaleDateString();

  const phases = projetoData?.phasesTime ? JSON.parse(projetoData.phasesTime) : [];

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
        </div>
      )}
    </div>
  );
}
