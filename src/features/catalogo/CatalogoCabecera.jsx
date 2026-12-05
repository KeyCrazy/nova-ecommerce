function textoResultados(total, consulta) {
  const palabra = total === 1 ? "resultado" : "resultados";
  const base = `${total} ${palabra}`;
  const termino = consulta && consulta.trim();
  return termino ? `${base} para “${termino}”` : base;
}

export default function CatalogoCabecera({
  titulo = "EXPLORA EL CATÁLOGO",
  total,
  consulta,
  cargando,
  error,
}) {
  let contador = "";

  if (cargando) {
    contador = "Buscando productos…";
  } else if (!error) {
    contador = textoResultados(total, consulta);
  }

  return (
    <header className="catalogo-cabecera">
      <h1 className="catalogo-cabecera__titulo">{titulo}</h1>
      <p className="catalogo-cabecera__contador" role="status">
        {contador}
      </p>
    </header>
  );
}
