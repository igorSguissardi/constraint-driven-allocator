import Head from "next/head";
import styles from "../styles/PaginaRequisicoes.module.css";
import { useState, useEffect } from "react";
import Layout from "./layout";
import CardRequisicao from "../pages/componentes/card_requisicao";
import DropdownReq from "./componentes/dropdown_requisicoes";
// Depois adicionar a página em css

export default function PaginaRequisicoes() {
  const [year, setYear] = useState("");

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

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
