/**
 * @module Cards
 * @description
 * Módulo que contém componentes de cartões para diferentes tipos de entidades do sistema.
 * Inclui cards para veículos (VehicleCard), testes (TestCard), projetos (ProjectCard) 
 * e requisições (ReqCard), cada um com suas próprias características e funcionalidades.
 */

/**
 * @component VehicleCard
 * @description Componente que exibe informações detalhadas de um veículo e seus testes associados
 * @param {Object} props
 * @param {Object} props.veiculo - Dados do veículo
 * @param {string} props.veiculo.project - Projeto ao qual o veículo pertence
 * @param {string} props.veiculo.phase - Fase atual do veículo
 * @param {Array} props.veiculo.testsCars - Lista de testes associados ao veículo
 * @param {Function} props.onTestCoupled - Função chamada quando um teste é acoplado ao veículo
 * @returns {JSX.Element} Card com informações do veículo
 */

/**
 * @component TestCard
 * @description Componente que exibe informações básicas de um teste
 * @param {Object} props
 * @param {number} [props.id] - ID do teste
 * @param {string} [props.type] - Tipo do teste
 * @param {number} [props.workdaysLeft] - Dias úteis restantes
 * @returns {JSX.Element} Card com informações do teste
 */

/**
 * @component ProjectCard
 * @description Componente que exibe informações resumidas de um projeto
 * @param {Object} props
 * @param {string} [props.data] - Data do projeto
 * @param {string} [props.país] - País do projeto
 * @param {string} [props.nome] - Nome do projeto
 * @param {string} [props.familia] - Família do veículo
 * @param {number} [props.testes] - Quantidade de testes
 * @param {string} [props.status] - Status do projeto
 * @returns {JSX.Element} Card com informações do projeto
 */

/**
 * @component ReqCard
 * @description Componente que exibe informações de uma requisição
 * @param {Object} props
 * @param {string} [props.data] - Data da requisição
 * @param {string} [props.teste] - Tipo do teste
 * @param {string} [props.motor] - Especificações do motor
 * @param {number} [props.dias] - Dias úteis necessários
 * @returns {JSX.Element} Card com informações da requisição
 */

 // components/cardReq.js
import { useEffect, useState } from "react";
import CustomDropdown from "./dropdown_requisicoes";

export default function VehicleCard({ veiculo, onTestCoupled = () => {} }) {
    const [isDragOver, setIsDragOver] = useState(false);

    const handleDragOver = (e) => {
        // Prevent default to allow drop
        e.preventDefault();
        // Set the dropEffect to move
        e.dataTransfer.dropEffect = "move";
        setIsDragOver(true);
    };
    
    const handleDragLeave = () => {
        setIsDragOver(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragOver(false);
        
        // Get the dragged test's id from dataTransfer
        const testId = e.dataTransfer.getData("testId");
        const testType = e.dataTransfer.getData("testType");
        
        if (testId) {
            console.log(`Dropped test ${testId} (${testType}) on vehicle ${veiculo.id}`);
            
            // Call the API to couple the test with the vehicle
            fetch(`http://localhost:3000/api/cars/${veiculo.id}/couple-request/${testId}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error("Erro ao acoplar teste ao veículo");
                }
                return response.json();
            })
            .then(data => {
                console.log("Teste acoplado com sucesso:", data);
                // Notify the parent component that a test was coupled
                onTestCoupled();
            })
            .catch(error => {
                console.error("Erro ao acoplar teste:", error);
                alert("Erro ao acoplar teste ao veículo. Por favor, tente novamente.");
            });
        }
    };

    return (
        <div 
            className={`req ${isDragOver ? 'drag-over' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            style={{
                transition: 'all 0.3s',
                border: isDragOver ? '2px dashed #001f52' : 'none',
                background: isDragOver ? '#e6eeff' : ''
            }}
        >
            <div className="hbox">
                <div className="vbox align-left" style={{ width: "70%" }}>
                    <div className="hbox" >
                        <div style={{ width: "40%" }}>{veiculo.project.name}</div>
                        <div>|</div>
                        <div style={{ width: "15%" }}>ID: {veiculo.id}</div>
                        <div>|</div>
                        <div style={{ width: "30%" }}>{veiculo.phase.name || "Pré-Serie 2"}</div>
                        <div>|</div>
                        <div style={{ width: "20%" }}><b>Dias:</b> {veiculo.qtd || 80}</div>
                    </div>
                    <img className='carro' src="/car.svg" alt="car" style={{ paddingTop: "20px" }} draggable="false" />
                </div>
                <div className="hbox" style={{ width: "30%" }}>
                    <div className="vbox align-center">
                        <div>Testes:</div>
                        <div className="vbox align-center justify-content-center" style={{ gap: "4px"}}>
                            {(veiculo.requests || []).length > 0 ? (
                                (veiculo.requests || []).map((testCar, index) => (
                                    <TestCard
                                        key={index}
                                        id={testCar.test?.id ?? `${veiculo.id}-${index}`}
                                        type={testCar.test?.name || "Sem nome"}
                                    />
                                ))
                            ) : (
                                <div style={{ fontSize: "0.9rem", color: "#666", padding: "0.5rem" }}>
                                    Arraste testes para acoplar
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function TestCard({ id = -1, type = "Fadiga", workdaysLeft = 3 }) {
    const handleDragStart = (e) => {
        // Set the data for the drag operation
        e.dataTransfer.setData("testId", id);
        e.dataTransfer.setData("testType", type);
        e.dataTransfer.effectAllowed = "move";
    };

    return (
        <div
            className="test"
            draggable="true"
            onDragStart={handleDragStart}
            style={{
                gap: "0.5rem",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                cursor: "grab"
            }}
        >
            <div
                className="info"
                style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    textAlign: "center"
                }}
            >
                <div style={{ width: "100%" }}>Teste de {type}</div>
            </div>
        </div>
    );
}

export function ProjectCard({ editavel = false, data = "01/01/2026", 
    motores = ["Indefinido"], emissoes = ["Indefinido"], responsavel = ["Indefinido"],
    pais = "Brasil", id = -1, nome = "Projeto XX", familia = "VW222/2", testes = 0, status = "aberto", 
    dias = 0, descricao = "Nenhuma descrição fornecida."}) {

    const [open, setOpen] = useState(false);

    let flag

    switch (pais) {
        case "Brasil":
        case "Brazil":
            flag = "🇧🇷"
            break;
        
        case "Alemanha":
            flag = "🇩🇪"
            break;

        case "Argentina":
            flag = "🇦🇷"
            break;
    
        default:
            flag = "?"
            break;
    }

    return (
        <div className="req clickable">
            <div className="hbox">
                    <div className="info" style={{ width: "90%" }}>
                        <div style={{ width: "12%" }}>{data}</div>
                        <div>|</div>
                        <div style={{ width: "10%", fontSize: "2rem"}} title={pais}>{flag}</div>
                        <div>|</div>
                        <div style={{ width: "11%" }}>ID: {id}</div>
                        <div>|</div>
                        <div style={{ width: "28%" }}><b>{nome}</b></div>
                        <div>|</div>
                        <div style={{ width: "11%" }}><b>{familia}</b></div>
                        <div>|</div>
                        <div style={{ width: "11%" }}>Testes: {testes}</div>
                        <div>|</div>
                        <div style={{ width: "6%" }}>{status}</div>
                        <div>|</div>
                        <div style={{ width: "11%" }}><b>Dias:</b> {dias}</div>
                    </div>
                <button 
                    className="dropdown"
                    style={{ width: "10%" }}
                    onClick={() => setOpen((prev) => !prev)}
                    aria-label="Mostrar descrição"
                >
                    <img draggable="false"
                        src="/dropicon.svg"
                        alt="Abrir descrição"
                        className={`dropicon ${open ? "expanded" : "collapsed"}`}
                    />
                </button>
            </div>

            <div className={`addinfo ${open ? "expanded" : "collapsed"}`}>
                {open && (
                    <div>
                        Responsável: {responsavel}<br></br>
                        <br></br>
                        Motores: {motores.join(", ")} <br></br>
                        <br></br>
                        Emissões: {emissoes.join(", ")}<br></br>
                        <br></br>
                        {descricao} <br></br>
                    </div>
                )}
            </div>
            {open && (
                <div className="hbox">
                    <div></div>
                    <button style={{ width: "30rem" }}>Salvar Mudanças</button>
                </div>
            )}
        </div>
    );
}

// Card de Requisição
export function ReqCard({ data = "01/01/2026", teste = "Fadiga", motor = "TSI, auto, 1.4cc, 100kW, EU6", dias = 80}) {
    const [open, setOpen] = useState(false);

      const testOptions = [
    { value: 'fadiga', label: 'Teste de fadiga' },
    { value: 'seguranca', label: 'Teste de Segurança' },
    { value: 'motor', label: 'Teste de Motor' },
    { value: 'acustica', label: 'Teste de Acústica' },
  ];

  const motorOptions = [
    { value: 'tsi1.4', label: 'TSI, auto, 1.4cc, 100KW, EU6' },
    { value: 'v62.0', label: 'V6, manual, 2.0cc, 150KW, EU5' },
    { value: 'eletrico', label: 'Elétrico, 200KW' },
  ];

  const diasUteisOptions = [
    { value: '80', label: '80' },
    { value: '90', label: '90' },
    { value: '100', label: '100' },
    { value: '120', label: '120' },
  ];

    return (
        <div className="req">
            <div className="hbox">
                    <div className="info" style={{ width: "90%" }}>
                        <div style={{ width: "25%" }}>{data}</div>
                        {!open && (
                            <div className="info">
                                <div>|</div>
                                <div style={{ width: "25%" }}>Teste de {teste}</div>
                                <div>|</div>
                                <div style={{ width: "35%" }}>Motor: {motor}</div>
                                <div>|</div>
                                <div style={{ width: "15%" }}><b>Dias:</b> {dias}</div>
                            </div>
                        )}
                    </div>
                <button
                    className="dropdown"
                    style={{ width: "10%" }}
                    onClick={() => setOpen((prev) => !prev)}
                    aria-label="Mostrar descrição"
                >
                    <img draggable="false"
                        src="/dropicon.svg"
                        alt="Abrir descrição"
                        className={`dropicon ${open ? "expanded" : "collapsed"}`}
                    />
                </button>
            </div>
            <div className={`dropdowndiv ${open ? "expanded" : "collapsed"}`}>
                {open && (
                    <div className="hbox">
                        <CustomDropdown
                            label="Teste"
                            name="testesDropdown"
                            options={testOptions}
                            initialValue="fadiga" // Define o valor inicial
                            onChange={console.log("update Teste")}>
                        </CustomDropdown>
                        <div>|</div>
                        <CustomDropdown
                            label="Motor"
                            name="motorDropdown"
                            options={motorOptions}
                            initialValue="tsi1.4"
                            onChange={console.log("update Motor")}>
                        </CustomDropdown>
                        <div>|</div>
                        <CustomDropdown
                            label="Dias úteis"
                            name="diasUteisDropdown"
                            options={diasUteisOptions}
                            initialValue="80"
                            onChange={console.log("update Dias")}>
                        </CustomDropdown>
                    </div>
                )}
            </div>
            {open && (
                <div className="hbox">
                    <button className="orange" style={{ width: "30rem" }}>- Excluir Requisição</button>
                    <button style={{ width: "30rem" }}>Salvar Mudanças</button>
                </div>
            )}
        </div>
    );
}

export function UserCard({ user, onEdit, onDelete }) {

    const [open, setOpen] = useState(false);

    const deleteUser = () => {
        async function deleteUser() {
            try {
                const response = await fetch(`http://localhost:3000/api/users/${user.id}`, {
                    method: 'DELETE',
                });
                if (!response.ok) {
                    throw new Error('Erro ao excluir usuário');
                }
                console.log(`Usuário ${user.name} excluído com sucesso!`);
            } catch (error) {
                console.error('Erro ao excluir usuário:', error);
            }
        }
        deleteUser();
    }
    return (
        <div className="req clickable">
            <div className="hbox">
                    <div className="info" style={{ width: "90%" }}>
                        <div style={{ width: "10%" }}>#{user.id}</div>
                        <div>|</div>
                        <div style={{ width: "30%" }}>{user.email}</div>
                        <div>|</div>
                        <div style={{ width: "30%" }}>{user.name}</div>
                        <div>|</div>
                        <div style={{ width: "30%" }}><b>{user.role === 2 ? "Consolidador" : user.role === 3 ? "Requisitante" : "Admin"}</b></div>
                    </div>
                <button 
                    className="dropdown"
                    style={{ width: "10%" }}
                    onClick={() => setOpen((prev) => !prev)}
                    aria-label="Mostrar descrição"
                >
                    <img draggable="false"
                        src="/dropicon.svg"
                        alt="Abrir descrição"
                        className={`dropicon ${open ? "expanded" : "collapsed"}`}
                    />
                </button>
            </div>

            <div className={`addinfo ${open ? "expanded" : "collapsed"}`}>
                {open && (
                    <div>
                        Email: {user.email} <br></br>
                    </div>
                )}
            </div>
            {open && (
                <div className="hbox">
                    <button onClick={onEdit}>Editar usuário</button>
                    <button className="orange" onClick={deleteUser}>- Excluir usuário</button>
                </div>
            )}
        </div>
    );
}