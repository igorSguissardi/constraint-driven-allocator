"use client";
import Head from 'next/head'
import '../styles/login.css'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter();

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
            <form>
                <div className="form-fields">
                    <p className='faz-login'>Fazer login</p>
                    <p>E-mail</p>
                    <input className="input-full" type="text" placeholder="yanoma@gmail.com" required />
                    <p>Senha</p>
                    <div className="input-password-wrapper">
                        <input className="input-full" type="password" placeholder="******" required />
                        <span className="eye-icon" tabIndex={0}>
                          {/* SVG de olho (visível) */}
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M1 12C1 12 5 5 12 5C19 5 23 12 23 12C23 12 19 19 12 19C5 19 1 12 1 12Z" stroke="#888" strokeWidth="2" fill="none"/>
                            <circle cx="12" cy="12" r="3" stroke="#888" strokeWidth="2" fill="none"/>
                          </svg>
                        </span>
                    </div>
                    <p className='esqueci-senha'>Esqueci minha senha</p>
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
