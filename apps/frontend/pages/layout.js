import Head from 'next/head';
import styles from '../styles/layout.css';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from '../styles/layout.css';
import { useState, useEffect } from 'react';


export default function Layout({ children }) {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (

  <div className="layout-container">
    <div className='header'>
      <img className='logo_vowks' src="/logo_header.png" alt="Logo" />
      <img className='icon_user' src="/icon.png" alt="user" />
    </div>

    <div className="sidenav">
      <a href="#">Projetos</a>
      <a href="#">Listas de Veículos</a>
      <a href="#">Veículo</a>
    </div>

    <div className="main-content">
      {children}
    </div>
  </div>


  );
}
