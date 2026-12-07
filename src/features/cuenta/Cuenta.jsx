import { useState } from 'react';
import '../../styles/checkout.css';
import './cuenta.css';

const MENSAJES_ERROR = {
  credenciales: 'Usuario o contraseña de prueba incorrectos.',
  'sesion-invalida': 'La sesión expiró o no es válida, vuelve a entrar.',
  red: 'No hay conexión con el servidor, intenta de nuevo.',
  servidor: 'El servidor no respondió bien.',
};

export default function Cuenta() {
  // TEMPORAL: se cambia por useSesion() al integrar
  const { estado, usuario, tipoError, entrar, cerrarSesion } = {
    estado: 'invitado',
    usuario: {
      id: 1,
      nombre: 'Emily Johnson',
      correo: 'emily.johnson@x.dummyjson.com',
    },
    tipoError: null,
    entrar: async () => {},
    cerrarSesion: () => {},
  };

  const [nombreUsuario, setNombreUsuario] = useState('');
  const [clave, setClave] = useState('');

  const comprobando = estado === 'comprobando';
  const mensajeError =
    estado === 'error'
      ? MENSAJES_ERROR[tipoError] || MENSAJES_ERROR.servidor
      : null;

  function manejarEnvio(e) {
    e.preventDefault();
    if (comprobando) return;
    entrar(nombreUsuario.trim(), clave);
  }

  if (estado === 'autenticado' && usuario) {
    return (
      <section className="checkout checkout-sesion cuenta" aria-labelledby="cuenta-titulo">
        <h1 id="cuenta-titulo">PERFIL DE PRUEBA</h1>
        <p className="checkout-aviso" role="note">
          Entorno educativo. Estás usando una cuenta ficticia de DummyJSON con
          sesión en memoria; no se muestran credenciales ni tokens.
        </p>

        <div className="checkout-card cuenta-perfil">
          <dl className="cuenta-datos">
            <div>
              <dt>Estado de sesión</dt>
              <dd>
                <span className="cuenta-estado">Autenticado</span>
              </dd>
            </div>
            <div>
              <dt>Nombre</dt>
              <dd>{usuario.nombre}</dd>
            </div>
            <div>
              <dt>Correo ficticio</dt>
              <dd>{usuario.correo}</dd>
            </div>
          </dl>

          <button
            type="button"
            className="checkout-primario"
            onClick={cerrarSesion}
          >
            Cerrar sesión
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout checkout-sesion cuenta" aria-labelledby="cuenta-titulo">
      <h1 id="cuenta-titulo">CUENTA DE PRUEBA</h1>
      <p className="checkout-aviso" role="note">
        Entorno educativo. Utiliza únicamente una cuenta ficticia de DummyJSON;
        no ingreses datos personales reales.
      </p>

      <form onSubmit={manejarEnvio} aria-busy={comprobando}>
        <fieldset disabled={comprobando} className="checkout-campos">
          <div className="checkout-campo">
            <label htmlFor="cuenta-usuario">Usuario de prueba</label>
            <input
              id="cuenta-usuario"
              name="usuario"
              type="text"
              value={nombreUsuario}
              onChange={(e) => setNombreUsuario(e.target.value)}
              required
              autoComplete="off"
            />
          </div>

          <div className="checkout-campo">
            <label htmlFor="cuenta-clave">Contraseña de prueba</label>
            <input
              id="cuenta-clave"
              name="clave"
              type="password"
              value={clave}
              onChange={(e) => setClave(e.target.value)}
              required
              autoComplete="off"
            />
          </div>
        </fieldset>

        {mensajeError && (
          <p className="checkout-error cuenta-error" role="alert">
            {mensajeError}
          </p>
        )}

        <button
          type="submit"
          className="checkout-primario"
          disabled={comprobando}
        >
          {comprobando ? 'Comprobando…' : 'Entrar'}
        </button>
      </form>
    </section>
  );
}
