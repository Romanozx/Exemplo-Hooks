import { useState } from 'react';
import './App.css'

function App() {

  var nome = "João";
  var sobreNome = "Ferreira";

  const [name, setName] = useState("Valor Inicial")
    const [sobreNomes, setSobreNome] = useState("Valor Segundário")

  function mudarNome(event){
    nome = event.target.value;

    setName(event.target.value)
  }

  function mudarSobreNome(event){
    sobreNome = event.target.value;

    setSobreNome(event.target.value)
  }

  return (
    <>
      <p>Informe seu nome</p>
      <input onChange={mudarNome}/>
      <p>Informe seu sobrenome</p>
      <input onChange={mudarSobreNome}/>

      <p>{nome}</p>
      <p>Agora o seu Nome: {name}</p>
      <p>Agora o seu Sobrenome: {sobreNomes}</p>
    </>
  )
}

export default App