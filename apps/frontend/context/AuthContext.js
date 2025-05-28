"use client";

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getToken, setToken, removeToken, hasToken, isTokenExpired, getUserFromToken, getHomePageByRole } from '../lib/token';
import { get, post } from '../lib/api';

// Criando o contexto de autenticação
const AuthContext = createContext({});

// Hook personalizado para usar o contexto de autenticação
export const useAuth = () => useContext(AuthContext);

// Provedor de autenticação
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Verifica o token ao iniciar
  useEffect(() => {
    async function loadUserFromToken() {
      try {
        // Verifica se há um token válido
        const token = getToken();
        console.log('Verificando token existente...');
        
        if (!token || isTokenExpired(token)) {
          console.log('Token inválido ou expirado, removendo...');
          removeToken(); // Remove o token se estiver expirado
          setLoading(false);
          return;
        }

        // Obter informações do usuário do backend
        console.log('Token válido, buscando dados do usuário...');
        const response = await get('protected');
        
        if (response && response.ok) {
          const userData = await response.json();
          console.log('Dados do usuário obtidos com sucesso:', userData);
          setUser(userData.user);
        } else {
          // Se houver erro na resposta, remove o token
          console.error('Erro ao obter dados do usuário:', response?.status);
          removeToken();
          // Se estiver em uma rota protegida, redirecionar para login
          if (!isPublicRoute(window.location.pathname)) {
            router.replace('/login');
          }
        }
      } catch (error) {
        console.error('Erro ao carregar usuário:', error);
        removeToken();
      } finally {
        setLoading(false);
      }
    }

    loadUserFromToken();
  }, [router]);

  // Lista de rotas públicas
  const publicRoutes = ['/login'];
  
  // Verifica se uma rota é pública
  const isPublicRoute = (pathname) => {
    return publicRoutes.some(route => pathname.startsWith(route));
  };
  
  // Função para fazer login
  const login = async (email, password) => {
    try {
      console.log('Enviando requisição de login...');
      const response = await post('signin', { email, password });

      if (!response || !response.ok) {
        let errorMsg = 'E-mail ou senha inválidos';
        try {
          const errData = await response.json();
          if (errData && errData.message) errorMsg = errData.message;
          console.error('Resposta de erro do servidor:', errData);
        } catch (parseError) {
          console.error('Erro ao analisar resposta de erro:', parseError);
        }
        throw new Error(errorMsg);
      }

      const data = await response.json();
      console.log('Resposta do login recebida:', { ...data, access_token: data.access_token ? '[REDACTED]' : 'undefined' });
      
      if (!data.access_token) {
        console.error('Token não recebido do servidor');
        throw new Error('Token não recebido do servidor.');
      }

      // Validar o formato do token antes de armazená-lo
      if (typeof data.access_token !== 'string' || !data.access_token.includes('.')) {
        console.error('Formato de token inválido:', typeof data.access_token);
        throw new Error('Formato de token inválido recebido do servidor.');
      }

      // Armazena o token e o refresh token (se disponível)
      setToken(data.access_token, data.refresh_token);
      console.log('Token armazenado com sucesso');
      
      // Obtém dados do usuário
      console.log('Buscando dados do usuário...');
      const userResponse = await get('protected');
      
      if (userResponse && userResponse.ok) {
        const userData = await userResponse.json();
        console.log('Dados do usuário recebidos:', userData);
        
        // Extrair o objeto de usuário da resposta, independente da estrutura
        let userObject = userData;
        if (userData.user) userObject = userData.user;
        
        setUser(userObject);
      } else {
        console.error('Erro ao obter dados do usuário:', userResponse?.status);
        throw new Error('Não foi possível obter dados do usuário após login.');
      }

      // Verificar se há um redirecionamento pendente
      const pendingRedirect = localStorage.getItem('redirectAfterLogin');
      if (pendingRedirect) {
        // Remover o redirecionamento pendente para evitar loops
        localStorage.removeItem('redirectAfterLogin');
        console.log('Redirecionamento pendente encontrado:', pendingRedirect);
        
        // Se o redirecionamento for para /home, usar o caminho baseado na role
        if (pendingRedirect === '/home') {
          const homeByRole = getHomePageByRole();
          console.log('Convertendo redirecionamento para /home em:', homeByRole);
          return { success: true, redirect: homeByRole };
        }
        
        return { success: true, redirect: pendingRedirect };
      }

      // Se não houver redirecionamento pendente, redirecionar para a página baseada na role
      const homeByRole = getHomePageByRole();
      console.log('Nenhum redirecionamento pendente, usando página baseada na role:', homeByRole);
      return { success: true, redirect: homeByRole };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  // Função para fazer logout
  const logout = () => {
    removeToken();
    setUser(null);
    router.push('/login');
  };

  // Verifica se está autenticado
  const isAuthenticated = () => {
    try {
      const token = getToken();
      if (!token) {
        console.log('Nenhum token encontrado');
        return false;
      }
      
      // Verifica se o token é uma string
      if (typeof token !== 'string') {
        console.warn('Token não é uma string:', typeof token);
        removeToken(); // Remove o token inválido
        return false;
      }
      
      // Verifica se o token está expirado
      const expired = isTokenExpired(token);
      if (expired) {
        console.log('Token expirado, removendo...');
        removeToken();
        return false;
      }
      
      return true;
    } catch (error) {
      console.error('Erro ao verificar autenticação:', error);
      removeToken(); // Remove o token em caso de erro
      return false;
    }
  };

  // Verifica se o usuário tem uma role específica
  const hasRole = (requiredRole) => {
    if (!user) return false;
    return user.role === requiredRole;
  };

  // Verifica se o usuário é um consolidador ou admin (role 1 ou 2)
  const isConsolidador = () => {
    if (!user) return false;
    return user.role === 1 || user.role === 2;
  };

  // Verifica se o usuário é um requisitante (role 3)
  const isRequisitante = () => {
    if (!user) return false;
    return user.role === 3;
  };

  // Verifica se a rota atual requer autenticação
  const checkRouteAccess = (pathname) => {
    // Se for uma rota pública, qualquer um pode acessar
    if (isPublicRoute(pathname)) {
      return true;
    }
    
    // Se não for uma rota pública, apenas usuários autenticados podem acessar
    return isAuthenticated();
  };

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        loading, 
        login, 
        logout, 
        isAuthenticated,
        checkRouteAccess,
        isPublicRoute,
        hasRole,
        isConsolidador,
        isRequisitante
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
