import { API_BASE, IDIOMA_EN, LIMITE_CATALOGO } from '../constants/api';

// Hace la petición y revisa la respuesta.
// fetch no falla con 404/500: por eso se revisa response.ok
async function pedir(url) {
  const respuesta = await fetch(url);
  if (!respuesta.ok) throw new Error(`Error HTTP ${respuesta.status}`);
  return respuesta.json();
}

// Lista del catálogo. language=2: ejercicios que tienen inglés (casi todos)
export async function obtenerEjercicios() {
  const json = await pedir(`${API_BASE}/exerciseinfo/?language=${IDIOMA_EN}&limit=${LIMITE_CATALOGO}`);
  return json.results;
}

// Un solo ejercicio por su id
export function obtenerEjercicio(id) {
  return pedir(`${API_BASE}/exerciseinfo/${id}/`);
}
