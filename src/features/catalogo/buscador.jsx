
import './buscador.css';

function Buscador({
  texto,
  consulta,
  onTextoChange,
  onBuscar,
  onLimpiar,
  enNavbar = false,
}) {
  const hayBusqueda = Boolean(texto.trim() || consulta);

  return (
    <form
      className={`buscador${enNavbar ? ' buscador--navbar' : ''}`}
      role="search"
      onSubmit={onBuscar}
    >
      <label htmlFor="busqueda-catalogo" className="buscador__label">
        Buscar productos
      </label>

      <div className="buscador__contenedor">
        <svg
          className="buscador__lupa"
          viewBox="0 0 24 24"
          width="22"
          height="22"
          aria-hidden="true"
        >
          <circle
            cx="10"
            cy="10"
            r="6.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <line
            x1="15"
            y1="15"
            x2="21"
            y2="21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        <input
          id="busqueda-catalogo"
          type="search"
          placeholder="Busca un producto, una marca…"
          value={texto}
          onChange={(e) => onTextoChange(e.target.value)}
        />

        {hayBusqueda && (
          <button
            type="button"
            className="buscador__limpiar"
            onClick={onLimpiar}
            aria-label="Limpiar búsqueda"
          >
            Limpiar
          </button>
        )}

        <button type="submit" className="buscador__boton">
          Buscar
        </button>
      </div>
    </form>
  );
}

export default Buscador;
