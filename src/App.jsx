import './App.css'

// 1
import foto from "./assets/foto.png";
import TarjetaContacto from './ejercicio_1/components/TarjetaContacto';

// 2
import CatalogoPeliculas from "./ejercicio_2/components/CatalogoPeliculas";
import intere from "./assets/intere.jpg";
import nosfe from "./assets/nosfe.jpg";
import evil from "./assets/evil.jpg";
import joker from "./assets/joker.jpg";
import batman from "./assets/batman.jpg";
// 3
import ResultadoIMC from "./ejercicio_3/components/ResultadoIMC";


// autores: Karoll Castillo Ortiz y Samuel Angel
// ejercucios 1, 2 y 3

function App() {

  // cambiar de ejercicio
  const ejercicioActivo = 3;

 // dta ejer 2
  const peliculas = [
    {
      id: 1,
      titulo: "Interestelar",
      director: "Christopher Nolan",
      anho: 2014,
      genero: "Ciencia ficcion",
      calificacion: 4.8,
      imagen: intere
    },
    {
      id: 2,
      titulo: "Nosferatu",
      director: "Robert Eggers",
      anho: 2024,
      genero: "Terror",
      calificacion: 4.6,
      imagen: nosfe
    },
    {
      id: 3,
      titulo: "Evil Dead Rise",
      director: "Lee Cronin",
      anho: 2023,
      genero: "Terror",
      calificacion: 4.2,
      imagen: evil
    },
    {
      id: 4,
      titulo: "Joker",
      director: "Todd Phillips",
      anho: 2019,
      genero: "Drama",
      calificacion: 3.8,
      imagen: joker
    },
    {
      id: 5,
      titulo: "The Batman",
      director: "Matt Reeves",
      anho: 2022,
      genero: "Accion",
      calificacion: 4.5,
      imagen: batman
    }
  ];
  // dta ejer 3

  const personas = [
    { id: 1, nombre: 'Carlos Ruiz', peso: 70, altura: 1.75 },
    { id: 2, nombre: 'Laura Torres', peso: 55, altura: 1.62 },
    { id: 3, nombre: 'Jorge Perez', peso: 95, altura: 1.70 },
    { id: 4, nombre: 'Sofia Medina', peso: 48, altura: 1.68 },
  ];

  return (
    <div>
      {/* ejer1 */}
  
      {ejercicioActivo === 1 && (
        <>
          <h1>Ejercicio 1 - Tarjetas de Contacto</h1>

          <TarjetaContacto
            nombre="Maria Gomez"
            telefono="3001234567"
            correo="maria@gmail.com"
            ciudad="Bogota"
            ocupacion="Desarrolladora Frontend"
            imagen={foto}
          />

          <TarjetaContacto
            nombre="Carlos Gutierrez"
            telefono="3001275587"
            correo="CarG@gmail.com"
            ciudad="Bogota"
            ocupacion="Ingeniero de Sistemas"
            imagen={foto}
          />

          <TarjetaContacto
            nombre="Angie Casanova"
            telefono="3048972254"
            correo="Angie@gmail.com"
            ciudad="Bogota"
            ocupacion="Ingeniera de Software"
            imagen={foto}
          />
        </>
      )}
 
  {/* ejer2 */}
      {ejercicioActivo === 2 && (
        <>
          <h1>Ejercicio 2 - Catálogo de Películas</h1>
          <CatalogoPeliculas peliculas={peliculas} />
        </>
      )}
      {/* ejer 3 */}
    
      {ejercicioActivo === 3 && (
        <>
          <h1>calculadora de IMC</h1>

          <div className="contenedor-imc">
            {personas.map(persona => (
              <ResultadoIMC
                key={persona.id}
                nombre={persona.nombre}
                peso={persona.peso}
                altura={persona.altura}
              />
            ))}
          </div>
        </>
      )}

    </div>
  );
}

export default App;