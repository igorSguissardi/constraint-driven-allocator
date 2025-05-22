import Head from "next/head";
import styles from "../styles/PaginaRequisicoes.css";
import { useState, useEffect } from "react";
import Layout from "./layout";
import SearchBar from "../components/searchBar";
import CardProjetos from "../pages/componentes/card_projetos"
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

                <CardProjetos></CardProjetos>
                <li class="req">Item Two</li>
                <li class="req">Item Three</li>
                <li class="req">Item Four</li>
                <li class="req">Item Four</li>
                <li class="req">Item Four</li>
                <li class="req">Item Four</li>
                <li class="req">Item Four</li>
                <li class="req">Item Four</li>
                <li class="req">Item Four</li>
              </div>
            </div>
          </section>
        </main>
      </body>
    </Layout>
  );
}
