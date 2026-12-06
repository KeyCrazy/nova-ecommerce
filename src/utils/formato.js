const formatoUSD = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export function formatearUSD(valor) {
  return formatoUSD.format(valor);
}