// components/cardReq.js
export default function CardReq({ title, children, onButtonClick, buttonLabel = "Click Me" }) {
    return (
        <div className="req">
            <div className="infobox" style={{width: "100%"}}>
                <div className="info" style={{width: "80%"}}>
                    <div style={{width: "20%"}}><b>ID:</b> 1</div>
                    <div>|</div>
                    <div style={{width: "40%"}}>Teste de a</div>
                    <div>|</div>
                    <div style={{width: "30%"}}><b>Dias úteis:</b> 1</div>
                </div>
            </div>
        </div>
    );
}

export function TestDrag({ id = -1, type = "Fadiga", workdaysLeft = 3}) {
    return (
        <div className="req" style={{minHeight: "3rem"}}>
            <div className="info">
                <div style={{width: "20%"}}><b>ID:</b> {id}</div>
                <div>|</div>
                <div style={{width: "40%"}}>Teste de {type}</div>
                <div>|</div>
                <div style={{width: "30%"}}><b>Dias úteis:</b> {workdaysLeft}</div>
            </div>
        </div>
    );
}