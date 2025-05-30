/**
 * Utilitário para fazer requisições HTTP autenticadas
 */

// URL base da API
const API_BASE_URL = 'http://localhost:3000/api';

/**
 * Realiza uma requisição fetch com o token de autenticação incluído automaticamente
 * 
 * @param {string} endpoint - O endpoint da API (sem a URL base)
 * @param {Object} options - Opções da fetch API
 * @returns {Promise} - Promise da requisição fetch
 */
export async function fetchWithAuth(endpoint, options = {}) {
  // Obtém o token de autenticação do localStorage
  const token = localStorage.getItem('token');
  
  // Prepara os headers com o token de autenticação
  const headers = {
    ...(options.headers || {}),
    'Content-Type': 'application/json',
  };
  
  // Adiciona o token de autenticação se existir
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  // URL completa
  const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
  
  try {
    // Faz a requisição
    const response = await fetch(url, {
      ...options,
      headers,
    });
    
    // Se a resposta for 401 (Não autorizado)
    if (response.status === 401) {
      // Tenta obter um novo token usando o refresh token
      const refreshed = await tryRefreshToken();
      
      if (refreshed) {
        // Se conseguiu renovar o token, tenta a requisição novamente com o novo token
        return fetchWithAuth(endpoint, options);
      } else {
        // Se não conseguiu renovar o token, redireciona para a página de login
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        
        // Salva a URL atual para redirecionamento após o login
        const currentPath = window.location.pathname;
        if (currentPath !== '/login' && currentPath !== '/home') {
          localStorage.setItem('redirectAfterLogin', currentPath);
        }
        
        window.location.href = '/login';
        return null;
      }
    }
    
    // Retorna a resposta
    return response;
  } catch (error) {
    console.error(`Erro ao fazer requisição para ${url}:`, error);
    throw error;
  }
}

/**
 * Tenta renovar o token usando o refresh token
 * 
 * @returns {Promise<boolean>} - Promise que resolve para true se o token foi renovado com sucesso
 */
export async function tryRefreshToken() {
  try {
    const refreshToken = localStorage.getItem('refreshToken');
    
    if (!refreshToken) {
      return false;
    }
    
    const response = await fetch(`${API_BASE_URL}/refresh-token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    });
    
    if (!response.ok) {
      return false;
    }
    
    const data = await response.json();
    if (!data.access_token) {
      return false;
    }
    
    // Armazena o novo token
    localStorage.setItem('token', data.access_token);
    
    // Se houver um novo refresh token, armazena também
    if (data.refresh_token) {
      localStorage.setItem('refreshToken', data.refresh_token);
    }
    
    return true;
  } catch (error) {
    console.error('Erro ao renovar token:', error);
    return false;
  }
}

/**
 * Realiza uma requisição GET autenticada
 * 
 * @param {string} endpoint - O endpoint da API (sem a URL base)
 * @param {Object} options - Opções adicionais da fetch API
 * @returns {Promise} - Promise da requisição fetch
 */
export function get(endpoint, options = {}) {
  return fetchWithAuth(endpoint, {
    ...options,
    method: 'GET',
  });
}

/**
 * Realiza uma requisição POST autenticada
 * 
 * @param {string} endpoint - O endpoint da API (sem a URL base)
 * @param {Object} data - Dados a serem enviados no corpo da requisição
 * @param {Object} options - Opções adicionais da fetch API
 * @returns {Promise} - Promise da requisição fetch
 */
export function post(endpoint, data, options = {}) {
  return fetchWithAuth(endpoint, {
    ...options,
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Realiza uma requisição PUT autenticada
 * 
 * @param {string} endpoint - O endpoint da API (sem a URL base)
 * @param {Object} data - Dados a serem enviados no corpo da requisição
 * @param {Object} options - Opções adicionais da fetch API
 * @returns {Promise} - Promise da requisição fetch
 */
export function put(endpoint, data, options = {}) {
  return fetchWithAuth(endpoint, {
    ...options,
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

/**
 * Realiza uma requisição DELETE autenticada
 * 
 * @param {string} endpoint - O endpoint da API (sem a URL base)
 * @param {Object} options - Opções adicionais da fetch API
 * @returns {Promise} - Promise da requisição fetch
 */
export function del(endpoint, options = {}) {
  return fetchWithAuth(endpoint, {
    ...options,
    method: 'DELETE',
  });
}
