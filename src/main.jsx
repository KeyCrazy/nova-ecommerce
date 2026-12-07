import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './app/AppCompra'
import "./styles/Navbar.css"
import { CarritoProvider } from './features/carrito/CarritoProvider'
import { FavoritosProvider } from './features/favoritos/favoritosContext.jsx'
import { SesionProvider } from './features/cuenta/SesionProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SesionProvider>
      <FavoritosProvider>
        <CarritoProvider>
          <App />
        </CarritoProvider>
      </FavoritosProvider>
    </SesionProvider>
  </StrictMode>,
)