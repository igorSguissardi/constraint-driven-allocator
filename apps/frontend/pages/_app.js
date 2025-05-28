"use client";

import { AuthProvider } from '../context/AuthContext';
import RouteGuard from '../components/RouteGuard';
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
