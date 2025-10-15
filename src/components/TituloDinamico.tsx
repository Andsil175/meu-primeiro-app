import React, {useState, useEffect} from 'react';
import './Contador.css';
const TituloDinamico: React.FC = () => {
    const [contagem, setContagem] = useState<number>(0);
    useEffect(() => {
        console.log('O useEffect foi executado!');
        document.title = `Contagem: ${contagem}`;
    }, [contagem]);
    const incrementar = () => {
        setContagem(contagemAnterior => contagemAnterior +1);
    };
    return (
        <div className='contador-container'>
            <h1>COntador com Efeito Colateral</h1>
            <p>Abra o console e olhe o título da aba do navegador</p>
            <p className='contador-valor'>{contagem}</p>
            <div className='contador-botoes'>
                <button onClick={incrementar}>Incrementar (+)</button>
            </div>
        </div>
    );
};
export default TituloDinamico;