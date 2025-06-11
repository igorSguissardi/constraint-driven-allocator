/**
 * @module ListContainer
 * @description Módulo que fornece componentes para criar containers de lista
 * com títulos e botões de ação. Suporta layouts simples e duplos para
 * exibição de conteúdo em formato de lista.
 */

/**
 * @function ListContainer
 * @param {Object} props
 * @param {string} props.title - Título do container
 * @param {React.ReactNode} props.children - Conteúdo da lista
 * @param {Function} props.onButtonClick - Handler para clique no botão
 * @param {string} [props.buttonLabel="Botão"] - Texto do botão
 * @param {boolean} [props.searchbar=false] - Flag para mostrar barra de busca
 * @returns {JSX.Element} Container com título e conteúdo
 */

import { TestCard, TestDrag } from "./cards";

// components/ListContainer.js
export default function ListContainer({ title, children, onButtonClick, buttonLabel, searchbar = false, color, btncolor}) {
  return (
    <div className="content">
      <div className="title">{title}</div>
      <section className={`workspace ${color}`}>
        <div className="top">
          {/* <form style={{width: "60%"}}>
            <input type="text" name="search" placeholder="Buscar..."></input>
          </form> */}
          {buttonLabel && (
            <button className={btncolor} style={{width: "40%"}} onClick={onButtonClick}>{buttonLabel}</button>
          )}
        </div>
        <div className="listcollection">
          {children}
        </div>
      </section>
    </div>
  );
}

export function DoubleListContainer({ title, children, onButtonClick, buttonLabel = "Click Me" }) {
  return (
    <div className="content">
      <div className="title">{title}</div>
      <div className="double-workspace">
        <section className="workspace">
          <div className="top">
            <button onClick={onButtonClick}>{buttonLabel}</button>
          </div>
          <div className="listcollection">
            {children}
          </div>
        </section>
        <section className="workspace">
          <div className="top" style={{ color: "white" }}>
            Testes sem Veículos
          </div>
          <div className="listcollection">
            <div className="list">
              <TestCard id={5} type="Rota B"></TestCard>
              <TestCard id={8} type="Segurança"></TestCard>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
