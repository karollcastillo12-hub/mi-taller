import React from "react";

// Autor: Karoll Castillo Ortiz - Ejercicio 1

function TarjetaContacto({ nombre, telefono, correo, ciudad, ocupacion, imagen }) {
  return (
    <div className="tarjeta">
      
      <div className="lado-izquierdo">
        <img src={imagen} alt={nombre} className="imagen" />
        <h2>{nombre}</h2>
      </div>

      <div className="lado-derecho">
        <p> {telefono}</p>
        <p> {correo}</p>
        <p> {ciudad}</p>
        <p> {ocupacion}</p>
      </div>

    </div>
  );
}

export default TarjetaContacto;
