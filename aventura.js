class Aventura {
  constructor(idioma = "es") {
    this.idioma = idioma;
    this.gramatica = {};
  }

  fijarGramatica(gramatica) {
    this.gramatica = gramatica;
  }

  probarGramatica(gramatica) {
    if (!gramatica || Object.keys(gramatica).length === 0) {
      console.error("La gramática está vacía o no es válida.");
      return false;
    }
    return true;
  }

  expandirGramatica(regla) {
    if (!this.gramatica[regla]) {
      return `[Regla "${regla}" no encontrada]`;
    }
    const opciones = this.gramatica[regla];
    let elegida = opciones[Math.floor(Math.random() * opciones.length)];

    // Reemplaza recursivamente cada etiqueta #etiqueta# por una opción al azar
    return elegida.replace(/#([^#]+)#/g, (_, subRegla) => {
      return this.expandirGramatica(subRegla);
    });
  }
}