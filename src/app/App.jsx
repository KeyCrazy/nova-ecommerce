import { useState } from 'react';
import { useCatalogo } from '../features/catalogo/useCatalogo';

function App() {
  const [texto, setTexto] = useState('');   // lo que se escribe en el input
  const [q, setQ] = useState('');           // lo que realmente se solicita
  const [pagina, setPagina] = useState(1);

  const { productos, total, cargando, error, reintentar, limit } = useCatalogo({
    q,
    pagina,
  });

  const totalPaginas = Math.max(1, Math.ceil(total / limit));

  const buscar = (e) => {
    e.preventDefault();
    setPagina(1);
    setQ(texto);
  };

  const limpiar = () => {
    setTexto('');
    setQ('');
    setPagina(1);
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 16 }}>
      <h1>NOVA ({total} resultados)</h1>

      <form onSubmit={buscar}>
        <label htmlFor="busqueda">Buscar productos </label>
        <input
          id="busqueda"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <button type="submit">Buscar</button>
      </form>

      {cargando && <p>Cargando...</p>}

      {error && (
        <p>
          {error} <button onClick={reintentar}>Reintentar</button>
        </p>
      )}

      {!cargando && !error && productos.length === 0 && (
        <p>
          Sin resultados. <button onClick={limpiar}>Limpiar búsqueda</button>
        </p>
      )}

      {!cargando && !error && productos.length > 0 && (
        <ul>
          {productos.map((p) => (
            <li key={p.id}>
              {p.title} - ${p.price}
            </li>
          ))}
        </ul>
      )}

      <div>
        <button
          onClick={() => setPagina((p) => p - 1)}
          disabled={pagina <= 1 || cargando}
        >
          Anterior
        </button>
        <span>
          {' '}Página {pagina} de {totalPaginas}{' '}
        </span>
        <button
          onClick={() => setPagina((p) => p + 1)}
          disabled={pagina >= totalPaginas || cargando}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}

export default App;