import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';
import Layout from './layout';
import CarroConsolidador from './components/carro_consolidador';
import ConsolidadorHome from './inicialConsolidador';

export default function Home() {
  const { user, isAuthenticated, isConsolidador, isRequisitante } = useAuth();
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Verificar autenticação
    if (!isAuthenticated()) {
      console.log('Usuário não autenticado, redirecionando para login');
      router.push('/login');
      return;
    }
    
    setLoading(false);
    
    // Remover flag de refresh se existir
    if (typeof window !== 'undefined') {
      const doRefresh = localStorage.getItem('doRefresh');
      if (doRefresh === 'true') {
        localStorage.removeItem('doRefresh');
        window.location.reload();
      }
    }
  }, [router, isAuthenticated]);

  // Renderizar conteúdo baseado na role do usuário
  const renderContent = () => {
    // Mostrar spinner durante carregamento
    if (loading) {
      return (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Carregando...</p>
        </div>
      );
    }

    // Renderizar conteúdo com base na role
    if (isConsolidador()) {
      console.log('Renderizando conteúdo de consolidador');
      return (
        <Layout>
          <CarroConsolidador />
        </Layout>
      );
    } else if (isRequisitante()) {
      console.log('Renderizando conteúdo de requisitante');
      return (
        <Layout>
          <CarroConsolidador />
        </Layout>
      );
    } else {
      // Se não tiver role definida ou acessível, mostrar página genérica
      console.log('Role não reconhecida:', user?.role);
      return (
        <Layout>
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <h2>Bem-vindo ao Sistema</h2>
            <p>Sua conta não possui permissões definidas. Entre em contato com o administrador.</p>
          </div>
        </Layout>
      );
    }
  };

  return renderContent();
}
