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
  const [intento, setIntento] = useState(0);

  // Último resultado recibido, etiquetado con la petición que lo generó.
  const [resultado, setResultado] = useState(null);

  // Identifica la petición actual (búsqueda + página + reintento).
  const clave = `${q}|${pagina}|${intento}`;

  useEffect(() => {
    const controller = new AbortController();

    obtenerProductos({
      q,
      limit: LIMIT,
      skip: (pagina - 1) * LIMIT,
      signal: controller.signal,
    })
      .then((data) => {
        if (controller.signal.aborted) return;
        setResultado({
          clave,
          productos: data.products,
          total: data.total,
          error: null,
        });
      })
      .catch((err) => {
        if (err.name === 'AbortError' || controller.signal.aborted) return;
        setResultado({
          clave,
          productos: [],
          total: 0,
          error: err.message || 'Ocurrió un error al cargar los productos',
        });
      });

    // Limpieza: cancela la petición anterior al cambiar dependencias o desmontar
    return () => controller.abort();
  }, [q, pagina, intento, clave]);

  const reintentar = () => setIntento((n) => n + 1);

  // Derivados: si el resultado guardado no es de la petición actual, estamos cargando.
  const cargando = resultado?.clave !== clave;
  const actual = cargando ? null : resultado;

  return {
    productos: actual?.productos ?? [],
    total: actual?.total ?? 0,
    cargando,
    error: actual?.error ?? null,
    reintentar,
    limit: LIMIT,
  };
}