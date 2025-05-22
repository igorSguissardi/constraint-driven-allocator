"use client";

import { useState } from "react";

function SearchBar({ onSearch, placeholder = "Seach..." }) {
  // Armazenar o estado digitado pelo usuário
  const [searchText, setSearchTerm] = useState("");

  //Atualiza o estado quando o usuário digita
  const handleInputChange = (event) => {
    setSearchText(event.target.value);
  };

  //função de quando o botão é clicado
  const handleButtonClick = () => {
    // Chama a função de callback passada como prop com o texto atual
    onSearch(searchText);
  };

  // Função para lidar com o pressionamento da tecla Enter
  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      onSearch(searchText);
    }
  };

  // JSX que será renderizado
  return (
    <div className="top">
      <input
        type="text"
        placeholder={placeholder}
        value={searchText}
        onChange={handleInputChange}
        onKeyDown={handleKeyPress}
      />
    </div>
  );
}

export default SearchBar; // Exporta o componente para ser usado em outros arquivos
