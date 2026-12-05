export default function ProductoSkeleton() {
  return (
    <div className="producto-card producto-card--skeleton" aria-hidden="true">
      <div className="producto-card__imagen skeleton-bloque" />
      <div className="producto-card__cuerpo">
        <div className="skeleton-bloque skeleton-linea" />
        <div className="skeleton-bloque skeleton-linea skeleton-linea--corta" />
      </div>
    </div>
  );
}
