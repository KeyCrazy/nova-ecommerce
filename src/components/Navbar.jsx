import '../styles/Navbar.css';

const CATEGORIAS = [
  { id: 'accesorios', etiqueta: 'Accesorios' },
  { id: 'smartphones', etiqueta: 'Smartphones' },
  { id: 'portatiles', etiqueta: 'Portátiles' },
  { id: 'tablets', etiqueta: 'Tablets' },
  { id: 'todo', etiqueta: 'Todo el catálogo' },
];

function Navbar({
  texto,
  onTextoChange,
  onBuscar,
  categoriaActiva = 'todo',
  onCategoria = () => {},
}) {
  return (
    <header className="navbar">
      <div className="navbar__aviso">
        <span>Compra de práctica · Precios en USD</span>
        <a href="#inicio">Proyecto del curso / 10 exposiciones</a>
      </div>

      <div className="navbar__principal">
        <a href="#inicio" className="navbar__logo" aria-label="NOVA Tecnología, inicio">
          <span className="navbar__slash" aria-hidden="true" />
          <span className="navbar__marca">NOVA</span>
          <span className="navbar__sub">Tecnología</span>
        </a>

        <form className="navbar__buscador" role="search" onSubmit={onBuscar}>
          <label htmlFor="busqueda" className="sr-only">
            Buscar productos
          </label>
          <svg className="navbar__lupa" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="15" y1="15" x2="21" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            id="busqueda"
            type="search"
            placeholder="Busca un producto, una marca…"
            value={texto}
            onChange={(e) => onTextoChange(e.target.value)}
          />
        </form>
      </div>

      <nav className="navbar__categorias" aria-label="Categorías">
        {CATEGORIAS.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`navbar__cat ${categoriaActiva === cat.id ? 'navbar__cat--activa' : ''}`}
            aria-current={categoriaActiva === cat.id ? 'page' : undefined}
            onClick={() => onCategoria(cat.id)}
          >
            {cat.etiqueta}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;