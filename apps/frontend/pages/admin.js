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

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
<Layout>
  <ListContainer title="Painel de Usuários" buttonLabel="+ Adicionar Usuário" onButtonClick={() => setCreatingUser(true)}>
    <div className=''></div>
    <div className='hbox fill'><div className="list">
            {Array.from({ length: 5 }).map((_, i) => (
              <UserCard user={dummyUser} onEdit={() => setEditingUser(dummyUser)} onDelete={() => setDeletingUser(dummyUser)}></UserCard>
            ))}
            {Array.from({ length: 5 }).map((_, i) => (
              <UserCard user={dummyUser2} onEdit={() => setEditingUser(dummyUser2)} onDelete={() => setDeletingUser(dummyUser2)}></UserCard>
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
