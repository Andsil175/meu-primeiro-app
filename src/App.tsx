import React from 'react';
import StatusUsuario from './components/StatusUsuario';
import BotaoLogin from './components/BotaoLogin';
import './App.css';
const App: React.FC = () => {
  return (
    <div className="App">
      <header>
        <h1>Minha Aplicação com Zustand</h1>
        <BotaoLogin />
      </header>
      <main>
        <StatusUsuario />
      </main>
    </div>
  );
};
export default App;