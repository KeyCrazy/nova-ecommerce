import { useState } from 'react';
import Navbar from '../components/Navbar';

function App() {
  const [texto, setTexto] = useState(''); // lo que se escribe en el buscador

  const buscar = (e) => {
    e.preventDefault();
    // Los integrantes 2 y 3 conectan aquí la búsqueda con el catálogo
  };

  return (
    <>
      <Navbar texto={texto} onTextoChange={setTexto} onBuscar={buscar} />
      <main className="contenedor">
        {/* Aquí va la vista del catálogo (integrantes 2 y 3) */}
      </main>
    </>
  );
}

export default App;