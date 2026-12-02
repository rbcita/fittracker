// Ayudas para mostrar el catálogo en español.
// En la API de wger: language 4 = español.
export const IDIOMA_ES = 4;

// Las categorías vienen en inglés, se traducen con este objeto
export const CATEGORIAS = {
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

// Elige la traducción en español; si no existe, usa la de inglés (language 2)
export function elegirTraduccion(translations = []) {
  return (
    translations.find((t) => t.language === IDIOMA_ES) ??
    translations.find((t) => t.language === 2)
  );
}
