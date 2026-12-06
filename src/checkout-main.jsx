import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './styles/Navbar.css';
import { CarritoProvider } from './features/carrito/CarritoProvider';
import { FavoritosProvider } from './features/favoritos/favoritosContext.jsx';
import AppCompra from './app/AppCompra';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FavoritosProvider>
      <CarritoProvider><AppCompra /></CarritoProvider>
    </FavoritosProvider>
  </StrictMode>
);
