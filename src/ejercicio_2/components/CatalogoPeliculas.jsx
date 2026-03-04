// Autor: Karoll Castillo Ortiz ejercicio 2

import TarjetaPelicula from "./TarjetaPelicula";
function CatalogoPeliculas({ peliculas }) {
  return (
    <div>
      <h1>Mi Catalogo de Peliculas</h1>

      <div className="catalogo">
        {peliculas.map(pelicula => (
          <TarjetaPelicula
            key={pelicula.id}
            titulo={pelicula.titulo}
            director={pelicula.director}
            anho={pelicula.anho}
            genero={pelicula.genero}
            calificacion={pelicula.calificacion}
            imagen={pelicula.imagen}
          />
        ))}
      </div>

    </div>
  );
}
export default CatalogoPeliculas;