import { formatearUSD } from "../utils/formato";

export default function ProductoCard({
  producto,
  onAnadir,
  onVerProducto
}) {
  return (
    <article
      className="producto-card"
      onClick={() => onVerProducto?.(producto)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onVerProducto?.(producto);
        }
      }}
    >
      <div className="producto-card__imagen">
        <img
          src={producto.thumbnail}
          alt={producto.title}
          width="300"
          height="300"
          loading="lazy"
        />
      </div>

      <div className="producto-card__cuerpo">
        <h3 className="producto-card__titulo">
          {producto.title}
        </h3>

        <p className="producto-card__precio">
          {formatearUSD(producto.price)}
        </p>

        {onAnadir && (
          <button
            type="button"
            className="producto-card__anadir"
            aria-label={`Añadir ${producto.title} al carrito`}
            onClick={(e) => {
              e.stopPropagation();
              onAnadir(producto);
            }}
          >
            Añadir
          </button>
        )}
      </div>
    </article>
  );
}
