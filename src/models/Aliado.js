/**
 * Modelo Aliado (Atreus)
 * Hereda de Entidad e implementa la interfaz IAtacante.
 */
class Aliado extends Entidad {
    constructor(idEntidad = 2, nombre = 'Atreus', vidaMax = 100, velocidad = 168) {
        super(idEntidad, nombre, vidaMax, velocidad);
        this.rutaPasos = [];
        this.rangoApoyo = 140;
        this.danoFlecha = 4;
        this.cooldownFlecha = 0;

        IAtacante.verificar(this);
    }

    actualizar(dt) {
        if (this.cooldownFlecha > 0) {
            this.cooldownFlecha = Math.max(0, this.cooldownFlecha - dt * 1000);
        }
    }

    recibirDano(cantidad) {
        // Atreus acompaña como soporte ágil y no muere en combate
        return 0;
    }

    calcularDano(nivelKratos = 1, esJefe = false) {
        const baseFlecha = Math.min(6, 3 + Math.floor(nivelKratos / 2));
        this.danoFlecha = esJefe ? Math.max(2, Math.round(baseFlecha * 0.75)) : baseFlecha;
        return this.danoFlecha;
    }

    atacar(objetivo, nivelKratos = 1) {
        if (!objetivo || typeof objetivo.recibirDano !== 'function') return 0;
        const dano = this.calcularDano(nivelKratos, Boolean(objetivo.esJefe));
        this.cooldownFlecha = 2800;
        return objetivo.recibirDano(dano);
    }

    registrarPaso(x, y) {
        const ultimo = this.rutaPasos[this.rutaPasos.length - 1];
        if (!ultimo || Math.hypot(ultimo.x - x, ultimo.y - y) > 10) {
            this.rutaPasos.push({ x, y });
            if (this.rutaPasos.length > 28) {
                this.rutaPasos.shift();
            }
        }
    }

    obtenerSiguientePaso() {
        return this.rutaPasos.length > 0 ? this.rutaPasos[0] : null;
    }

    consumirPaso() {
        return this.rutaPasos.shift();
    }

    limpiarRuta() {
        this.rutaPasos = [];
    }
}
