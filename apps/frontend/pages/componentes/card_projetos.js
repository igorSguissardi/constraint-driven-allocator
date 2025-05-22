import { useState, useEffect } from "react";
import "../../styles/componentes/card_projeto.css";

export default function CardProjetos({ children }) {
  const projeto = {
    dataFim: "2023-12-31",
    pais: "Brasil",
    id: 1,
    projeto: "XX",
    familia: "VW222/2",
    numeroTestes: 144,
    status: "Em andamento",
    tempoResate: "20 dias",
    descrição:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  };
  const [year, setYear] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="card">
      <div className="card-content">
        <p>{projeto.dataFim}</p>
        <p className="vertical-bar">|</p>
        <div className="card-header">
          <span className="flag" title="Brasil">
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
          {projeto.descrição}
        </div>
      )}
    </div>
  );
}