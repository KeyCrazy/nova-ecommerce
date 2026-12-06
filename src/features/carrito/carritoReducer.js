/**
 * @typedef {Object} LineaCarrito
 * @property {number} id          ID del producto (compartido con detalle y favoritos)
 * @property {string} title
 * @property {number} price       Precio unitario en USD
 * @property {string} thumbnail
 * @property {number} cantidad
 */

export const ACCIONES = {
  ANADIR: 'carrito/anadir',
  CAMBIAR_CANTIDAD: 'carrito/cambiar-cantidad',
  RETIRAR: 'carrito/retirar',
  VACIAR: 'carrito/vaciar',
};

export const estadoInicial = { lineas: [] };

export function carritoReducer(estado, accion) {
  switch (accion.type) {
    case ACCIONES.ANADIR: {
      const { producto } = accion;
      const existe = estado.lineas.some((l) => l.id === producto.id);

      if (existe) {
        // Nueva línea con cantidad + 1; las demás se conservan tal cual.
        return {
          ...estado,
          lineas: estado.lineas.map((l) =>
            l.id === producto.id ? { ...l, cantidad: l.cantidad + 1 } : l
          ),
        };
      }

      return {
        ...estado,
        lineas: [
          ...estado.lineas,
          {
            id: producto.id,
            title: producto.title,
            price: producto.price,
            thumbnail: producto.thumbnail,
            cantidad: 1,
          },
        ],
      };
    }

    case ACCIONES.CAMBIAR_CANTIDAD: {
      const { id, cantidad } = accion;

      // Una cantidad menor a 1 equivale a retirar la línea.
      if (cantidad < 1) {
        return { ...estado, lineas: estado.lineas.filter((l) => l.id !== id) };
      }

      return {
        ...estado,
        lineas: estado.lineas.map((l) =>
          l.id === id ? { ...l, cantidad } : l
        ),
      };
    }

    case ACCIONES.RETIRAR:
      return { ...estado, lineas: estado.lineas.filter((l) => l.id !== accion.id) };

    case ACCIONES.VACIAR:
      return estadoInicial;

    default:
      return estado;
  }
}

// ---- Valores derivados (se calculan al renderizar, sin useEffect) ----

export function contarUnidades(lineas) {
  return lineas.reduce((suma, l) => suma + l.cantidad, 0);
}

// Se suma en centavos enteros para evitar errores de coma flotante (0.1 + 0.2).
export function calcularTotal(lineas) {
  const centavos = lineas.reduce(
    (suma, l) => suma + Math.round(l.price * 100) * l.cantidad,
    0
  );
  return centavos / 100;
}

export function calcularSubtotal(linea) {
  return (Math.round(linea.price * 100) * linea.cantidad) / 100;
}