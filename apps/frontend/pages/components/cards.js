// components/cardReq.js
import { useState } from "react";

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

export function ProjectCard({ data = "01/01/2026", país = "BR", id = 3, nome = "Projeto XX", familia = "VW222/2", testes = 42, status = "aberto", dias = 80}) {
    const [open, setOpen] = useState(false);

    return (
        <div className="req">
            <div className="hbox">
                    <div className="info" style={{ width: "90%" }}>
                        <div style={{ width: "10%" }}>{data}</div>
                        <div>|</div>
                        <div style={{ width: "5%" }}>{país}</div>
                        <div>|</div>
                        <div style={{ width: "5%" }}>ID: {id}</div>
                        <div>|</div>
                        <div style={{ width: "10%" }}><b>{nome}</b></div>
                        <div>|</div>
                        <div style={{ width: "10%" }}><b>{familia}</b></div>
                        <div>|</div>
                        <div style={{ width: "10%" }}>Testes: {testes}</div>
                        <div>|</div>
                        <div style={{ width: "10%" }}>{status}</div>
                        <div>|</div>
                        <div style={{ width: "10%" }}><b>Dias:</b> {dias}</div>
                    </div>
                <button
                    className="dropdown"
                    style={{ width: "10%" }}
                    onClick={() => setOpen((prev) => !prev)}
                    aria-label="Mostrar descrição"
                >
                    <img
                        src="/dropicon.svg"
                        alt="Abrir descrição"
                        className={`dropicon ${open ? "expanded" : "collapsed"}`}
                    />
                </button>
            </div>

            <div className={`addinfo ${open ? "expanded" : "collapsed"}`}>
                {open && (
                    <div>
                        blablabla muito texto muito texto muito texto muito texto muito texto
                        blablabla muito texto muito texto muito texto muito texto muito texto
                        blablabla muito texto muito texto muito texto muito texto muito texto
                        blablabla muito texto muito texto muito texto muito texto muito texto
                    </div>
                )}
            </div>
            {open && (
                <div className="hbox">
                    <div></div>
                    <button style={{width: "30rem"}}>Salvar Mudanças</button>
                </div>
                )}
        </div>
    );
}

export function ReqCard({ data = "01/01/2026", teste = "Fadiga", motor = "TSI, auto, 1.4cc, 100kW, EU6", dias = 80}) {
    const [open, setOpen] = useState(false);

    return (
        <div className="req">
            <div className="hbox">
                    <div className="info" style={{ width: "90%" }}>
                        <div style={{ width: "25%" }}>{data}</div>
                        <div>|</div>
                        <div style={{ width: "25%" }}>Teste de {teste}</div>
                        <div>|</div>
                        <div style={{ width: "35%" }}>ID: {motor}</div>
                        <div>|</div>
                        <div style={{ width: "15%" }}><b>Dias:</b> {dias}</div>
                    </div>
                <button
                    className="dropdown"
                    style={{ width: "10%" }}
                    onClick={() => setOpen((prev) => !prev)}
                    aria-label="Mostrar descrição"
                >
                    <img
                        src="/dropicon.svg"
                        alt="Abrir descrição"
                        className={`dropicon ${open ? "expanded" : "collapsed"}`}
                    />
                </button>
            </div>

            <div className={`addinfo ${open ? "expanded" : "collapsed"}`}>
                {open && (
                    <div>
                        blablabla muito texto muito texto muito texto muito texto muito texto
                        blablabla muito texto muito texto muito texto muito texto muito texto
                        blablabla muito texto muito texto muito texto muito texto muito texto
                        blablabla muito texto muito texto muito texto muito texto muito texto
                    </div>
                )}
            </div>
            {open && (
                <div className="hbox">
                    <button className="orange" style={{width: "30rem"}}>- Excluir Requisição</button>
                    <button style={{width: "30rem"}}>Salvar Mudanças</button>
                </div>
                )}
        </div>
    );
}