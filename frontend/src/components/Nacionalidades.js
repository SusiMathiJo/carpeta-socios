import React, { useState, useEffect } from "react";

export default function Nacionalidades() {
  const [nacionalidades, setNacionalidades] = useState([]);
  const [form, setForm] = useState({ nombrepais: "", nombrenacionalidad: "" });

  // Cargar lista al iniciar
  useEffect(() => {
    fetch("http://localhost:8000/nacionalidades")
      .then((res) => res.json())
      .then((data) => setNacionalidades(data))
      .catch((err) => console.error("Error:", err));
  }, []);

  // Manejar cambios en inputs
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Enviar datos al backend
  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:8000/nacionalidades", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.mensaje);
        setNacionalidades([...nacionalidades, data.registro]);
        setForm({ nombrepais: "", nombrenacionalidad: "" });
      })
      .catch((err) => console.error("Error:", err));
  };

  return (
    <div>
      <h2>Gestión de Nacionalidades</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="nombrepais"
          value={form.nombrepais}
          placeholder="Nombre del País"
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="nombrenacionalidad"
          value={form.nombrenacionalidad}
          placeholder="Nombre de la Nacionalidad"
          onChange={handleChange}
          required
        />
        <button type="submit">Agregar</button>
      </form>

      <table border="1" className="tabla">
        <thead>
          <tr>
            <th>Código</th>
            <th>País</th>
            <th>Nacionalidad</th>
            <th>Usuario</th>
            <th>WS</th>
            <th>Tiempo</th>
          </tr>
        </thead>
        <tbody>
          {nacionalidades.map((n) => (
            <tr key={n.CodigoPais}>
              <td>{n.CodigoPais}</td>
              <td>{n.NombrePais}</td>
              <td>{n.NombreNacionalidad}</td>
              <td>{n.Usuario}</td>
              <td>{n.WS}</td>
              <td>{n.Tiempo}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
