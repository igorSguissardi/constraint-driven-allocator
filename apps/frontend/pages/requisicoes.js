import Head from "next/head";
import styles from "../styles/PaginaRequisicoes.css";
import { useState, useEffect, use } from "react";
import Layout from "./layout";
import CardRequisicao from "./components/card_requisicao";
import DropdownReq from "./components/dropdown_requisicoes";
// Depois adicionar a página em css

export default function PaginaRequisicoes() {
  const [year, setYear] = useState("");
  const [requisicoes, setRequisicoes] = useState([]);

  useEffect(() => {
    const id = localStorage.getItem('projetoId');
    if (!id) return;

    async function fetchRequisicoes() {
      try {
        const response = await fetch(`http://localhost:3000/api/requests/project/${id}`);
        if (!response.ok) {
          throw new Error("Erro ao buscar requisições");
        }
        const data = await response.json();
        // Adiciona log para ver o que está vindo da API
        console.log("Requisições recebidas:", data);
        setRequisicoes(data);
      } catch (error) {
        console.error("Erro ao buscar requisições:", error);
      }
    }

    fetchRequisicoes();
  }, []);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);


  return (
    <Layout>
      <body>
        <main class="content">
          <div class="title">{requisicoes[0]?.project?.name || "Projeto"}</div>
          <section class="workspace">
            <div class="top">
              <div class="topnav">
                <input type="text" placeholder="Buscar..."></input>
              </div>
              <button>Adicionar Requisição</button>
            </div>
            <div class="listcollection">
              <div class="list">
                {requisicoes.map((req) => (
                  <CardRequisicao key={req.id} requisicao={req} />
                ))}
              </div>
            </div>
          </section>
        </main>
      </body>
    </Layout>
  );
}
