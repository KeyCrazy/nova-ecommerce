
import './Paginacion.css';

function Paginacion({
  pagina,
  total,
  limit,
  onCambiarPagina,
  deshabilitada = false,
}) {
  // Calculamos cuántas páginas existen.
  const totalPaginas = Math.ceil(total / limit);

  // Comprobamos si podemos avanzar o retroceder.
  const puedeRetroceder = pagina > 1;
  const puedeAvanzar = pagina < totalPaginas;

  // No mostramos la paginación si no hay resultados.
  if (totalPaginas <= 1) {
    return null;
  }

  return (
    <nav className="paginacion" aria-label="Paginación del catálogo">

      <button
        type="button"
        className="paginacion__boton"
        disabled={!puedeRetroceder || deshabilitada}
        onClick={() => onCambiarPagina(pagina - 1)}
      >
        Anterior
      </button>

      <span className="paginacion__info" aria-live="polite">
        Página {pagina} de {totalPaginas}
      </span>

      <button
        type="button"
        className="paginacion__boton"
        disabled={!puedeAvanzar || deshabilitada}
        onClick={() => onCambiarPagina(pagina + 1)}
      >
        Siguiente
      </button>

    </nav>
  );
}

export default Paginacion;
