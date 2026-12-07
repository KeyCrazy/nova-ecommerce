import { useState } from 'react';
import './mediciones.css';

// Cada fila es una métrica con su unidad y de dónde sale el dato.
// mejorSiBaja: true cuando un valor más bajo es mejor (casi todas).
const METRICAS = [
  { id: 'performance', nombre: 'Puntaje de Performance', unidad: 'pts', origen: 'Lighthouse', mejorSiBaja: false },
  { id: 'lcp', nombre: 'Largest Contentful Paint (LCP)', unidad: 's', origen: 'Lighthouse', mejorSiBaja: true },
  { id: 'fcp', nombre: 'First Contentful Paint (FCP)', unidad: 's', origen: 'Lighthouse', mejorSiBaja: true },
  { id: 'tbt', nombre: 'Total Blocking Time (TBT)', unidad: 'ms', origen: 'Lighthouse', mejorSiBaja: true },
  { id: 'cls', nombre: 'Cumulative Layout Shift (CLS)', unidad: 'sin unidad', origen: 'Lighthouse', mejorSiBaja: true },
  { id: 'solicitudes', nombre: 'Solicitudes totales', unidad: 'n.º', origen: 'DevTools · Network', mejorSiBaja: true },
  { id: 'transferido', nombre: 'Transferido total', unidad: 'kB', origen: 'DevTools · Network', mejorSiBaja: true },
  { id: 'catalogo', nombre: 'Petición del catálogo (sin comprimir)', unidad: 'kB', origen: 'DevTools · Network', mejorSiBaja: true },
  { id: 'js', nombre: 'JavaScript inicial', unidad: 'kB', origen: 'npm run build', mejorSiBaja: true },
];

const CONDICIONES_SUGERIDAS = 'Build de producción · Chrome incógnito · Mobile · mediana de 3';
const CLAVE = 'nova-mediciones';

// Solo se guardan las mediciones que escribe el usuario, en este navegador.
function leerGuardado() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) ?? {};
  } catch {
    return {};
  }
}

function guardar(registro) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(registro));
  } catch {
    // Sin localStorage el panel sigue funcionando, solo no recuerda los datos.
  }
}

function calcularCambio(metrica, antes, despues) {
  if (antes === '' || despues === '' || antes === undefined || despues === undefined) return null;
  const a = Number(antes);
  const d = Number(despues);
  if (!Number.isFinite(a) || !Number.isFinite(d)) return null;

  const diferencia = d - a;
  if (diferencia === 0) return { texto: 'igual', tipo: 'igual' };

  const mejora = metrica.mejorSiBaja ? diferencia < 0 : diferencia > 0;
  const porcentaje = a !== 0 ? ` (${diferencia > 0 ? '+' : ''}${Math.round((diferencia / a) * 100)} %)` : '';
  const valor = Number.isInteger(diferencia) ? diferencia : diferencia.toFixed(3).replace(/\.?0+$/, '');
  return {
    texto: `${diferencia > 0 ? '+' : ''}${valor}${porcentaje}`,
    tipo: mejora ? 'mejora' : 'empeora',
  };
}

export default function RegistroMediciones() {
  const [registro, setRegistro] = useState(leerGuardado);

  function cambiar(id, campo, valor) {
    const nuevo = { ...registro, [id]: { ...registro[id], [campo]: valor } };
    setRegistro(nuevo);
    guardar(nuevo);
  }

  function vaciar() {
    setRegistro({});
    guardar({});
  }

  return (
    <section className="mediciones" aria-labelledby="mediciones-titulo">
      <h1 id="mediciones-titulo">REGISTRO DE MEDICIONES</h1>

      <div className="mediciones-nota" role="note">
        <strong>Esta vista no mide nada.</strong> Los campos empiezan vacíos y se llenan con
        mediciones propias hechas con Lighthouse y DevTools. No hay puntajes ni mejoras
        garantizadas: los resultados cambian según el equipo, la red y la caché.
      </div>

      <div className="mediciones-tabla-contenedor">
        <table className="mediciones-tabla">
          <caption className="mediciones-oculto">
            Comparación de métricas antes y después de optimizar, con unidad, origen y condiciones
          </caption>
          <thead>
            <tr>
              <th scope="col">Métrica</th>
              <th scope="col">Antes</th>
              <th scope="col">Después</th>
              <th scope="col">Cambio</th>
              <th scope="col">Condiciones</th>
            </tr>
          </thead>
          <tbody>
            {METRICAS.map((metrica) => {
              const fila = registro[metrica.id] ?? {};
              const cambio = calcularCambio(metrica, fila.antes, fila.despues);
              return (
                <tr key={metrica.id}>
                  <th scope="row">
                    <span className="mediciones-metrica">{metrica.nombre}</span>
                    <span className="mediciones-meta">
                      {metrica.unidad} · origen: {metrica.origen}
                    </span>
                  </th>
                  {['antes', 'despues'].map((campo) => (
                    <td key={campo} data-etiqueta={campo === 'antes' ? 'Antes' : 'Después'}>
                      <label className="mediciones-campo">
                        <span className="mediciones-oculto">
                          {metrica.nombre}, {campo === 'antes' ? 'antes' : 'después'}, en {metrica.unidad}
                        </span>
                        <input
                          type="number"
                          inputMode="decimal"
                          step="any"
                          min="0"
                          value={fila[campo] ?? ''}
                          onChange={(e) => cambiar(metrica.id, campo, e.target.value)}
                          placeholder="—"
                        />
                        <span className="mediciones-unidad" aria-hidden="true">
                          {metrica.unidad === 'sin unidad' ? '' : metrica.unidad}
                        </span>
                      </label>
                    </td>
                  ))}
                  <td data-etiqueta="Cambio">
                    {cambio ? (
                      <span className={`mediciones-cambio mediciones-cambio--${cambio.tipo}`}>
                        {cambio.texto}
                      </span>
                    ) : (
                      <span className="mediciones-vacio">sin datos</span>
                    )}
                  </td>
                  <td data-etiqueta="Condiciones">
                    <label className="mediciones-campo mediciones-campo--texto">
                      <span className="mediciones-oculto">Condiciones de {metrica.nombre}</span>
                      <input
                        type="text"
                        value={fila.condiciones ?? ''}
                        onChange={(e) => cambiar(metrica.id, 'condiciones', e.target.value)}
                        placeholder={CONDICIONES_SUGERIDAS}
                      />
                    </label>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <button type="button" className="mediciones-vaciar" onClick={vaciar}>
        Vaciar registro
      </button>

      <div className="mediciones-protocolo">
        <h2>Protocolo de comparación</h2>
        <ul>
          <li>Mismo dataset y tamaño de página: categoría inicial, página 1, sin búsqueda.</li>
          <li>
            Mismo build: <code>npm run build</code> y <code>npm run preview</code>; nunca el servidor
            de desarrollo.
          </li>
          <li>Mismo navegador y dispositivo: Chrome en incógnito, Lighthouse en modo Mobile.</li>
          <li>Misma red y caché: throttling simulado de Lighthouse y «Disable cache» en Network.</li>
          <li>Tres ejecuciones por versión y se registra la mediana.</li>
        </ul>
        <h2>Limitaciones</h2>
        <ul>
          <li>Lighthouse es una medición de laboratorio, no de usuarios reales.</li>
          <li>TBT no es INP. No hay datos de campo suficientes para reportar INP.</li>
        </ul>
      </div>
    </section>
  );
}
