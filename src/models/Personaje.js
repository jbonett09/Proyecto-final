/**
 * Modelo Personaje (Kratos)
 * Hereda de Entidad e implementa la interfaz IAtacante.
 */
class Personaje extends Entidad {
    constructor(idEntidad, nombre, vidaMax, velocidad) {
        super(idEntidad, nombre, vidaMax, velocidad);
        this.furiaMax = 100;
        this.furiaActual = 35;
        this.nivel = 1;
        this.experiencia = 0;
        this.armaduraTotal = 10;

        this.armas = [];
        this.indiceArmaActual = 0;
        this.armaEquipada = null;
        this.materialesForja = 0;
        this.llavesCamara = new Set();
        this.llavesBifrost = new Set();

        IAtacante.verificar(this);
    }

    actualizar(dt) {
        this.vidaActual = Math.max(0, Math.min(this.vidaMax, this.vidaActual));
        this.furiaActual = Math.max(0, Math.min(this.furiaMax, this.furiaActual));
        this.armaEquipada = this.armas[this.indiceArmaActual] || null;
    }

    recibirDano(cantidad) {
        const danoReal = Math.max(1, Math.round(cantidad));
        this.vidaActual = Math.max(0, this.vidaActual - danoReal);
        return danoReal;
    }

    calcularDano(multiplicadorFuria = 1.0) {
        const arma = this.armaEquipada || this.armas[this.indiceArmaActual];
        if (!arma) return Math.round(18 * multiplicadorFuria);
        return arma.golpear(multiplicadorFuria);
    }

    atacar(objetivo, multiplicadorFuria = 1.0) {
        if (!objetivo || typeof objetivo.recibirDano !== 'function') return 0;
        const dano = this.calcularDano(multiplicadorFuria);
        return objetivo.recibirDano(dano);
    }

    agregarArma(arma) {
        this.armas.push(arma);
        if (!this.armaEquipada) {
            this.indiceArmaActual = 0;
            this.armaEquipada = arma;
        }
        return arma;
    }

    equiparArma(indice) {
        if (indice >= 0 && indice < this.armas.length) {
            this.indiceArmaActual = indice;
            this.armaEquipada = this.armas[indice];
        }
        return this.armaEquipada;
    }

    activarFuria() {
        if (this.furiaActual >= 50) {
            this.furiaActual = Math.max(0, this.furiaActual - 50);
            return true;
        }
        return false;
    }

    cambiarArma() {
        if (this.armas.length <= 1) {
            this.armaEquipada = this.armas[0] || null;
            return this.armaEquipada;
        }
        this.indiceArmaActual = (this.indiceArmaActual + 1) % this.armas.length;
        this.armaEquipada = this.armas[this.indiceArmaActual];
        return this.armaEquipada;
    }

    curarCompleto() {
        this.vidaActual = this.vidaMax;
        return this.vidaActual;
    }

    get armaActiva() {
        this.armaEquipada = this.armas[this.indiceArmaActual] || this.armaEquipada;
        return this.armaEquipada;
    }
}
