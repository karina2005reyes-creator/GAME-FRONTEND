import axios from 'axios';

// La URL de tu backend (Express)
const API_URL = 'http://localhost:3000/api/juegos';

// Obtener todos los juegos
export const obtenerJuegos = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

// Agregar un nuevo juego
export const agregarJuego = async (nuevoJuego) => {
  const res = await axios.post(API_URL, nuevoJuego);
  return res.data;
};

// Eliminar un juego por ID
export const eliminarJuego = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};

// Editar un juego por ID
export const editarJuego = async (id, datosActualizados) => {
  const res = await axios.put(`${API_URL}/${id}`, datosActualizados);
  return res.data;
};

