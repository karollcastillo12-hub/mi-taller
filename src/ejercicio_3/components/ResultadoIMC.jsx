

/*ejercicio 3*/
/*autores: Karoll Castillo Y Samuel Angel*/

function ResultadoIMC({ nombre, peso, altura }) {

  const imc = peso / (altura * altura);

  let diagnostico = "";
  let claseDiagnostico = "";

  if (imc < 18.5) {
    diagnostico = "Bajo peso";
    claseDiagnostico = "bajo";
  } else if (imc < 25) {
    diagnostico = "Peso normal";
    claseDiagnostico = "normal";
  } else if (imc < 30) {
    diagnostico = "Sobrepeso";
    claseDiagnostico = "sobrepeso";
  } else {
    diagnostico = "Obesidad";
    claseDiagnostico = "obesidad";
  }

  return (
    <div className="tarjeta-imc">
      <h2>{nombre}</h2>
      <p>Peso: {peso} kg</p>
      <p>Altura: {altura} m</p>

      <p className="imc-valor">
        IMC: {imc.toFixed(1)}
      </p>

      <p className={`diagnostico ${claseDiagnostico}`}>
        {diagnostico}
      </p>
    </div>
  );
}

export default ResultadoIMC;