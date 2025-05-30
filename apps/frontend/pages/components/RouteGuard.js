/**
 * @module RouteGuard
 * @description
 * Componente de proteção de rotas que gerencia a autorização de acesso às páginas.
 * Verifica autenticação, validade do token e permissões do usuário,
 * redirecionando para páginas apropriadas com base no perfil e estado de autenticação.
 */

/**
 * @component
 * @description Componente que protege rotas baseado em autenticação e autorização
 * @param {Object} props
 * @param {React.ReactNode} props.children - Componentes filhos a serem renderizados se autorizado
 * @returns {JSX.Element} Componente com lógica de proteção de rota
 * 
 * @example
 * <RouteGuard>
 *   <ProtectedComponent />
 * </RouteGuard>
 */

"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { hasToken, isTokenExpired, getHomePageByRole } from '../../lib/token';

export default function RouteGuard({ children }) {
  const [authorized, setAuthorized] = useState(false);
  const router = useRouter();
  const { isAuthenticated, loading, isPublicRoute, isConsolidador, isRequisitante } = useAuth();

  useEffect(() => {
    // Função para verificar se o usuário está autorizado a acessar a rota
    function authCheck() {
      // Se a página estiver carregando ainda, não faz nada
      if (loading) return;

      // Obtenha o caminho atual
      const path = window.location.pathname;
      
      // Se a rota for pública, permite o acesso
      if (isPublicRoute(path)) {
        setAuthorized(true);
        return;
      }
      
      // Verifica se está autenticado
      const token = hasToken(); 
      const authenticated = token && !isTokenExpired(token);
      
      // Se não estiver autenticado, redireciona para login
      if (!authenticated) {
        setAuthorized(false);
        router.push(`/login`);
        return;
      }
      
      // Redirecionar rotas antigas para a nova página unificada
      if (path.startsWith('/inicialConsolidador') || path.startsWith('/homeRequisitante')) {
        console.log('Redirecionando de rota antiga para /home:', path);
        router.replace('/home');
        return;
      }
      
      // Se chegou até aqui, está autorizado
      setAuthorized(true);
    }

    // Executa a verificação de autenticação
    authCheck();

    // Adiciona um listener para mudanças de rota
    window.addEventListener('popstate', authCheck);

    // Log para debug da rota atual
    console.log('RouteGuard: Verificando acesso à rota:', window.location.pathname, 
      { authorized, loading, isPublicPath: isPublicRoute(window.location.pathname) });

    return () => {
      window.removeEventListener('popstate', authCheck);
    };
  }, [loading, router, isAuthenticated, isPublicRoute, isConsolidador, isRequisitante]);

  // Enquanto carrega ou não está autorizado, mostra um spinner ou uma tela de carregamento
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Carregando...</p>
      </div>
    );
  }

  // Renderiza o conteúdo da página apenas se estiver autorizado
  return authorized ? children : (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <p>Redirecionando...</p>
    </div>
  );
}
