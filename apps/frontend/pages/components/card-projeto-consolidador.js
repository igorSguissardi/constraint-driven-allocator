/**
 * @module CardProjetoConsolidador
 * @description 
 * Componente responsável por exibir as informações de um projeto na visão do consolidador.
 * Apresenta dados como nome do projeto, status, datas de início e fim, fases disponíveis,
 * e botões de ação para gerenciamento do projeto.
 */

/**
 * @component
 * @param {Object} props
 * @param {Object} props.projetoData - Dados do projeto a ser exibido
 * @param {string} props.projetoData.name - Nome do projeto
 * @param {string} props.projetoData.local - Local do projeto
 * @param {string} props.projetoData.model - Modelo/família do veículo
 * @param {boolean} props.projetoData.status - Status atual do projeto
 * @param {string} props.projetoData.startDate - Data de início do projeto
 * @param {string} props.projetoData.endDate - Data de término do projeto
 * @param {Function} props.onEditClick - Função chamada ao clicar no botão de editar
 * @param {Function} props.onDeleteClick - Função chamada ao clicar no botão de deletar
 * @returns {JSX.Element} Card do projeto com todas as informações e ações disponíveis
 */

import { useState } from 'react';

export default function CardProjetos({ projeto }) {
  const [open, setOpen] = useState(false);
  const [descricao, setDescricao] = useState(projeto.descrição || '');

  const handleDescricaoChange = (e) => {
    setDescricao(e.target.value);
  };

  return (
    <div className="card clickable">
      <div className="card-content">
        <p>{projeto.dataFim}</p>
        <p className="vertical-bar">|</p>
        <div className="card-header">
          <span className="flag" title={projeto.pais}>
            {projeto.pais === 'Argentina' ? '🇦🇷' : projeto.pais === 'Alemanha' ? '🇩🇪' : '🇧🇷'}
          </span>
        </div>
        <p className="vertical-bar">|</p>
        <p>{projeto.projeto}</p>
        <p className="vertical-bar">|</p>
        <p>Família: {projeto.familia}</p>
        <p className="vertical-bar">|</p>
        <p>Testes já requisitados: {projeto.numeroTestes}</p>
        <p className="vertical-bar">|</p>
        <div className="card-header">
          {projeto.status === "Em andamento" && (
            <span className="status-dot" title="Em andamento"></span>
          )}
        </div>
        <p className="vertical-bar">|</p>
        <p>Status: {projeto.status}</p>
        <p className="vertical-bar">|</p>
        <p>Tempo restante: {projeto.tempoResate}</p>
        <button
          className="dropdown-btn"
          onClick={() => setOpen(prev => !prev)}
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
          <textarea
            value={descricao}
            onChange={handleDescricaoChange}
            className="descricao-editavel"
            placeholder="Digite a descrição do projeto..."
          />
        </div>
      )}

      <style jsx>{`
        .card {
          background-color: white;
          border-radius: 8px;
          padding: 16px;
          margin: 12px auto;
          width: 97%;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .card-content {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
        }

        .vertical-bar {
          margin: 0 6px;
          color: #ccc;
        }

        .flag {
          font-size: 20px;
        }

        .status-dot {
          display: inline-block;
          width: 10px;
          height: 10px;
          background-color: #3a6edb;
          border-radius: 50%;
          margin-right: 6px;
        }

        .dropicon {
          cursor: pointer;
        }

        .dropdown-btn {
          background: none;
          border: none;
          cursor: pointer;
        }

        .descricao-dropdown {
          margin-top: 12px;
        }

        .descricao-editavel {
          width: 95%;
          padding: 10px;
          min-height: 100px;
          resize: vertical;
          font-size: 14px;
          border: 1px solid #ccc;
          border-radius: 6px;
          background-color: #fdfdfd;
          color: #333;
        }
          
      `}</style>
    </div>
  );
}
