"use client";
import Head from 'next/head'
import '../styles/login.css'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function Home() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleClick = () => {
    router.push('/homeRequisitante');
  };

  async function handleLogin(e) {
    e.preventDefault();
    setError('');
    try {
      // Corrija a URL para bater com seu backend NestJS
      const res = await fetch('http://localhost:3000/api/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        // Tente extrair mensagem de erro do backend, se houver
        let msg = 'E-mail ou senha inválidos';
        try {
          const errData = await res.json();
          if (errData && errData.message) msg = errData.message;
        } catch {}
        throw new Error(msg);
      }
      const data = await res.json();
      if (!data.access_token) {
        setError('Token não recebido do servidor.');
        return;
      }
      localStorage.setItem('token', data.access_token);
      // Use replace ao invés de push para evitar manter a página de login no histórico
      handleClick();
    } catch (err) {
      setError(err.message || 'E-mail ou senha inválidos');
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
<<<<<<< HEAD
    <div className={styles.container}>
      <Head>
        <title>Home Page</title>
        <meta name="description" content="oi tudo bem?" />
      </Head>
      <main className={styles.main}>
        <h1 className={styles.title}>Login</h1>
        <p className={styles.description}>cd
          Esta é a página inicial do seu projeto Next.js.
        </p>
      </main>
      <footer className={styles.footer}>
        © {year} Seu Projeto
      </footer>
    </div>
  );
}
=======
    <>
      <Head>
        <title>Login</title>
        <meta name="description" content="Página de login do projeto Yanomã" />
      </Head>

      <main>
        <p className='texto'>Faça seu login</p>
        <div className='main-content'>
            <div className="logo-title-row">
                <img src="/logo.png" alt="Logo" className="logo-img" />
                <h2>CENTRAL DE PROJETOS</h2>
            </div>
            <form onSubmit={handleLogin}>
                <div className="form-fields">
                    <p className='faz-login'>Fazer login</p>
                    <p>E-mail</p>
                    <input
                      className="input-full"
                      type="text"
                      placeholder="yanoma@gmail.com"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                    />
                    <p>Senha</p>
                    <div className="input-password-wrapper">
                        <input
                          className="input-full"
                          type="password"
                          placeholder="******"
                          required
                          value={password}
                          onChange={e => setPassword(e.target.value)}
                        />
                        <span className="eye-icon" tabIndex={0}>
                          {/* SVG de olho (visível) */}
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M1 12C1 12 5 5 12 5C19 5 23 12 23 12C23 12 19 19 12 19C5 19 1 12 1 12Z" stroke="#888" strokeWidth="2" fill="none"/>
                            <circle cx="12" cy="12" r="3" stroke="#888" strokeWidth="2" fill="none"/>
                          </svg>
                        </span>
                    </div>
                    <p className='esqueci-senha'>Esqueci minha senha</p>
                    {error && <p style={{color: 'red'}}>{error}</p>}
                </div>
                <div>
                    <div className="button-row">
                        <button
                          className='button-criar-conta'
                          type="button"
                          onClick={() => router.push('/criar')}
                        >
                          Criar Conta
                        </button>
                        <button className='button-fazer-login' type="submit">Fazer Login</button>
                    </div>
                </div>
            </form>
        </div>
      </main>
    </>
  )
}
>>>>>>> 68f6b879a722ff77a87d4d86e0ba3d27d5c9ade9
