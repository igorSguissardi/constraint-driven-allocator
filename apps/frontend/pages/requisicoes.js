import Head from "next/head";
import styles from "../styles/PaginaRequisicoes.css";
import { useState, useEffect } from "react";
import Layout from "./layout";
import CardRequisicao from "../pages/componentes/card_requisicao";
import DropdownReq from "./componentes/dropdown_requisicoes";
import { error } from "console";

export default function PaginaRequisicoes() {
  const [year, setYear] = useState("");

  const [carros, setCarros] = useState([]);
  const [carregando, setCarregando] = useState(false)

  useEffect(() => {
    setYear(new Date().getFullYear());

    carregarCarros();
    //Por ele estar com as dependências vazias ele executa apenas uma vez;
  }, []);
  //roda de forma assíncrona
  async function buscarCarros() {
    try{

      //requisição pro back-end
      const resposta = await fetch('http://localhost:3000/api/cars')

      // verifica se a resposta foi bem sucedida
      if(!resposta.ok) {
        throw new Error("Erro ao buscar carros");
      }

      //Converte a resposta pra JSON
      const carros = await resposta.json();

      //retorna os dados
      return carros;
      
    } catch(error) {
      //Trata possíveis erros
      console.error('Erro', error);
      return[]
    }
    }
  function exibirCarros(carros) {
    const container = document.getElementById('li')
  }
    
  }

  return (
    <Layout>
      <body>
        <main class="content">
          <div class="title">Projeto 1</div>
          <section class="workspace">
            <div class="top">
              <div class="topnav">
                <input type="text" placeholder="Buscar..."></input>
              </div>
              <button>Adicionar Requisição</button>
            </div>
            <div class="listcollection">
              <div class="list">
                <CardRequisicao></CardRequisicao>
                <CardRequisicao></CardRequisicao>
                <CardRequisicao></CardRequisicao>
                <CardRequisicao></CardRequisicao>
                <CardRequisicao></CardRequisicao>
              </div>
            </div>
          </section>
        </main>
      </body>
    </Layout>
  );
}
