const BASE_URL = import.meta.env.VITE_CHECKOUT_API_URL;
const USUARIO_DEMO = Number(import.meta.env.VITE_CHECKOUT_USER_ID);

// DummyJSON solo recibe el identificador de prueba y las líneas de la bolsa.
// Los datos personales del formulario no se envían a la API.
export async function simularPedido(lineas, { signal, usuarioId = USUARIO_DEMO } = {}) {
  if (!BASE_URL || !Number.isSafeInteger(usuarioId) || usuarioId < 1) {
    throw new Error('Configura la URL y el usuario de prueba del checkout.');
  }
  const products = lineas.map(({ id, cantidad }) => ({ id, quantity: cantidad }));
  if (!products.length || products.some(({ id, quantity }) =>
    !Number.isSafeInteger(id) || id < 1 || !Number.isSafeInteger(quantity) || quantity < 1)) {
    throw new Error('La bolsa no contiene líneas válidas.');
  }

  const respuesta = await fetch(new URL('/carts/add', BASE_URL), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId: usuarioId, products }),
    signal,
  });
  if (!respuesta.ok) throw new Error(`No se pudo simular el pedido (HTTP ${respuesta.status}).`);
  const pedido = await respuesta.json();
  const valido = Number.isSafeInteger(pedido?.id) && pedido.id > 0 &&
    pedido.userId === usuarioId && Number.isFinite(pedido.total) && pedido.total >= 0 &&
    Array.isArray(pedido.products) && pedido.products.length === products.length &&
    products.every(({ id, quantity }) => pedido.products.some(producto =>
      producto.id === id && producto.quantity === quantity &&
      typeof producto.title === 'string' && Number.isFinite(producto.total) && producto.total >= 0));
  if (!valido) throw new Error('La API devolvió una confirmación inválida.');
  return pedido;
}
