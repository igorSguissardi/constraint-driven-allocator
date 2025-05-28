/**
 * Utilitários para manipulação de tokens JWT
 */

/**
 * Obtém o token do localStorage
 * @returns {string|null} Token JWT ou null se não existir
 */
export const getToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
};

/**
 * Salva o token no localStorage e no cookie para que o middleware possa acessá-lo
 * @param {string} token - Token JWT a ser salvo
 * @param {string} refreshToken - Token de atualização (opcional)
 */
export const setToken = (token, refreshToken = null) => {
  if (typeof window !== 'undefined') {
    // Salva no localStorage para uso no cliente
    localStorage.setItem('token', token);
    
    // Salva o refresh token se fornecido
    if (refreshToken) {
      localStorage.setItem('refreshToken', refreshToken);
    }
    
    // Salva em cookie para uso no middleware
    document.cookie = `token=${token}; path=/; max-age=86400; SameSite=Lax`;
  }
};

/**
 * Remove o token do localStorage e cookie
 */
export const removeToken = () => {
  if (typeof window !== 'undefined') {
    // Remove do localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    
    // Remove do cookie
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT; SameSite=Lax';
  }
};

/**
 * Verifica se o token existe no localStorage e é válido
 * @returns {string|boolean} Retorna o token se ele existir e for válido, ou false caso contrário
 */
export const hasToken = () => {
  try {
    const token = getToken();
    if (!token) return false;
    
    // Verifica se é uma string
    if (typeof token !== 'string') {
      console.warn('Token não é uma string:', typeof token);
      return false;
    }
    
    // Verifica se o token tem o formato correto (xxx.yyy.zzz)
    const parts = token.split('.');
    if (parts.length !== 3) {
      console.warn('Token não tem formato JWT válido');
      return false;
    }
    
    return token;  // Retorna o token em vez de true
  } catch (error) {
    console.error('Erro ao verificar existência do token:', error);
    return false;
  }
};

/**
 * Decodifica o payload do token JWT sem verificação de assinatura
 * @param {string} token - Token JWT a ser decodificado
 * @returns {Object|null} Payload do token ou null se o token for inválido
 */
export const decodeToken = (token) => {
  try {
    if (!token) return null;
    
    // Verifica se token é string
    if (typeof token !== 'string') {
      console.warn('Token não é uma string:', typeof token);
      return null;
    }
    
    // Divide o token em suas 3 partes
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    
    // Decodifica o payload (segunda parte)
    const payload = parts[1];
    
    // Função para decodificar base64 que funciona no cliente e no servidor
    const base64Decode = (str) => {
      // Para o navegador
      if (typeof window !== 'undefined') {
        // Substituir caracteres não compatíveis com atob
        const base64 = str.replace(/-/g, '+').replace(/_/g, '/');
        try {
          return decodeURIComponent(
            atob(base64).split('').map((c) => {
              return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            }).join('')
          );
        } catch (error) {
          // Fallback para string simples
          return atob(base64);
        }
      }
      // Para o servidor (Node.js)
      return Buffer.from(str, 'base64').toString();
    };
    
    const jsonStr = base64Decode(payload);
    const decoded = JSON.parse(jsonStr);
    
    return decoded;
  } catch (error) {
    console.error('Erro ao decodificar token:', error);
    return null;
  }
};

/**
 * Verifica se o token está expirado
 * @param {string} token - Token JWT a ser verificado
 * @returns {boolean} true se o token estiver expirado, false caso contrário
 */
export const isTokenExpired = (token) => {
  try {
    // Validar que token é uma string
    if (!token || typeof token !== 'string') {
      console.warn('Token inválido ou não é uma string:', typeof token);
      return true;
    }
    
    const decoded = decodeToken(token);
    if (!decoded || !decoded.exp) {
      console.warn('Token não possui informação de expiração');
      return true;
    }
    
    // Compara a data de expiração com a data atual
    const expirationDate = new Date(decoded.exp * 1000);
    const currentDate = new Date();
    
    const isExpired = expirationDate < currentDate;
    if (isExpired) {
      console.log('Token expirado em:', expirationDate, 'Agora:', currentDate);
    }
    
    return isExpired;
  } catch (error) {
    console.error('Erro ao verificar expiração do token:', error);
    return true; // Se houver erro, considerar expirado por segurança
  }
};

/**
 * Obtém os dados do usuário do token JWT
 * @returns {Object|null} Dados do usuário ou null se o token for inválido
 */
export const getUserFromToken = () => {
  try {
    const token = getToken();
    if (!token) return null;
    
    const decoded = decodeToken(token);
    return decoded;
  } catch (error) {
    console.error('Erro ao obter usuário do token:', error);
    return null;
  }
};

/**
 * Obtém a role do usuário a partir do token
 * @returns {number|null} Role ID do usuário ou null se o token for inválido
 */
export const getUserRole = () => {
  try {
    const user = getUserFromToken();
    console.log('Dados do usuário extraídos do token:', user);
    
    if (!user) {
      console.warn('Não foi possível obter dados do usuário do token');
      return null;
    }
    
    // Verificar diferentes localizações possíveis da role
    if (typeof user.role === 'number') {
      return user.role;
    } else if (user.sub && typeof user.sub.role === 'number') {
      return user.sub.role;
    } else if (user.user && typeof user.user.role === 'number') {
      return user.user.role;
    }
    
    console.warn('Role não encontrada no token:', user);
    return null;
  } catch (error) {
    console.error('Erro ao extrair role do usuário:', error);
    return null;
  }
};

/**
 * Obtém a página inicial com base na role do usuário
 * @returns {string} Caminho da página inicial do usuário
 */
export const getHomePageByRole = () => {
  // Simplificado: agora todos os usuários vão para /home
  // Página centralizada que carrega conteúdo com base na role
  return '/home';
};

/**
 * Verifica se o usuário tem uma determinada permissão
 * @param {string} permission - Permissão a ser verificada
 * @returns {boolean} true se o usuário tiver a permissão, false caso contrário
 */
export const hasPermission = (permission) => {
  const user = getUserFromToken();
  if (!user || !user.permissions) return false;
  
  return user.permissions.includes(permission);
};
