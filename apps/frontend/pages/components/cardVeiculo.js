import Veiculo from "../veiculo";

// CardVeiculo.jsx
export default function CardVeiculo({ id, type, workdaysLeft, handleDesacoplarTeste }) {
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            fontFamily: 'Inter',
            fontSize: '1.5rem',
            justifyContent: 'space-between',
            width: '100%',
            borderRadius: '0.5rem',
            backgroundColor: '#FFFF',
            gap: '1rem',
            paddingTop: '1.75rem',
            paddingBottom: '1.75rem',
            paddingLeft: '2rem',
            paddingRight: '2rem',
            color: '#001f52'
        }}>
            <p className="card-veiculo__item">Teste de {type}</p>
            <p>|</p>
            <p className="card-veiculo__item"><strong>Dias úteis:</strong> {workdaysLeft}</p>
            <button onClick={() => handleDesacoplarTeste(id)} style={{
                backgroundColor: '#D1703F',
                border: 'none',
                color: '#001f52',
                fontFamily: 'Inter',
                fontSize: '1.5rem',
                padding: '1.5rem',
                borderRadius: '0.5rem'
            }}>
                Desacoplar teste
            </button>
        </div>
    );
}