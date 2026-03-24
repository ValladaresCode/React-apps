import { useState, useEffect, use } from "react";

export const Efecto = () => {

    const [contador, setContador] = useState(0);
    useEffect(() => {
        console.log("Componente se renderizo");
    }, [contador])


  return (
    <div>
        <hr />
        <h2>useEffect: ejemplo</h2>
        <p>Contador: {contador}</p>
        <button onClick={() => setContador(contador + 1)}>
            Cambiar estado</button>
    </div>
  )
}
