import Head from 'next/head';
import styles from '../styles/veiculos.css';
import { useState, useEffect } from 'react';
import Layout from './layout';

export default function Home() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
<Layout>
<body>
  <main class="content">
    <div class="title">Projeto 1</div>
    <section class="workspace">
    <div class="top"><button>Click Me</button></div>
      <div class="listcollection">
        <div class="list">
          <li class="req">Item One</li>
          <li class="req">Item Two</li>
          <li class="req">Item Three</li>
          <li class="req">Item Four</li>
          <li class="req">Item Four</li>
          <li class="req">Item Four</li>
          <li class="req">Item Four</li>
          <li class="req">Item Four</li>
          <li class="req">Item Four</li>
          <li class="req">Item Four</li>
        </div>
      </div>
    </section>
  </main>
</body>

</Layout>
  );
}
