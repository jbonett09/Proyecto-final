/**
 * Modelo Arma
 * Usa el patrón Strategy a través de estrategiaAtaque para encapsular alcance, cooldown y efecto WebGL.
 */
class Arma {
    constructor(idArma, nombre, danoBase, nivelMejora, elemento, estrategiaAtaque = null) {
        this.idArma = idArma;
        this.nombre = nombre;
        this.danoBase = danoBase;
        this.nivelMejora = nivelMejora;
        this.elemento = elemento;
        this.estrategiaAtaque = estrategiaAtaque || Arma.resolverEstrategiaPorDefecto(idArma);
    }

    static resolverEstrategiaPorDefecto(idArma) {
        if (idArma === 2 && typeof EstrategiaEspadasCaos !== 'undefined') return new EstrategiaEspadasCaos();
        if (idArma === 3 && typeof EstrategiaEspadaOlimpo !== 'undefined') return new EstrategiaEspadaOlimpo();
        if (typeof EstrategiaHacha !== 'undefined') return new EstrategiaHacha();
        return null;
    }

    golpear(multiplicadorFuria = 1.0) {
        if (this.estrategiaAtaque) {
            return this.estrategiaAtaque.calcularDano(this.danoBase, this.nivelMejora, multiplicadorFuria);
        }
        return Math.round(this.danoBase * (1 + (this.nivelMejora - 1) * 0.28) * multiplicadorFuria);
    }

    obtenerAlcance() {
        return this.estrategiaAtaque ? this.estrategiaAtaque.obtenerAlcance() : 58;
    }

    obtenerCooldown() {
        return this.estrategiaAtaque ? this.estrategiaAtaque.obtenerCooldown() : 340;
    }

    ejecutarEfectoVisual(escena, kx, ky, dirX) {
        if (this.estrategiaAtaque) {
            this.estrategiaAtaque.ejecutarEfectoVisual(escena, kx, ky, dirX);
        }
    }

    subirNivel() {
        this.nivelMejora += 1;
        this.danoBase += 8;
        return this.nivelMejora;
    }
}
