import React from 'react';
import { useAuthStore } from '../stores/authStore';
const StatusUsuario: React.FC = () => {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  return (
    <div>
      <h2>Status do Usuário</h2>
      <p>{isLoggedIn ? '✅ Usuário está logado!' : '❌ Por favor, faça o login.'}</p>
    </div>
  );
};
export default StatusUsuario;