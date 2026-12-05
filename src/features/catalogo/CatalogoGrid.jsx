import ProductoCard from "../../components/ProductoCard";
import ProductoSkeleton from "../../components/ProductoSkeleton";

export function CatalogoGrid({ productos }) {
  return (
    <div className="catalogo-grid">
      {productos.map((producto) => (
        <ProductoCard key={producto.id} producto={producto} />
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
