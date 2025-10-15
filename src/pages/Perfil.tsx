import React from 'react';
import { useParams } from 'react-router-dom';
const Perfil: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return <h2>Perfil do Usuário: {id}</h2>;
};
export default Perfil;