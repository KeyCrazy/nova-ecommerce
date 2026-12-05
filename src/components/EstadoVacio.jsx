export default function EstadoVacio({ consulta, onLimpiar }) {
  const hayConsulta = Boolean(consulta && consulta.trim());

  return (
    <div className="catalogo-estado catalogo-estado--vacio" role="status">
      <h2 className="catalogo-estado__titulo">
        {hayConsulta
          ? `Sin resultados para “${consulta.trim()}”`
          : "No hay productos para mostrar"}
      </h2>
      <p className="catalogo-estado__texto">
        {hayConsulta
          ? "Prueba con otro término o revisa la ortografía."
          : "Vuelve a intentarlo en unos minutos."}
      </p>
      {hayConsulta && (
        <button type="button" className="catalogo-boton" onClick={onLimpiar}>
          Limpiar búsqueda
        </button>
      )}
    </div>
  );
}
