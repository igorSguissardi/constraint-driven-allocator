import { useState, useEffect } from "react";
import "../../styles/componentes/card_requisicao.css";
import "../../styles/componentes/dropdown_requisicoes.css"
import CustomDropdown from "../componentes/dropdown_requisicoes.js"

export default function CardRequisicao({ children,
  dataFim,
  id,
  status,
  tempoResgate,
  descricao,
  teste,
  motor,
  diasUteis,
  opcoesDropdown
  }) {
  const [year, setYear] = useState("");
  const [open, setOpen] = useState(false);

  const motorOptions = opcoesDropdown?.motores || [
    { value: 'tsi14', label: 'TSI 1.4' },
    { value: 'tsi20', label: 'TSI 2.0' }
  ];

  const diasUteisOptions = opcoesDropdown?.diasUteis || [
    { value: '80', label: '80' },
    { value: '90', label: '90' },
    { value: '100', label: '100' }
  ];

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

  return (
    <div className="card">
      <div className="card-content">
        <p>{dataFim}</p>  
        <p className="vertical-bar">|</p>
        <div className="card-header">
          <CustomDropdown
          label="Teste"
          name="testesDropdown"
          options={testOptions}
          initialValue={teste} // Define o valor inicial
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