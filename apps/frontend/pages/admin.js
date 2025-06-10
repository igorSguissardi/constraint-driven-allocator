import Head from 'next/head';
import { useState, useEffect } from 'react';
import Layout from './layout';
import ListContainer from './components/listcontainer';
import { UserCard } from './components/cards';
import { CreateUserModal, EditUserModal } from './components/popup_modal';
import { ConfirmationModal } from './components/popup_modal';


let dummyUser = {
  uid: -1,
  nome: "John Doe",
  email: "johndoe@email.com",
  cargo: "Consolidador"
}
let dummyUser2 = {
  uid: -2,
  nome: "Jane Doe",
  email: "janedoe@email.com",
  cargo: "Requisitante"
}

export default function Home() {
  const [year, setYear] = useState('');
  const [deletingUser, setDeletingUser] = useState(null); // null = modal fechado
  const [editingUser, setEditingUser] = useState(null); // null = modal fechado
  const [creatingUser, setCreatingUser] = useState(null); // null = modal fechado
  const [confirmation, setConfirmation] = useState(null); // null = modal fechado
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/users");
        const data = await response.json();
        setUsers(data);
        console.log(data);
      } catch (error) {
        console.error("Erro ao buscar usuários:", error);
      }
    }
    fetchUsers();
  }, []);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
<Layout>
  <ListContainer title="Painel de Usuários" buttonLabel="+ Adicionar Usuário" onButtonClick={() => setCreatingUser(true)}>
    <div className=''></div>
    <div className='hbox fill'><div className="list">
            {Array.from(users).map((user, i) => (
              <UserCard key={user.id} user={user} onEdit={() => setEditingUser(user)} onDelete={() => setDeletingUser(user)}></UserCard>
            ))}
          </div></div>
  </ListContainer>
  <div>
    {deletingUser && (
        <ConfirmationModal
            target={deletingUser.nome}
            onClose={() => setDeletingUser(null)}
            onConfirm={() => {
              console.log(`Usuário ${deletingUser.nome} deletado!`)
              setDeletingUser(null)
            }}
        />
    )}
    {creatingUser && (
        <CreateUserModal
            onClose={() => setCreatingUser(null)}
            onConfirm={() => {
              console.log(`Usuário criado!`)
              setCreatingUser(null)
            }}
        />
    )}
    {editingUser && (
        <EditUserModal
            user={editingUser}
            onClose={() => setEditingUser(null)}
            onConfirm={() => {
              console.log(`Usuário ${editingUser.nome} editado!`)
              setEditingUser(null)
            }}
        />
    )}
  </div>
</Layout>
  );
}
