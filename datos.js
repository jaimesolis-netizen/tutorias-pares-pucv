/* Datos compartidos: Programas de Tutoría de Pares PUCV.
   Fuente: «Propuesta para infografía sobre tutorías». Editar aquí actualiza ambas versiones. */
/* ============================================================
   DATOS — tomados de «Propuesta para infografía sobre tutorías».
   Editar aquí para actualizar toda la infografía.
   ============================================================ */
const P = {
  uaa:{
    short:"UAA", name:"Tutoría de Pares UAA", unit:"Unidad de Apoyo al Aprendizaje", color:"var(--uaa)",
    lead:"Fortalece aprendizajes y estudio autónomo mediante técnicas de estudio.",
    quien:"Estudiantes de pregrado que cursan alguno de los tres primeros años de su carrera y que buscan fortalecer sus aprendizajes mediante el desarrollo de estrategias de estudio para mejorar su desempeño académico, acompañados de estudiantes de cursos superiores.",
    deco:'<circle cx="50" cy="50" r="40" fill="none" stroke="#fff" stroke-width="16"/><circle cx="50" cy="50" r="14" fill="#fff"/>',
    steps:[
      ["Convocatoria","Estudiantes de pregrado de 2.º semestre en adelante, por correo, canales institucionales y unidades académicas."],
      ["Selección","Rendimiento, conducta (sin procesos abiertos en CAHVDA / Prosecretaría), dominio disciplinar, compromiso y disponibilidad."],
      ["Formación","Capacitación y Escuela de Tutores en aula virtual."],
      ["Sesiones","Planificación semestral de sesiones, registro de asistencia y actividades."],
      ["Seguimiento","Reportes, informes ejecutivos y Power BI: aprobación, progresión y retención."]
    ],
    q:[
      {facts:["Fortalecer aprendizajes, rendimiento, progresión y permanencia.","Para estudiantes de pregrado de los tres primeros años de su carrera.","Foco en estudiantes con IRA descendido y del programa PACE.","Promueve comprensión de contenidos, autonomía y estrategias de aprendizaje."],
       full:"Estudiantes de pregrado que cursan alguno de los tres primeros años de su carrera y que buscan fortalecer sus aprendizajes mediante el desarrollo de estrategias de estudio para mejorar su desempeño académico, acompañados de estudiantes de cursos superiores. Busca fortalecer los aprendizajes, mejorar el rendimiento académico y favorecer la progresión académica y permanencia estudiantil, especialmente durante los primeros tres años de formación. Acompañamiento académico entre estudiantes, desarrollado por tutores de cursos superiores con buen desempeño académico. Promueve la comprensión de contenidos, la autonomía y el desarrollo de estrategias de aprendizaje. El foco está en estudiantes de pregrado con IRA descendido y del programa PACE."},
      {facts:["Convocatoria a estudiantes de pregrado de 2.º semestre en adelante.","Convoca la UAA por correo, canales institucionales y unidades académicas.","Criterios: rendimiento, conducta, dominio disciplinar, responsabilidad, comunicación y disponibilidad.","Ser ayudante suma, pero no es requisito ni implica tutorar la misma asignatura."],
       full:"La UAA coordina la convocatoria y selección de tutores/as, dirigida a estudiantes de pregrado de 2.º semestre en adelante, mediante correo electrónico, canales institucionales y articulación con unidades académicas. Se considera rendimiento académico, comportamiento dentro de la PUCV (que no cuenten con procesos abiertos en CAHVDA y Prosecretaría y/o hayan cumplido las sanciones correspondientes), dominio disciplinar, responsabilidad, compromiso, habilidades comunicacionales y disponibilidad horaria. La experiencia como ayudante constituye un antecedente favorable, resguardando posibles conflictos de interés."},
      {facts:["Capacitación y Escuela de Tutores.","Planificar sesiones, promover estrategias, registrar asistencia y actividades.","Organización semestral; participación efectiva = asistencia ≥ 30 %.","Constancias de participación y reconocimiento a tutores destacados."],
       full:"Los estudiantes seleccionados participan en una capacitación y en la Escuela de Tutores. Sus responsabilidades comprenden planificar y desarrollar sesiones de acompañamiento, promover estrategias de aprendizaje, registrar asistencia y actividades, y mantener comunicación con la UAA. Las sesiones se organizan semestralmente. Se considera participación efectiva una asistencia igual o superior al 30% de las sesiones programadas, con evaluaciones de medio término y fin de semestre."},
      {facts:["Unidades académicas, jefaturas de carrera, profesionales, tutores, PACE y otras unidades de apoyo.","Comparte cobertura, asistencia, asignaturas y resultados vía reportes y Power BI.","Compara con estudiantes que no participan, cuando hay datos."],
       full:"La UAA coordina con unidades académicas, jefaturas de carrera, profesionales académicos, tutores pares, PACE y otras unidades institucionales vinculadas al apoyo estudiantil. Se comparte información sobre cobertura, participación, asistencia, asignaturas acompañadas y resultados académicos, mediante reportes de seguimiento, informes ejecutivos y herramientas institucionales de visualización, como Power BI. El seguimiento considera indicadores de aprobación de asignaturas, participación efectiva, progresión académica y retención estudiantil."}
    ],
    ficha:{
      "Propósito y características":"Estudiantes de pregrado que cursan alguno de los tres primeros años de su carrera y que buscan fortalecer sus aprendizajes mediante el desarrollo de estrategias de estudio para mejorar su desempeño académico, acompañados de estudiantes de cursos superiores. Busca fortalecer los aprendizajes, mejorar el rendimiento académico y favorecer la progresión académica y permanencia estudiantil, especialmente durante los primeros tres años de formación. Tutores de cursos superiores con buen desempeño promueven la comprensión de contenidos, la autonomía y estrategias de aprendizaje. El foco está en estudiantes con IRA descendido y del programa PACE.",
      "Convocatoria y selección":"La UAA convoca a estudiantes de pregrado de 2.º semestre en adelante mediante correo, canales institucionales y unidades académicas. Considera rendimiento, comportamiento, dominio disciplinar, responsabilidad, compromiso, habilidades comunicacionales y disponibilidad horaria. Ser ayudante es un antecedente favorable.",
      "Formación y participación":"Capacitación y Escuela de Tutores. Los tutores planifican y desarrollan sesiones semestrales, registran asistencia y mantienen comunicación con la UAA. Participación efectiva: asistencia ≥ 30 % de las sesiones.",
      "Reconocimientos y documentación":"Registros de selección, participación, asistencia y actividades. Escuela de Tutores en aula virtual. Constancias de participación según requisitos institucionales y reconocimiento a tutores destacados en ceremonia institucional.",
      "Articulación y comunicación":"Coordinación con unidades académicas, jefaturas de carrera, PACE y otras unidades. Reportes de seguimiento, informes ejecutivos y Power BI con indicadores de aprobación, progresión y retención."
    }
  },
  ufid:{
    short:"UFID", name:"Tutoría de Pares UFID", unit:"Unidad de Formación Inicial Docente", color:"var(--ufid)",
    lead:"Apoya a estudiantes de primer año de pedagogía en su inserción a la vida universitaria.",
    deco:'<path d="M10 90 L50 10 L90 90 Z" fill="#fff"/>',
    steps:[
      ["Diagnóstico","Prueba «Habilidades para el Siglo XXI»: se convoca a quienes obtienen ≤ 70 % de logro."],
      ["Tutores","Las jefaturas de carrera proponen estudiantes de curso superior con buen rendimiento y liderazgo."],
      ["Inducción","Reunión de inducción sobre los lineamientos del programa y lo esperado en el año."],
      ["Sesiones","Mínimo una sesión semanal (cuatro al mes); horario y lugar acordados por el grupo."],
      ["Reporte","Información mensual en reuniones con jefaturas y reporte al cierre de cada semestre."]
    ],
    q:[
      {facts:["Espacios de apoyo para estudiantes de primer año de pedagogía.","Genera vínculos entre pares y apoyo en asignaturas de primer año.","Tutores de curso superior elegidos por las jefaturas de carrera.","Acompaña la inserción y adaptación a la vida universitaria."],
       full:"Generar espacios de apoyo al aprendizaje para las y los estudiantes de primer año de las carreras de pedagogía, permitiéndoles generar vínculos entre pares y obtener apoyo en las asignaturas de primer año. El acompañamiento y el reforzamiento académico son realizados por estudiantes de curso superior de buen desempeño académico (elegidos/as por las jefaturas de carrera), quienes entregan herramientas para acompañar el proceso de inserción y adaptación a la vida universitaria durante el primer año."},
      {facts:["Tutorados: logro ≤ 70 % en «Habilidades para el Siglo XXI».","UFID atiende a estudiantes de admisión regular.","Las carreras pueden solicitar incorporar a un estudiante.","Tutores: propuestos por cada jefatura de carrera."],
       full:"La UFID convoca al programa de tutorías a estudiantes que poseen un nivel de logro igual o menor al 70% en la prueba de diagnóstico «Habilidades para el Siglo XXI». La unidad atiende a estudiantes que ingresan por admisión regular. En caso de requerir, las carreras de pedagogía pueden solicitar la incorporación de un estudiante al programa."},
      {facts:["Mínimo 1 sesión semanal (4 al mes).","Espacio y horario definidos por tutor/a y grupo.","Sin certificación actualmente.","Desde 2027: constancias de participación a quienes completen el programa."],
       full:"Las sesiones comprenden un mínimo de una por semana (cuatro sesiones al mes). El espacio y el horario es definido por el/la tutor/a y su grupo de tutorados/as, conforme a la disponibilidad horaria de cada participante. El programa no cuenta con certificación para tutores/as ni tutorados/as, pero desde 2027 se entregarán constancias de participación a quienes completen el programa."},
      {facts:["Jefaturas de carrera: proponen tutores con buen rendimiento, compromiso y liderazgo.","Reuniones mensuales con jefaturas y coordinaciones de práctica.","Reporte al final de cada semestre.","Tutores y tutorados contactados por correo."],
       full:"UFID convoca a tutorados/as y solicita a las carreras el nombre de estudiantes que puedan participar como tutores/as. Al final de cada semestre se envía un reporte con información relevante del programa, y se comparte información mensual sobre cobertura y alcance en las reuniones con jefaturas de carrera y coordinaciones de práctica. Cada jefatura entrega nombres de estudiantes de cursos superiores con buen rendimiento y avance académico, responsabilidad, compromiso, liderazgo y manejo de grupo. Tutores/as reciben una reunión de inducción; tutorados/as son contactados por correo desde la UFID y por su tutor/a."}
    ],
    ficha:{
      "Propósito y características":"Generar espacios de apoyo al aprendizaje para estudiantes de primer año de pedagogía, favoreciendo vínculos entre pares, apoyo en asignaturas de primer año y la adaptación a la vida universitaria.",
      "Convocatoria y selección":"Tutorados: estudiantes de admisión regular con logro ≤ 70 % en la prueba «Habilidades para el Siglo XXI», o a solicitud de la carrera. Tutores: estudiantes de curso superior propuestos por las jefaturas de carrera.",
      "Formación y participación":"Reunión de inducción para tutores. Mínimo una sesión semanal (cuatro al mes), con horario y espacio acordados por el grupo.",
      "Reconocimientos y documentación":"Actualmente sin certificación. Desde 2027 se entregarán constancias de participación a quienes completen el programa.",
      "Articulación y comunicación":"Reuniones mensuales con jefaturas de carrera y coordinaciones de práctica; reporte semestral con información del programa."
    }
  },
  inc:{
    short:"PUCV Inclusiva", name:"Tutoría de Pares PUCV Inclusiva", unit:"Dirección de Inclusión", color:"var(--inc)",
    lead:"Acompaña, orienta y apoya académicamente a estudiantes con alguna condición y/o discapacidad.",
    deco:'<rect x="38" y="8" width="24" height="84" fill="#fff"/><rect x="8" y="38" width="84" height="24" fill="#fff"/>',
    steps:[
      ["Solicitud","Se identifica la asignatura con dificultades significativas o reprobación reiterada."],
      ["Recomendación","La profesional del programa pide a la unidad académica recomendar un tutor/a según criterios."],
      ["Capacitación","Dos capacitaciones al año con PUCV Inclusiva, Teletón, SENADIS y Neurosport."],
      ["Compromiso","Tutor/a y tutorado firman el compromiso en la primera sesión; registro sesión a sesión."],
      ["Certificación","Informe semestral de resultados y ceremonia de certificación anual (documento SAEX)."]
    ],
    q:[
      {facts:["Apoyo gestionado por PUCV Inclusiva.","Dirigido a estudiantes con alguna condición y/o discapacidad.","En asignaturas con dificultades significativas o reprobación reiterada.","Acompaña, orienta y apoya académicamente."],
       full:"Las tutorías pares son un apoyo gestionado por el programa PUCV Inclusiva y realizado por alumnos de cursos superiores que cumplan con los criterios establecidos. Su objetivo es acompañar, orientar y apoyar académicamente a alumnos con alguna condición y/o discapacidad. Estas tutorías se brindan en aquellas asignaturas en las que el/la estudiante presente dificultades significativas o que ha reprobado reiteradamente."},
      {facts:["Haber cursado al menos 4.º semestre.","Asignatura aprobada con nota ≥ 5,0.","Dominio de contenidos de la carrera (no solo de una asignatura).","Comunicación asertiva, flexibilidad y carta de motivación.","Difusión por redes sociales y correo a jefaturas."],
       full:"Los estudiantes deben cumplir con criterios de selección y enviar una carta de motivación: haber cursado al menos 4.º semestre; manejar contenidos y temáticas de su carrera (no sólo de una asignatura); tener habilidades de comunicación asertiva para orientar en procesos de la carrera (justificación de asistencia, semana novata, receso, aula virtual, etc.); haber aprobado la asignatura a la que postula con promedio al menos 5,0; y ser flexible y con disposición frente a desafíos. El proceso se difunde por redes sociales y por correo a jefaturas de carrera y/o docencia."},
      {facts:["2 capacitaciones (una por semestre) con PUCV Inclusiva, Teletón, SENADIS y Neurosport.","Formación en inclusión, discapacidad, leyes y acompañamiento.","Firma de consentimiento de funciones y del tutorado.","Registro de fecha, hora y actividad en planilla compartida.","Ceremonia de certificación anual con documento SAEX."],
       full:"Se realizan 2 procesos de capacitación (uno por semestre) con profesional PUCV Inclusiva, Teletón, SENADIS y Neurosport, para formar en inclusión, discapacidad, leyes y acompañamientos específicos. Cada tutor/a firma un consentimiento donde se describen sus funciones, y debe enviar el consentimiento firmado por su tutorado/a. Sesión a sesión registra fecha, hora y actividad en una planilla compartida. La formación culmina con una ceremonia de certificación al término del año, con documento SAEX."},
      {facts:["Una profesional coordina con la unidad académica la recomendación de tutores.","Se comparten los datos necesarios del estudiante y la asignatura.","Asignado el tutor/a, se envían los canales de contacto.","Informe semestral: beneficiados, resultados, carreras con mayor demanda y mejoras."],
       full:"Una profesional del programa coordina con las unidades académicas la solicitud de recomendaciones de tutores pares, informando los antecedentes del estudiante, la asignatura en que requiere acompañamiento y los criterios para la recomendación. Asignado el tutor/a, se le envían los canales de contacto del tutorado para coordinar el inicio, junto al compromiso tutor–tutorado que ambos completan en la primera sesión. La profesional elabora un informe semestral con cantidad de estudiantes beneficiados, resultados académicos (aprobación, reprobación y/o retiro), carreras con mayor demanda y sugerencias de mejora."}
    ],
    ficha:{
      "Propósito y características":"Acompañar, orientar y apoyar académicamente a estudiantes con alguna condición y/o discapacidad, en asignaturas donde presenten dificultades significativas o reprobación reiterada.",
      "Convocatoria y selección":"Requisitos: al menos 4.º semestre cursado; dominio de contenidos de la carrera; comunicación asertiva; asignatura aprobada con promedio ≥ 5,0; flexibilidad y disposición; carta de motivación. Difusión por redes sociales y correo a jefaturas.",
      "Formación y participación":"Dos capacitaciones anuales (PUCV Inclusiva, Teletón, SENADIS, Neurosport) sobre inclusión, discapacidad, leyes y acompañamiento. Firma de consentimientos y registro de cada sesión en planilla compartida.",
      "Reconocimientos y documentación":"Ceremonia de certificación al término del año, con documento SAEX.",
      "Articulación y comunicación":"Una profesional coordina con las unidades académicas la recomendación de tutores y envía los contactos al tutor/a asignado. Informe semestral de resultados, demanda por carrera y mejoras."
    }
  }
};
const KEYS = ["uaa","ufid","inc"];
const QUESTIONS = ["¿En qué consiste?","¿Cómo se incorporan los/as tutores/as?","¿Qué implica participar?","¿Con quiénes se articula?"];
const FORMS = {
  apoyo:[
    {id:"carrera", t:"Carrera del estudiante", opts:[["ped","Pedagogía"],["otra","Otra carrera"]]},
    {id:"anio", t:"Año que cursa", opts:[["1","Primer año"],["23","2.º o 3.º año"],["4","4.º año o más"]]},
    {id:"ingreso", t:"Vía de ingreso", opts:[["reg","Admisión regular"],["esp","Admisión especial"],["pace","PACE"]]},
    {id:"sit", t:"Situación del estudiante", multi:true, s:"Puedes marcar más de una.", opts:[["diag","Logro ≤ 70 % en «Habilidades Siglo XXI»"],["riesgo","IRA descendido o riesgo académico"],["reprob","Reprobación reiterada de una asignatura"],["disc","Condición y/o discapacidad"]]}
  ],
  tutor:[
    {id:"sem", t:"Avance del estudiante", opts:[["s1","1.er semestre"],["s23","2.º o 3.er semestre"],["ge4","4.º semestre o más"]]},
    {id:"nota", t:"Nota en la asignatura a tutorar", opts:[["lt5","Menor a 5,0"],["ge5","5,0 o más"]]},
    {id:"carr", t:"Carrera del estudiante", opts:[["ped","Pedagogía"],["otra","Otra carrera"]]},
    {id:"perfil", t:"Perfil", multi:true, s:"Marca lo que aplica.", opts:[["rend","Buen rendimiento académico"],["com","Comunicación asertiva / liderazgo"],["proc","Sin procesos disciplinarios abiertos"],["mot","Dispuesto/a a escribir carta de motivación"],["ayu","Ha sido ayudante"]]}
  ]
};
function evalApoyo(s){
  const sit = s.sit||[]; const has = x => sit.includes(x);
  const r = {uaa:{lvl:0,why:[]}, ufid:{lvl:0,why:[]}, inc:{lvl:0,why:[]}};
  const add = (k,l,w) => { r[k].lvl = Math.max(r[k].lvl,l); r[k].why.push(w); };
  const block = (k,w) => { r[k].lvl = -1; r[k].why = [w]; };
  // UFID
  if (s.carrera==="otra") block("ufid","Solo atiende carreras de pedagogía.");
  else if (s.anio && s.anio!=="1") block("ufid","Está orientado a estudiantes de primer año.");
  else if (s.ingreso && s.ingreso!=="reg") block("ufid","UFID atiende a estudiantes de admisión regular.");
  else {
    if (s.carrera==="ped" && s.anio==="1") add("ufid",1,"Estudiante de primer año de pedagogía.");
    if (has("diag")) add("ufid",2,"Logro ≤ 70 % en el diagnóstico: criterio de convocatoria UFID.");
    else if (s.carrera==="ped" && s.anio==="1") add("ufid",1,"La carrera puede solicitar su incorporación aunque no cumpla el corte del diagnóstico.");
  }
  // UAA
  if (s.anio==="4") add("uaa",1,"El foco está en los primeros tres años, pero puede evaluarse según necesidad.");
  if (s.anio==="1"||s.anio==="23") add("uaa",1,"Cursa los primeros tres años de formación.");
  if (has("riesgo")) add("uaa",2,"Foco en estudiantes de pregrado con IRA descendido.");
  if (has("reprob")) add("uaa",2,"Considera antecedentes de reprobación.");
  if (s.ingreso==="pace") add("uaa",2,"Foco en estudiantes del programa PACE.");
  // Inclusiva
  if (has("disc")) {
    add("inc",1,"Dirigido a estudiantes con alguna condición y/o discapacidad.");
    if (has("reprob")||has("riesgo")) add("inc",2,"Se brinda en asignaturas con dificultades significativas o reprobación reiterada.");
    else r.inc.why.push("Requiere una asignatura con dificultades significativas o reprobada reiteradamente.");
  } else if (sit.length) block("inc","Requiere que el estudiante tenga alguna condición y/o discapacidad.");
  return r;
}

function evalTutor(s){
  const pf = s.perfil||[]; const has = x => pf.includes(x);
  const r = {uaa:{lvl:0,why:[]}, ufid:{lvl:0,why:[]}, inc:{lvl:0,why:[]}};
  const add = (k,l,w) => { r[k].lvl = Math.max(r[k].lvl,l); r[k].why.push(w); };
  const block = (k,w) => { r[k].lvl = -1; r[k].why = [w]; };
  // Inclusiva: requisitos explícitos
  if (s.sem==="s1"||s.sem==="s23") block("inc","Exige haber cursado al menos 4.º semestre.");
  else if (s.nota==="lt5") block("inc","Exige aprobar la asignatura con promedio ≥ 5,0.");
  else {
    if (s.sem==="ge4") add("inc",1,"Cumple el mínimo de 4.º semestre.");
    if (s.nota==="ge5") add("inc",1,"Cumple nota ≥ 5,0 en la asignatura.");
    if (has("com")) add("inc",1,"Comunicación asertiva: criterio explícito.");
    if (has("mot")) add("inc",1,"Debe enviar carta de motivación.");
    if (s.sem==="ge4" && s.nota==="ge5" && has("com") && has("mot")) add("inc",2,"Cumple todos los criterios declarados por PUCV Inclusiva.");
  }
  // UFID
  if (s.sem==="s1") block("ufid","Los tutores UFID son estudiantes de curso superior.");
  else if (s.carr==="otra") block("ufid","Los tutores UFID son estudiantes de pedagogía propuestos por su jefatura.");
  else {
    if (s.carr==="ped") add("ufid",1,"Estudiante de pedagogía de curso superior.");
    if (has("rend")) add("ufid",1,"Buen rendimiento y avance académico.");
    if (has("com")) add("ufid",1,"Liderazgo y manejo de grupo.");
    if (s.carr==="ped" && has("rend") && has("com")) add("ufid",2,"Perfil alineado: la jefatura de carrera puede proponerlo/a a la UFID.");
  }
  // UAA
  if (s.sem==="s1") { block("uaa","La convocatoria es para estudiantes de 2.º semestre en adelante."); return r; }
  if (s.sem) add("uaa",1,"Cursa 2.º semestre o más: puede postular a la convocatoria UAA.");
  if (has("rend")) add("uaa",1,"Rendimiento académico: criterio de selección.");
  if (has("com")) add("uaa",1,"Habilidades comunicacionales.");
  if (has("ayu")) add("uaa",1,"Ser ayudante es un antecedente favorable (no obligatorio).");
  if (has("proc")) add("uaa",1,"Sin procesos abiertos en CAHVDA/Prosecretaría.");
  if (pf.length && !has("proc")) r.uaa.why.push("Se revisa que no tenga procesos abiertos en CAHVDA y Prosecretaría.");
  if (has("rend") && has("com") && has("proc")) add("uaa",2,"Cumple los criterios principales de la convocatoria UAA.");
  return r;
}

const MATRIX = [
  ["Población objetivo","Estudiantes de pregrado de los 3 primeros años, con foco en IRA descendido y programa PACE","Primer año de pedagogía, admisión regular","Estudiantes con alguna condición y/o discapacidad"],
  ["Cómo se detecta","IRA descendido, reprobación y participación en PACE","Prueba «Habilidades Siglo XXI» (≤ 70 %) o solicitud de la carrera","Asignatura con dificultades significativas o reprobada reiteradamente"],
  ["Quién propone tutores","Convocatoria abierta de la UAA a estudiantes de pregrado","Jefaturas de carrera","Unidad académica recomienda; postulación con carta de motivación"],
  ["Requisito mínimo explícito","2.º semestre en adelante, buen desempeño y sin procesos disciplinarios abiertos","Curso superior con buen rendimiento","4.º semestre y nota ≥ 5,0 en la asignatura"],
  ["Formación de tutores","Capacitación + Escuela de Tutores","Reunión de inducción","2 capacitaciones/año con entidades externas"],
  ["Frecuencia","Semestral; participación efectiva ≥ 30 %","Mínimo 1 sesión semanal","Según asignación; registro sesión a sesión"],
  ["Tipo de reconocimiento",'<span class="ok">Constancia</span> de participación + reconocimiento a destacados','<span class="nok">Sin reconocimiento</span> · constancia desde 2027','<span class="ok">Certificación</span> · documento SAEX en ceremonia anual'],
  ["Reporte a carreras","Reportes, informes ejecutivos y Power BI","Reuniones mensuales + reporte semestral","Informe semestral"]
];
