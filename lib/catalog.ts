// Contenido de ejemplo (placeholders). Más adelante esto vendrá de la tabla `courses` en Supabase.

export type Gradient = 'violet' | 'blue' | 'teal' | 'green' | 'amber' | 'rose' | 'slate';
export type Kind = 'serie' | 'formacion' | 'retiro' | 'video' | 'biblioteca';

export type Lesson = { id: string; title: string; minutes: number };
export type Course = {
  slug: string;
  title: string;
  kind: Kind;
  category: string;
  gradient: Gradient;
  summary: string;
  instructor: string;
  modality: 'streaming' | 'en vivo' | 'presencial';
  image?: string;
  lessons: Lesson[];
};

const caps = (n: number, min: number, label = 'Capítulo'): Lesson[] =>
  Array.from({ length: n }, (_, i) => ({ id: String(i + 1), title: `${label} ${i + 1}`, minutes: min }));

const IMG = 'https://www.unidadcosmica.com/wp-content/uploads/2020/12/';

// Catálogo tomado de unidadcosmica.com (nombres e imágenes reales). El número de capítulos y su duración son de ejemplo.
export const courses: Course[] = [
  { slug: '33-ejercicios', title: '33 ejercicios para cambiar tu vida', kind: 'serie', category: 'Clases en serie', gradient: 'violet', image: IMG + '30-pasos.png',
    summary: 'Serie por streaming: 4 horas en total, 1 hora por capítulo.', instructor: 'Renee Salazar', modality: 'streaming', lessons: caps(4, 60) },
  { slug: 'relaciones-de-pareja', title: 'Relaciones de pareja', kind: 'serie', category: 'Clases en serie', gradient: 'rose', image: IMG + 'pareja.png',
    summary: 'Taller de 4 horas en 8 capítulos de 30 minutos.', instructor: 'Renee Salazar', modality: 'streaming', lessons: caps(8, 30) },
  { slug: 'poder-de-manifestacion', title: 'Poder de manifestación', kind: 'serie', category: 'Clases en serie', gradient: 'amber', image: IMG + 'MANIFESTACION.png',
    summary: 'Cuatro clases en vivo en dos fines de semana (sábado y domingo).', instructor: 'Renee Salazar', modality: 'en vivo', lessons: caps(4, 90, 'Clase') },
  { slug: '7-cuerpos-del-ser', title: 'Los 7 cuerpos del ser', kind: 'serie', category: 'Clases en serie', gradient: 'blue', image: IMG + 'CUERPOS.png',
    summary: 'Taller por streaming en capítulos.', instructor: 'Renee Salazar', modality: 'streaming', lessons: caps(4, 60) },
  { slug: 'medicina-multidimensional', title: 'Medicina Multidimensional', kind: 'serie', category: 'Clases en serie', gradient: 'teal', image: IMG + 'Medicina_multidimensional.png',
    summary: 'Taller por streaming en capítulos.', instructor: 'Renee Salazar', modality: 'streaming', lessons: caps(4, 60) },
  { slug: 'alimentacion-y-conciencia', title: 'La alimentación y la conciencia', kind: 'serie', category: 'Clases en serie', gradient: 'green', image: IMG + 'Alimentacion_conciencia.png',
    summary: 'Taller por streaming en capítulos.', instructor: 'Renee Salazar', modality: 'streaming', lessons: caps(4, 45) },
  { slug: '7-rayos', title: '7 rayos', kind: 'serie', category: 'Clases en serie', gradient: 'violet', image: IMG + '7_rayos.png',
    summary: 'Taller por streaming en capítulos.', instructor: 'Renee Salazar', modality: 'streaming', lessons: caps(7, 30) },
  { slug: 'ninos-de-las-estrellas', title: 'Los niños de las estrellas', kind: 'serie', category: 'Clases en serie', gradient: 'blue', image: IMG + 'ESTRELLAS.png',
    summary: 'Taller por streaming en capítulos.', instructor: 'Renee Salazar', modality: 'streaming', lessons: caps(4, 45) },
  { slug: 'geometria-sagrada', title: 'Geometría sagrada', kind: 'serie', category: 'Clases en serie', gradient: 'amber', image: IMG + 'Untitled-design-4.png',
    summary: 'Taller por streaming en capítulos.', instructor: 'Renee Salazar', modality: 'streaming', lessons: caps(4, 60) },
  { slug: 'seres-del-espacio', title: 'Extraterrestres / Seres del espacio', kind: 'serie', category: 'Clases en serie', gradient: 'slate', image: IMG + 'EXTRATERRESTRES.png',
    summary: 'Taller por streaming en capítulos.', instructor: 'Renee Salazar', modality: 'streaming', lessons: caps(4, 60) },
  { slug: 'unidad-cosmica', title: 'Unidad Cósmica', kind: 'serie', category: 'Clases en serie', gradient: 'violet', image: IMG + 'UNIDADCOSMICA.png',
    summary: 'No estás separado de la creación, eres uno con el cosmos.', instructor: 'Renee Salazar', modality: 'streaming', lessons: caps(4, 60) },

  { slug: 'diplomado-meditacion', title: 'Diplomado de Meditación', kind: 'formacion', category: 'Formaciones', gradient: 'teal', image: IMG + 'buda-cara.png',
    summary: 'Formación de varios meses para quien enseñará meditación.', instructor: 'Equipo Unidad Cósmica', modality: 'streaming', lessons: caps(6, 45, 'Módulo') },
  { slug: 'chamanismo', title: 'Chamanismo (teórico y práctico)', kind: 'formacion', category: 'Formaciones', gradient: 'green', image: IMG + 'CHAMANISMO.png',
    summary: 'Curso teórico y práctico de chamanismo.', instructor: 'Renee Salazar', modality: 'streaming', lessons: caps(8, 60, 'Módulo') },
  { slug: 'terapia-tao', title: 'Terapia Tao', kind: 'formacion', category: 'Formaciones', gradient: 'blue', image: IMG + 'TAO.png',
    summary: 'Acompañamiento en lo físico, emocional, mental y espiritual: ¿quién soy?', instructor: 'Renee Salazar', modality: 'streaming', lessons: caps(6, 60, 'Módulo') },

  { slug: 'retiro-medicina-multidimensional', title: 'Retiro Medicina Multidimensional', kind: 'retiro', category: 'Retiros y ceremonias', gradient: 'teal', image: IMG + 'medicina.png',
    summary: 'Retiro de meditación y ceremonias con plantas medicinales ancestrales.', instructor: 'Renee Salazar', modality: 'presencial', lessons: caps(2, 20, 'Sesión preparatoria') },
  { slug: 'unidamma-mexico', title: 'UnidAmma · Viaje iniciático en México', kind: 'retiro', category: 'UnidAmma (retiro)', gradient: 'amber',
    summary: 'Primer viaje iniciático a un lugar de poder en México.', instructor: 'Renee Salazar', modality: 'presencial', lessons: caps(3, 20, 'Sesión preparatoria') },
  { slug: 'viajes-iniciaticos', title: 'Viajes iniciáticos', kind: 'retiro', category: 'Viajes iniciáticos (retiro)', gradient: 'rose',
    summary: 'Chichén Itzá, Egipto, India, Machu Picchu. Próximamente.', instructor: 'Renee Salazar', modality: 'presencial', lessons: [] },

  { slug: 'meditacion-guiada', title: 'Meditación guiada', kind: 'video', category: 'Meditaciones', gradient: 'blue', image: IMG + 'meditar.png',
    summary: 'Meditaciones guiadas cortas para practicar cada día.', instructor: 'Renee Salazar', modality: 'streaming', lessons: caps(5, 15, 'Meditación') },
  { slug: 'respiraciones', title: 'Respiraciones', kind: 'video', category: 'Respiraciones', gradient: 'green',
    summary: 'Ejercicios de respiración consciente.', instructor: 'Equipo Unidad Cósmica', modality: 'streaming', lessons: caps(5, 10, 'Respiración') },
  { slug: 'mantra', title: 'Mantra Unidad Cósmica', kind: 'video', category: 'Audios', gradient: 'violet',
    summary: 'El mantra que hoy está en la página web, para escuchar en la app.', instructor: 'Unidad Cósmica', modality: 'streaming', lessons: caps(1, 10, 'Mantra') },

  { slug: 'libros-y-ensayos', title: 'Libros y ensayos', kind: 'biblioteca', category: 'Biblioteca', gradient: 'amber', image: IMG + 'libro.png',
    summary: 'Textos escritos por Renee. Muy pronto.', instructor: 'Renee Salazar', modality: 'streaming', lessons: [] },
  { slug: 'guias-pdf', title: 'Guías en PDF', kind: 'biblioteca', category: 'Biblioteca', gradient: 'slate',
    summary: 'Libretas de escritura con frases reflexivas y agendas de organización personal. Muy pronto.', instructor: 'Equipo Unidad Cósmica', modality: 'streaming', lessons: [] },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
export const byKind = (k: Kind) => courses.filter((c) => c.kind === k);

// Progreso de ejemplo para "Continúa donde te quedaste" (luego: tabla `lesson_progress`).
export const demoProgress: { slug: string; label: string; pct: number }[] = [
  { slug: '33-ejercicios', label: 'Taller · Cap. 2/4', pct: 50 },
  { slug: 'meditacion-guiada', label: 'Meditación guiada', pct: 70 },
  { slug: 'diplomado-meditacion', label: 'Formación · Mód. 3', pct: 38 },
  { slug: 'respiraciones', label: 'Respiraciones', pct: 20 },
];
