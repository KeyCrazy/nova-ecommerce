import { useReducer, useMemo } from 'react';
import { CarritoContext } from './CarritoContext';
import {
  carritoReducer,
  estadoInicial,
  contarUnidades,
  calcularTotal,
  ACCIONES,
} from './carritoReducer';

export function CarritoProvider({ children }) {
  const [estado, dispatch] = useReducer(carritoReducer, estadoInicial);

  const valor = useMemo(() => {
    const { lineas } = estado;
    return {
      lineas,
      // Derivados: se calculan desde las líneas, no se guardan en otro estado.
      unidades: contarUnidades(lineas),
      total: calcularTotal(lineas),
      dispatch,
      // Funciones de ayuda para que las vistas no armen las acciones a mano.
      anadir: (producto) => dispatch({ type: ACCIONES.ANADIR, producto }),
      cambiarCantidad: (id, cantidad) =>
        dispatch({ type: ACCIONES.CAMBIAR_CANTIDAD, id, cantidad }),
      retirar: (id) => dispatch({ type: ACCIONES.RETIRAR, id }),
      vaciar: () => dispatch({ type: ACCIONES.VACIAR }),
    };
  }, [estado]);

  return (
    <CarritoContext.Provider value={valor}>{children}</CarritoContext.Provider>
  );
}