/**
 * @module Login
 * @description
 * Página de autenticação da aplicação.
 * Responsável por gerenciar o processo de login dos usuários,
 * validação de credenciais e redirecionamento baseado no perfil.
 * Inclui verificação de token e tratamento de estados de carregamento.
 */

/**
 * @component
 * @description
 * Componente de login que gerencia:
 * - Formulário de autenticação
 * - Validação de credenciais
 * - Gerenciamento de estado de loading
 * - Tratamento de erros
 * - Redirecionamento pós-login
 * - Verificação de token existente
 * 
 * @returns {JSX.Element} Página de login com formulário de autenticação
 */

"use client";
import Head from 'next/head'
import styles from '../styles/login.module.css'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { hasToken, getHomePageByRole, isTokenExpired } from '../lib/token'
import Image from 'next/image';
import logo from "../public/logo.png"; // Ajuste o caminho conforme necessário

export default function Home() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Verifica se já está logado ao carregar a página
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = hasToken();
        
        // Verifica se há um token válido (que não seja booleano false)
        if (token && typeof token === 'string') {
          console.log('Token encontrado, verificando validade...');
          
          // Verifica se o token está expirado
          const tokenExpired = isTokenExpired(token);
          if (!tokenExpired) {
            console.log('Token válido, redirecionando para página inicial...');
            // Se estiver logado, redireciona para a página inicial apropriada
            const homePage = getHomePageByRole();
            router.replace(homePage);
          } else {
            console.log('Token expirado, permanecendo na página de login');
          }
        } else {
          console.log('Nenhum token válido encontrado, permanecendo na página de login');
        }
      } catch (error) {
        console.error('Erro ao verificar autenticação na página de login:', error);
      }
    };

    checkAuth();
  }, [router]);

  const handleRedirectByRole = (redirectPath = null) => {
    // Obter a rota de redirecionamento baseada na role do usuário
    const homePage = getHomePageByRole();
    
    // Obter parâmetro 'from' da URL (se existir)
    const from = searchParams.get('from');
    
    // Redirecionar para a página original (se existir) ou para a página inicial baseada na role
    let finalRedirectPath = redirectPath || from || homePage;
    
    // Verificar se a rota é '/home' e substituir pela página específica da role
    if (finalRedirectPath === '/home') {
      finalRedirectPath = homePage;
    }
    
    localStorage.setItem('doRefresh', 'true');
    router.replace(finalRedirectPath);
  };

  async function handleLogin(e) {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      console.log('Tentando fazer login...');
      const result = await login(email, password);
      
      if (result.success) {
        console.log('Login bem-sucedido, redirecionando para:', result.redirect);
        handleRedirectByRole(result.redirect);
      } else {
        console.error('Erro no login:', result.message);
        setError(result.message || 'Erro ao fazer login');
      }
    } catch (err) {
      console.error('Exceção no login:', err.message);
      setError(err.message || 'E-mail ou senha inválidos');
    } finally {
      setIsLoading(false);
    }
  }

  // Exemplo de função para validar token (pode ser usada em páginas protegidas)
  async function validateToken() {
    const token = localStorage.getItem('token');
    if (!token) return false;
    const res = await fetch('http://localhost:3000/api/protected', {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.ok;
  }

  return (
    <div className={styles.root}>
      <Head>
        <title>Login</title>
        <meta name="description" content="Página de login do projeto Yanomã" />
      </Head>

      <main className={styles['login-main']}>
        <p className={styles.texto} style={{textAlign: "end"}}>Faça seu login</p>
        <div className={styles['main-content-login']}>
            <div className={styles['logo-title-row']}>
                <Image
                  src={logo}
                  alt="Logo"
                  className={styles['logo-img']}
                  width={120} // ajuste o tamanho conforme necessário
                  height={120}
                />
                <h2 className={styles['login-heading2']}>CENTRAL DE PROJETOS</h2>
            </div>
            <form onSubmit={handleLogin}>
                <div className={styles['form-fields']}>
                    <p className={`${styles['faz-login']} ${styles['login-paragraph']}`}>Fazer login</p>
                    <p className={styles['login-paragraph']}>E-mail</p>
                    <input
                      className={styles['input-full']}
                      type="text"
                      placeholder="yanoma@gmail.com"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                    />
                    <p className={styles['login-paragraph']}>Senha</p>
                    <div className={styles['input-password-wrapper']}>
                      <input
                        className={styles['input-full']}
                        type="password"
                        placeholder="******"
                        required
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                      />
                      <span className={styles['eye-icon']} tabIndex={0}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M1 12C1 12 5 5 12 5C19 5 23 12 23 12C23 12 19 19 12 19C5 19 1 12 1 12Z" stroke="#888" strokeWidth="2" fill="none"/>
                            <circle cx="12" cy="12" r="3" stroke="#888" strokeWidth="2" fill="none"/>
                          </svg>
                      </span>
                    </div>
                    {error && <p className={styles['login-paragraph']} style={{color: 'red'}}>{error}</p>}
                </div>
                <div>
                    <div className={styles['button-row']}>
                        <button 
                          className={styles['button-fazer-login']} 
                          type="submit"
                          disabled={isLoading}
                        >
                          {isLoading ? (
                            <>
                              <span className={styles['spinner-small']}></span>
                              <span style={{ marginLeft: '8px' }}>Processando...</span>
                            </>
                          ) : 'Fazer Login'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
      </main>
    </div>
  )
}
