import { useState, useEffect } from 'react';

export function EditUserModal({ user, onClose, onConfirm }) {
    // Estados locais para edição dos campos
    const [nome, setNome] = useState(user.nome || "");
    const [email, setEmail] = useState(user.email || "");
    const [senha, setSenha] = useState(""); // senha não vem preenchida
    const [cargo, setCargo] = useState(user.cargo || "");

    const handleEdit = () => {
        fetch(`http://localhost:3000/api/users/${user.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: nome,
                email: email,
                password: senha,
                role: cargo ? parseInt(cargo, 10) : null
            })
        })
            .then(response => response.json())
            .then(data => {
                console.log("Usuário editado:", data);
                if (onConfirm) onConfirm();
            })
            .catch(error => {
                console.error("Erro ao editar usuário:", error);
            });
    };


    return (
        <div className="modal-backdrop">
            <div className="modal">
                <h2>Editar usuário #{user.uid}</h2>
                <div><br></br></div>
                <p>Cargo:</p>
                <select
                    className="dropdown"
                    value={cargo}
                    onChange={e => setCargo(e.target.value)}
                >
                    <option value="2">Consolidador</option>
                    <option value="3">Requisitante</option>
                </select>
                <div><br></br></div>
                <p>Nome:</p>
                <input className="fill" value={nome} onChange={e => setNome(e.target.value)} />
                <div><br></br></div>
                <p>Email:</p>
                <input className="fill" value={email} onChange={e => setEmail(e.target.value)} />
                <div><br></br></div>
                <p>Senha:</p>
                <input className="fill" value={senha} onChange={e => setSenha(e.target.value)} />
                <div><br></br></div>
                <div className="hbox">
                    <button className="gray" onClick={onClose}>Cancelar</button>
                    <button onClick={handleEdit}>Confirmar</button>
                </div>
            </div>
        </div>
    );
}

export function CreateUserModal({ onClose, onConfirm }) {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('consolidador');

    const criarUsuario = () => {
        fetch("http://localhost:3000/api/users", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name,
                email,
                password,
                role
            })
        })
            .then(response => response.json())
            .then(data => {
                console.log("Usuário criado:", data);
                onConfirm();
            })
            .catch(error => {
                console.error("Erro ao criar usuário:", error);
            });
    }

     

    return (
        <div className="modal-backdrop">
            <div className="modal">
                <h2>Criar Usuário</h2>
                <div><br></br></div>
                <p>Cargo:</p>
                <select
                    className="dropdown"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                >
                    <option value="2">Consolidador</option>
                    <option value="3">Requisitante</option>
                </select>
                <div><br></br></div>
                <p>Nome:</p>
                <input className="fill" value={name} onChange={(e) => setName(e.target.value)}></input>
                <div><br></br></div>
                <p>Email:</p>
                <input className="fill" value={email} onChange={(e) => setEmail(e.target.value)}></input>
                <div><br></br></div>
                <p>Senha:</p>
                <input className="fill" value={password} onChange={(e) => setPassword(e.target.value)}></input>
                <div><br></br></div>
                <div className="hbox">
                    <button className="gray" onClick={onClose}>Cancelar</button>
                    <button onClick={criarUsuario}>Confirmar</button>
                </div>
            </div>
        </div>
    );
}

export function ConfirmationModal({ target, onClose, onConfirm }) {
    return (
        <div className="modal-backdrop">
            <div className="modal">
                <h2>Excluir {target} permanentemente?</h2>
                <div>Essa ação não poderá ser desfeita!</div>
                <div><br></br></div>
                <div className="hbox">
                    <button className="gray" onClick={onClose}>Cancelar</button>
                    <button className="orange" onClick={onConfirm}>Confirmar</button>
                </div>
            </div>
        </div>
    );
}

export function CreateVehicleModal({ date = "2026-01-01", onClose, onConfirm }) {
    const [startDate, setStartDate] = useState(date);
    const [endDate, setEndDate] = useState(date);
    const [workingDays, setWorkingDays] = useState(0);

    useEffect(() => {
        const countWorkingDays = (start, end) => {
            const startDateObj = new Date(start);
            const endDateObj = new Date(end);
            let count = 0;

            for (
                let dt = new Date(startDateObj);
                dt <= endDateObj;
                dt.setDate(dt.getDate() + 1)
            ) {
                const day = dt.getDay();
                if (day !== 0 && day !== 6) { // 0 = domingo, 6 = sábado
                    count++;
                }
            }
            return count;
        };

        if (startDate && endDate) {
            setWorkingDays(countWorkingDays(startDate, endDate));
        }
    }, [startDate, endDate]);

    return (
        <div className="modal-backdrop">
            <div className="modal">
                <h2>Criar Veículo</h2>
                <div><br /></div>
                <div>Fase:</div>
                <select className='dropdown fill'>
                    <option value="">Escolha uma Fase</option>
                    <option value="Pré-serie 1">Pré-serie 1</option>
                    <option value="Pré-serie 2">Pré-serie 2</option>
                    <option value="Pré-serie 3">Pré-serie 3</option>
                    <option value="Protótipo">Protótipo</option>
                </select>
                <div><br /></div>
                <div>Motor:</div>
                <select className='dropdown fill'>
                    <option value="">Preencher esse select!!!</option>
                </select>
                <div><br /></div>
                <div>Período útil:</div>
                <div><br /></div>
                <div style={{display:"flex", flexDirection:"row", gap:"10%"}}>
                    <div>
                        <div className='hbox'>
                            Início
                            <input
                                type="date"
                                value={startDate}
                                min={date}
                                max={endDate}
                                onChange={(e) => setStartDate(e.target.value)}
                            />
                        </div>

                        <div className='hbox'>
                            Fim
                            <input
                                type="date"
                                value={endDate}
                                min={startDate}
                                onChange={(e) => setEndDate(e.target.value)}
                            />
                        </div>
                    </div>
                    <div>
                        Dias úteis = 
                        <h2>{workingDays}</h2>
                    </div>
                </div>

                <div><br/><br/></div>
                <div className="hbox">
                    <button className="gray" onClick={onClose}>Cancelar</button>
                    <button onClick={onConfirm}>Confirmar</button>
                </div>
            </div>
        </div>
    );
}
