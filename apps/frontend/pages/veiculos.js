import Head from 'next/head';
import { useState, useEffect } from 'react';
import Layout from './layout';
import ListContainer, { DoubleListContainer } from './components/listcontainer';
import VehicleCard from './components/cards';
import { useRouter } from 'next/router';


export default function Home() {
  const [year, setYear] = useState('');
  const [veiculos, setVeiculos] = useState([]);
  const router = useRouter();

  useEffect(() => {
    async function fetchVeiculos() {
      try {
        const response = await fetch("http://localhost:3000/api/cars/project/1");
        if (!response.ok) {
          throw new Error("Erro ao buscar veículos");
        }
        const data = await response.json();
        setVeiculos(data);
      } catch (error) {
        console.error("Erro ao buscar veículos:", error);
      }
    }
    fetchVeiculos();
  });

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleCardClick = (veiculoId) => {
    localStorage.setItem('veiculoId', veiculoId);
    router.push('/veiculo');
  };

  return (
    <Layout>
        <DoubleListContainer title="Projeto 1" buttonLabel="+ Criar veículo" onButtonClick={() => console.log('Button clicked!')}>
          <div className="list">
            {veiculos.map((veiculo) => (
              <div
                key={veiculo.id}
                onClick={() => handleCardClick(veiculo.id)}
                style={{ width: "100%", cursor: "pointer" }}
              >
                <VehicleCard veiculo={veiculo} />
              </div>
            ))}
          </div>
        </DoubleListContainer>
    </Layout>
  );
}
