import React, { useEffect, useState } from 'react';
import { obtenerJuegos, agregarJuego, eliminarJuego } from './api';
import './App.css';

function App() {
  const [juegos, setJuegos] = useState([]);
  const [nuevoJuego, setNuevoJuego] = useState({ titulo: '', descripcion: '' });

  useEffect(() => {
    cargarJuegos();
  }, []);

  const cargarJuegos = async () => {
    try {
      const data = await obtenerJuegos();
      setJuegos(data);
    } catch (error) {
      console.error("Error al cargar juegos:", error);
    }
  };

  const manejarCambio = (e) => {
    setNuevoJuego({ ...nuevoJuego, [e.target.name]: e.target.value });
  };

  const manejarAgregar = async (e) => {
    e.preventDefault();
    if (!nuevoJuego.titulo || !nuevoJuego.descripcion) return;
    try {
      await agregarJuego(nuevoJuego);
      setNuevoJuego({ titulo: '', descripcion: '' });
      cargarJuegos();
    } catch (error) {
      console.error("Error al agregar juego:", error);
    }
  };

  const manejarEliminar = async (id) => {
    try {
      await eliminarJuego(id);
      cargarJuegos();
    } catch (error) {
      console.error("Error al eliminar juego:", error);
    }
  };

  return (
    <div className="contenedor">
      <h1>driver game's</h1>

      <form onSubmit={manejarAgregar} className="formulario">
        <input
          type="text"
          name="titulo"
          placeholder="Título del juego"
          value={nuevoJuego.titulo}
          onChange={manejarCambio}
        />
        <input
          type="text"
          name="descripcion"
          placeholder="Descripción"
          value={nuevoJuego.descripcion}
          onChange={manejarCambio}
        />
        <button type="submit">Agregar Juego</button>
      </form>

      <div className="lista-juegos">
        {juegos.map((juego) => (
          <div key={juego._id} className="juego-card">
            <h2>{juego.titulo}</h2>
            <p>{juego.descripcion}</p>
            <button onClick={() => manejarEliminar(juego._id)}>Eliminar</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
