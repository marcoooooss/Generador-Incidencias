const gramaticaIncidencias = {
  inicio: [
    "[#prioridad#] Reportado por #usuario#: #equipo# #sintoma# #contexto#. | Nota técnico: #notaTecnico#."
  ],
  prioridad: [
    "BAJA",
    "MEDIA",
    "ALTA",
    "CRÍTICA"
  ],
  // Reto 1: Nueva regla de usuario
  usuario: [
    "un docente",
    "un administrativo",
    "el técnico de guardia",
    "la dirección del centro"
  ],
  equipo: [
    "El portátil de contabilidad",
    "La impresora de red del aula",
    "El equipo de recepción",
    "El proyector de la sala de reuniones"
  ],
  // Reto 2: Subreglas técnicas (hardware y software)
  sintoma: [
    "#falloHardware#",
    "#falloRed#",
    "#falloSoftware#"
  ],
  falloHardware: [
    "no responde al pulsar el botón de encendido",
    "emite un pitido continuo y no da señal de vídeo",
    "tiene un conector USB dañado"
  ],
  falloRed: [
    "pierde la conexión Wi-Fi cada pocos minutos",
    "no obtiene una dirección IP válida al conectarse a la red",
    "no puede acceder a la carpeta compartida del centro"
  ],
  falloSoftware: [
    "muestra un error de permiso al imprimir",
    "se queda bloqueado al abrir el navegador"
  ],
  contexto: [
    "después de una actualización automática",
    "cuando se conecta al monitor externo",
    "justo antes de una reunión importante",
    "tras cambiar el cable de red"
  ],
  // Reto 3: Notas o resoluciones del técnico
  notaTecnico: [
    "revisado cableado y regleta de alimentación",
    "comprobada dirección IP y puerta de enlace",
    "vaciada la caché del navegador y reiniciado el servicio",
    "aplicado reinicio forzado y pendiente de seguimiento"
  ]
};

const sintomasPorCategoria = {
  Hardware: ["#falloHardware#"],
  Red: ["#falloRed#"],
  Software: ["#falloSoftware#"],
  Todas: ["#falloHardware#", "#falloRed#", "#falloSoftware#"]
};

const historialIncidencias = [];

function generarIncidencia(categoria = "Todas") {
  const sintomas = sintomasPorCategoria[categoria];
  if (!sintomas) {
    throw new RangeError(`Categoría de incidencia no válida: ${categoria}`);
  }

  const aventura = new Aventura("es");
  const gramatica = {
    ...gramaticaIncidencias,
    sintoma: sintomas
  };
  aventura.fijarGramatica(gramatica);
  aventura.probarGramatica(gramatica);

  const incidencia = aventura.expandirGramatica("inicio");
  console.log(incidencia);

  const salida = document.getElementById("ticket-salida");
  if (salida) {
    salida.textContent = incidencia;
  }

  const ticketActual = document.getElementById("ticket-actual");
  const prioridad = incidencia.match(/^\[([^\]]+)\]/);
  const prioridadTexto = prioridad ? prioridad[1] : "";
  if (ticketActual) {
    ticketActual.dataset.prioridad = prioridadTexto;
  }

  const etiquetaCategoria = document.getElementById("ticket-categoria");
  if (etiquetaCategoria) {
    etiquetaCategoria.textContent = `Categoría: ${categoria}`;
  }

  return {
    texto: incidencia,
    categoria,
    prioridad: prioridadTexto
  };
}

const listaHistorial = document.getElementById("historial-incidencias");
const mensajeHistorialVacio = document.getElementById("historial-vacio");

function renderizarHistorial() {
  if (listaHistorial) {
    listaHistorial.replaceChildren();
    historialIncidencias.forEach((ticket) => {
      const entrada = document.createElement("li");
      entrada.className = "ticket ticket-historial";
      entrada.dataset.prioridad = ticket.prioridad;

      const categoria = document.createElement("p");
      categoria.className = "ticket-categoria";
      categoria.textContent = `Categoría: ${ticket.categoria}`;

      const texto = document.createElement("p");
      texto.textContent = ticket.texto;

      entrada.append(categoria, texto);
      listaHistorial.appendChild(entrada);
    });
  }

  if (mensajeHistorialVacio) {
    mensajeHistorialVacio.hidden = historialIncidencias.length > 0;
  }
}

function generarYRegistrarIncidencia(categoria) {
  const ticket = generarIncidencia(categoria);
  historialIncidencias.unshift(ticket);
  if (historialIncidencias.length > 5) {
    historialIncidencias.pop();
  }
  renderizarHistorial();
}

const selectorCategoria = document.getElementById("categoria-incidencia");
const botonGenerar = document.getElementById("btn-generar");
if (botonGenerar && selectorCategoria) {
  botonGenerar.addEventListener("click", () => {
    generarYRegistrarIncidencia(selectorCategoria.value);
  });
}

const botonLimpiarHistorial = document.getElementById("btn-limpiar-historial");
if (botonLimpiarHistorial) {
  botonLimpiarHistorial.addEventListener("click", () => {
    historialIncidencias.length = 0;
    renderizarHistorial();
  });
}

// Genera una incidencia inicial al cargar la página
generarYRegistrarIncidencia(selectorCategoria ? selectorCategoria.value : "Todas");