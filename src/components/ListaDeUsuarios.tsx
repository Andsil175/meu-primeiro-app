import React, { useState, useEffect } from 'react';
import './ListaDeUsuarios.css';
interface Usuario {
  id: number;
  name: string;
  email: string;
}
const ListaDeUsuarios: React.FC = () => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [erro, setErro] = useState<string | null>(null);
  useEffect(() => {
    const buscarUsuarios = async () => {
      try {
        setLoading(true);
        setErro(null);
        const resposta = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!resposta.ok) {
          throw new Error('Erro na requisição');
        }
        const dados = await resposta.json();
        setUsuarios(dados);
      } catch (erro) {
        if (erro instanceof Error) {
            setErro(erro.message);
        } else {
            setErro('Ocorreu um erro desconhecido');
        }
      } finally {
        setLoading(false);
      }
    };
    buscarUsuarios();
  }, []); 
  if (loading) {
    return <p>Carregando...</p>;
  }
  if (erro) {
    return <p>Erro: {erro}</p>;
  }
  return (
    <div className="lista-usuarios-container">
      <h1>Lista de Usuários</h1>
      <ul>
        {usuarios.map(usuario => (
          <li key={usuario.id}>
            <strong>{usuario.name}</strong> ({usuario.email})
          </li>
        ))}
      </ul>
    </div>
  );
};
export default ListaDeUsuarios;