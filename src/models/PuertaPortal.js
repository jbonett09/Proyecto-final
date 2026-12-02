/**
 * Modelo PuertaPortal
 * Hereda de ElementoEscenario e implementa la interfaz IInteractuable.
 */
class PuertaPortal extends ElementoEscenario {
    constructor(idElemento, col, fila, tipoAcceso, destino, requiereLlave = false) {
        super(idElemento, col, fila, true);
        this.tipoAcceso = tipoAcceso;
        this.destino = destino;
        this.requiereLlave = Boolean(requiereLlave);

        IInteractuable.verificar(this);
    }

    puedeInteractuar(personaje, contexto = {}) {
        if (!this.activo || !personaje || !personaje.estaVivo()) return false;
        if (!this.requiereLlave) return true;
        const idReino = contexto.idReinoActual || 1;
        if (this.tipoAcceso === 'puerta_jefe') {
            return personaje.llavesCamara.has(idReino);
        }
        if (this.tipoAcceso === 'portal_bifrost') {
            return personaje.llavesBifrost.has(idReino);
        }
        if (this.tipoAcceso === 'entrar_subjefe') {
            return Boolean(contexto.subJefeDesbloqueado);
        }
        return true;
    }

    ejecutarInteraccion(personaje, contexto = {}) {
        const permitido = this.puedeInteractuar(personaje, contexto);
        return {
            permitido,
            tipoAcceso: this.tipoAcceso,
            destino: this.destino,
            requiereLlave: this.requiereLlave
        };
    }

    interactuar(personaje, contexto = {}) {
        return this.ejecutarInteraccion(personaje, contexto);
    }
}
