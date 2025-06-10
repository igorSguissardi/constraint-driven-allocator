export function EditUserModal({ user, onClose, onConfirm }) {
    return (
        <div className="modal-backdrop">
            <div className="modal">
                <h2>Editar usuário #{user.uid}</h2>
                <div><br></br></div>
                <p>Cargo:</p>
                <select className="dropdown" defaultValue={user.cargo}>
                    <option value="Consolidador">Consolidador</option>
                    <option value="Requisitante">Requisitante</option>
                </select>
                <div><br></br></div>
                <p>Nome:</p>
                <input className="fill" value={user.nome}></input>
                <div><br></br></div>
                <p>Email:</p>
                <input className="fill" value={user.email}></input>
                <div><br></br></div>
                <p>Senha:</p>
                <input className="fill"></input>
                <div><br></br></div>
                <div className="hbox">
                    <button className="gray" onClick={onClose}>Cancelar</button>
                    <button onClick={onConfirm}>Confirmar</button>
                </div>
            </div>
        </div>
    );
}

export function CreateUserModal({ onClose, onConfirm }) {
    return (
        <div className="modal-backdrop">
            <div className="modal">
                <h2>Criar Usuário</h2>
                <div><br></br></div>
                <p>Cargo:</p>
                <select className="dropdown">
                    <option value="consolidador">Consolidador</option>
                    <option value="requisitante">Requisitante</option>
                </select>
                <div><br></br></div>
                <p>Nome:</p>
                <input className="fill"></input>
                <div><br></br></div>
                <p>Email:</p>
                <input className="fill"></input>
                <div><br></br></div>
                <p>Senha:</p>
                <input className="fill"></input>
                <div><br></br></div>
                <div className="hbox">
                    <button className="gray" onClick={onClose}>Cancelar</button>
                    <button onClick={onConfirm}>Confirmar</button>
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
