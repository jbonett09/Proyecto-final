/**
 * Modelo Enemigo
 * Hereda de Entidad e implementa la interfaz IAtacante.
 */
class Enemigo extends Entidad {
    constructor(idEntidad, nombre, vidaMax, velocidad, tipoEnemigo, danoBase, expOtorgada, rangoAtaque, esJefe = false) {
        super(idEntidad, nombre, vidaMax, velocidad);
        this.tipoEnemigo = tipoEnemigo;
        this.danoBase = danoBase;
        this.expOtorgada = expOtorgada;
        this.rangoAtaque = rangoAtaque;
        this.esJefe = Boolean(esJefe);

        IAtacante.verificar(this);
    }

    actualizar(dt) {
        this.vidaActual = Math.max(0, Math.min(this.vidaMax, this.vidaActual));
    }

    recibirDano(cantidad) {
        const danoReal = Math.max(1, Math.round(cantidad));
        this.vidaActual = Math.max(0, this.vidaActual - danoReal);
        return danoReal;
    }

    calcularDano(bono = 0) {
        return Math.max(1, Math.round(this.danoBase + bono));
    }

    atacar(objetivo, bono = 0) {
        if (!objetivo || typeof objetivo.recibirDano !== 'function') return 0;
        return objetivo.recibirDano(this.calcularDano(bono));
    }

    realizarAtaque() {
        return this.calcularDano(0);
    }

    soltarBotin() {
        return {
            exp: this.expOtorgada,
            furia: this.esJefe ? 45 : 14,
            sueltaLlaveBifrost: this.esJefe
        };
    }
}
