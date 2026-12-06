import { useCarrito } from './useCarrito';
import { calcularSubtotal } from './carritoReducer';
import { formatearUSD } from '../../utils/formato';
import '../../styles/carrito.css';

function CarritoLinea({ linea, onCambiarCantidad, onRetirar }) {
  return (
    <li className="carrito-linea">
      <img
        className="carrito-linea__imagen"
        src={linea.thumbnail}
        alt=""
        width="72"
        height="72"
      />

      <div className="carrito-linea__info">
        <h3 className="carrito-linea__titulo">{linea.title}</h3>
        <p className="carrito-linea__precio">
          {formatearUSD(linea.price)} <abbr title="Dólares">USD</abbr> c/u
        </p>

        <div className="carrito-linea__controles">
          <button
            type="button"
            className="carrito-cantidad__boton"
            aria-label={`Quitar una unidad de ${linea.title}`}
            onClick={() => onCambiarCantidad(linea.id, linea.cantidad - 1)}
          >
            −
          </button>
          <span className="carrito-cantidad__valor" aria-live="polite">
            {linea.cantidad}
          </span>
          <button
            type="button"
            className="carrito-cantidad__boton"
            aria-label={`Añadir una unidad de ${linea.title}`}
            onClick={() => onCambiarCantidad(linea.id, linea.cantidad + 1)}
          >
            +
          </button>
          <button
            type="button"
            className="carrito-linea__retirar"
            aria-label={`Retirar ${linea.title} del carrito`}
            onClick={() => onRetirar(linea.id)}
          >
            Retirar
          </button>
        </div>
      </div>

      <p className="carrito-linea__subtotal">
        <span className="sr-only">Subtotal: </span>
        {formatearUSD(calcularSubtotal(linea))}{' '}
        <abbr title="Dólares">USD</abbr>
      </p>
    </li>
  );
}

export default function CarritoResumen({ onCerrar }) {
  const { lineas, unidades, total, cambiarCantidad, retirar, vaciar } =
    useCarrito();

  const hayLineas = lineas.length > 0;

  return (
    <aside id="carrito" className="carrito" aria-labelledby="carrito-titulo">
      <header className="carrito__cabecera">
        <h2 id="carrito-titulo" className="carrito__titulo">
          Tu carrito
        </h2>
        <div className="carrito__cabecera-acciones">
          {hayLineas && (
            <button type="button" className="carrito__vaciar" onClick={vaciar}>
              Vaciar
            </button>
          )}
          {onCerrar && (
            <button
              type="button"
              className="carrito__cerrar"
              aria-label="Cerrar carrito"
              onClick={onCerrar}
            >
              ×
            </button>
          )}
        </div>
      </header>

      {hayLineas ? (
        <>
          <ul className="carrito__lista">
            {lineas.map((linea) => (
              <CarritoLinea
                key={linea.id}
                linea={linea}
                onCambiarCantidad={cambiarCantidad}
                onRetirar={retirar}
              />
            ))}
          </ul>

          <dl className="carrito__totales">
            <div className="carrito__fila">
              <dt>Unidades</dt>
              <dd>{unidades}</dd>
            </div>
            <div className="carrito__fila carrito__fila--total">
              <dt>Total</dt>
              <dd>
                {formatearUSD(total)} <abbr title="Dólares">USD</abbr>
              </dd>
            </div>
          </dl>
        </>
      ) : (
        <div className="carrito__vacio" role="status">
          <p className="carrito__vacio-titulo">Tu carrito está vacío</p>
          <p className="carrito__vacio-texto">
            Explora el catálogo y pulsa «Añadir» en los productos que te
            interesen.
          </p>
        </div>
      )}

      <p className="carrito__aviso">Carrito local, sin compra real.</p>
    </aside>
  );
}