import React from 'react'

export default function TarjetaDePerfil({dato}) {
  return (
    <div>
      <h1>TarjetaDePerfil</h1>
      <h2>{dato.nombre}</h2>
      <h3>{dato.profesion}</h3>
      <h4>{dato.edad}</h4>
     
      </div>

  )
}
