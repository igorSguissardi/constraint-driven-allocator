// components/cardReq.js
export default function CardReq({ title, children, onButtonClick, buttonLabel = "Click Me" }) {
    return (
        <div className="req">hello!!!!!!!!!!!!!</div>
    );
}

export function TestDrag({ id = -1, type = "Fadiga", workdaysLeft = 3}) {
    return (
        <div className="req">
            <div className="info">
                <div><b>ID:</b> {id}</div>
                <div>|</div>
                <div>Teste de {type}</div>
                <div>|</div>
                <div><b>Dias úteis:</b> {workdaysLeft}</div>
            </div>
        </div>
    );
}