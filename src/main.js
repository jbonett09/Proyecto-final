/**
 * Inicialización del motor Phaser.WEBGL, sintetizador de audio (Web Audio API),
 * controlador de HUD/DOM y vinculación de controles de interfaz.
 */

class SintetizadorAudio {
    constructor() {
        this.ctx = null;
    }

    iniciar() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }
    }

    tocarTono(freqInicio, freqFin, duracion, tipo = 'sawtooth', vol = 0.14) {
        try {
            this.iniciar();
            if (!this.ctx) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = tipo;
            osc.frequency.setValueAtTime(freqInicio, this.ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqFin), this.ctx.currentTime + duracion);

            gain.gain.setValueAtTime(vol, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duracion);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + duracion);
        } catch (e) {}
    }

    golpeHacha() { this.tocarTono(240, 75, 0.14, 'sawtooth', 0.15); }
    espadasCaos() { this.tocarTono(480, 140, 0.18, 'square', 0.12); }
    espadaOlimpo() { this.tocarTono(760, 210, 0.24, 'sine', 0.16); }
    flechaAtreus() { this.tocarTono(620, 310, 0.09, 'triangle', 0.08); }
    furiaEspartana() { this.tocarTono(110, 380, 0.42, 'sawtooth', 0.20); }
    abrirCofre() {
        this.tocarTono(340, 540, 0.13, 'triangle', 0.14);
        setTimeout(() => this.tocarTono(540, 810, 0.18, 'sine', 0.14), 85);
    }
    forjarArma() {
        this.tocarTono(880, 440, 0.11, 'square', 0.13);
        setTimeout(() => this.tocarTono(980, 520, 0.15, 'triangle', 0.15), 100);
    }
    recibirDano() { this.tocarTono(150, 55, 0.16, 'sawtooth', 0.16); }
    alertaFallo() { this.tocarTono(220, 110, 0.32, 'sawtooth', 0.14); }
    bloqueoEscudo() { this.tocarTono(310, 140, 0.13, 'triangle', 0.16); }
    parryEscudo() {
        this.tocarTono(620, 980, 0.12, 'sine', 0.17);
        setTimeout(() => this.tocarTono(1040, 1460, 0.22, 'triangle', 0.16), 75);
    }
}

const SFX = new SintetizadorAudio();

const UI = {
    log(mensaje, tipo = 'info') {
        const consola = document.getElementById('consola-uml');
        if (!consola) return;
        const colores = {
            info: 'text-sky-300',
            ok: 'text-emerald-400',
            warn: 'text-amber-300',
            err: 'text-rose-400'
        };
        const linea = document.createElement('div');
        linea.className = colores[tipo] || 'text-slate-300';
        const hora = new Date().toLocaleTimeString('es-CO', { hour12: false });
        linea.textContent = `[${hora}] > ${mensaje}`;
        consola.appendChild(linea);
        consola.scrollTop = consola.scrollHeight;
    },

    pulsarCasoUso(idElemento) {
        const el = document.getElementById(idElemento);
        if (!el) return;
        el.classList.remove('uc-pulse');
        void el.offsetWidth;
        el.classList.add('uc-pulse');
    },

    actualizarPosturaHUD(escena) {
        if (!escena) return;
        const bar = document.getElementById('ingame-postura-bar');
        const wrap = document.getElementById('ingame-postura-wrap');
        if (!bar || !wrap) return;
        const pct = Math.max(0, Math.min(100, Math.round(escena.posturaEscudo ?? 100)));
        bar.style.width = `${pct}%`;
        if (escena.furiaActiva) {
            wrap.style.opacity = '0.32';
            bar.className = 'h-full bg-gradient-to-r from-rose-600 to-amber-500 rounded-full transition-all duration-100';
        } else if ((escena.cooldownPosturaRota || 0) > 0) {
            wrap.style.opacity = '0.9';
            bar.className = 'h-full bg-gradient-to-r from-rose-600 to-rose-400 rounded-full transition-all duration-100';
        } else {
            wrap.style.opacity = '1';
            bar.className = 'h-full bg-gradient-to-r from-sky-500 to-cyan-300 rounded-full transition-all duration-100';
        }
    },

    actualizarPaneles(escena) {
        if (!escena || !escena.kratos) return;
        const k = escena.kratos;
        const arma = k.armaActiva;
        const reino = escena.reinos[escena.idReinoActual];
        const mision = escena.misionActiva;
        const zona = escena.zonaActual;
        const atreus = escena.atreus;

        const pctVida = Math.max(0, Math.min(100, (k.vidaActual / k.vidaMax) * 100));
        document.getElementById('hud-vida-txt').textContent = `${k.vidaActual} / ${k.vidaMax}`;
        document.getElementById('hud-vida-bar').style.width = `${pctVida}%`;
        document.getElementById('ingame-vida-txt').textContent = `${k.vidaActual} / ${k.vidaMax}`;
        document.getElementById('ingame-vida-bar').style.width = `${pctVida}%`;

        const pctFuria = Math.max(0, Math.min(100, (k.furiaActual / k.furiaMax) * 100));
        document.getElementById('hud-furia-txt').textContent = `${k.furiaActual} / ${k.furiaMax}`;
        document.getElementById('hud-furia-bar').style.width = `${pctFuria}%`;
        document.getElementById('ingame-furia-txt').textContent = `${k.furiaActual} / ${k.furiaMax}`;
        document.getElementById('ingame-furia-bar').style.width = `${pctFuria}%`;
        this.actualizarPosturaHUD(escena);

        document.getElementById('ingame-nivel-txt').textContent = `⚔️ Nv. ${k.nivel}`;

        const bossBox = document.getElementById('ingame-boss-box');
        const boss2Row = document.getElementById('ingame-boss2-row');
        const jefesVivos = (escena.enemigosLista || []).filter((e) => e.modelo && e.modelo.esJefe && e.modelo.estaVivo());
        const obtenerIconoJefe = (regJ) => {
            if (escena.enFase2Valquiria) return '🔥';
            if (regJ && regJ.enFase2SubJefe) return '🩸';
            if (regJ && regJ.esSubJefeLuz) return '✨';
            if (regJ && regJ.esSubJefeOscuro) return '🌑';
            if (escena.enSalaSubJefe) return escena.idReinoActual === 2 ? '🌋' : '❄️';
            return escena.idReinoActual === 2 ? '🦅' : '💀';
        };
        if ((escena.enSalaJefe || escena.enSalaSubJefe) && jefesVivos.length > 0) {
            const j1 = jefesVivos[0];
            const pct1 = Math.max(0, Math.min(100, (j1.modelo.vidaActual / j1.modelo.vidaMax) * 100));
            bossBox.classList.remove('hidden');
            document.getElementById('ingame-boss-nombre').textContent = `${obtenerIconoJefe(j1)} ${j1.modelo.nombre}`;
            document.getElementById('ingame-boss-vida-txt').textContent = `${j1.modelo.vidaActual} / ${j1.modelo.vidaMax}`;
            document.getElementById('ingame-boss-vida-bar').style.width = `${pct1}%`;

            if (boss2Row && jefesVivos.length > 1) {
                const j2 = jefesVivos[1];
                const pct2 = Math.max(0, Math.min(100, (j2.modelo.vidaActual / j2.modelo.vidaMax) * 100));
                boss2Row.classList.remove('hidden');
                document.getElementById('ingame-boss2-nombre').textContent = `${obtenerIconoJefe(j2)} ${j2.modelo.nombre}`;
                document.getElementById('ingame-boss2-vida-txt').textContent = `${j2.modelo.vidaActual} / ${j2.modelo.vidaMax}`;
                document.getElementById('ingame-boss2-vida-bar').style.width = `${pct2}%`;
            } else if (boss2Row) {
                boss2Row.classList.add('hidden');
            }
        } else {
            bossBox.classList.add('hidden');
            if (boss2Row) boss2Row.classList.add('hidden');
        }

        document.getElementById('hud-nivel-kratos').textContent = `Nv. ${k.nivel} · ${k.experiencia} EXP`;
        const iconoArma = arma && arma.estrategiaAtaque ? arma.estrategiaAtaque.icono : (arma && arma.idArma === 1 ? '🪓' : '⚔️');
        document.getElementById('hud-arma').textContent = arma ? `${iconoArma} ${arma.nombre} (Nv.${arma.nivelMejora})` : 'Sin arma';

        document.getElementById('hud-materiales').textContent = `⚒️ ${k.materialesForja} Mat.`;
        document.getElementById('hud-llaves').textContent = `🗝️ Cámara: ${k.llavesCamara.size} · 🔑 Bifröst: ${k.llavesBifrost.size}/4`;

        if (mision) {
            const sufijoSala = escena.enFase2Valquiria
                ? ' · [CALDERA DE LAVA · FASE 2]'
                : escena.enFase2SubJefeAlf
                    ? ' · [ECLIPSE NEGRO · FASE 2]'
                    : escena.enSalaJefe
                        ? ' · [CÁMARA DEL JEFE]'
                        : escena.enSalaSubJefe
                            ? (escena.idReinoActual === 2 ? ' · [ACANTILADO DEL GIGANTE]' : (escena.idReinoActual === 3 ? ' · [SANTUARIO DEL ECLIPSE]' : ' · [CUEVA DE HIELO]'))
                            : (escena.idReinoActual === 1
                                ? (escena.enCuevaMidgard ? ' · [CUEVA OSCURA]' : ' · [BOSQUE DE DÍA]')
                                : '');
            document.getElementById('mision-reino-tag').textContent = `REINO ${reino.idReino}: ${reino.nombre.toUpperCase()}${sufijoSala}`;
            document.getElementById('mision-titulo').textContent = mision.completada
                ? `✅ ${mision.titulo} (Completada)`
                : mision.titulo;
            document.getElementById('mision-desc').textContent = mision.descripcion;
            document.getElementById('mision-progreso').textContent = `${mision.objetivoActual} / ${mision.metaCantidad}`;

            const timerBox = document.getElementById('mision-timer-box');
            if (mision.tiempoLimiteSeg > 0 && !mision.completada) {
                timerBox.classList.remove('hidden');
                document.getElementById('mision-timer-val').textContent = `${Math.ceil(escena.tiempoRestanteMision)}s`;
            } else {
                timerBox.classList.add('hidden');
            }
        }

        document.querySelectorAll('.btn-reino').forEach((btn) => {
            const idR = Number(btn.dataset.reino);
            const rObj = escena.reinos[idR];
            const activo = idR === escena.idReinoActual;
            btn.textContent = `${rObj.estaDesbloqueado ? '' : '🔒 '}${idR}. ${rObj.nombre}`;
            btn.className = activo
                ? 'btn-reino px-2.5 py-1 rounded-lg text-xs font-semibold transition bg-sky-600 text-white'
                : rObj.estaDesbloqueado
                    ? 'btn-reino px-2.5 py-1 rounded-lg text-xs font-semibold transition text-slate-200 hover:bg-slate-800'
                    : 'btn-reino px-2.5 py-1 rounded-lg text-xs font-semibold transition text-slate-500 cursor-not-allowed';
        });

        const regEjemplo = (escena.enemigosLista || [])[0];
        const enemigoEjemplo = (regEjemplo && regEjemplo.modelo) ? regEjemplo.modelo : escena.ultimoEnemigoRef;
        const herrero = escena.herreroActivo;
        const cofresActivos = (escena.objetosInteractivos || []).filter((o) => o.tipo === 'cofre').length;
        const portalesActivos = (escena.objetosInteractivos || []).filter((o) => o.modelo instanceof PuertaPortal).length;

        const panelClases = document.getElementById('panel-clases-uml');
        if (!panelClases) return;
        panelClases.innerHTML = `
            <div class="p-2 rounded-lg bg-slate-950 border border-slate-800">
                <div class="text-emerald-400 font-bold">Personaje extends Entidad · IAtacante</div>
                <div class="text-slate-400">nombre: "${k.nombre}" | Nv.${k.nivel} | EXP: ${k.experiencia}</div>
                <div class="text-slate-300">vida: ${k.vidaActual}/${k.vidaMax} | furia: ${k.furiaActual}/${k.furiaMax} | arm: ${k.armaduraTotal}</div>
            </div>
            <div class="p-2 rounded-lg bg-slate-950 border border-slate-800">
                <div class="text-sky-400 font-bold">Aliado extends Entidad · IAtacante</div>
                <div class="text-slate-400">nombre: "${atreus ? atreus.nombre : 'Atreus'}" | rangoApoyo: ${atreus ? atreus.rangoApoyo : 140}</div>
                <div class="text-slate-300">danoFlecha: ${atreus ? atreus.danoFlecha : 4} | rutaPasos: ${atreus ? atreus.rutaPasos.length : 0}</div>
            </div>
            <div class="p-2 rounded-lg bg-slate-950 border border-slate-800">
                <div class="text-rose-400 font-bold">Enemigo extends Entidad · IAtacante</div>
                <div class="text-slate-400">tipo: "${enemigoEjemplo ? enemigoEjemplo.tipoEnemigo : 'Ninguno'}" | esJefe: ${enemigoEjemplo ? enemigoEjemplo.esJefe : false}</div>
                <div class="text-slate-300">dano: ${enemigoEjemplo ? enemigoEjemplo.danoBase : 0} | exp: ${enemigoEjemplo ? enemigoEjemplo.expOtorgada : 0} | rango: ${enemigoEjemplo ? enemigoEjemplo.rangoAtaque : 0}</div>
            </div>
            <div class="p-2 rounded-lg bg-slate-950 border border-slate-800">
                <div class="text-amber-400 font-bold">Arma · Strategy (${arma && arma.estrategiaAtaque ? arma.estrategiaAtaque.nombreEstrategia : '-'})</div>
                <div class="text-slate-400">${arma ? arma.nombre : '-'} (Nv.${arma ? arma.nivelMejora : 0}) | elem: "${arma ? arma.elemento : '-'}"</div>
                <div class="text-slate-300">danoBase: ${arma ? arma.danoBase : 0} | alcance: ${arma ? arma.obtenerAlcance() : 0}px</div>
            </div>
            <div class="p-2 rounded-lg bg-slate-950 border border-slate-800">
                <div class="text-orange-300 font-bold">Herrero · Cofre · PuertaPortal · IInteractuable</div>
                <div class="text-slate-400">herrero: "${herrero ? herrero.nombre : 'Fuera de forja'}"</div>
                <div class="text-slate-300">cofres activos: ${cofresActivos} | puertas/portales: ${portalesActivos}</div>
            </div>
            <div class="p-2 rounded-lg bg-slate-950 border border-slate-800">
                <div class="text-purple-400 font-bold">Mision · Reino · ZonaJuego</div>
                <div class="text-slate-400">mision: "${mision ? mision.titulo : '-'}" (${mision ? mision.objetivoActual : 0}/${mision ? mision.metaCantidad : 0})</div>
                <div class="text-slate-300">zona: "${zona ? zona.nombre : reino.nombre}" | oscura: ${zona ? zona.esOscura : false} | exp: ${reino.porcentajeExploracion}%</div>
            </div>
        `;
    }
};

function mostrarErrorArranque(mensaje) {
    console.error('[God of War WebGL]', mensaje);
    const badge = document.getElementById('badge-webgl');
    if (badge) {
        badge.textContent = '❌ Error WebGL';
        badge.className = 'px-2.5 py-1 rounded-lg text-[11px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40';
    }
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
        overlay.classList.remove('hidden');
        overlay.textContent = mensaje;
    }
    if (typeof UI !== 'undefined' && UI.log) {
        UI.log(mensaje, 'err');
    }
}

function iniciarJuegoWebGL() {
    if (window.juegoGOW) return;
    try {
        if (!window.Phaser) {
            throw new Error('Phaser 3 no se cargó desde el CDN. Verifica tu conexión a internet.');
        }
        const contenedor = document.getElementById('phaser-container');
        if (!contenedor) {
            throw new Error('No se encontró el contenedor #phaser-container en el DOM.');
        }

        const JuegoScene = crearClaseJuegoScene();
        window.JuegoScene = JuegoScene;

        const config = {
            type: Phaser.WEBGL,
            parent: 'phaser-container',
            width: COLS * TILE_SIZE,
            height: FILAS * TILE_SIZE,
            backgroundColor: '#050b0e',
            physics: {
                default: 'arcade',
                arcade: {
                    gravity: { y: 0 },
                    debug: false
                }
            },
            scene: [JuegoScene]
        };

        window.juegoGOW = new Phaser.Game(config);
    } catch (err) {
        mostrarErrorArranque(`No se pudo inicializar Phaser.WEBGL: ${err.message || err}`);
    }
}

function asegurarPhaserYCargar() {
    if (window.Phaser) {
        iniciarJuegoWebGL();
        return;
    }
    const cdnsRespaldo = [
        'https://cdnjs.cloudflare.com/ajax/libs/phaser/3.80.1/phaser.min.js',
        'https://cdn.jsdelivr.net/npm/phaser@3.80.1/dist/phaser.min.js',
        'https://unpkg.com/phaser@3.80.1/dist/phaser.min.js'
    ];
    let indice = 0;

    const intentarCargar = () => {
        if (window.Phaser) {
            iniciarJuegoWebGL();
            return;
        }
        if (indice >= cdnsRespaldo.length) {
            mostrarErrorArranque('Error de red: no fue posible descargar Phaser 3 desde los CDN HTTPS.');
            return;
        }
        const url = cdnsRespaldo[indice++];
        const script = document.createElement('script');
        script.src = url;
        script.onload = () => iniciarJuegoWebGL();
        script.onerror = () => intentarCargar();
        document.head.appendChild(script);
    };

    intentarCargar();
}

function inicializarInterfazYJuego() {
    if (window._gowInicializado) return;
    window._gowInicializado = true;

    const vincularClick = (id, handler) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', handler);
    };

    const phaserCont = document.getElementById('phaser-container');
    if (phaserCont) {
        phaserCont.addEventListener('contextmenu', (e) => e.preventDefault());
    }

    document.querySelectorAll('.btn-reino').forEach((btn) => {
        btn.addEventListener('click', () => {
            const idR = Number(btn.dataset.reino);
            const esc = window.escenaActiva;
            if (!esc || !esc.reinos[idR] || esc.enTransicionJefe) return;
            if (!esc.reinos[idR].estaDesbloqueado) {
                UI.log(`🔒 ${esc.reinos[idR].nombre} está bloqueado. Consigue la Llave del Bifröst del reino anterior.`, 'warn');
                return;
            }
            if (esc.enSalaJefe || esc.enSalaSubJefe) {
                UI.log('⚔️ No puedes viajar entre reinos dentro de una cámara de jefe. Usa la puerta de salida.', 'warn');
                return;
            }
            if (idR === esc.idReinoActual) return;
            UI.pulsarCasoUso('uc-reinos');
            esc.cargarEscenarioReino(idR, false);
        });
    });

    vincularClick('btn-cerrar-herrero', () => {
        if (window.escenaActiva) window.escenaActiva.cerrarModalHerrero();
    });
    vincularClick('btn-herrero-tab-mision', () => {
        if (window.escenaActiva) window.escenaActiva.refrescarContenidoModalHerrero();
    });
    vincularClick('btn-herrero-forjar', () => {
        if (window.escenaActiva) window.escenaActiva.forjarArmaEnHerrero();
    });
    vincularClick('btn-herrero-curar', () => {
        if (window.escenaActiva) window.escenaActiva.restaurarVidaEnHerrero();
    });
    vincularClick('btn-guardar-nube', () => {
        if (window.escenaActiva) window.escenaActiva.ejecutarGuardarNube();
    });
    vincularClick('btn-reiniciar-juego', () => {
        const modalFin = document.getElementById('modal-fin');
        if (modalFin) modalFin.classList.add('hidden');
        const esc = window.escenaActiva;
        if (!esc) return;
        if (esc.ultimaFinFueVictoria) {
            esc.scene.restart();
        } else {
            esc.restaurarCheckpointReino(esc.idReinoActual);
        }
    });

    asegurarPhaserYCargar();
}

window.addEventListener('error', (ev) => {
    if (ev && ev.message && typeof UI !== 'undefined' && UI.log) {
        UI.log(`Error en tiempo de ejecución: ${ev.message}`, 'err');
    }
});

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarInterfazYJuego);
} else {
    inicializarInterfazYJuego();
}
