/**
 * Clase Abstracta ElementoEscenario
 * Base común para elementos interactuables del mapa (Cofre, PuertaPortal).
 * Simula abstracción estricta en ES6+: impide instanciación directa y exige sobrescribir interactuar().
 */
class ElementoEscenario {
    constructor(idElemento, col, fila, activo = true) {
        if (new.target === ElementoEscenario) {
            throw new Error('No se puede instanciar la clase abstracta ElementoEscenario directamente.');
        }
        this.idElemento = idElemento;
        this.col = col;
        this.fila = fila;
        this.activo = Boolean(activo);
    }

    /**
     * Método abstracto: define la acción al interactuar con un personaje.
     * @param {Personaje} personaje Instancia del personaje que interactúa.
     */
    interactuar(personaje) {
        throw new Error(`La subclase ${this.constructor.name} debe implementar el método abstracto interactuar(personaje).`);
    }

    desactivar() {
        this.activo = false;
    }
}
