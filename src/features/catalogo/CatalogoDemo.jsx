import { useState } from "react";
import CatalogoVista from "./CatalogoVista";
import { productosMock, totalMock } from "./mockProductos";

const escenarios = {
  resultados: { productos: productosMock, total: totalMock, cargando: false, error: null, consulta: "" },
  busqueda: { productos: productosMock.slice(0, 2), total: 2, cargando: false, error: null, consulta: "phone" },
  carga: { productos: [], total: 0, cargando: true, error: null, consulta: "phone" },
  vacio: { productos: [], total: 0, cargando: false, error: null, consulta: "zzzz" },
  error: { productos: [], total: 0, cargando: false, error: new Error("Error HTTP 500"), consulta: "phone" },
};

export default function CatalogoDemo() {
  const [escenario, setEscenario] = useState("resultados");

  return (
    <>
      <nav className="catalogo-demo">
        {Object.keys(escenarios).map((nombre) => (
          <button
            key={nombre}
            type="button"
            className="catalogo-boton"
            onClick={() => setEscenario(nombre)}
          >
            {nombre}
          </button>
        ))}
      </nav>
      <CatalogoVista
        {...escenarios[escenario]}
        onReintentar={() => setEscenario("resultados")}
        onLimpiar={() => setEscenario("resultados")}
      />
    </>
  );
}
