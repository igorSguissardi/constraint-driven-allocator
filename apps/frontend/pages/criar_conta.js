/**
 * @module CriarConta
 * @description
 * Página de criação de conta de usuário. Fornece interface para novos usuários
 * se registrarem no sistema, coletando informações como nome, email e senha.
 * Também oferece opção de navegação para login caso já possua conta.
 */

/**
 * @component
 * @description Componente da página de criação de conta
 * @returns {JSX.Element} Formulário de criação de conta com campos para nome, email e senha
 */

import Head from 'next/head'
import '../styles/criar_conta.css'

export default function Login() {
  return (
    <>
      <Head>
        <title>Login</title>
        <meta name="description" content="Página de login do projeto Yanomã" />
      </Head>

      <main>
        <p className='texto'>Crie sua conta</p>
        <div className='main-content'>
            <div className="logo-title-row">
                <img src="/logo.png" alt="Logo" className="logo-img" />
                <h2>CENTRAL DE PROJETOS</h2>
            </div>
            <form>
                <div className="form-fields">
                    <p className='faz-login'>Criar conta</p>
                    <p>Nome</p>
                    <input className="input-full" type="text" placeholder="Yanomã Fernande Konwski" required />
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
                        <button className='button-criar-conta' type="submit">Já tenho uma conta</button>
                        <button className='button-fazer-login' type="submit">Criar Conta</button>
                    </div>
                </div>
            </form>
        </div>
      </main>
    </>
  )
}