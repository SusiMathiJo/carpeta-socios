import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import Nacionalidades from "./components/Nacionalidades";
import "./estilos.css";

export default function App() {
  const [vista, setVista] = useState("dashboard");

  return (
    <div className="app-container">
      <aside className="menu">
        <h2>Archivos</h2>
        <ul>
          <li onClick={() => setVista("nacionalidades")}>Nacionalidades</li>
          <li onClick={() => setVista("localidades")}>Localidades</li>
        </ul>
      </aside>

      <main className="contenido">
        {vista === "dashboard" && <Dashboard />}
        {vista === "nacionalidades" && <Nacionalidades />}
        {vista === "localidades" && <h3>Formulario Localidades (en construcción)</h3>}
      </main>
    </div>
  );
}