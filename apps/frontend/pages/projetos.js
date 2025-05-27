import React, { useState, useEffect, useRef } from 'react';
import styles from '../styles/projetos.module.css';

export default function Projetos() {
  const [projetoSelecionado, setProjetoSelecionado] = useState(null);
  const cardRef = useRef(null);

  const projetos = [
    {
      id: 23,
      data: '01/01/2026',
      pais: '🇩🇪',
      nome: 'Projeto XX',
      familia: 'VW222/2',
      testes: 144,
      status: 'vermelho',
      tempoRestante: 20,
      descricao: 'Informações do projeto...',
    },
    {
      id: 24,
      data: '01/01/2026',
      pais: '🇧🇷',
      nome: 'Projeto YY',
      familia: 'VW333/1',
      testes: 98,
      status: 'verde',
      tempoRestante: 10,
      descricao: 'Informações do projeto...',
    }
  ];

  const fecharProjeto = (id) => {
    alert(`Projeto ${id} fechado manualmente!`);
    // Aqui você pode disparar a lógica do algoritmo após o fechamento
  };

  // Detectar clique fora
  useEffect(() => {
    function handleClickFora(event) {
      if (cardRef.current && !cardRef.current.contains(event.target)) {
        setProjetoSelecionado(null);
      }
    }

    if (projetoSelecionado) {
      document.addEventListener('mousedown', handleClickFora);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickFora);
    };
  }, [projetoSelecionado]);

  return (
    <div>
      <h2 className={styles.titulo}>Projetos ({projetos.length})</h2>
      <div className={styles.container}>
      
      <button className={styles.botaoNovoProjeto}>+ Criar novo Projeto</button>

      <div className={styles.listaProjetos}>
        {projetos.map((projeto, index) => {
          const isSelecionado = projetoSelecionado?.id === projeto.id;

          return (
            <div
              key={index}
              ref={isSelecionado ? cardRef : null}
              className={`${styles.cardProjeto} ${projeto.status === 'vermelho' ? styles.projetoFechado : styles.projetoAberto}`}
              onClick={() => !isSelecionado && setProjetoSelecionado(projeto)}
            >
              {/* Parte fixa no topo */}
              <div className={styles.topoProjeto}>
                <span>{projeto.data}</span>

                <span>{projeto.pais}</span>
                <span>ID: <strong>{projeto.id}</strong></span>
                <span>Projeto <strong>{projeto.nome}</strong></span>
                <span>Família <strong>{projeto.familia}</strong></span>
                <span>Testes já requisitados: <strong>{projeto.testes}</strong></span>
                <span className={styles.status}>
                  <span className={projeto.status === 'vermelho' ? styles.vermelho : styles.verde}></span>
                </span>
                <span>Tempo restante: <strong>{projeto.tempoRestante} dias</strong></span>
              </div>

              {/* Área expandida com textarea e botão */}
              {isSelecionado && (
                <div className={styles.detalhesProjeto}>
                  <textarea
                    className={styles.textoDescricao}
                    value={projeto.descricao}
                    readOnly
                  />
                  <button
                    className={styles.botaoFecharProjeto}
                    onClick={(e) => {
                      e.stopPropagation();
                      fecharProjeto(projeto.id);
                      setProjetoSelecionado(null);
                    }}
                  >
                    Fechar Projeto
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
    </div>
  );
}
