/**
 * Modelo Mision
 * Gestiona objetivos, progreso y recompensas de las misiones de cada reino.
 */
class Mision {
    constructor(idMision, titulo, descripcion, recompensaExp, completada = false, cfgExtra = {}) {
        this.idMision = idMision;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.recompensaExp = recompensaExp;
        this.recompensaMaterial = cfgExtra.recompensaMaterial || 1;
        this.objetivoActual = 0;
        this.metaCantidad = cfgExtra.metaCantidad || 1;
        this.completada = Boolean(completada);

        this.tipoObjetivo = cfgExtra.tipoObjetivo || 'kill';
        this.tiempoLimiteSeg = cfgExtra.tiempoLimiteSeg || 0;
    }

    get progresoActual() {
        return this.objetivoActual;
    }

    set progresoActual(valor) {
        this.objetivoActual = valor;
    }

    iniciarMision() {
        if (!this.completada) {
            this.objetivoActual = 0;
        }
    }

    avanzarProgreso(cantidad = 1) {
        if (this.completada) return false;
        this.objetivoActual = Math.min(this.metaCantidad, this.objetivoActual + cantidad);
        return this.objetivoActual >= this.metaCantidad;
    }

    completarMision() {
        this.completada = true;
        this.objetivoActual = this.metaCantidad;
    }
}
