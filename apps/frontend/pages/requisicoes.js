import Head from "next/head";
import "../styles/PaginaRequisicoes.css";
import { useState, useEffect } from "react";
import Layout from "./layout";
import CardRequisicao from "../pages/componentes/card_requisicao";
import DropdownReq from "./componentes/dropdown_requisicoes";

export default function PaginaRequisicoes() {
  const [year, setYear] = useState("");

  const [carros, setCarros] = useState([]);
  const [carregando, setCarregando] = useState(false)

  const [opcoesDropdown, setOpcoesDropdown] = useState({
    teste:[],
    motores:[],
    status:[]
  });


  useEffect(() => {
    setYear(new Date().getFullYear());

    carregarCarros();
    //Por ele estar com as dependências vazias ele executa apenas uma vez;
  }, []);

  async function buscarDados() {
    try {
      setCarregando(true)

      //busca paralela de dados
      const [carrosRes, testesRes, motoresRes] = await Promise.all([
        fetch('http://localhost:3000/api/cars'),
        fetch('http://localhost:3000/api/testes'),
        fetch('http://localhost:3000/api/motores')
      ])

      const carrosData = await carrosRes.json()
      const testesData = await testesRes.json();
      const motoresData = await motoresRes.json();

      setCarros(carrosData);
      
      // Formata as opções para o dropdown
      setOpcoesDropdown({
        testes: testesData.map(teste => ({
          value: teste.id || teste.codigo,
          label: teste.nome || teste.descricao
        })),
        motores: motoresData.map(motor => ({
          value: motor.id || motor.codigo,
          label: motor.nome || motor.modelo
        })),
        status: [
          { value: 'em_andamento', label: 'Em andamento' },
          { value: 'concluido', label: 'Concluído' },
          { value: 'pausado', label: 'Pausado' }
        ]
      });
      
    } catch (erro) {
      console.error('Erro:', erro);
      // Define opções padrão em caso de erro
      setOpcoesDropdown({
        testes: [
          { value: 'seguranca', label: 'Teste de Segurança' },
          { value: 'fadiga', label: 'Teste de Fadiga' },
          { value: 'motor', label: 'Teste de Motor' },
          { value: 'acustica', label: 'Teste de Acústica' }
        ],
        motores: [
          { value: 'tsi14', label: 'TSI 1.4' },
          { value: 'tsi20', label: 'TSI 2.0' }
        ],
        status: [
          { value: 'em_andamento', label: 'Em andamento' },
          { value: 'concluido', label: 'Concluído' }
        ]
      });
    } finally {
      setCarregando(false);
    }
  }


  async function carregarCarros() {
    setCarregando(true) // começa o loading

    const carrosData = await buscarCarros();
    

    setCarros(carrosData); //Salva no estado
    setCarros(false);    
  }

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
                {carregando? (
                  <p> Carregando carros...</p>
                ):(
                  carros.map((carro) => (
                    <CardRequisicao 
                    key={carro.id}
                    id={carro.id}
                    dataFim={carro.createdAt || "..."}
                    status={carro.status || "..."}
                    tempoResgate={carro.tempoResgate || "..."}
                    descricao={carro.descricao || carro.model}
                    teste={carro.teste || "..."}
                    motor={carro.motor || "..."}
                    diasUteis={carro.diasUteis || "..."}
                    opcoesDropdown={opcoesDropdown}
                  />
                  ))
                )}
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
