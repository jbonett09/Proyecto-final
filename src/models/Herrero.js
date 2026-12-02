/**
 * Modelo Herrero (Brok, Sindri, Lúnda, Eitri)
 * Hereda de Entidad e implementa la interfaz IInteractuable.
 */
class Herrero extends Entidad {
    constructor(idEntidad, nombre, especialidad, dialogoSaludo, cfgExtra = {}) {
        super(idEntidad, nombre, 999, 0);
        this.especialidad = especialidad || 'Forja Rúnica y Misiones';
        this.dialogoSaludo = dialogoSaludo || '"¡Trae materiales y experiencia para forjar tu acero!"';
        this.tex = cfgExtra.tex || 'tex_npc_midgard';
        this.col = cfgExtra.col || 0;
        this.fila = cfgExtra.fila || 0;

        IInteractuable.verificar(this);
    }

    get saludo() {
        return this.dialogoSaludo;
    }

    actualizar(dt) {
        // NPC pacífico en la forja
    }

    recibirDano(cantidad) {
        return 0;
    }

    puedeInteractuar(personaje) {
        return Boolean(personaje && personaje.estaVivo());
    }

    ejecutarInteraccion(personaje) {
        if (!this.puedeInteractuar(personaje)) return null;
        return {
            tipo: 'abrir_forja',
            herrero: this,
            nombre: this.nombre,
            especialidad: this.especialidad,
            saludo: this.dialogoSaludo
        };
    }
}
