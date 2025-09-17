import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [personas, setPersonas] = useState([]);

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=10&nat=us,es")
      .then((res) => res.json())
      .then((data) => setPersonas(data.results))
      .catch((error) => console.error("Error al cargar:", error));
  }, []);

  return (
    <div className="contenedor">
      <h1>Mi API de Personas</h1>
      <table>
        <thead>
          <tr>
            <th>Foto</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Correo</th>
            <th>Dirección</th>
          </tr>
        </thead>
        <tbody>
          {personas.map((p, index) => (
            <tr key={index}>
              <td>
                <img src={p.picture.thumbnail} alt="foto" />
              </td>
              <td>{p.name.first}</td>
              <td>{p.name.last}</td>
              <td>{p.email}</td>
              <td>
                {p.location.street.name} {p.location.street.number},{" "}
                {p.location.city}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
