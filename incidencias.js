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
    "#falloSoftware#"
  ],
  falloHardware: [
    "no responde al pulsar el botón de encendido",
    "emite un pitido continuo y no da señal de vídeo",
    "tiene un conector USB dañado"
  ],
  falloSoftware: [
    "pierde la conexión Wi-Fi cada pocos minutos",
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

function generarIncidencia() {
  const aventura = new Aventura("es");
  aventura.fijarGramatica(gramaticaIncidencias);
  aventura.probarGramatica(gramaticaIncidencias);

  const incidencia = aventura.expandirGramatica("inicio");
  console.log(incidencia);

  const salida = document.getElementById("ticket-salida");
  if (salida) {
    salida.textContent = incidencia;
  }
}

const botonGenerar = document.getElementById("btn-generar");
if (botonGenerar) {
  botonGenerar.addEventListener("click", generarIncidencia);
}

// Genera una incidencia inicial al cargar la página
generarIncidencia();