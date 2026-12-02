/**
 * Patrón Strategy: EstrategiaArma
 * Encapsula el alcance, velocidad de enfriamiento, cálculo de daño y efecto visual WebGL de cada arma.
 */
class EstrategiaArma {
    constructor(nombreEstrategia, alcanceBase, cooldownMs, icono = '⚔️') {
        if (new.target === EstrategiaArma) {
            throw new Error('No se puede instanciar la estrategia abstracta EstrategiaArma directamente.');
        }
        this.nombreEstrategia = nombreEstrategia;
        this.alcanceBase = alcanceBase;
        this.cooldownMs = cooldownMs;
        this.icono = icono;
    }

    obtenerAlcance() {
        return this.alcanceBase;
    }

    obtenerCooldown() {
        return this.cooldownMs;
    }

    calcularDano(danoBase, nivelMejora, multiplicadorFuria = 1.0) {
        const escalado = Math.round(danoBase * (1 + (nivelMejora - 1) * 0.28));
        return Math.round(escalado * multiplicadorFuria);
    }

    ejecutarEfectoVisual(escena, kx, ky, dirX) {
        throw new Error(`La estrategia ${this.constructor.name} debe implementar ejecutarEfectoVisual().`);
    }
}

class EstrategiaHacha extends EstrategiaArma {
    constructor() {
        super('EstrategiaHacha', 58, 340, '🪓');
    }

    ejecutarEfectoVisual(escena, kx, ky, dirX) {
        if (typeof SFX !== 'undefined') SFX.golpeHacha();
        const arco = escena.add.circle(kx + dirX * 22, ky, 30, 0x38bdf8, 0.35).setDepth(24);
        escena.tweens.add({
            targets: arco,
            alpha: 0,
            scale: 1.4,
            duration: 200,
            onComplete: () => arco.destroy()
        });
    }
}

class EstrategiaEspadasCaos extends EstrategiaArma {
    constructor() {
        super('EstrategiaEspadasCaos', 78, 260, '⚔️');
    }

    ejecutarEfectoVisual(escena, kx, ky, dirX) {
        if (typeof SFX !== 'undefined') SFX.espadasCaos();
        const anillo = escena.add.circle(kx, ky, 54, 0xf97316, 0.32).setDepth(24);
        anillo.setStrokeStyle(3, 0xfacc15, 0.9);
        escena.tweens.add({
            targets: anillo,
            alpha: 0,
            scale: 1.25,
            duration: 230,
            onComplete: () => anillo.destroy()
        });
    }
}

class EstrategiaEspadaOlimpo extends EstrategiaArma {
    constructor() {
        super('EstrategiaEspadaOlimpo', 95, 340, '⚔️');
    }

    ejecutarEfectoVisual(escena, kx, ky, dirX) {
        if (typeof SFX !== 'undefined') SFX.espadaOlimpo();
        const onda = escena.add.rectangle(kx + dirX * 52, ky, 86, 26, 0xfacc15, 0.55).setDepth(24);
        escena.tweens.add({
            targets: onda,
            alpha: 0,
            scaleX: 1.4,
            duration: 240,
            onComplete: () => onda.destroy()
        });
    }
}
