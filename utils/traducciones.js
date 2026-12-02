import { IDIOMA_EN, IDIOMA_ES } from '../constants/api';

// Las categorías vienen en inglés, se traducen con este objeto
const CATEGORIAS = {
  Abs: 'Abdominales',
  Arms: 'Brazos',
  Back: 'Espalda',
  Calves: 'Pantorrillas',
  Cardio: 'Cardio',
  Chest: 'Pecho',
  Legs: 'Piernas',
  Shoulders: 'Hombros',
};

// Si la categoría no está en la lista, se deja como viene
export const traducirCategoria = (nombre) => CATEGORIAS[nombre] ?? nombre;

// Elige la traducción en español; si no existe, usa la de inglés
export function elegirTraduccion(translations = []) {
  return (
    translations.find((t) => t.language === IDIOMA_ES) ??
    translations.find((t) => t.language === IDIOMA_EN)
  );
}

// La descripción de wger viene con etiquetas HTML (<p>...): se quitan con una expresión regular
export const quitarHtml = (texto) => (texto ?? '').replace(/<[^>]*>/g, '');
