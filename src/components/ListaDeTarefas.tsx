import React, { useState } from 'react';
import './ListaDeTarefas.css';
interface Tarefa {
  id: number;
  texto: string;
  concluida: boolean;
}
const ListaDeTarefas: React.FC = () => {
  const [visivel, setVisivel] = useState<boolean>(true);
  const tarefas: Tarefa[] = [
    { id: 1, texto: 'Estudar React e TypeScript', concluida: true },
    { id: 2, texto: 'Criar um componente de lista', concluida: false },
    { id: 3, texto: 'Entender a prop "key"', concluida: false },
    { id: 4, texto: 'Beber café', concluida: true },
  ];
  const alternarVisibilidade = () => {
    setVisivel(!visivel);
  };
  return (
    <div className="lista-tarefas-container">
      <h1>Minha Lista de Tarefas</h1>
      <button onClick={alternarVisibilidade}>
        {visivel ? 'Ocultar Lista' : 'Mostrar Lista'}
      </button>
      {}
      {visivel && (
        <ul>
          {}
          {tarefas.map((tarefa) => (
            <li key={tarefa.id} className={tarefa.concluida ? 'concluida' : ''}>
              {tarefa.texto}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
export default ListaDeTarefas;