/**
 * Modelo Reino
 * Representa cada uno de los 4 reinos nórdicos (Midgard, Muspelheim, Alfheim, Helheim).
 */
class Reino {
    constructor(idReino, nombre, nivelRecomendado, estaDesbloqueado = false, porcentajeExploracion = 0) {
        this.idReino = idReino;
        this.nombre = nombre;
        this.nivelRecomendado = nivelRecomendado;
        this.estaDesbloqueado = Boolean(estaDesbloqueado);
        this.porcentajeExploracion = porcentajeExploracion;
        this.zonas = [];
    }

    desbloquearAcceso() {
        this.estaDesbloqueado = true;
    }

    actualizarProgreso(porcentaje) {
        this.porcentajeExploracion = Math.min(100, Math.max(0, Math.round(porcentaje)));
    }

    agregarZona(zona) {
        if (zona) this.zonas.push(zona);
    }
}
