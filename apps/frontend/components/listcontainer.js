// components/ListContainer.js
export default function ListContainer({ title, children, onButtonClick, buttonLabel = "Click Me" }) {
  return (
    <main className="content">
      <div className="title">{title}</div>
      <section className="workspace">
        <div className="top">
          <button onClick={onButtonClick}>{buttonLabel}</button>
        </div>
        <div className="listcollection">
          {children}
        </div>
      </section>
    </main>
  );
}

export function DoubleListContainer({ title, children, onButtonClick, buttonLabel = "Click Me" }) {
  return (
    <main className="content">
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
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}
