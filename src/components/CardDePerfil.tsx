import React from 'react';
import './CardDePerfil.css'; 
interface CardDePerfilProps {
  nome: string;
  idade: number;
  cargo: string;
  imagemUrl: string; 
}
const CardDePerfil: React.FC<CardDePerfilProps> = ({ nome, idade, cargo, imagemUrl }) => {
  return (
    <div className="card-perfil">
      <img src={imagemUrl} alt={`Foto de ${nome}`} className="card-perfil-imagem" />
      <h2 className="card-perfil-nome">{nome}</h2>
      <p className="card-perfil-info">Idade: {idade} anos</p>
      <p className="card-perfil-info">Cargo: {cargo}</p>
    </div>
  );
};
export default CardDePerfil;
