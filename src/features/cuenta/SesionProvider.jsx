import { useReducer, useMemo, useRef } from 'react';
import { SesionContext } from './SesionContext';
import { sesionReducer, estadoInicial, ACCIONES } from './sesionReducer';
import { iniciarSesion, obtenerPerfil } from '../../services/authService';

export function SesionProvider({ children }) {
  const [sesion, dispatch] = useReducer(sesionReducer, estadoInicial);

  const tokenRef = useRef(null);

  const ocupadoRef = useRef(false);

  const valor = useMemo(() => {
    async function entrar(usuario, clave) {
      if (ocupadoRef.current) return;
      ocupadoRef.current = true;
      dispatch({ type: ACCIONES.COMPROBAR });

      try {
        const token = await iniciarSesion(usuario, clave);
        tokenRef.current = token;
        const perfil = await obtenerPerfil(token);
        dispatch({ type: ACCIONES.AUTENTICAR, usuario: perfil });
      } catch (error) {
        tokenRef.current = null;
        dispatch({ type: ACCIONES.FALLAR, tipoError: error.tipo ?? 'servidor' });
      } finally {
        ocupadoRef.current = false;
      }
    }

    function cerrarSesion() {
      tokenRef.current = null;
      dispatch({ type: ACCIONES.CERRAR });
    }

    async function verificarSesion() {
      if (!tokenRef.current) return false;

      try {
        const perfil = await obtenerPerfil(tokenRef.current);
        dispatch({ type: ACCIONES.AUTENTICAR, usuario: perfil });
        return true;
      } catch (error) {
        if (error.tipo === 'sesion-invalida') {
          tokenRef.current = null;
          dispatch({ type: ACCIONES.FALLAR, tipoError: 'sesion-invalida' });
        }
        return false;
      }
    }

    return {
      estado: sesion.estado,
      usuario: sesion.usuario,
      tipoError: sesion.tipoError,
      entrar,
      cerrarSesion,
      verificarSesion,
    };
  }, [sesion]);

  return (
    <SesionContext.Provider value={valor}>{children}</SesionContext.Provider>
  );
}
