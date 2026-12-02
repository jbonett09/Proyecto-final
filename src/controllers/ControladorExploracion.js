/**
 * Caso de Uso 1: Explorar Reinos y Zonas Oscuras
 * Controla movimiento de Kratos, estela de Atreus, iluminación dinámica en zonas oscuras,
 * línea de visión, interacción con cofres/altares/llaves y guardado en nube.
 */
class ControladorExploracion {
    constructor(escena, gestorEventos, fabrica) {
        this.escena = escena;
        this.gestorEventos = gestorEventos;
        this.fabrica = fabrica;
    }

    configurarNeblinaHelheim() {
        const escena = this.escena;
        escena.rtMemoria = null;
        escena.rtPenumbra = escena.add.renderTexture(0, 0, COLS * TILE_SIZE, FILAS * TILE_SIZE).setOrigin(0, 0).setDepth(39);
    }

    configurarCalorMuspelheim() {
        const escena = this.escena;
        escena.rtMemoria = null;
        escena.rtPenumbra = escena.add.renderTexture(0, 0, COLS * TILE_SIZE, FILAS * TILE_SIZE).setOrigin(0, 0).setDepth(39);
    }

    configurarLuzAlfheim() {
        const escena = this.escena;
        escena.rtMemoria = null;
        escena.rtPenumbra = escena.add.renderTexture(0, 0, COLS * TILE_SIZE, FILAS * TILE_SIZE).setOrigin(0, 0).setDepth(39);
    }

    configurarSistemaOscuridad(enSalaJefe) {
        const escena = this.escena;
        const ancho = COLS * TILE_SIZE;
        const alto = FILAS * TILE_SIZE;

        escena.rtMemoria = escena.add.renderTexture(0, 0, ancho, alto).setOrigin(0, 0).setDepth(40);
        escena.rtMemoria.fill(0x02040a, 0.97);

        escena.rtPenumbra = escena.add.renderTexture(0, 0, ancho, alto).setOrigin(0, 0).setDepth(39);

        if (!enSalaJefe) {
            const setMem = escena.celdasExploradas[escena.idReinoActual];
            setMem.forEach((clave) => {
                const [c, f] = clave.split(',').map(Number);
                escena.rtMemoria.erase('tex_brocha_memoria', c * TILE_SIZE + 16 - 95, f * TILE_SIZE + 16 - 95);
            });
        }
    }

    actualizarIluminacionKratos() {
        const escena = this.escena;
        if (!escena.rtPenumbra || !escena.spriteKratos) return;
        const kx = escena.spriteKratos.x;
        const ky = escena.spriteKratos.y;

        if (escena.rtMemoria) {
            escena.rtMemoria.erase('tex_brocha_memoria', kx - 95, ky - 95);
        }

        const esEclipseNegro = Boolean(escena.enFase2SubJefeAlf);
        const esNeblinaHelheim = (escena.idReinoActual === 4 && !escena.enSalaJefe && !escena.enSalaSubJefe);
        const esCalorMuspelheim = (escena.idReinoActual === 2 && !escena.enSalaJefe && !escena.enSalaSubJefe);
        const esLuzAlfheim = (escena.idReinoActual === 3 && !escena.enSalaJefe && !escena.enSalaSubJefe);
        escena.rtPenumbra.clear();
        escena.rtPenumbra.fill(
            esEclipseNegro ? 0x030008 : (esNeblinaHelheim ? 0x0a1c26 : (esCalorMuspelheim ? 0x1c0603 : (esLuzAlfheim ? 0x100b22 : 0x02050d))),
            esEclipseNegro ? 0.90 : (esNeblinaHelheim ? 0.50 : (esCalorMuspelheim ? 0.46 : (esLuzAlfheim ? 0.38 : (escena.enSalaJefe ? 0.35 : 0.62))))
        );
        escena.rtPenumbra.erase('tex_halo_kratos', kx - 110, ky - 110);

        if (!escena.enSalaJefe && !escena.enSalaSubJefe) {
            const col = Math.floor(kx / TILE_SIZE);
            const fila = Math.floor(ky / TILE_SIZE);
            const setMem = escena.celdasExploradas[escena.idReinoActual];
            const prevSize = setMem.size;
            for (let df = -2; df <= 2; df++) {
                for (let dc = -2; dc <= 2; dc++) {
                    const nf = fila + df;
                    const nc = col + dc;
                    if (nf >= 0 && nf < FILAS && nc >= 0 && nc < COLS) {
                        setMem.add(`${nc},${nf}`);
                    }
                }
            }
            if (setMem.size > prevSize) {
                const pct = (setMem.size / (COLS * FILAS)) * 100;
                escena.reinos[escena.idReinoActual].actualizarProgreso(pct);
            }
        }
    }

    obtenerMapaActivoActual() {
        const escena = this.escena;
        if (escena.zonaActual && escena.zonaActual.mapaGrid) {
            return escena.zonaActual.mapaGrid;
        }
        if (escena.enSalaJefe || escena.enSalaSubJefe) return MAPA_SALA_JEFE;
        const cfgActual = escena.obtenerConfigReino(escena.idReinoActual);
        if (!cfgActual) return null;
        if (escena.idReinoActual === 1 && !escena.enCuevaMidgard) return cfgActual.mapaExterior;
        return cfgActual.mapa;
    }

    tieneLineaVision(x1, y1, x2, y2, mapa = null) {
        const escena = this.escena;
        if (!mapa && escena.zonaActual && escena.zonaActual.mapaGrid) {
            return escena.zonaActual.tieneLineaVision(x1, y1, x2, y2, TILE_SIZE);
        }
        const grid = mapa || this.obtenerMapaActivoActual();
        if (!grid) return true;
        const dist = Phaser.Math.Distance.Between(x1, y1, x2, y2);
        const pasos = Math.max(1, Math.ceil(dist / 12));
        for (let i = 1; i < pasos; i++) {
            const t = i / pasos;
            const px = x1 + (x2 - x1) * t;
            const py = y1 + (y2 - y1) * t;
            const col = Math.floor(px / TILE_SIZE);
            const fila = Math.floor(py / TILE_SIZE);
            if (fila < 0 || fila >= FILAS || col < 0 || col >= COLS || grid[fila][col] === 1) {
                return false;
            }
        }
        return true;
    }

    actualizarMovimientoKratos(dt, puedeMoverKratos) {
        const escena = this.escena;
        const factorHielo = escena.tiempoRalentizado > 0 ? 0.58 : 1.0;
        const factorEscudo = escena.escudoActivo ? 0.56 : 1.0;
        const velActual = escena.kratos.velocidad * (escena.furiaActiva ? 1.32 : 1.0) * factorHielo * factorEscudo;

        if (!puedeMoverKratos) {
            if (escena.enArenaLateral) escena.spriteKratos.setVelocityX(0);
            else escena.spriteKratos.setVelocity(0, 0);
            return;
        }

        if (escena.enArenaLateral) {
            let vx = 0;
            if (escena.teclas.a.isDown || escena.teclas.left.isDown) vx -= 1;
            if (escena.teclas.d.isDown || escena.teclas.right.isDown) vx += 1;
            escena.spriteKratos.setVelocityX(vx * velActual);
            if (vx < 0) escena.spriteKratos.setFlipX(true);
            if (vx > 0) escena.spriteKratos.setFlipX(false);

            const enSuelo = escena.spriteKratos.body.blocked.down || escena.spriteKratos.body.touching.down;
            if ((escena.teclas.w.isDown || escena.teclas.up.isDown) && enSuelo) {
                escena.spriteKratos.setVelocityY(-440);
                const polvo = escena.add.circle(escena.spriteKratos.x, 430, 8, 0xf97316, 0.35).setDepth(19);
                escena.tweens.add({ targets: polvo, alpha: 0, scale: 1.8, duration: 200, onComplete: () => polvo.destroy() });
            }
        } else {
            let vx = 0;
            let vy = 0;
            if (escena.teclas.a.isDown || escena.teclas.left.isDown) vx -= 1;
            if (escena.teclas.d.isDown || escena.teclas.right.isDown) vx += 1;
            if (escena.teclas.w.isDown || escena.teclas.up.isDown) vy -= 1;
            if (escena.teclas.s.isDown || escena.teclas.down.isDown) vy += 1;

            if (vx !== 0 || vy !== 0) {
                const vec = new Phaser.Math.Vector2(vx, vy).normalize().scale(velActual);
                escena.spriteKratos.setVelocity(vec.x, vec.y);
                if (vx < 0) escena.spriteKratos.setFlipX(true);
                if (vx > 0) escena.spriteKratos.setFlipX(false);

                if (escena.atreus) {
                    escena.atreus.registrarPaso(escena.spriteKratos.x, escena.spriteKratos.y);
                }
            } else {
                escena.spriteKratos.setVelocity(0, 0);
            }
        }
    }

    registrarInteractivo(sprite, tipo, data, colorDestello = 0xffffff, conDestelloOscuridad = true, modelo = null) {
        const escena = this.escena;
        let destello = null;
        if (conDestelloOscuridad) {
            destello = escena.add.image(sprite.x, sprite.y, 'tex_destello_guia')
                .setTint(colorDestello)
                .setAlpha(0.32)
                .setScale(0.75)
                .setDepth(42)
                .setBlendMode(Phaser.BlendModes.ADD);

            escena.tweens.add({
                targets: destello,
                alpha: { from: 0.16, to: 0.42 },
                scale: { from: 0.68, to: 0.84 },
                duration: 1400,
                yoyo: true,
                repeat: -1
            });
        }

        escena.objetosInteractivos.push({ sprite, tipo, data, destello, modelo });
    }

    eliminarInteractivo(item) {
        if (item.sprite) item.sprite.destroy();
        if (item.destello) item.destello.destroy();
        this.escena.objetosInteractivos = this.escena.objetosInteractivos.filter((o) => o !== item);
    }

    obtenerInteractivoCercano() {
        const escena = this.escena;
        if (!escena.spriteKratos) return null;
        let mejor = null;
        let menorDist = 48;
        for (const item of escena.objetosInteractivos) {
            const d = Phaser.Math.Distance.Between(
                escena.spriteKratos.x,
                escena.spriteKratos.y,
                item.sprite.x,
                item.sprite.y
            );
            if (d < menorDist) {
                menorDist = d;
                mejor = item;
            }
        }
        return mejor;
    }

    abrirCofre(item) {
        const escena = this.escena;
        const cDef = item.data;
        const cofreModelo = item.modelo instanceof Cofre
            ? item.modelo
            : this.fabrica.crearCofre(cDef, false);

        const resultado = cofreModelo.interactuar(escena.kratos);
        if (!resultado) return;

        escena.cofresAbiertos.add(cDef.id);
        item.sprite.setTexture('tex_cofre_abierto');
        if (item.destello) item.destello.destroy();
        escena.objetosInteractivos = escena.objetosInteractivos.filter((o) => o !== item);

        SFX.abrirCofre();
        UI.pulsarCasoUso('uc-exploracion');
        if (resultado.tipo === 'material') {
            escena.mostrarTextoFlotante(item.sprite.x, item.sprite.y - 16, `+${resultado.materiales} ⚒️ Material · +${resultado.exp} EXP`, '#facc15');
            UI.log('Cofre de Forja abierto: +1 Material de Forja y +25 EXP.', 'ok');
        } else if (resultado.tipo === 'vida') {
            escena.mostrarTextoFlotante(item.sprite.x, item.sprite.y - 16, `+${resultado.cura} ❤️ Salud`, '#34d399');
            UI.log(`Piedra de Salud recogida: +${resultado.cura} puntos de vida.`, 'ok');
        } else {
            escena.mostrarTextoFlotante(item.sprite.x, item.sprite.y - 16, `+${resultado.furia} 🔥 Furia`, '#f87171');
            UI.log('Piedra de Furia recogida: +55 de Furia Espartana.', 'ok');
        }

        if (this.gestorEventos) {
            this.gestorEventos.publicar(EVENTOS_JUEGO.OBJETO_RECOGIDO, {
                tipo: 'cofre',
                subtipo: resultado.tipo,
                cofre: cofreModelo
            });
        }
        UI.actualizarPaneles(escena);
    }

    reclamarArmasOriginales(item) {
        const escena = this.escena;
        if (escena.kratos.armas.length > 1) {
            UI.log('Ya reclamaste tus armas legendarias de Esparta. Usa [Q] para alternarlas.', 'info');
            return;
        }
        escena.kratos.agregarArma(this.fabrica.crearArma(2, 'Espadas del Caos', 30, 1, 'Fuego'));
        escena.kratos.agregarArma(this.fabrica.crearArma(3, 'Espada del Olimpo', 36, 1, 'Divino'));
        escena.kratos.equiparArma(1);
        SFX.forjarArma();
        this.eliminarInteractivo(item);

        UI.pulsarCasoUso('uc-exploracion');
        UI.log('⚔️ ¡Reclamaste las Espadas del Caos y la Espada del Olimpo originales!', 'ok');

        if (this.gestorEventos) {
            this.gestorEventos.publicar(EVENTOS_JUEGO.OBJETO_RECOGIDO, { tipo: 'pickup_weapon' });
            this.gestorEventos.publicar(EVENTOS_JUEGO.ARMA_EQUIPADA, { arma: escena.kratos.armaActiva });
        }
        UI.actualizarPaneles(escena);
    }

    ejecutarInteraccionContexto() {
        const escena = this.escena;
        const cercano = this.obtenerInteractivoCercano();
        if (!cercano) return;

        if (cercano.tipo === 'herrero') {
            escena.ctrlForja.abrirModalHerrero(cercano.modelo || cercano.data);
        } else if (cercano.tipo === 'cofre') {
            this.abrirCofre(cercano);
        } else if (cercano.tipo === 'altar_espadas') {
            this.reclamarArmasOriginales(cercano);
        } else if (cercano.tipo === 'llave_camara') {
            escena.kratos.llavesCamara.add(cercano.data.idReino);
            SFX.abrirCofre();
            this.eliminarInteractivo(cercano);
            UI.pulsarCasoUso('uc-reinos');
            UI.log(
                escena.idReinoActual === 2
                    ? '💎 ¡Recogiste el Cristal de Muspelheim! Busca la Puerta Roja del Jefe.'
                    : '🗝️ ¡Recogiste la Llave de Cámara! Busca la Puerta Roja del Jefe.',
                'ok'
            );
            if (this.gestorEventos) {
                this.gestorEventos.publicar(EVENTOS_JUEGO.OBJETO_RECOGIDO, { tipo: 'llave_camara', idReino: cercano.data.idReino });
            }
            UI.actualizarPaneles(escena);
        } else if (cercano.tipo === 'llave_bifrost') {
            escena.kratos.llavesBifrost.add(cercano.data.idReino);
            SFX.abrirCofre();
            this.eliminarInteractivo(cercano);
            UI.pulsarCasoUso('uc-reinos');
            UI.log('🔑 ¡Recogiste la Llave del Bifröst! Sal de la cámara y cruza el Portal.', 'ok');
            if (this.gestorEventos) {
                this.gestorEventos.publicar(EVENTOS_JUEGO.OBJETO_RECOGIDO, { tipo: 'llave_bifrost', idReino: cercano.data.idReino });
            }
            UI.actualizarPaneles(escena);
        } else {
            escena.ctrlReinos.procesarAccesoPuertaPortal(cercano);
        }
    }

    actualizarPromptInteraccion() {
        const escena = this.escena;
        const cercano = this.obtenerInteractivoCercano();
        const promptEl = document.getElementById('prompt-interaccion');
        if (!promptEl) return;

        if (cercano) {
            const etiquetas = {
                herrero: `Presiona [E] para hablar con ${cercano.data.nombre}`,
                entrar_cueva: 'Presiona [E] para entrar a la Cueva Helada de Midgard',
                salir_cueva: 'Presiona [E] para salir al Bosque de Día de Midgard',
                entrar_subjefe: escena.idReinoActual === 2
                    ? 'Presiona [E] para enfrentar al Gigante de Fuego (Sub-Boss)'
                    : escena.idReinoActual === 3
                        ? 'Presiona [E] para entrar al Santuario del Eclipse (Sub-Boss Dual)'
                        : 'Presiona [E] para entrar a la Cueva de Hielo (Sub-Boss)',
                salir_subjefe: escena.idReinoActual === 2
                    ? 'Presiona [E] para volver al Páramo de Muspelheim'
                    : escena.idReinoActual === 3
                        ? 'Presiona [E] para volver al Bosque de Alfheim'
                        : 'Presiona [E] para volver al Páramo de Helheim',
                cofre: 'Presiona [E] para abrir Cofre',
                altar_espadas: 'Presiona [E] para reclamar Armas Originales de Esparta',
                llave_camara: escena.idReinoActual === 2
                    ? 'Presiona [E] para recoger Cristal de Muspelheim'
                    : 'Presiona [E] para recoger Llave de Cámara',
                llave_bifrost: 'Presiona [E] para recoger Llave del Bifröst',
                portal_retorno_valquiria: 'Presiona [E] para volver a la Cámara del Jefe (Llave del Bifröst)',
                puerta_jefe: 'Presiona [E] para abrir Cámara del Jefe Final',
                puerta_salida: 'Presiona [E] para volver al Laberinto',
                portal_bifrost: 'Presiona [E] para cruzar el Portal Bifröst'
            };
            promptEl.textContent = etiquetas[cercano.tipo] || 'Presiona [E] para interactuar';
            promptEl.classList.remove('hidden');
        } else {
            promptEl.classList.add('hidden');
        }
    }

    ejecutarGuardarNube() {
        const escena = this.escena;
        try {
            const payload = {
                reinoActual: escena.idReinoActual,
                kratos: {
                    vidaMax: escena.kratos.vidaMax,
                    vidaActual: escena.kratos.vidaActual,
                    furiaActual: escena.kratos.furiaActual,
                    nivel: escena.kratos.nivel,
                    experiencia: escena.kratos.experiencia,
                    armaduraTotal: escena.kratos.armaduraTotal,
                    materialesForja: escena.kratos.materialesForja,
                    llavesCamara: [...escena.kratos.llavesCamara],
                    llavesBifrost: [...escena.kratos.llavesBifrost],
                    armas: escena.kratos.armas.map((a) => ({
                        idArma: a.idArma,
                        nombre: a.nombre,
                        danoBase: a.danoBase,
                        nivelMejora: a.nivelMejora,
                        elemento: a.elemento
                    }))
                },
                reinosDesbloqueados: Object.values(escena.reinos)
                    .filter((r) => r.estaDesbloqueado)
                    .map((r) => r.idReino)
            };
            localStorage.setItem('gow_webgl_save_v1', JSON.stringify(payload));
            UI.pulsarCasoUso('uc-exploracion');
            UI.log('☁️ Partida guardada correctamente en almacenamiento local/nube.', 'ok');
        } catch (e) {}
    }
}
