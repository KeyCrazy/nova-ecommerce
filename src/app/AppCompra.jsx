import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import CatalogoVista from '../features/catalogo/CatalogoVista';
import { useCatalogoCompra } from '../features/checkout/useCatalogoCompra';
import Buscador from '../features/catalogo/buscador';
import Paginacion from '../features/catalogo/Paginacion';
import CarritoContador from '../features/carrito/CarritoContador';
import BolsaCompra from '../features/checkout/BolsaCompra';
import SesionPrueba from '../features/checkout/SesionPrueba';
import Checkout from '../features/checkout/Checkout';
import '../styles/catalogo.css';
import '../styles/carrito.css';

// Entrada alternativa: reutiliza las vistas del catálogo y la bolsa sin modificar App.jsx.
export default function AppCompra() {
  const [texto, setTexto] = useState('');
  const [consulta, setConsulta] = useState('');
  const [pagina, setPagina] = useState(1);
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [comprando, setComprando] = useState(false);
  const [pedidoEnCurso, setPedidoEnCurso] = useState(false);
  const [categoria, setCategoria] = useState('accesorios');
  const [sesion, setSesion] = useState(null);
  const [ingresando, setIngresando] = useState(false);
  const abrirCarrito = () => setCarritoAbierto(true);
  const cerrarCarrito = () => setCarritoAbierto(false);
  const { productos, total, cargando, error, reintentar, limit } = useCatalogoCompra({ categoria, q: consulta, pagina });

  useEffect(() => {
    if (!carritoAbierto) return;
    const alPulsar = e => { if (e.key === 'Escape') setCarritoAbierto(false); };
    document.addEventListener('keydown', alPulsar);
    return () => document.removeEventListener('keydown', alPulsar);
  }, [carritoAbierto]);

  function buscar(e) { e.preventDefault(); if (comprando || ingresando) return; setPagina(1); setConsulta(texto.trim()); }
  function limpiarBusqueda() { setTexto(''); setConsulta(''); setPagina(1); }
  function cambiarPagina(nuevaPagina) {
    if (nuevaPagina >= 1 && nuevaPagina <= Math.ceil(total / limit)) setPagina(nuevaPagina);
  }
  function continuarCompra() { cerrarCarrito(); setComprando(true); }

  function cambiarCategoria(id) {
    if (pedidoEnCurso) return;
    setCategoria(id);
    limpiarBusqueda();
    cerrarCarrito();
    setComprando(false);
    setIngresando(false);
  }

  return (
    <>
      <Navbar categoriaActiva={categoria} onCategoria={cambiarCategoria} buscador={<Buscador texto={texto} consulta={consulta} onTextoChange={setTexto}
        onBuscar={buscar} onLimpiar={limpiarBusqueda} enNavbar />}
        acciones={<><button type="button" className="checkout-sesion-boton" disabled={comprando || ingresando} onClick={() => sesion ? setSesion(null) : setIngresando(true)}>{sesion ? `${sesion.nombre} · Cerrar sesión` : "Iniciar sesión"}</button><CarritoContador onAbrir={() => { if (!comprando && !ingresando) abrirCarrito(); }} /></>} />
      {comprando ? <Checkout usuarioId={sesion?.id} onEnvioCambio={setPedidoEnCurso} onVolver={() => setComprando(false)} /> : ingresando ? <SesionPrueba onSesion={usuario => { setSesion(usuario); setIngresando(false); }} onVolver={() => setIngresando(false)} /> : <main className="tienda">
        <CatalogoVista productos={productos} total={total} cargando={cargando} error={error}
          consulta={consulta} onReintentar={reintentar} onLimpiar={limpiarBusqueda}
          onAnadido={abrirCarrito} cantidadSkeletons={limit}
          paginacion={!cargando && !error && productos.length > 0 ? <Paginacion pagina={pagina}
            total={total} limit={limit} onCambiarPagina={cambiarPagina} deshabilitada={cargando} /> : null} />
      </main>}
      {carritoAbierto && <div className="carrito-overlay" onClick={e => {
        if (e.target === e.currentTarget) cerrarCarrito();
      }}>
        <div className="carrito-panel checkout-carrito-panel" role="dialog" aria-modal="true" aria-label="Carrito de compras">
          <BolsaCompra onCerrar={cerrarCarrito} onComprar={continuarCompra} />
        </div>
      </div>}
    </>
  );
}
