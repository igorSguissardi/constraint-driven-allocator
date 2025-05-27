import { useState, useEffect } from "react";

export default function CardProjeto() {
  const [projeto, setProjeto] = useState({
    dataFim: "2023-12-31",
    pais: "Brasil",
    id: 1,
    projeto: "XX",
    familia: "VW222/2",
    numeroTestes: 144,
    status: "Em andamento",
    tempoResate: "20 dias",
    descrição:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  });

  const [open, setOpen] = useState(false);

  const handleDescricaoChange = (e) => {
    setProjeto((prev) => ({
      ...prev,
      descrição: e.target.value,
    }));
  };

  return (
    <div className="card">
      <div className="card-content">
        <p>{projeto.dataFim}</p>
        <p className="vertical-bar">|</p>
        <div className="card-header">
          <span className="flag" title={projeto.pais}>
            🇧🇷
          </span>
        </div>
        <p className="vertical-bar">|</p>
        <p>Projeto: {projeto.projeto}</p>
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
          onClick={() => setOpen((prev) => !prev)}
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
            value={projeto.descrição}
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
          width: 90%;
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
