export default function EstadoError({ mensaje, onReintentar }) {
  return (
    <div className="catalogo-estado catalogo-estado--error" role="alert">
      <h2 className="catalogo-estado__titulo">
        No pudimos cargar los productos
      </h2>
      <p className="catalogo-estado__texto">
        {mensaje || "Revisa tu conexión e inténtalo de nuevo."}
      </p>
      <button type="button" className="catalogo-boton" onClick={onReintentar}>
        Reintentar
      </button>
    </div>
  );
}
