/**
 * @module Layout
 * @description
 * Componente de layout principal que define a estrutura básica da aplicação.
 * Gerencia a navegação e exibição de elementos comuns como header e sidebar,
 * adaptando-se ao perfil do usuário (consolidador ou requisitante).
 */

/**
 * @component
 * @description
 * Gerencia a estrutura de layout da aplicação, incluindo:
 * - Header com logo e ícone do usuário
 * - Menu de navegação lateral (sidebar)
 * - Área principal de conteúdo
 * - Links de navegação baseados no perfil do usuário
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Conteúdo principal a ser renderizado
 * @returns {JSX.Element} Estrutura de layout completa da aplicação
 */

import styles from '../styles/layout.module.css';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Layout({ children }) {
  const [year, setYear] = useState('');
  const { user, isConsolidador, isRequisitante, logout } = useAuth();
  const router = useRouter();




  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  // Função para mostrar links baseados na role do usuário
  const renderNavLinks = () => {
    if (isConsolidador()) {
      // Links para administradores e consolidadores (roles 1 e 2)
      return (
        <>
          <Link href="/home">Projetos</Link>
          <Link href="/projeto_veiculo">Lista de Veículos</Link>
          <Link href="/requisicoes">Requisições</Link>
          <Link href="/admin">Usuários</Link>
          <Link href="#" onClick={(e) => { e.preventDefault(); logout(); }}>Sair</Link>
        </>
      );
    } else if (isRequisitante()) {
      // Links para requisitantes (role 3)
      return (
        <>
          <Link href="/home">Projetos</Link>
          <Link href="#" onClick={(e) => { e.preventDefault(); logout(); }}>Sair</Link>
        </>
      );
    } else {
      // Links padrão para usuários sem role definida
      return (
        <>
          <Link href="/home">Projetos</Link>
          <Link href="#" onClick={(e) => { e.preventDefault(); logout(); }}>Sair</Link>
        </>
      );
    }
  };

  return (
    <div className={styles['layout-container']}>
      <div className={styles.header}>
        <img className={styles.logo_vowks} src="/logo.svg" alt="Logo" />
        <img className={styles.icon_user} src="/icon.png" alt="user" />
      </div>

      <div className={styles.sidenav}>
        {renderNavLinks()}
      </div>

      <div className={styles['main-content']}>
        {children}
      </div>
    </div>
  );
}
