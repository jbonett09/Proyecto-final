/**
 * Interfaz IAtacante
 * Contrato explícito en tiempo de ejecución para entidades con capacidad ofensiva.
 * Métodos requeridos: atacar(objetivo) y calcularDano().
 */
class IAtacante {
    static METODOS = ['atacar', 'calcularDano'];

    constructor() {
        if (new.target === IAtacante) {
            throw new Error('IAtacante es una interfaz y no puede instanciarse directamente.');
        }
    }

    atacar(objetivo) {
        throw new Error('Método de interfaz IAtacante.atacar(objetivo) no implementado.');
    }

    calcularDano() {
        throw new Error('Método de interfaz IAtacante.calcularDano() no implementado.');
    }

    /**
     * Verifica en tiempo de ejecución que la instancia implemente todos los métodos de IAtacante.
     * @param {object} instancia Objeto a validar.
     */
    static verificar(instancia) {
        if (!instancia || typeof instancia !== 'object') {
            throw new Error('IAtacante.verificar requiere una instancia válida.');
        }
        for (const metodo of IAtacante.METODOS) {
            if (typeof instancia[metodo] !== 'function') {
                throw new Error(
                    `La clase ${instancia.constructor ? instancia.constructor.name : 'Desconocida'} no implementa el método obligatorio ${metodo}() de la interfaz IAtacante.`
                );
            }
        }
        return true;
    }

    static esImplementadoPor(instancia) {
        if (!instancia || typeof instancia !== 'object') return false;
        return IAtacante.METODOS.every((metodo) => typeof instancia[metodo] === 'function');
    }
}
