
import { useState } from 'react';

import Navbar from '../components/Navbar';
import CatalogoVista from '../features/catalogo/CatalogoVista';
import { useCatalogo } from '../features/catalogo/useCatalogo';
import Buscador from '../features/catalogo/buscador';
import Paginacion from '../features/catalogo/Paginacion';

import '../styles/catalogo.css';

function App() {
  // Texto que el usuario está escribiendo.
  const [texto, setTexto] = useState('');

  // Consulta que ya se envió a la API.
  const [consulta, setConsulta] = useState('');

  // Página actual del catálogo.
  const [pagina, setPagina] = useState(1);

  // Obtenemos los productos y estados desde el hook del integrante 1.
  const {
    productos,
    total,
    cargando,
    error,
    reintentar,
    limit,
  } = useCatalogo({ q: consulta, pagina });

  // Se ejecuta cuando el usuario envía el formulario del buscador.
  const buscar = (e) => {
    e.preventDefault();
    setPagina(1);
    setConsulta(texto.trim());
  };

  // Limpia la búsqueda y vuelve a la primera página.
  const limpiarBusqueda = () => {
    setTexto('');
    setConsulta('');
    setPagina(1);
  };

  // Cambia de página sin permitir números fuera del rango.
  const cambiarPagina = (nuevaPagina) => {
    const totalPaginas = Math.ceil(total / limit);

    if (nuevaPagina < 1 || nuevaPagina > totalPaginas) {
      return;
    }

    setPagina(nuevaPagina);
  };

  return (
    <>
      <Navbar
        buscador={
          <Buscador
            texto={texto}
            consulta={consulta}
            onTextoChange={setTexto}
            onBuscar={buscar}
            onLimpiar={limpiarBusqueda}
            enNavbar
          />
        }
      />

      <main className="contenedor">
        <CatalogoVista
          productos={productos}
          total={total}
          cargando={cargando}
          error={error}
          consulta={consulta}
          onReintentar={reintentar}
          onLimpiar={limpiarBusqueda}
          cantidadSkeletons={limit}
          paginacion={
            !cargando && !error && productos.length > 0 ? (
              <Paginacion
                pagina={pagina}
                total={total}
                limit={limit}
                onCambiarPagina={cambiarPagina}
                deshabilitada={cargando}
              />
            ) : null
          }
        />
      </main>
    </>
  );
}

export default App;
