/**
 * Clase Abstracta Entidad
 * Base común para entidades vivas del juego (Personaje, Aliado, Enemigo, Herrero).
 * Simula abstracción estricta en ES6+: impide instanciación directa y exige sobrescribir métodos abstractos.
 */
class Entidad {
    constructor(idEntidad, nombre, vidaMax, velocidad) {
        if (new.target === Entidad) {
            throw new Error('No se puede instanciar la clase abstracta Entidad directamente.');
        }
        this.idEntidad = idEntidad;
        this.nombre = nombre;
        this.vidaMax = vidaMax;
        this.vidaActual = vidaMax;
        this.velocidad = velocidad;
    }

    /**
     * Método abstracto: actualiza el estado interno de la entidad por frame.
     * @param {number} dt Delta de tiempo en segundos.
     */
    actualizar(dt) {
        throw new Error(`La subclase ${this.constructor.name} debe implementar el método abstracto actualizar(dt).`);
    }

    /**
     * Método abstracto: aplica daño recibido a la entidad.
     * @param {number} cantidad Daño bruto recibido.
     * @returns {number} Daño real aplicado.
     */
    recibirDano(cantidad) {
        throw new Error(`La subclase ${this.constructor.name} debe implementar el método abstracto recibirDano(cantidad).`);
    }

    estaVivo() {
        return this.vidaActual > 0;
    }
}
