import { useState } from "react"

function Contador() {
    const [contador, setContador] = useState(0)
    const [nome, setNome] = useState ("João") 

    return (
        <div>
            <h2>Contador: {contador}</h2>
            <button on onClick={() => setContador(contador + 1)}>Adicionar</button>
            <button on onClick={() => setContador(contador - 1)}>Remover</button>
            <button on onClick={() => setContador(0)}>Resetar</button>
            <h3>Nome: {nome}</h3>
            <button on onClick={() => setNome(nome == 'João' ? 'Maria' : 'João' )}>Mudar nome</button>
        </div>
    )
}

export default Contador