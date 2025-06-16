import React from 'react';

const Home = () => {
  return (
    <div className='text-white'>
      <header>
        <h1>Benvenuto nella tua applicazione</h1>
      </header>
      <main>
        <section>
          <h2>Introduzione</h2>
          <p>Questa è la pagina principale della tua app. Usa questo spazio per aggiungere contenuti, descrizioni e link a sezioni importanti.</p>
        </section>
        <section>
          <h2>Funzionalità</h2>
          <ul>
            <li>Funzionalità 1</li>
            <li>Funzionalità 2</li>
            <li>Funzionalità 3</li>
          </ul>
        </section>
      </main>
      <footer>
        <p>© 2024 La tua azienda. Tutti i diritti riservati.</p>
      </footer>
    </div>
  );
};

export default Home;
