/**
 * Escena principal de Phaser 3 (WebGL) integrada con los 5 controladores,
 * las 10 clases del modelo y los 3 patrones de diseño (Factory Method, Strategy, Observer).
 */
function crearClaseJuegoScene() {
    class JuegoScene extends Phaser.Scene {
        constructor() {
            super({ key: 'JuegoScene' });
        }

        create() {
            window.escenaActiva = this;
            const overlay = document.getElementById('loading-overlay');
            if (overlay) overlay.remove();

            const esWebGL = this.sys.game.renderer.type === Phaser.WEBGL;
            const badge = document.getElementById('badge-webgl');
            if (badge) {
                badge.textContent = esWebGL ? '⚡ WebGL Activo (GPU)' : '🖥️ Canvas2D Fallback';
            }

            generarTexturasWebGL(this);

            // Patrones de diseño centrales
            this.gestorEventos = new GestorEventos();
            this.fabrica = new FabricaEntidades();

            // Instanciación de modelos principales (Personaje + Arma con Strategy + Aliado)
            this.kratos = new Personaje(1, 'Kratos', 120, 155);
            this.kratos.agregarArma(this.fabrica.crearArma(1, 'Hacha Leviatán', 24, 1, 'Hielo'));
            this.kratos.agregarArma(this.fabrica.crearArma(2, 'Espadas del Caos', 30, 1, 'Fuego'));
            this.kratos.agregarArma(this.fabrica.crearArma(3, 'Espada del Olimpo', 36, 1, 'Divino'));

            // Armas iniciales al máximo (Nv. 5) para conservar configuración actual de juego
            this.kratos.armas.forEach((arma) => {
                for (let i = 1; i < 5; i++) {
                    arma.subirNivel();
                }
            });
            this.kratos.llavesCamara = new Set([1]);
            this.kratos.llavesBifrost = new Set([1, 3, 4]);
            this.kratos.experiencia = 500;
            this.kratos.materialesForja = 10;

            this.atreus = new Aliado(2, 'Atreus', 100, 168);

            // Instanciación de los 4 Reinos, sus ZonaJuego y sus Misiones
            this.reinos = {};
            this.misionesPorReino = {};
            this.cofresAbiertos = new Set();
            this.subJefesDerrotados = new Set();
            this.jefesDerrotados = new Set();
            this.celdasExploradas = { 1: new Set(), 2: new Set(), 3: new Set(), 4: new Set() };
            this.checkpointsPorReino = {};
            this.ultimaFinFueVictoria = false;

            DATOS_REINOS.forEach((cfg) => {
                const reino = new Reino(cfg.idReino, cfg.nombre, cfg.nivelRecomendado, true, 0);
                this.fabrica.crearZonasReino(cfg).forEach((zona) => reino.agregarZona(zona));
                this.reinos[cfg.idReino] = reino;
                this.misionesPorReino[cfg.idReino] = cfg.misionesDef.map(
                    (m) => new Mision(m.idMision, m.titulo, m.descripcion, m.recompensaExp, false, m)
                );
            });

            // Estado dinámico de la escena
            this.idReinoActual = 1;
            this.zonaActual = null;
            this.herreroActivo = null;
            this.enCuevaMidgard = false;
            this.enSalaSubJefe = false;
            this.enArenaLateral = false;
            this.enSalaJefe = false;
            this.enFase2Valquiria = false;
            this.enFase2SubJefeAlf = false;
            this.enTransicionJefe = false;
            this.furiaActiva = false;
            this.tiempoFuriaRestante = 0;
            this.tiempoRalentizado = 0;
            this.cooldownAtaque = 0;
            this.cooldownFlechaAtreus = 0;
            this.tiempoCombateActivo = 0;
            this.ultimoEnemigoRef = null;
            this.proyectilesEnemigos = [];
            this.zonasHechizo = [];
            this.dagasCielo = [];
            this.ataquesLuzCielo = [];
            this.espinasSueloOscuro = [];
            this.capaEclipseNegro = null;
            this.lucesFase1Alf = [];
            this.grietasLava = [];
            this.cooldownNuevaGrieta = 0;
            this.cooldownQuemaduraGrieta = 0;
            this.gigante = null;
            this.rocasGigante = [];
            this.olasFuego = [];
            this.escudoActivo = false;
            this.tiempoEscudoSostenido = 0;
            this.posturaEscudo = 100;
            this.cooldownPosturaRota = 0;
            this.stunKratos = 0;
            this.escudoVisual = null;

            // Instanciación de los 5 Controladores de Casos de Uso
            this.ctrlExploracion = new ControladorExploracion(this, this.gestorEventos, this.fabrica);
            this.ctrlCombate = new ControladorCombate(this, this.gestorEventos, this.fabrica);
            this.ctrlForja = new ControladorForja(this, this.gestorEventos);
            this.ctrlMisiones = new ControladorMisiones(this, this.gestorEventos);
            this.ctrlReinos = new ControladorReinos(this, this.gestorEventos, this.fabrica);

            // Suscripción del HUD al GestorEventos (Observer)
            this.gestorEventos.suscribir(EVENTOS_JUEGO.MISION_COMPLETADA, () => UI.actualizarPaneles(this));
            this.gestorEventos.suscribir(EVENTOS_JUEGO.ARMA_EQUIPADA, () => UI.actualizarPaneles(this));
            this.gestorEventos.suscribir(EVENTOS_JUEGO.REINO_DESBLOQUEADO, () => UI.actualizarPaneles(this));

            if (this.input && this.input.mouse) {
                this.input.mouse.disableContextMenu();
            }

            this.teclas = this.input.keyboard.addKeys({
                w: Phaser.Input.Keyboard.KeyCodes.W,
                a: Phaser.Input.Keyboard.KeyCodes.A,
                s: Phaser.Input.Keyboard.KeyCodes.S,
                d: Phaser.Input.Keyboard.KeyCodes.D,
                up: Phaser.Input.Keyboard.KeyCodes.UP,
                left: Phaser.Input.Keyboard.KeyCodes.LEFT,
                down: Phaser.Input.Keyboard.KeyCodes.DOWN,
                right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
                space: Phaser.Input.Keyboard.KeyCodes.SPACE,
                shift: Phaser.Input.Keyboard.KeyCodes.SHIFT,
                q: Phaser.Input.Keyboard.KeyCodes.Q,
                r: Phaser.Input.Keyboard.KeyCodes.R,
                e: Phaser.Input.Keyboard.KeyCodes.E,
                g: Phaser.Input.Keyboard.KeyCodes.G,
                esc: Phaser.Input.Keyboard.KeyCodes.ESC
            });

            this.input.on('pointerdown', (pointer) => {
                const modalH = document.getElementById('modal-herrero');
                const modalF = document.getElementById('modal-fin');
                if (!modalH.classList.contains('hidden') || !modalF.classList.contains('hidden')) return;
                if (pointer.rightButtonDown()) {
                    if (this.furiaActiva) {
                        this.mostrarTextoFlotante(this.spriteKratos.x, this.spriteKratos.y - 26, '🔥 ¡Sin escudo en Furia!', '#fb923c');
                    } else if (this.cooldownPosturaRota > 0) {
                        this.mostrarTextoFlotante(this.spriteKratos.x, this.spriteKratos.y - 26, '💔 ¡Postura rota!', '#f43f5e');
                    }
                    return;
                }
                if (pointer.leftButtonDown()) this.ctrlCombate.ejecutarAtaqueKratos();
            });

            this.input.keyboard.on('keydown-SPACE', () => {
                if (this.estaModalAbierto()) return;
                this.ctrlCombate.ejecutarAtaqueKratos();
            });
            this.input.keyboard.on('keydown-Q', () => {
                if (this.estaModalAbierto()) return;
                this.ctrlCombate.ejecutarCambiarArma();
            });
            this.input.keyboard.on('keydown-R', () => {
                if (this.estaModalAbierto()) return;
                this.ctrlCombate.ejecutarActivarFuria();
            });
            this.input.keyboard.on('keydown-E', () => {
                if (!document.getElementById('modal-herrero').classList.contains('hidden')) {
                    this.ctrlForja.cerrarModalHerrero();
                    return;
                }
                if (this.estaModalAbierto()) return;
                this.ctrlExploracion.ejecutarInteraccionContexto();
            });
            this.input.keyboard.on('keydown-G', () => {
                this.ctrlExploracion.ejecutarGuardarNube();
            });
            this.input.keyboard.on('keydown-ESC', () => {
                this.ctrlForja.cerrarModalHerrero();
            });

            UI.pulsarCasoUso('uc-exploracion');
            UI.log('Arquitectura POO modular inicializada sobre Phaser.WEBGL.', 'ok');

            this.ctrlReinos.guardarCheckpointReino(1);
            this.ctrlReinos.cargarEscenarioReino(1, false);
        }

        estaModalAbierto() {
            return !document.getElementById('modal-herrero').classList.contains('hidden') ||
                   !document.getElementById('modal-fin').classList.contains('hidden');
        }

        get misionActiva() {
            return this.ctrlMisiones ? this.ctrlMisiones.obtenerMisionActiva() : null;
        }

        // Delegaciones limpias para controladores y eventos DOM
        obtenerConfigReino(idReino) {
            return this.ctrlReinos.obtenerConfigReino(idReino);
        }

        cargarEscenarioReino(idReino, enSalaJefe = false, spawnOverride = null, enCuevaMidgard = false, enSalaSubJefe = false, enFase2Valquiria = false, animarEntradaFase2 = false) {
            this.ctrlReinos.cargarEscenarioReino(idReino, enSalaJefe, spawnOverride, enCuevaMidgard, enSalaSubJefe, enFase2Valquiria, animarEntradaFase2);
        }

        restaurarCheckpointReino(idReino) {
            this.ctrlReinos.restaurarCheckpointReino(idReino);
        }

        generarDropLlaveCamara(col, fila, conDestello = true, posExacta = null) {
            this.ctrlReinos.generarDropLlaveCamara(col, fila, conDestello, posExacta);
        }

        obtenerMapaActivoActual() {
            return this.ctrlExploracion.obtenerMapaActivoActual();
        }

        tieneLineaVision(x1, y1, x2, y2, mapa = null) {
            return this.ctrlExploracion.tieneLineaVision(x1, y1, x2, y2, mapa);
        }

        actualizarIluminacionKratos() {
            this.ctrlExploracion.actualizarIluminacionKratos();
        }

        cerrarModalHerrero() {
            this.ctrlForja.cerrarModalHerrero();
        }

        refrescarContenidoModalHerrero() {
            this.ctrlForja.refrescarContenidoModalHerrero();
        }

        forjarArmaEnHerrero() {
            this.ctrlForja.forjarArmaEnHerrero();
        }

        restaurarVidaEnHerrero() {
            this.ctrlForja.restaurarVidaEnHerrero();
        }

        ejecutarGuardarNube() {
            this.ctrlExploracion.ejecutarGuardarNube();
        }

        mostrarTextoFlotante(x, y, texto, color = '#ffffff') {
            const txt = this.add.text(x, y, texto, {
                fontFamily: 'Inter, sans-serif',
                fontSize: '12px',
                fontWeight: 'bold',
                color: color,
                stroke: '#020617',
                strokeThickness: 3
            }).setOrigin(0.5).setDepth(50);

            this.tweens.add({
                targets: txt,
                y: y - 24,
                alpha: 0,
                duration: 850,
                onComplete: () => txt.destroy()
            });
        }

        mostrarModalFin(victoria) {
            this.ultimaFinFueVictoria = Boolean(victoria);
            const modal = document.getElementById('modal-fin');
            document.getElementById('fin-icono').textContent = victoria ? '🏆' : '💀';
            document.getElementById('fin-titulo').textContent = victoria
                ? '¡Has Conquistado los Cuatro Reinos!'
                : 'Kratos ha Caído en Batalla';
            document.getElementById('fin-desc').textContent = victoria
                ? 'Derrotaste a todos los guardianes del Bifröst y completaste la odisea nórdica.'
                : `Reaparecerás en el checkpoint de ${this.reinos[this.idReinoActual].nombre} y perderás el progreso conseguido en este reino.`;
            document.getElementById('btn-reiniciar-juego').textContent = victoria
                ? 'Volver a Jugar'
                : 'Reintentar desde Checkpoint';
            modal.classList.remove('hidden');
        }

        update(time, delta) {
            if (!this.spriteKratos || !this.kratos.estaVivo()) return;
            if (this.estaModalAbierto() || this.enTransicionJefe) {
                this.escudoActivo = false;
                this.tiempoEscudoSostenido = 0;
                this.ctrlCombate.actualizarVisualEscudoKratos();
                this.spriteKratos.setVelocity(0, 0);
                return;
            }

            const dt = delta / 1000;
            this.kratos.actualizar(dt);
            if (this.cooldownAtaque > 0) this.cooldownAtaque -= delta;

            if (this.furiaActiva) {
                this.tiempoFuriaRestante -= dt;
                if (this.tiempoFuriaRestante <= 0) {
                    this.furiaActiva = false;
                    if (this.tiempoRalentizado > 0) {
                        this.spriteKratos.setTint(0x7dd3fc);
                    } else {
                        this.spriteKratos.clearTint();
                    }
                    UI.log('La Furia Espartana se ha disipado.', 'info');
                }
            }

            if (this.tiempoRalentizado > 0) {
                this.tiempoRalentizado -= dt;
                if (this.tiempoRalentizado <= 0) {
                    this.tiempoRalentizado = 0;
                    if (this.furiaActiva) {
                        this.spriteKratos.setTint(0xf87171);
                    } else {
                        this.spriteKratos.clearTint();
                    }
                }
            }

            if (this.cooldownPosturaRota > 0) {
                this.cooldownPosturaRota = Math.max(0, this.cooldownPosturaRota - dt);
                if (this.cooldownPosturaRota <= 0) {
                    this.posturaEscudo = Math.max(this.posturaEscudo, 50);
                }
            }
            if (this.tiempoCombateActivo > 0) {
                this.tiempoCombateActivo = Math.max(0, this.tiempoCombateActivo - dt);
            }

            let puedeMoverKratos = true;
            if (this.stunKratos > 0) {
                this.stunKratos = Math.max(0, this.stunKratos - dt);
                puedeMoverKratos = false;
                if (this.stunKratos <= 0) {
                    if (this.furiaActiva) this.spriteKratos.setTint(0xf87171);
                    else if (this.tiempoRalentizado > 0) this.spriteKratos.setTint(0x7dd3fc);
                    else this.spriteKratos.clearTint();
                }
            }

            puedeMoverKratos = this.ctrlCombate.actualizarEscudoYPostura(dt, puedeMoverKratos);
            this.ctrlMisiones.actualizarTemporizador(dt);
            this.ctrlExploracion.actualizarMovimientoKratos(dt, puedeMoverKratos);

            this.ctrlCombate.actualizarAtreus(dt);
            this.ctrlCombate.actualizarEnemigos(delta);
            if (this.enArenaLateral) {
                this.ctrlCombate.actualizarGiganteFuego(dt);
                this.ctrlCombate.actualizarProyectilesGigante(dt);
            } else {
                this.ctrlCombate.actualizarHechizos(dt);
                this.ctrlCombate.actualizarDagasCielo(dt);
                this.ctrlCombate.actualizarAtaquesLuzCielo(dt);
                this.ctrlCombate.actualizarEspinasSueloOscuro(dt);
                if (this.enFase2Valquiria) {
                    this.ctrlCombate.actualizarGrietasLavaFase2(dt);
                }
            }

            this.ctrlExploracion.actualizarIluminacionKratos();

            const hudKratosEl = document.getElementById('ingame-kratos-hud');
            const hudBossEl = document.getElementById('ingame-boss-box');
            const opacidadHud = this.spriteKratos.y < 96 ? '0.22' : '0.75';
            if (hudKratosEl) hudKratosEl.style.opacity = opacidadHud;
            if (hudBossEl) hudBossEl.style.opacity = opacidadHud;

            this.ctrlExploracion.actualizarPromptInteraccion();
        }
    }

    return JuegoScene;
}
