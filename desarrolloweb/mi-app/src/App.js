import logo from './logo.svg';
import './App.css';
import React, { useState } from 'react';
import Titulo from './componentes/Titulo';
import TarjetaDePerfil from './componentes/TarjetaDePerfil';
import Listadehabilidades from './componentes/listadehabilidades';
function App() {
  const [estado,setEstado]=useState(false)

  let usuario={
    nombre:"Alan",
    profesion:"estudiante",
    edad: "24"
  }
  let lista=["react","javascript","html","css"]
let mostrar=()=>{
  if (estado===true) {
    setEstado(false)
  } else {
    setEstado(true)
  }
  }
  return (
    <div className="App">
     <Titulo></Titulo>
     <TarjetaDePerfil dato={usuario}></TarjetaDePerfil>
     <button onClick={mostrar}>mostrar</button>
     {estado&& <Listadehabilidades lista={lista} ></Listadehabilidades>}
    </div>
    
  );
}

export default App;
