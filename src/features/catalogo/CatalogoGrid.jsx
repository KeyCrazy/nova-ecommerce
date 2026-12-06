import ProductoCard from "../../components/ProductoCard";
import ProductoSkeleton from "../../components/ProductoSkeleton";
import { useCarrito } from "../carrito/useCarrito";

export function CatalogoGrid({ productos }) {
  const { anadir } = useCarrito();

  return (
    <div className="catalogo-grid">
      {productos.map((producto) => (
        <ProductoCard
          key={producto.id}
          producto={producto}
          onAnadir={anadir}
        />
      ))}
    </div>
  );
}

export function CatalogoSkeletonGrid({ cantidad = 6 }) {
  return (
    <div className="catalogo-grid" aria-hidden="true">
      {Array.from({ length: cantidad }, (_, indice) => (
        <ProductoSkeleton key={indice} />
      ))}
    </div>
  );
}