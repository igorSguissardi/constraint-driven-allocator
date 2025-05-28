"use client";

import { type } from "os";
import { useState } from "react";

export function SearchBar() {
    return(
      <div class="topnav">
        <input type="text" placeholder="Buscar..."></input>
      </div>
      );   
}

export default SearchBar; // Exporta o componente para ser usado em outros arquivos
