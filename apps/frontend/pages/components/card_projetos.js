import { useState } from "react";
import { useRouter } from 'next/router';
import "../../styles/componentes/card_projeto.css";

export default function CardProjetos({ projetoData }) {
  const [open, setOpen] = useState(false);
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

  return (
    <div className="card" onClick={handleCardClick}>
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
