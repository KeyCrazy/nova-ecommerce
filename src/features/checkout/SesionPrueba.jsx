import { useState, useRef } from 'react';

export default function SesionPrueba({ onSesion, onVolver }) {
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);
  const ocupado = useRef(false);
  async function ingresar(e) {
    e.preventDefault();
    if (ocupado.current) return;
    const datos = new FormData(e.currentTarget);
    ocupado.current = true; setEnviando(true); setError('');
    try {
      const respuesta = await fetch(new URL('/auth/login', import.meta.env.VITE_CHECKOUT_API_URL), {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: String(datos.get('usuario')).trim(), password: datos.get('clave') }),
        signal: AbortSignal.timeout(15000),
      });
      if (!respuesta.ok) throw new Error(respuesta.status === 400 || respuesta.status === 401 ? 'Usuario o contraseña de prueba incorrectos.' : 'No se pudo iniciar sesión.');
      const usuario = await respuesta.json();
      if (!Number.isSafeInteger(usuario.id) || usuario.id < 1 || !usuario.accessToken) throw new Error('Respuesta de sesión inválida.');
      onSesion({ id: usuario.id, nombre: usuario.firstName || usuario.username });
    } catch (e) { setError(e.message || 'Error de conexión.'); }
    finally { ocupado.current = false; setEnviando(false); }
  }
  return <main className="checkout checkout-sesion"><button type="button" className="checkout-volver" onClick={onVolver} disabled={enviando}>← Volver a la colección</button>
    <h1>INICIAR SESIÓN</h1><p className="checkout-aviso">Utiliza solo una cuenta ficticia de <a href="https://dummyjson.com/docs/auth" target="_blank" rel="noreferrer">DummyJSON</a>. No se necesitan datos reales.</p>
    <form onSubmit={ingresar}><fieldset disabled={enviando} className="checkout-campos">
      <label className="checkout-campo">Usuario de prueba<input name="usuario" required autoComplete="off" /></label>
      <label className="checkout-campo">Contraseña de prueba<input name="clave" type="password" required autoComplete="off" /></label>
    </fieldset>{error && <p role="alert" className="checkout-error">{error}</p>}
    <button className="checkout-primario" disabled={enviando}>{enviando ? 'Ingresando…' : 'Ingresar'}</button></form>
  </main>;
}
