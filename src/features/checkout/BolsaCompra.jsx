import { useCarrito } from '../carrito/useCarrito';
import { formatearUSD } from '../../utils/formato';
import textos from './bolsaTextos.json';
import '../../styles/bolsa-vacia.css';

export default function BolsaCompra({ onCerrar, onComprar }) {
  const { lineas, total, unidades, cambiarCantidad, retirar } = useCarrito();
  const estaVacia = lineas.length === 0;

  return (
    <section className="bolsa-compra" aria-label={textos.seleccion}>
      <header className="bolsa-cabecera">
        <div>
          <p>{textos.seleccion}</p>
          <h2>{textos.titulo} <small>({unidades})</small></h2>
        </div>
        <button type="button" className="bolsa-cerrar" aria-label={textos.cerrar} onClick={onCerrar}>×</button>
      </header>
      {estaVacia ? (
        <div className="bolsa-vacia">
          <div role="status">
            <h3>{textos.vacia.titulo}</h3>
            <p>{textos.vacia.descripcion}</p>
          </div>
          <button type="button" className="checkout-primario bolsa-vacia-accion" onClick={onCerrar}>
            {textos.vacia.accion}
          </button>
        </div>
      ) : (
        <>
          <ul className="bolsa-lineas">
            {lineas.map(linea => (
              <li key={linea.id}>
                <img src={linea.thumbnail} alt="" width="80" height="80"/>
                <div>
                  <strong>{linea.title}</strong>
                  <p>{formatearUSD(linea.price)} USD</p>
                  <div className="bolsa-controles">
                    <button type="button" disabled={linea.cantidad <= 1} aria-label={`${textos.restar} ${linea.title}`} onClick={() => cambiarCantidad(linea.id, linea.cantidad - 1)}>−</button>
                    <span>{linea.cantidad}</span>
                    <button type="button" aria-label={`${textos.anadir} ${linea.title}`} onClick={() => cambiarCantidad(linea.id, linea.cantidad + 1)}>+</button>
                    <button type="button" className="bolsa-retirar" onClick={() => retirar(linea.id)}>{textos.retirar}</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <footer className="bolsa-pie">
            <div className="checkout-total"><span>{textos.total}</span><strong>{formatearUSD(total)} USD</strong></div>
            <p>{textos.aviso}</p>
            <button type="button" className="checkout-primario" onClick={onComprar}>{textos.comprar}</button>
            <button type="button" className="checkout-volver" onClick={onCerrar}>{textos.explorar}</button>
          </footer>
        </>
      )}
    </section>
  );
}
