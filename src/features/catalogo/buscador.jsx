
import './Buscador.css';

function Buscador({ texto, onTextoChange, onBuscar }) {
  return (
    <form
      className="buscador"
      role="search"
      onSubmit={onBuscar}
    >
      <label htmlFor="busqueda" className="buscador__label">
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
          id="busqueda"
          type="search"
          placeholder="Busca un producto, una marca…"
          value={texto}
          onChange={(e) => onTextoChange(e.target.value)}
        />

        <button type="submit">
          Buscar
        </button>
      </div>
    </form>
  );
}

export default Buscador;
