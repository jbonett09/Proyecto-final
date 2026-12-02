/**
 * Modelo Cofre
 * Hereda de ElementoEscenario e implementa la interfaz IInteractuable.
 */
class Cofre extends ElementoEscenario {
    constructor(idElemento, col, fila, tipoRecompensa = 'material', cantidad = 1, abierto = false) {
        super(idElemento, col, fila, !abierto);
        this.tipoRecompensa = tipoRecompensa;
        this.cantidad = cantidad;
        this.abierto = Boolean(abierto);

        IInteractuable.verificar(this);
    }

    get id() {
        return this.idElemento;
    }

    get tipo() {
        return this.tipoRecompensa;
    }

    puedeInteractuar(personaje) {
        return Boolean(personaje && personaje.estaVivo() && this.activo && !this.abierto);
    }

    ejecutarInteraccion(personaje) {
        if (!this.puedeInteractuar(personaje)) return null;
        this.abierto = true;
        this.desactivar();

        if (this.tipoRecompensa === 'material') {
            personaje.materialesForja += this.cantidad;
            personaje.experiencia += 25;
            return { tipo: 'material', materiales: this.cantidad, exp: 25 };
        }
        if (this.tipoRecompensa === 'vida') {
            const cura = Math.round(personaje.vidaMax * (this.cantidad / 100));
            personaje.vidaActual = Math.min(personaje.vidaMax, personaje.vidaActual + cura);
            return { tipo: 'vida', cura };
        }
        personaje.furiaActual = Math.min(personaje.furiaMax, personaje.furiaActual + this.cantidad);
        return { tipo: 'furia', furia: this.cantidad };
    }

    interactuar(personaje) {
        return this.ejecutarInteraccion(personaje);
    }
}
