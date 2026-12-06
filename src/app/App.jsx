import { useState, useEffect } from 'react';

import Navbar from '../components/Navbar';
import CatalogoVista from '../features/catalogo/CatalogoVista';
import { useCatalogo } from '../features/catalogo/useCatalogo';
import Buscador from '../features/catalogo/buscador';
import Paginacion from '../features/catalogo/Paginacion';
import CarritoContador from '../features/carrito/CarritoContador';
import CarritoResumen from '../features/carrito/CarritoResumen';
import ProductoIndividual from '../features/productoIndividual/productoIndividual.jsx';
import '../styles/catalogo.css';
import '../styles/carrito.css';


function App() {
  // Texto que el usuario está escribiendo.
  const [texto, setTexto] = useState('');

  // Consulta que ya se envió a la API.
  const [consulta, setConsulta] = useState('');

  // Página actual del catálogo.
  const [pagina, setPagina] = useState(1);

  // Panel del carrito: se abre al añadir o al pulsar el icono.
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const abrirCarrito = () => setCarritoAbierto(true);
  const cerrarCarrito = () => setCarritoAbierto(false);

  // Esc cierra el panel mientras está abierto.
  useEffect(() => {
    if (!carritoAbierto) return;
    const alPulsar = (e) => {
      if (e.key === 'Escape') setCarritoAbierto(false);
    };
    document.addEventListener('keydown', alPulsar);
    return () => document.removeEventListener('keydown', alPulsar);
  }, [carritoAbierto]);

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

  const [productoId, setProductoId] = useState(() => {
  const coincidencia = window.location.pathname.match(
    /^\/producto\/(\d+)\/?$/
  );

  return coincidencia ? coincidencia[1] : null;
});

  useEffect(() => {
  const sincronizarRuta = () => {
    const coincidencia = window.location.pathname.match(
      /^\/producto\/(\d+)\/?$/
    );

    setProductoId(coincidencia ? coincidencia[1] : null);
  };

  window.addEventListener('popstate', sincronizarRuta);

  return () => {
    window.removeEventListener('popstate', sincronizarRuta);
  };
}, []);

const abrirProducto = (producto) => {
  window.history.pushState(
    {},
    '',
    `/producto/${producto.id}`
  );

  setProductoId(String(producto.id));
  window.scrollTo(0, 0);
};

const volverCatalogo = () => {
  window.history.pushState({}, '', '/');
  setProductoId(null);
  window.scrollTo(0, 0);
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
        acciones={<CarritoContador onAbrir={abrirCarrito} />}
      />

      <main className="tienda">
  {productoId ? (
    <ProductoIndividual
    id={productoId}
    onVolver={volverCatalogo}
    onAnadido={abrirCarrito}
/>
  ) : (
    <CatalogoVista
      productos={productos}
      total={total}
      cargando={cargando}
      error={error}
      consulta={consulta}
      onReintentar={reintentar}
      onLimpiar={limpiarBusqueda}
      onAnadido={abrirCarrito}
      onVerProducto={abrirProducto}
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
  )}
</main>

      {carritoAbierto && (
        <div
          className="carrito-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) cerrarCarrito();
          }}
        >
          <div
            className="carrito-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Carrito de compras"
          >
            <CarritoResumen onCerrar={cerrarCarrito} />
          </div>
        </div>
      )}
    </>
  );
}

export default App;