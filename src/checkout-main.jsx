import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './styles/Navbar.css';
import { CarritoProvider } from './features/carrito/CarritoProvider';
import AppCompra from './app/AppCompra';

createRoot(document.getElementById('root')).render(
  <StrictMode><CarritoProvider><AppCompra /></CarritoProvider></StrictMode>
);
