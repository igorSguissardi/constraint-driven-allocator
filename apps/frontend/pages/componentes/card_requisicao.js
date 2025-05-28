import { useState, useEffect } from "react";
import styles from "../../styles/componentes/card_requisicao.module.css";
import dropdownStyles from "../../styles/componentes/dropdown_requisicoes.module.css"
import CustomDropdown from "../componentes/dropdown_requisicoes.js"

export default function CardRequisicao({ children }) {
  const projeto = {
    dataFim: "2023-12-31",
    id: 1,
    status: "Em andamento",
    tempoResate: "20 dias",
    descrição:
      "Lorem ipsum dolor ",
  };
  const [year, setYear] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  
  //Aqui começa o desenvolvimento do dropdown:
  const handleTestChange = (value) => {
    console.log('Teste selecionado:', value);
    // Aqui você faria algo com o valor, como atualizar o estado de um formulário
  };

  const handleMotorChange = (value) => {
    console.log('Motor selecionado:', value);
  };

  const handleDiasUteisChange = (value) => {
    console.log('Dias úteis selecionado:', value);
  };

  const testOptions = [
    { value: 'fadiga', label: 'Teste de fadiga' },
    { value: 'seguranca', label: 'Teste de Segurança' },
    { value: 'motor', label: 'Teste de Motor' },
    { value: 'acustica', label: 'Teste de Acústica' },
  ];

  const motorOptions = [
    { value: 'tsi1.4', label: 'TSI, auto, 1.4cc, 100KW, EU6' },
    { value: 'v62.0', label: 'V6, manual, 2.0cc, 150KW, EU5' },
    { value: 'eletrico', label: 'Elétrico, 200KW' },
  ];

  const diasUteisOptions = [
    { value: '80', label: '80' },
    { value: '90', label: '90' },
    { value: '100', label: '100' },
    { value: '120', label: '120' },
  ];

  return (
    <div className="card">
      <div className="card-content">
        <p>{projeto.dataFim}</p>
        <p className="vertical-bar">|</p>
        <div className="card-header">
          <CustomDropdown
          label="Teste"
          name="testesDropdown"
          options={testOptions}
          initialValue="fadiga" // Define o valor inicial
          onChange={handleTestChange}
        />
        </div>
        <p className="vertical-bar">|</p>

      <CustomDropdown
        label="Dias úteis"
        name="diasUteisDropdown"
        options={diasUteisOptions}
        initialValue="80"
        onChange={handleDiasUteisChange}
      />
      
      <p className="vertical-bar">|</p>

      <CustomDropdown
        label="Motor"
        name="motorDropdown"
        options={motorOptions}
        initialValue="tsi1.4"
        onChange={handleMotorChange}
      />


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
        <div style={{ display: 'flex', gap: '10px', marginTop: '20px', width: '100%', justifyContent: 'flex-end' }}>
                    <button style={{
                      backgroundColor: '#E08040', /* Cor laranja */
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      padding: '10px 15px',
                      cursor: 'pointer',
                      fontSize: '14px'
                    }}>
                      — Excluir Requisição
                    </button>
                    <button style={{
                      backgroundColor: '#4A7DCF', /* Cor azul */
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      padding: '10px 15px',
                      cursor: 'pointer',
                      fontSize: '14px'
                    }}>
                      Salvar Mudanças
                    </button>
                  </div>
      </div>
    )}
    </div>
  );
};