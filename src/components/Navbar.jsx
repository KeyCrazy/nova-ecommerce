import '../styles/Navbar.css';

const CATEGORIAS = [
  { id: 'accesorios', etiqueta: 'Accesorios' },
  { id: 'smartphones', etiqueta: 'Smartphones' },
  { id: 'portatiles', etiqueta: 'Portátiles' },
  { id: 'tablets', etiqueta: 'Tablets' },
  { id: 'todo', etiqueta: 'Todo el catálogo' },
];

function Navbar({
  categoriaActiva = 'todo',
  onCategoria = () => {},
  buscador = null,
  acciones = null,
  onMediciones = null,
}) {
  return (
    <header className="navbar">
      <div className="navbar__aviso">
        <span>Compra de práctica · Precios en USD</span>
        <span className="navbar__aviso-enlaces">
          {onMediciones && (
            <button type="button" className="navbar__aviso-boton" onClick={onMediciones}>
              Registro de mediciones
            </button>
          )}
          <a href="#inicio">Proyecto del curso / 10 exposiciones</a>
        </span>
      </div>

      <div className="navbar__principal">
        <a
          href="#inicio"
          className="navbar__logo"
          aria-label="NOVA Tecnología, inicio"
        >
          <span className="navbar__slash" aria-hidden="true" />
          <span className="navbar__marca">NOVA</span>
          <span className="navbar__sub">Tecnología</span>
        </a>
        {buscador}
        {acciones && <div className="navbar__acciones">{acciones}</div>}
      </div>

      <nav className="navbar__categorias" aria-label="Categorías">
        {CATEGORIAS.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`navbar__cat ${
              categoriaActiva === cat.id ? 'navbar__cat--activa' : ''
            }`}
            aria-current={
              categoriaActiva === cat.id ? 'page' : undefined
            }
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
