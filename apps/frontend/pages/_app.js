/**
 * @module App
 * @description
 * Componente raiz da aplicação Next.js que envolve todas as páginas.
 * Provê contexto de autenticação e proteção de rotas globalmente.
 */

/**
 * @component MyApp
 * @description
 * Componente principal que inicializa a aplicação e configura os providers globais.
 * Envolve todas as páginas com AuthProvider para gerenciamento de autenticação
 * e RouteGuard para proteção de rotas.
 * 
 * @param {Object} props
 * @param {React.ComponentType} props.Component - Componente da página atual
 * @param {Object} props.pageProps - Props da página atual
 * @returns {JSX.Element} Aplicação com providers configurados
 */

"use client";

import { AuthProvider } from '../context/AuthContext';
import RouteGuard from './components/RouteGuard';
import '../styles/globals.css';

function MyApp({ Component, pageProps }) {
  return (
    <AuthProvider>
      <RouteGuard>
        <Component {...pageProps} />
      </RouteGuard>
    </AuthProvider>
  );
}

export default MyApp;
