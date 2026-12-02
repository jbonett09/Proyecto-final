/**
 * Caso de Uso 4: Completar Misiones y Reclamar Recompensas
 * Escucha eventos del GestorEventos (Patrón Observer) para actualizar progreso,
 * otorgar EXP/materiales, subir nivel a Kratos y desbloquear accesos del reino.
 */
class ControladorMisiones {
    constructor(escena, gestorEventos) {
        this.escena = escena;
        this.gestorEventos = gestorEventos;

        if (this.gestorEventos) {
            this.gestorEventos.suscribir(EVENTOS_JUEGO.ENEMIGO_DERROTADO, (datos) => {
                this.procesarEnemigoDerrotado(datos);
            });
            this.gestorEventos.suscribir(EVENTOS_JUEGO.OBJETO_RECOGIDO, (datos) => {
                this.procesarObjetoRecogido(datos);
            });
        }
    }

    obtenerMisionActiva() {
        const lista = this.escena.misionesPorReino[this.escena.idReinoActual] || [];
        return lista.find((m) => !m.completada) || lista[lista.length - 1];
    }

    actualizarTemporizador(dt) {
        const escena = this.escena;
        const m = this.obtenerMisionActiva();
        if (m && !m.completada && m.tiempoLimiteSeg > 0) {
            escena.tiempoRestanteMision -= dt;
            if (escena.tiempoRestanteMision <= 0) {
                m.iniciarMision();
                escena.tiempoRestanteMision = m.tiempoLimiteSeg;
                SFX.alertaFallo();
                UI.log(`⏱️ Tiempo agotado en "${m.titulo}". ¡El contador se ha reiniciado!`, 'err');
            }
            UI.actualizarPaneles(escena);
        }
    }

    procesarEnemigoDerrotado(datos = {}) {
        const escena = this.escena;
        this.subirNivelKratosSiAplica();
        const m = this.obtenerMisionActiva();
        if (!m || m.completada) return;

        const esJefe = Boolean(datos.esJefe);
        const quedanSubJefes = Boolean(datos.quedanSubJefes);

        if (!esJefe && (m.tipoObjetivo === 'kill' || m.tipoObjetivo === 'timed_kill')) {
            if (m.avanzarProgreso(1)) {
                this.completarMisionActual();
            }
        } else if (esJefe && escena.enSalaSubJefe && m.tipoObjetivo === 'subboss' && !quedanSubJefes) {
            if (m.avanzarProgreso(1)) {
                this.completarMisionActual();
            }
        } else if (esJefe && escena.enSalaJefe && m.tipoObjetivo === 'boss') {
            if (m.avanzarProgreso(1)) {
                this.completarMisionActual();
            }
        }
    }

    procesarObjetoRecogido(datos = {}) {
        this.subirNivelKratosSiAplica();
        const m = this.obtenerMisionActiva();
        if (m && !m.completada && datos.tipo === 'pickup_weapon' && m.tipoObjetivo === 'pickup_weapon') {
            this.completarMisionActual();
        }
    }

    completarMisionActual() {
        const escena = this.escena;
        const m = this.obtenerMisionActiva();
        if (!m || m.completada) return;

        m.completarMision();
        escena.kratos.experiencia += m.recompensaExp;
        escena.kratos.materialesForja += m.recompensaMaterial;
        this.subirNivelKratosSiAplica();
        SFX.abrirCofre();

        UI.pulsarCasoUso('uc-misiones');
        UI.log(`📜 ¡Misión "${m.titulo}" completada! (+${m.recompensaExp} EXP, +${m.recompensaMaterial} Mat.)`, 'ok');

        if (this.gestorEventos) {
            this.gestorEventos.publicar(EVENTOS_JUEGO.MISION_COMPLETADA, {
                mision: m,
                idReino: escena.idReinoActual
            });
        }

        if (!escena.enSalaJefe && !escena.enSalaSubJefe) {
            const cfg = escena.obtenerConfigReino(escena.idReinoActual);
            if (cfg && cfg.enemigoSubJefe && this.debeDesbloquearSubJefe(escena.idReinoActual) && !escena.subJefesDerrotados.has(escena.idReinoActual)) {
                UI.log(
                    escena.idReinoActual === 2
                        ? '🔥 ¡El paso al Acantilado del Gigante de Fuego al noreste se ha abierto! Ve por el Cristal de Muspelheim.'
                        : escena.idReinoActual === 3
                            ? '🧚 ¡El Santuario del Eclipse al noreste se ha abierto! Enfrenta a Áurea y Umbrael por la Llave de Cámara.'
                            : '❄️ ¡El sello de la Cueva de Hielo al noreste se ha roto! Ve a enfrentar al Brujo Glacial.',
                    'warn'
                );
            } else if (this.debeMostrarLlaveCamara(escena.idReinoActual) && !escena.kratos.llavesCamara.has(escena.idReinoActual)) {
                const esExteriorMidgard = (escena.idReinoActual === 1 && !escena.enCuevaMidgard);
                const dropCol = escena.idReinoActual === 1 ? (esExteriorMidgard ? cfg.npc.col + 2 : 5) : cfg.npc.col + 2;
                const dropFila = escena.idReinoActual === 1 ? (esExteriorMidgard ? cfg.npc.fila : 13) : cfg.npc.fila;
                escena.generarDropLlaveCamara(dropCol, dropFila, !esExteriorMidgard && escena.idReinoActual !== 4);
            }
        }

        const siguiente = this.obtenerMisionActiva();
        if (siguiente && !siguiente.completada) {
            escena.tiempoRestanteMision = siguiente.tiempoLimiteSeg || 0;
        }
        UI.actualizarPaneles(escena);
    }

    subirNivelKratosSiAplica() {
        const k = this.escena.kratos;
        const nivelCalculado = 1 + Math.floor(k.experiencia / 180);
        if (nivelCalculado > k.nivel) {
            k.nivel = nivelCalculado;
            k.vidaMax += 15;
            k.vidaActual = Math.min(k.vidaMax, k.vidaActual + 25);
            k.armaduraTotal += 3;
            UI.log(`⬆️ ¡Kratos subió a Nivel ${k.nivel}! (+15 Salud Máx, +3 Armadura)`, 'ok');
        }
    }

    debeDesbloquearSubJefe(idReino) {
        const misiones = this.escena.misionesPorReino[idReino] || [];
        const previas = misiones.filter((m) => m.tipoObjetivo !== 'boss' && m.tipoObjetivo !== 'subboss');
        return previas.length > 0 && previas.every((m) => m.completada);
    }

    debeMostrarLlaveCamara(idReino) {
        const cfg = this.escena.obtenerConfigReino(idReino);
        if (cfg && cfg.enemigoSubJefe) return false;
        const misiones = this.escena.misionesPorReino[idReino] || [];
        const previas = misiones.filter((m) => m.tipoObjetivo !== 'boss');
        return previas.length > 0 && previas.every((m) => m.completada);
    }
}
