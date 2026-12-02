/**
 * Modelo ZonaJuego
 * Encapsula la grilla de mapa, propiedades de oscuridad/luz y pruebas de colisión y línea de visión.
 */
class ZonaJuego {
    constructor(idZona, nombre, esOscura = false, mapaGrid = null, radioLuz = 110) {
        this.idZona = idZona;
        this.nombre = nombre;
        this.esOscura = Boolean(esOscura);
        this.mapaGrid = mapaGrid;
        this.radioLuz = radioLuz;
    }

    esMuro(col, fila) {
        if (!this.mapaGrid) return false;
        if (fila < 0 || fila >= this.mapaGrid.length) return true;
        if (col < 0 || col >= this.mapaGrid[0].length) return true;
        return this.mapaGrid[fila][col] === 1;
    }

    esTransitable(col, fila) {
        return !this.esMuro(col, fila);
    }

    tieneLineaVision(x1, y1, x2, y2, tileSize = 32) {
        if (!this.mapaGrid) return true;
        const dist = Math.hypot(x2 - x1, y2 - y1);
        const pasos = Math.max(1, Math.ceil(dist / 12));
        for (let i = 1; i < pasos; i++) {
            const t = i / pasos;
            const px = x1 + (x2 - x1) * t;
            const py = y1 + (y2 - y1) * t;
            const col = Math.floor(px / tileSize);
            const fila = Math.floor(py / tileSize);
            if (this.esMuro(col, fila)) {
                return false;
            }
        }
        return true;
    }
}
