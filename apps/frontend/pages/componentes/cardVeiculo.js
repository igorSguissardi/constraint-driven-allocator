// CardVeiculo.jsx
export default function CardVeiculo() {
    // Dados estáticos de exemplo
    const id = 105;
    const title = 'Teste de fadiga';
    const diasUteis = 80;

    return (
        <div style={{ display: 'flex', alignItems: 'center', fontFamily: 'Inter', 
                                fontSize: '1.5rem', justifyContent: 'space-between', width: '100%', borderRadius: '0.5rem', 
                                backgroundColor: '#FFFF', gap: '1rem', paddingLeft: '2rem', paddingRight: '2rem',
                                color: '#001f52', fontFamily: 'Inter'}}>

            <p style={{}}>ID: {id}</p>
            <p style={{}}>|</p>
            <p className="card-veiculo__item">{title}</p>
            <p style={{}}>|</p>
            <p className="card-veiculo__item"><strong>Dias úteis:</strong> {diasUteis}</p>
            <button style={{ backgroundColor: '#D1703F', border: 'none', color: '#001f52', fontFamily: 'Inter', fontSize: '1.5rem', padding: '0.5rem 1rem', borderRadius: '0.5rem' }}>
                ---- Desacoplar teste
            </button>
        </div>
    );
}