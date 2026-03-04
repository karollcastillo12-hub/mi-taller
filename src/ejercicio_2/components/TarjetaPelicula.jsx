// Autor: Karoll Castillo Ortiz ejercicio 2

// Autor: TU NOMBRE - Ejercicio 2

function TarjetaPelicula({ titulo, director, anho, genero, calificacion, imagen }) {

  let estado = "";

  if (calificacion >= 4.5) {
    estado = "Excelente";
  } else if (calificacion >= 3.5) {
    estado = "Buena";
  } else {
    estado = "Regular";
  }

  return (
    <div className="tarjeta-pelicula">
      <img src={imagen} alt={titulo} className="imagen-pelicula" />

      <h3>{titulo}</h3>
      <p>Director: {director}</p>
      <p>Año: {anho}</p>
      <p>Género: {genero}</p>
      <p>Calificación: {calificacion} - {estado}</p>
    </div>
  );
}

export default TarjetaPelicula;