/**
 * Interfaz IInteractuable
 * Contrato explícito en tiempo de ejecución para entidades o elementos con los que Kratos puede interactuar.
 * Métodos requeridos: puedeInteractuar(personaje) y ejecutarInteraccion(personaje).
 */
class IInteractuable {
    static METODOS = ['puedeInteractuar', 'ejecutarInteraccion'];

    constructor() {
        if (new.target === IInteractuable) {
            throw new Error('IInteractuable es una interfaz y no puede instanciarse directamente.');
        }
    }

    puedeInteractuar(personaje) {
        throw new Error('Método de interfaz IInteractuable.puedeInteractuar(personaje) no implementado.');
    }

    ejecutarInteraccion(personaje) {
        throw new Error('Método de interfaz IInteractuable.ejecutarInteraccion(personaje) no implementado.');
    }

    /**
     * Verifica en tiempo de ejecución que la instancia implemente todos los métodos de IInteractuable.
     * @param {object} instancia Objeto a validar.
     */
    static verificar(instancia) {
        if (!instancia || typeof instancia !== 'object') {
            throw new Error('IInteractuable.verificar requiere una instancia válida.');
        }
        for (const metodo of IInteractuable.METODOS) {
            if (typeof instancia[metodo] !== 'function') {
                throw new Error(
                    `La clase ${instancia.constructor ? instancia.constructor.name : 'Desconocida'} no implementa el método obligatorio ${metodo}() de la interfaz IInteractuable.`
                );
            }
        }
        return true;
    }

    static esImplementadoPor(instancia) {
        if (!instancia || typeof instancia !== 'object') return false;
        return IInteractuable.METODOS.every((metodo) => typeof instancia[metodo] === 'function');
    }
}
