import React from 'react';
import { useAuthStore } from '../stores/authStore';
const BotaoLogin: React.FC = () => {
  const { isLoggedIn, login, logout } = useAuthStore();
  return (
    <div>
      {isLoggedIn ? (
        <button onClick={logout}>Sair</button>
      ) : (
        <button onClick={login}>Entrar</button>
      )}
    </div>
  );
};
export default BotaoLogin;