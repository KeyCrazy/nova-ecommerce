function imagen(color, texto) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect width="300" height="300" fill="${color}"/><text x="150" y="160" font-family="sans-serif" font-size="28" text-anchor="middle" fill="#ffffff">${texto}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const productosMock = [
  { id: 1, title: "Essence Mascara Lash Princess", price: 9.99, thumbnail: imagen("#2b59ff", "Mascara") },
  { id: 2, title: "Eyeshadow Palette with Mirror", price: 19.99, thumbnail: imagen("#7a4cff", "Palette") },
  { id: 3, title: "Powder Canister", price: 14.99, thumbnail: imagen("#e0486b", "Powder") },
  { id: 4, title: "Red Lipstick", price: 12.99, thumbnail: imagen("#c92a2a", "Lipstick") },
  { id: 5, title: "Red Nail Polish", price: 8.99, thumbnail: imagen("#d9480f", "Polish") },
  { id: 6, title: "Calvin Klein CK One", price: 49.99, thumbnail: imagen("#0b7285", "Perfume") },
];

export const totalMock = 194;
