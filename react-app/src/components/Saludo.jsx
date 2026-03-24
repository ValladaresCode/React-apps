export const Saludo = (props) => {
  return (
    <div>
        <h2 style={{color: "green"}}>hola, soy {props.nombre}</h2>
        <p>Mi apellido es {props.apellido}</p>
        <p>Tengo {props.edad} años</p>
        <hr />
    </div>
  )
}