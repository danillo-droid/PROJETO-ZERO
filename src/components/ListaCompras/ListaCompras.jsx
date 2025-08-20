import React, { useState } from "react";

function ListaCompras() {
    const [Compras, setCompras] = useState([]);
    const [ListaCompras, setListaCompras] = useState("");

    const AdicionarCompra = () => {
        if (ListaCompras.trim() === "") return;
        setCompras([...Compras, ListaCompras])
        setListaCompras("");
    };

    return (
        <div>
            <h2>Lista de Compras</h2>

            <input
                type="text"
                value={ListaCompras}
                onChange={(e) => setListaCompras(e.target.value)}
                placeholder="Digite um item compra"
            />
            <button onClick={AdicionarCompra}>Adicionar</button>
            <div className="length"> 
                <p>Número de itens : {Compras.length}</p>
            </div>

            <ul>
                {Compras.map((Compras, index) => (
                    <li key={index}>{Compras}</li>
                ))}
            </ul>
        </div>
    )
}

export default ListaCompras