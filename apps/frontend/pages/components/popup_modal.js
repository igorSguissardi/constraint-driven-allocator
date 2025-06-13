import { useState } from 'react';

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
