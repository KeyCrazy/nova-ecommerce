import { useCarrito } from './useCarrito';
import '../../styles/carrito.css';

export default function CarritoContador({ onAbrir }) {
  const { unidades } = useCarrito();
  const palabra = unidades === 1 ? 'unidad' : 'unidades';

  return (
    <button
      type="button"
      className="carrito-contador"
      aria-label={`Abrir carrito, ${unidades} ${palabra}`}
      aria-haspopup="dialog"
      onClick={onAbrir}
    >
      <svg
        className="carrito-contador__icono"
        viewBox="0 0 24 24"
        width="28"
        height="28"
        aria-hidden="true"
      >
        <path
          d="M3 4h2.2l2.1 10.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="9.5" cy="19.5" r="1.5" fill="currentColor" />
        <circle cx="16.5" cy="19.5" r="1.5" fill="currentColor" />
      </svg>
      <span className="carrito-contador__numero" aria-hidden="true">
        {unidades}
      </span>
      <span className="sr-only" role="status" aria-live="polite">
        {unidades} {palabra} en el carrito
      </span>
    </button>
  );
}