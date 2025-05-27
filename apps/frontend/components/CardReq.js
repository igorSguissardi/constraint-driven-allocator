// components/cardReq.js
export default function VehicleCard({ name = "Veículo Dummy", id = 42, fase = "Pré-Serie 2", dias = 80}) {
    return (
        <div className="req">
            <div className="hbox">
                <div className="vbox align-left" style={{width: "70%"}}>
                    <div className="info">
                        <div style={{width: "30%"}}>{name}</div>
                        <div>|</div>
                        <div style={{width: "20%"}}>ID: {id}</div>
                        <div>|</div>
                        <div style={{width: "30%"}}>{fase}</div>
                        <div>|</div>
                        <div style={{width: "20%"}}><b>Dias:</b> {dias}</div>
                    </div>
                    <img className='carro' src="/car.svg" alt="car" style={{paddingTop: "20px"}} draggable="false"/>
                </div>
                <div className="info" style={{width: "30%"}}>
                    <div className="vbox align-center">
                        <div>Testes:</div>
                        <div>
                            teste teste teste teste teste teste teste teste teste <br></br>
                            teste teste teste teste teste teste teste teste teste <br></br>
                            teste teste teste teste teste teste teste teste teste <br></br>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function TestCard({ id = -1, type = "Fadiga", workdaysLeft = 3}) {
    return (
        <div className="req" style={{minHeight: "3rem"}}>
            <div className="info">
                <div style={{width: "20%"}}><b>ID:</b> {id}</div>
                <div>|</div>
                <div style={{width: "40%"}}>Teste de {type}</div>
                <div>|</div>
                <div style={{width: "30%"}}><b>Dias:</b> {workdaysLeft}</div>
            </div>
        </div>
    );
}

// export function Card({dropdown = false}) {
//     <div className="req">
//         <div className="infobox" style={{width: "100%"}}>
//             <div className="info" style={{width: "80%"}}>
//                 <div style={{width: "20%"}}><b>ID:</b> 1</div>
//                 <div>|</div>
//                 <div style={{width: "40%"}}>Teste de a</div>
//                 <div>|</div>
//                 <div style={{width: "30%"}}><b>Dias úteis:</b> 1</div>
//             </div>
//         </div>
//     </div>
// }