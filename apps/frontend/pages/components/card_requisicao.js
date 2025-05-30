/**
 * @module CardRequisicao
 * @description 
 * Componente responsável por exibir e gerenciar requisições de testes em formato de card.
 * Mostra informações detalhadas sobre a requisição, incluindo dados do teste,
 * especificações do motor, datas e permite ações de edição e visualização expandida.
 */

/**
 * @component
 * @param {Object} props
 * @param {Object} props.requisicao - Dados da requisição de teste
 * @param {number} props.requisicao.id - ID único da requisição
 * @param {string} props.requisicao.testType - Tipo do teste
 * @param {string} props.requisicao.testClassification - Classificação do teste
 * @param {string} props.requisicao.phase - Fase do teste
 * @param {Object} props.requisicao.engine - Dados do motor
 * @param {string} props.requisicao.engine.name - Nome/modelo do motor
 * @param {string} props.requisicao.engine.displacement - Cilindrada do motor
 * @param {string} props.requisicao.engine.power - Potência do motor
 * @param {number} props.requisicao.workDays - Dias úteis necessários
 * @param {string} props.requisicao.local - Local do teste
 * @param {string} props.requisicao.bodyType - Tipo da carroceria
 * @param {string} props.requisicao.transmission - Tipo de transmissão
 * @param {string} props.requisicao.emission - Nível de emissão
 * @returns {JSX.Element} Card da requisição com todas as informações e interatividade
 */

import { useState, useEffect, useMemo } from "react";
import "../../styles/componentes/card_requisicao.css";
import "../../styles/componentes/dropdown_requisicoes.css";
import CustomDropdown from "./dropdown_requisicoes.js";

export default function CardRequisicao({ requisicao }) {
  const [testOptions, setTestOptions] = useState([]);
  const [motorOptions, setMotorOptions] = useState([]);
  const [diasUteis, setDiasUteis] = useState(String(requisicao?.workingDays || ""));
  const [selectedTest, setSelectedTest] = useState(requisicao?.test?.id ? String(requisicao.test.id) : "");
  const [selectedMotor, setSelectedMotor] = useState(requisicao?.engine?.id ? String(requisicao.engine.id) : "");
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    fetch("http://localhost:3000/api/tests")
      .then(res => res.json())
      .then(data => {
        let options = data.map(test => ({
          value: String(test.id),
          label: test.name
        }));
        if (requisicao?.test && !options.some(opt => opt.value === String(requisicao.test.id))) {
          options = [
            { value: String(requisicao.test.id), label: requisicao.test.name },
            ...options
          ];
        }
        setTestOptions(options);
      })
      .catch(() => setTestOptions([]));

    fetch("http://localhost:3000/api/engines")
      .then(res => res.json())
      .then(data => {
        let options = data.map(engine => ({
          value: String(engine.id),
          label: engine.name
        }));
        if (requisicao?.engine && !options.some(opt => opt.value === String(requisicao.engine.id))) {
          options = [
            { value: String(requisicao.engine.id), label: requisicao.engine.name },
            ...options
          ];
        }
        setMotorOptions(options);
      })
      .catch(() => setMotorOptions([]));
  }, [requisicao]);

  useEffect(() => {
    setDiasUteis(String(requisicao?.workingDays || ""));
    setSelectedTest(requisicao?.test?.id ? String(requisicao.test.id) : "");
    setSelectedMotor(requisicao?.engine?.id ? String(requisicao.engine.id) : "");
  }, [requisicao]);

  const handleTestChange = (value) => {
    setSelectedTest(value);
  };

  const handleMotorChange = (value) => {
    setSelectedMotor(value);
  };

  const handleDiasUteisChange = (value) => {
    setDiasUteis(value);
  };

  const deleteRequest = async () => {
    try {
      const token = localStorage.getItem('token') ||
                    localStorage.getItem('authToken') ||
                    sessionStorage.getItem('token');
      if (!token) {
        alert("Usuário não autenticado.");
        return;
      }
      await fetch(`http://localhost:3000/api/requests/${requisicao.id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
          // ou "Authorization": token,
          // ou "x-auth-token": token,
        },
      });
      alert("Requisição excluída com sucesso!");
      setOpen(false);
    } catch (error) {
      console.error("Erro ao excluir requisição:", error);
      alert(`Erro ao excluir requisição: ${error.message}`);
    }
  };

  const handleSave = async () => {
    try {
      // Alternativas para obter o token
      const token = localStorage.getItem('token') || 
                    localStorage.getItem('authToken') || 
                    sessionStorage.getItem('token');
      
      if (!token) {
        alert("Usuário não autenticado.");
        return;
      }

      const selectedTestLabel = testOptions.find(opt => opt.value === selectedTest)?.label;
      const selectedMotorLabel = motorOptions.find(opt => opt.value === selectedMotor)?.label;

      // Diferentes formatos de header de autorização para testar
      const headers = {
        "Content-Type": "application/json",
        // Teste estas variações:
        "Authorization": `Bearer ${token}`,
        // ou "Authorization": token,
        // ou "x-auth-token": token,
      };

      console.log('Token sendo enviado:', token); // Para debug

      // Atualizar Request
      const requestResponse = await fetch(`http://localhost:3000/api/requests/${requisicao.id}`, {
        method: "PUT",
        headers,
        body: JSON.stringify({
          workingDays: Number(diasUteis),
          engineId: Number(selectedMotor),
          testId: Number(selectedTest),
        }),
      });

      if (!requestResponse.ok) {
        throw new Error(`Erro na requisição: ${requestResponse.status} - ${requestResponse.statusText}`);
      }

      // Atualizar Engine
      const engineResponse = await fetch(`http://localhost:3000/api/requests/${requisicao.id}`, {
        method: "PUT",
        headers,
        body: JSON.stringify({ engineId: Number(selectedMotor) }),
      });

      if (!engineResponse.ok) {
        throw new Error(`Erro ao atualizar engine: ${engineResponse.status}`);
      }

      // Atualizar Test
      const testResponse = await fetch(`http://localhost:3000/api/requests/${requisicao.id}`, {
        method: "PUT",
        headers,
        body: JSON.stringify({ testId: Number(selectedTest) }),
      });

      if (!testResponse.ok) {
        throw new Error(`Erro ao atualizar test: ${testResponse.status}`);
      }

      alert("Alterações salvas com sucesso!");
      setEditMode(false);
    } catch (error) {
      console.error("Erro ao salvar alterações:", error);
      alert(`Erro ao salvar alterações: ${error.message}`);
    }
  };

  const diasUteisOptions = useMemo(() => {
    return [
      { value: String(requisicao?.workingDays), label: String(requisicao?.workingDays) },
      { value: '80', label: '80' },
      { value: '90', label: '90' },
      { value: '100', label: '100' },
      { value: '120', label: '120' },
    ].filter((opt, idx, arr) => arr.findIndex(o => o.value === opt.value) === idx);
  }, [requisicao?.workingDays]);

  return (
    <div className="card">
      <div className="card-content">
        {!editMode ? (
          <div className="info-container">
            <div className="card-start-data">
              <p>{requisicao?.project?.endInvestigationTime?.slice(0, 10)}</p>
            </div>
            <p className="vertical-bar">|</p>
            <div className="info-item">
              <strong>Teste:</strong> {requisicao?.test?.name}
            </div>
            <p className="vertical-bar">|</p>
            <div className="info-item2">
              <strong>Dias úteis:</strong> {requisicao?.workingDays}
            </div>
            <p className="vertical-bar">|</p>
            <div className="info-item3">
              <strong>Motor:</strong> {requisicao?.engine?.name}
            </div>
            <button
              className="action-btn"
              onClick={() => setEditMode(true)}
            >
              Editar
            </button>
          </div>
        ) : (
          <div className="edit-container">
            <div className="card-header">
              <CustomDropdown
                label="Teste"
                name="testesDropdown"
                options={testOptions}
                value={selectedTest}
                onChange={handleTestChange}
              />
            </div>
            <p className="vertical-bar">|</p>
            <div className="card-header">
              <CustomDropdown
                label="Dias úteis"
                name="diasUteisDropdown"
                options={diasUteisOptions}
                value={diasUteis}
                onChange={handleDiasUteisChange}
              />
            </div>
            <p className="vertical-bar">|</p>
            <div className="card-header">
              <CustomDropdown
                label="Motor"
                name="motorDropdown"
                options={motorOptions}
                value={selectedMotor}
                onChange={handleMotorChange}
              />
            </div>
            <button
              className="btn-salvar"
              style={{ marginRight: 8 }}
              onClick={handleSave}
            >
              Salvar
            </button>
            <button
              className="action-btn cancel"
              onClick={() => setEditMode(false)}
            >
              Cancelar
            </button>
          </div>
        )}
        <button
          className="dropdown-btn"
          onClick={() => setOpen(prev => !prev)}
          aria-label="Mostrar descrição"
        >
          <img
            src={open ? "/dropicon.svg" : "/dropicon_open.svg"}
            alt="Abrir descrição"
            className="dropicon"
          />
        </button>
      </div>
      {open && (
        <div className="descricao-dropdown">
          <div className="botoes-container">
            <button className="btn-excluir" onClick={() => deleteRequest()}>
              — Excluir Requisição
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
