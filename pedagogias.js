/* Pedagogías de pregrado PUCV — datos para la infografía de Tutoría de Pares.
   Fuente: https://pucv.cl/pucv/pregrado/carreras y la ficha de cada carrera (consultado 30-11-2026).
   - codigo / duracion: tomados de la ficha oficial de cada carrera.
   - unidad: unidad académica que aparece en la ficha; unidadVerificada:false = no figura en la ficha
     y se infiere del listado de "Escuelas y Facultades" (confirmar antes de publicar).
   - ingreso: "regular" = admisión de primer año (público objetivo de UFID);
              "acceso-directo" = Prosecución de Estudios: se considera estudiante de primer año de pedagogía;
                                 la carrera puede solicitar su incorporación al programa UFID (Recomendado).
   No se incluyen años de acreditación ni sede: la web no los entrega como texto verificable. */
const PEDAGOGIAS = [
  // Facultad de Ciencias
  {nombre:"Pedagogía en Matemáticas", facultad:"Ciencias", unidad:"Instituto de Matemáticas", unidadVerificada:true, codigo:"14087", duracion:"10 semestres", ingreso:"regular", url:"https://pucv.cl/pucv/pregrado/pedagogia-en-matematicas"},
  {nombre:"Pedagogía en Física y Ciencias Naturales", facultad:"Ciencias", unidad:"Instituto de Física", unidadVerificada:true, codigo:"14089", duracion:"10 semestres", ingreso:"regular", url:"https://pucv.cl/pucv/pregrado/pedagogiaenfisica"},
  {nombre:"Pedagogía en Biología y Ciencias Naturales", facultad:"Ciencias", unidad:"Instituto de Biología", unidadVerificada:false, codigo:"14085", duracion:"10 semestres", ingreso:"regular", url:"https://pucv.cl/pucv/pregrado/pedagogia-en-biologia-y-ciencias-naturales"},
  {nombre:"Pedagogía en Química y Ciencias Naturales", facultad:"Ciencias", unidad:"Instituto de Química", unidadVerificada:true, codigo:"14014", duracion:"10 semestres", ingreso:"regular", url:"https://pucv.cl/pucv/pregrado/pedagogia-en-quimica-y-ciencias-naturales"},
  // Facultad de Filosofía y Educación
  {nombre:"Educación Parvularia", facultad:"Filosofía y Educación", unidad:"Escuela de Pedagogía", unidadVerificada:false, codigo:"14034", duracion:"10 semestres", ingreso:"regular", url:"https://pucv.cl/pucv/pregrado/educacion-parvularia"},
  {nombre:"Pedagogía en Educación Básica", facultad:"Filosofía y Educación", unidad:"Escuela de Pedagogía", unidadVerificada:true, codigo:"14033", duracion:"10 semestres", ingreso:"regular", url:"https://pucv.cl/pucv/pregrado/pedagogia-en-educacion-basica"},
  {nombre:"Pedagogía en Educación Especial", facultad:"Filosofía y Educación", unidad:"Escuela de Pedagogía", unidadVerificada:true, codigo:"14032", duracion:"10 semestres", ingreso:"regular", url:"https://pucv.cl/pucv/pregrado/pedagogia-en-educacion-especial"},
  {nombre:"Pedagogía en Inglés", facultad:"Filosofía y Educación", unidad:"Instituto de Literatura y Ciencias del Lenguaje", unidadVerificada:true, codigo:"14037", duracion:"10 semestres", ingreso:"regular", url:"https://pucv.cl/pucv/pregrado/pedagogia-en-ingles"},
  {nombre:"Pedagogía en Castellano y Comunicación", facultad:"Filosofía y Educación", unidad:"Instituto de Literatura y Ciencias del Lenguaje", unidadVerificada:true, codigo:"14091", duracion:"10 semestres", ingreso:"regular", url:"https://pucv.cl/pucv/pregrado/pedagogia-en-castellano-y-comunicacion"},
  {nombre:"Pedagogía en Música", facultad:"Filosofía y Educación", unidad:"Instituto de Música", unidadVerificada:true, codigo:"14097", duracion:"10 semestres", ingreso:"regular", url:"https://pucv.cl/pucv/pregrado/pedagogia-en-musica"},
  {nombre:"Pedagogía en Filosofía", facultad:"Filosofía y Educación", unidad:"Instituto de Filosofía", unidadVerificada:true, codigo:"14093", duracion:"10 semestres", ingreso:"regular", url:"https://pucv.cl/pucv/pregrado/pedagogia-en-filosofia"},
  {nombre:"Pedagogía en Historia, Geografía y Ciencias Sociales", facultad:"Filosofía y Educación", unidad:"Instituto de Historia", unidadVerificada:true, codigo:"14095", duracion:"10 semestres", ingreso:"regular", url:"https://pucv.cl/pucv/pregrado/pedagogia-en-historia-geografia-y-ciencias-sociales"},
  {nombre:"Pedagogía en Educación Física", facultad:"Filosofía y Educación", unidad:"Escuela de Educación Física", unidadVerificada:false, codigo:"14016", duracion:"10 semestres", ingreso:"regular", url:"https://pucv.cl/pucv/pregrado/pedagogia-en-educacion-fisica"},
  {nombre:"Prosecución de Estudios de Educación Media", facultad:"Filosofía y Educación", unidad:null, unidadVerificada:false, codigo:null, duracion:"3 semestres", ingreso:"acceso-directo", url:"https://pucv.cl/pucv/pregrado/prosecucion-de-estudios-profesor-en-educacion-media"}
];
