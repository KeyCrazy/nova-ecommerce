import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { lazy, Suspense } from 'react';
import CatalogoVista from '../features/catalogo/CatalogoVista';
import { useCatalogoCompra } from '../features/checkout/useCatalogoCompra';
import Buscador from '../features/catalogo/buscador';
import Paginacion from '../features/catalogo/Paginacion';
import CarritoContador from '../features/carrito/CarritoContador';
import BolsaCompra from '../features/checkout/BolsaCompra';
const Checkout = lazy(() => import('../features/checkout/Checkout'));
const ProductoIndividual = lazy(() => import('../features/productoIndividual/productoIndividual.jsx'));
const Favoritos = lazy(() => import('../features/favoritos/favoritos.jsx'));
import { useFavoritos } from '../features/favoritos/favoritosContext.jsx';
import '../styles/catalogo.css';
import '../styles/carrito.css';
import '../features/favoritos/favoritos.css';



export default function AppCompra() {
  const [texto, setTexto] = useState('');
  const [consulta, setConsulta] = useState('');
  const [pagina, setPagina] = useState(1);
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [comprando, setComprando] = useState(false);
  const [pedidoEnCurso, setPedidoEnCurso] = useState(false);
  const [categoria, setCategoria] = useState('accesorios');
  const { cantidadFavoritos } = useFavoritos();

  const [vista, setVista] = useState(
    window.location.pathname === '/favoritos' ? 'favoritos' : 'catalogo'
  );
  const [vistaAnterior, setVistaAnterior] = useState('catalogo');
  const [productoId, setProductoId] = useState(() => {
    const coincidencia = window.location.pathname.match(/^\/producto\/(\d+)\/?$/);
    return coincidencia ? coincidencia[1] : null;
  });

  const abrirCarrito = () => setCarritoAbierto(true);
  const cerrarCarrito = () => setCarritoAbierto(false);
  const { productos, total, cargando, error, reintentar, limit } = useCatalogoCompra({
    categoria, q: consulta, pagina,
  });

  useEffect(() => {
    if (!carritoAbierto) return;
    const alPulsar = e => { if (e.key === 'Escape') setCarritoAbierto(false); };
    document.addEventListener('keydown', alPulsar);
    return () => document.removeEventListener('keydown', alPulsar);
  }, [carritoAbierto]);

  useEffect(() => {
    function sincronizarRuta() {
      const ruta = window.location.pathname;
      const coincidencia = ruta.match(/^\/producto\/(\d+)\/?$/);
      setProductoId(coincidencia ? coincidencia[1] : null);
      if (!coincidencia) setVista(ruta === '/favoritos' ? 'favoritos' : 'catalogo');
      setCarritoAbierto(false);
    }
    window.addEventListener('popstate', sincronizarRuta);
    return () => window.removeEventListener('popstate', sincronizarRuta);
  }, []);

  function irColeccion(destino = 'catalogo') {
    const ruta = destino === 'favoritos' ? '/favoritos' : '/';
    if (window.location.pathname !== ruta) window.history.pushState({}, '', ruta);
    setVista(destino);
    setProductoId(null);
    window.scrollTo(0, 0);
  }

  function abrirProducto(producto) {
    setVistaAnterior(vista);
    window.history.pushState({}, '', `/producto/${producto.id}`);
    setProductoId(String(producto.id));
    window.scrollTo(0, 0);
  }

  function abrirFavoritos() {
    if (comprando) return;
    cerrarCarrito();
    irColeccion(vista === 'favoritos' && !productoId ? 'catalogo' : 'favoritos');
  }

  function volverCatalogo() {
    irColeccion(vistaAnterior);
  }

  function buscar(e) {
    e.preventDefault();
    if (comprando) return;
    irColeccion();
    setPagina(1);
    setConsulta(texto.trim());
  }

  function limpiarBusqueda() {
    setTexto('');
    setConsulta('');
    setPagina(1);
  }

  function cambiarPagina(nuevaPagina) {
    if (nuevaPagina >= 1 && nuevaPagina <= Math.ceil(total / limit)) {
      setPagina(nuevaPagina);
    }
  }

  function continuarCompra() {
    cerrarCarrito();
    irColeccion();
    setComprando(true);
  }

  function cambiarCategoria(id) {
    if (pedidoEnCurso) return;
    setCategoria(id);
    limpiarBusqueda();
    cerrarCarrito();
    setComprando(false);
    irColeccion();
  }

  return (  
    <>
      <Navbar
        categoriaActiva={categoria}
        onCategoria={cambiarCategoria}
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
        acciones={
          <>
            <button
              type="button"
              className={`favoritos-boton ${vista === 'favoritos' && !productoId && !comprando ? 'favoritos-boton--activo' : ''}`}
              onClick={abrirFavoritos}
              disabled={comprando}
              aria-label={`Ver favoritos, ${cantidadFavoritos} productos`}
            >
              <svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true">
                <path
                  d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
              <span>Favoritos</span>
              <span className="favoritos-boton__numero">{cantidadFavoritos}</span>
            </button>
            <CarritoContador onAbrir={() => { if (!comprando) abrirCarrito(); }} />
          </>
        }
      />
    <Suspense fallback={<p className="cargando">Cargando…</p>}>
      {comprando ? (
        <Checkout
          onEnvioCambio={setPedidoEnCurso}
          onVolver={() => { setComprando(false); irColeccion(); }}
        />
      ) : (
        <main className="tienda">
          {productoId ? (
            <ProductoIndividual
              id={productoId}
              onVolver={volverCatalogo}
              onAnadido={abrirCarrito}
            />
          ) : vista === 'favoritos' ? (
            <Favoritos onVerProducto={abrirProducto} onAnadido={abrirCarrito} />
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
      )}
      </Suspense>
      {carritoAbierto && (
        <div className="carrito-overlay" onClick={e => {
          if (e.target === e.currentTarget) cerrarCarrito();
        }}>
          <div className="carrito-panel checkout-carrito-panel" role="dialog" aria-modal="true" aria-label="Carrito de compras">
            <BolsaCompra onCerrar={cerrarCarrito} onComprar={continuarCompra} />
          </div>
        </div>
      )}
    </>
  );
}
