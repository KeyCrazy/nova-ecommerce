export const ACCIONES = {
  COMPROBAR:  'sesion/comprobar',  
  AUTENTICAR: 'sesion/autenticar',  
  FALLAR:     'sesion/fallar',     
  CERRAR:     'sesion/cerrar',      
};

export const estadoInicial = { estado: 'invitado', usuario: null, tipoError: null };

export function sesionReducer(estado, accion) {
  switch (accion.type) {
    case ACCIONES.COMPROBAR:
      return { estado: 'comprobando', usuario: null, tipoError: null };

    case ACCIONES.AUTENTICAR:
      return { estado: 'autenticado', usuario: accion.usuario, tipoError: null };

    case ACCIONES.FALLAR:
      return { estado: 'error', usuario: null, tipoError: accion.tipoError };

    case ACCIONES.CERRAR:
      return estadoInicial;

    default:
      return estado;
  }
}