/**
 * Patrón Observer: GestorEventos
 * Desacopla los modelos, combate y exploración respecto al ControladorMisiones y al HUD.
 * Eventos principales: enemigoDerrotado, objetoRecogido, misionCompletada.
 */
const EVENTOS_JUEGO = {
    ENEMIGO_DERROTADO: 'enemigoDerrotado',
    OBJETO_RECOGIDO: 'objetoRecogido',
    MISION_COMPLETADA: 'misionCompletada',
    ARMA_EQUIPADA: 'armaEquipada',
    REINO_DESBLOQUEADO: 'reinoDesbloqueado'
};

class GestorEventos {
    constructor() {
        this.suscriptores = new Map();
    }

    suscribir(evento, callback) {
        if (typeof callback !== 'function') return () => {};
        if (!this.suscriptores.has(evento)) {
            this.suscriptores.set(evento, new Set());
        }
        this.suscriptores.get(evento).add(callback);
        return () => this.desuscribir(evento, callback);
    }

    desuscribir(evento, callback) {
        const lista = this.suscriptores.get(evento);
        if (lista) {
            lista.delete(callback);
        }
    }

    publicar(evento, datos = {}) {
        const lista = this.suscriptores.get(evento);
        if (!lista || lista.size === 0) return;
        lista.forEach((cb) => {
            try {
                cb(datos);
            } catch (err) {
                console.error(`[GestorEventos] Error en suscriptor de "${evento}":`, err);
            }
        });
    }

    limpiar() {
        this.suscriptores.clear();
    }
}
