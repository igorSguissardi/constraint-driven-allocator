/* import"../../styles/componentes/dropdown_requisicoes.css"

export default function DropdownReq() {
    return(
        <div name="dropdown">
            <label for="testes">Testes:</label>
            <select name="" id="testes">
                <option value="segurança">Teste de Segurança</option>
                <option value="fadiga">Teste de Fadiga</option>
                <option value="motor">Teste de Motor</option>
                <option value="acustica">Teste de Acústica</option>
            </select>
        </div>
    )
} */
// apps/frontend/components/CustomDropdown.js
import React, { useState, useEffect, useRef } from 'react';
import '../../styles/componentes/dropdown_requisicoes.css'; // Importa o CSS

const CustomDropdown = ({ label, name, options, initialValue, onChange }) => {
  const [selectedValue, setSelectedValue] = useState(initialValue || (options.length > 0 ? options[0].value : ''));
  const selectRef = useRef(null);
  const displayRef = useRef(null);
  const containerRef = useRef(null);

  // Atualiza o display quando o valor selecionado muda
  useEffect(() => {
    if (selectRef.current && displayRef.current) {
      const selectedOption = Array.from(selectRef.current.options).find(
        (option) => option.value === selectedValue
      );
      if (selectedOption) {
        displayRef.current.textContent = selectedOption.textContent;
      }
    }
  }, [selectedValue, options]);

  // Lida com a mudança no select nativo
  const handleChange = (event) => {
    const newValue = event.target.value;
    setSelectedValue(newValue);
    if (onChange) {
      onChange(newValue); // Chama a função onChange passada via prop
    }
  };

  // Lida com o foco/blur para aplicar a classe 'focused' para a seta
  const handleFocus = () => {
    if (containerRef.current) {
      containerRef.current.classList.add('focused');
    }
  };

  const handleBlur = () => {
    if (containerRef.current) {
      // Pequeno atraso para permitir que o clique na opção seja processado antes de remover o foco
      setTimeout(() => {
        containerRef.current.classList.remove('focused');
      }, 150);
    }
  };

  return (
    <div className="custom-dropdown-wrapper">
      <label htmlFor={name} className="custom-dropdown-label">
        {label}:
      </label>
      <div className="custom-dropdown-container" ref={containerRef}>
        <select
          id={name}
          name={name}
          className="custom-dropdown-select"
          value={selectedValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          ref={selectRef}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="custom-dropdown-display" ref={displayRef}>
          {/* O texto inicial será definido pelo useEffect */}
        </div>
        <div className="custom-dropdown-arrow"></div>
      </div>
    </div>
  );
};

export default CustomDropdown;