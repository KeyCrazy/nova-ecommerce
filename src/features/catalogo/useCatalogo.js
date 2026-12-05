import { useState, useEffect } from 'react';
import { obtenerProductos } from '../../services/productosService';

const LIMIT = 6;

/**
 * Hook que carga el catálogo según la búsqueda y la página.
 *
 * @param {Object} opciones
 * @param {string} opciones.q       Término de búsqueda ya enviado
 * @param {number} opciones.pagina  Página actual (empieza en 1)
 */
export function useCatalogo({ q = '', pagina = 1 } = {}) {
  const [productos, setProductos] = useState([]);
  const [total, setTotal] = useState(0);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setCargando(true);
    setError(null);

    obtenerProductos({
      q,
      limit: LIMIT,
      skip: (pagina - 1) * LIMIT,
      signal: controller.signal,
    })
      .then((data) => {
        if (controller.signal.aborted) return;
        setProductos(data.products);
        setTotal(data.total);
      })
      .catch((err) => {
        if (err.name === 'AbortError' || controller.signal.aborted) return;
        setError(err.message || 'Ocurrió un error al cargar los productos');
      })
      .finally(() => {
        if (controller.signal.aborted) return;
        setCargando(false);
      });

    // Limpieza: cancela la petición anterior al cambiar dependencias o desmontar
    return () => controller.abort();
  }, [q, pagina, intento]);

  const reintentar = () => setIntento((n) => n + 1);

  return {
    productos,
    total,
    cargando,
    error,
    reintentar,
    limit: LIMIT,
  };
}