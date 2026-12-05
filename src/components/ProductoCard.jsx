const formatoPrecio = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function ProductoCard({ producto }) {
  return (
    <article className="producto-card">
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
        <h3 className="producto-card__titulo">{producto.title}</h3>
        <p className="producto-card__precio">
          {formatoPrecio.format(producto.price)}
        </p>
      </div>
    </article>
  );
}
