
import { useEffect, useState } from 'react';
import { formatearUSD } from '../../utils/formato';
import './productoIndividual.css';

export default function ProductoIndividual({ id, onVolver }) {
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function cargarProducto() {
      setCargando(true);
      setError('');

      try {
        const response = await fetch(
          `https://dummyjson.com/products/${id}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('No se pudo cargar el producto.');
        }

        const data = await response.json();
        setProducto(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      }
    }

    if (id) cargarProducto();

    return () => controller.abort();
  }, [id]);

  if (cargando) {
    return (
      <main className="producto-individual estado">
        Cargando producto...
      </main>
    );
  }

  if (error || !producto) {
    return (
      <main className="producto-individual estado">
        <p>{error || 'Producto no encontrado.'}</p>
        <button onClick={onVolver}>
          Volver al catálogo
        </button>
      </main>
    );
  }

  return (
    <main className="producto-individual">

      <nav className="producto-individual__migas">
        <button onClick={onVolver}>Colección</button>
        <span>/</span>
        <span>{producto.title}</span>
      </nav>

      <section className="producto-individual__contenido">

        <div className="producto-individual__imagen">
          <img
            src={producto.thumbnail}
            alt={producto.title}
          />
        </div>

        <div className="producto-individual__informacion">

          <p className="producto-individual__marca">
            {producto.brand || producto.category}
          </p>

          <h1>{producto.title}</h1>

          <p className="producto-individual__valoracion">
            ★ {producto.rating} / 5
            <span>Valoración del catálogo</span>
          </p>

          <p className="producto-individual__precio">
            {formatearUSD(producto.price)}
          </p>

          <p className="producto-individual__descripcion">
            {producto.description}
          </p>

          <p className="producto-individual__stock">
            {producto.stock} unidades disponibles
          </p>

          <p className="producto-individual__categoria">
            Categoría: {producto.category}
          </p>

          <button
            className="producto-individual__volver"
            onClick={onVolver}
          >
            Volver al catálogo
          </button>

        </div>
      </section>
    </main>
  );
}
