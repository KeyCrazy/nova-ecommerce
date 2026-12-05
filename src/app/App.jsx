import { useEffect } from 'react';
import { obtenerProductos } from '../services/productosService';

function App() {
  useEffect(() => {
    obtenerProductos({ q: 'phone', limit: 3 }).then(console.log);
  }, []);

  return <h1>NOVA</h1>;
}

export default App;