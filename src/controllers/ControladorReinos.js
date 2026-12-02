/**
 * Caso de Uso 5: Desbloquear Cámaras y Viajar entre Reinos
 * Gestiona carga de escenarios, instancias de Reino/ZonaJuego, puertas/portales (PuertaPortal),
 * drops de llaves de cámara/Bifröst y checkpoints de reino.
 */
class ControladorReinos {
    constructor(escena, gestorEventos, fabrica) {
        this.escena = escena;
        this.gestorEventos = gestorEventos;
        this.fabrica = fabrica;
    }

    obtenerConfigReino(idReino) {
        return DATOS_REINOS.find((r) => r.idReino === idReino);
    }

    obtenerZonaActiva() {
        const escena = this.escena;
        const reino = escena.reinos[escena.idReinoActual];
        if (!reino || !reino.zonas || reino.zonas.length === 0) return null;
        if (escena.enSalaJefe) {
            return reino.zonas.find((z) => z.idZona.endsWith('_jefe')) || reino.zonas[0];
        }
        if (escena.enSalaSubJefe) {
            return reino.zonas.find((z) => z.idZona.endsWith('_subjefe')) || reino.zonas[0];
        }
        if (escena.idReinoActual === 1 && !escena.enCuevaMidgard) {
            return reino.zonas.find((z) => z.idZona.endsWith('_exterior')) || reino.zonas[0];
        }
        return reino.zonas.find((z) => z.idZona.endsWith('_laberinto')) || reino.zonas[0];
    }

    guardarCheckpointReino(idReino) {
        const escena = this.escena;
        if (!escena.kratos) return;
        escena.checkpointsPorReino[idReino] = {
            vidaMax: escena.kratos.vidaMax,
            furiaMax: escena.kratos.furiaMax,
            furiaActual: escena.kratos.furiaActual,
            nivel: escena.kratos.nivel,
            experiencia: escena.kratos.experiencia,
            armaduraTotal: escena.kratos.armaduraTotal,
            materialesForja: escena.kratos.materialesForja,
            indiceArmaActual: escena.kratos.indiceArmaActual,
            armas: escena.kratos.armas.map((a) => ({
                idArma: a.idArma,
                nombre: a.nombre,
                danoBase: a.danoBase,
                nivelMejora: a.nivelMejora,
                elemento: a.elemento
            })),
            llavesCamara: [...escena.kratos.llavesCamara],
            llavesBifrost: [...escena.kratos.llavesBifrost]
        };
    }

    restaurarCheckpointReino(idReino) {
        const escena = this.escena;
        const cp = escena.checkpointsPorReino[idReino];
        if (!cp) {
            escena.scene.restart();
            return;
        }

        escena.kratos.vidaMax = cp.vidaMax;
        escena.kratos.vidaActual = cp.vidaMax;
        escena.kratos.furiaMax = cp.furiaMax;
        escena.kratos.furiaActual = cp.furiaActual;
        escena.kratos.nivel = cp.nivel;
        escena.kratos.experiencia = cp.experiencia;
        escena.kratos.armaduraTotal = cp.armaduraTotal;
        escena.kratos.materialesForja = cp.materialesForja;
        escena.kratos.armas = cp.armas.map((a) =>
            this.fabrica.crearArma(a.idArma, a.nombre, a.danoBase, a.nivelMejora, a.elemento)
        );
        escena.kratos.equiparArma(Math.min(cp.indiceArmaActual, Math.max(0, escena.kratos.armas.length - 1)));
        escena.kratos.llavesCamara = new Set(cp.llavesCamara);
        escena.kratos.llavesBifrost = new Set(cp.llavesBifrost);

        const cfg = this.obtenerConfigReino(idReino);
        if (cfg) {
            escena.misionesPorReino[idReino] = cfg.misionesDef.map(
                (m) => new Mision(m.idMision, m.titulo, m.descripcion, m.recompensaExp, false, m)
            );
            (cfg.cofresDef || []).forEach((c) => escena.cofresAbiertos.delete(c.id));
            (cfg.cofresExterior || []).forEach((c) => escena.cofresAbiertos.delete(c.id));
        }

        escena.subJefesDerrotados.delete(idReino);
        escena.jefesDerrotados.delete(idReino);
        if (escena.celdasExploradas[idReino]) escena.celdasExploradas[idReino].clear();
        if (escena.reinos[idReino]) escena.reinos[idReino].actualizarProgreso(0);

        escena.furiaActiva = false;
        escena.tiempoFuriaRestante = 0;
        escena.tiempoRalentizado = 0;
        escena.cooldownAtaque = 0;
        escena.cooldownFlechaAtreus = 0;
        escena.enFase2Valquiria = false;
        escena.enFase2SubJefeAlf = false;
        escena.enTransicionJefe = false;
        escena.escudoActivo = false;
        escena.tiempoEscudoSostenido = 0;
        escena.posturaEscudo = 100;
        escena.cooldownPosturaRota = 0;
        escena.stunKratos = 0;
        escena.tiempoCombateActivo = 0;
        escena.escudoVisual = null;
        if (escena.atreus) escena.atreus.limpiarRuta();

        UI.log(`🔄 Checkpoint restaurado al inicio de ${escena.reinos[idReino].nombre}. Progreso del reino reiniciado.`, 'warn');
        this.cargarEscenarioReino(idReino, false);
    }

    generarDropLlaveCamara(col, fila, conDestello = true, posExacta = null) {
        const escena = this.escena;
        if (escena.objetosInteractivos.some((o) => o.tipo === 'llave_camara')) return;
        const lx = posExacta ? posExacta.x : (col * TILE_SIZE + TILE_SIZE / 2);
        const ly = posExacta ? posExacta.y : (fila * TILE_SIZE + TILE_SIZE / 2);
        const texKey = escena.idReinoActual === 2 ? 'tex_cristal_muspel' : 'tex_llave_camara';
        const colorHalo = escena.idReinoActual === 2 ? 0xf97316 : 0xf43f5e;
        const sp = escena.add.sprite(lx, ly, texKey).setDepth(16);
        escena.tweens.add({ targets: sp, y: ly - 5, duration: 900, yoyo: true, repeat: -1 });
        escena.ctrlExploracion.registrarInteractivo(sp, 'llave_camara', { idReino: escena.idReinoActual }, colorHalo, conDestello);
        UI.log(
            escena.idReinoActual === 2
                ? '💎 ¡El Cristal de Muspelheim ha caído sobre el risco!'
                : `🗝️ ¡La Llave de Cámara de ${escena.reinos[escena.idReinoActual].nombre} ha aparecido!`,
            'warn'
        );
    }

    generarDropLlaveBifrost(col, fila) {
        const escena = this.escena;
        const lx = col * TILE_SIZE + TILE_SIZE / 2;
        const ly = fila * TILE_SIZE + TILE_SIZE / 2;
        const sp = escena.add.sprite(lx, ly, 'tex_llave_bifrost').setDepth(16);
        escena.tweens.add({ targets: sp, y: ly - 6, duration: 900, yoyo: true, repeat: -1 });
        escena.ctrlExploracion.registrarInteractivo(sp, 'llave_bifrost', { idReino: escena.idReinoActual }, 0x38bdf8, !escena.enSalaJefe);
        UI.log('🔑 ¡El Jefe soltó la Llave del Bifröst! Recógela y busca el portal.', 'ok');
    }

    generarPortalRetornoValquiria() {
        const escena = this.escena;
        if (escena.objetosInteractivos.some((o) => o.tipo === 'portal_retorno_valquiria')) return;
        const px = 11 * TILE_SIZE;
        const py = 7 * TILE_SIZE + TILE_SIZE / 2;
        const sp = escena.add.sprite(px, py, 'tex_portal_retorno').setDepth(15);
        escena.tweens.add({ targets: sp, angle: 360, duration: 5200, repeat: -1 });
        const halo = escena.add.circle(px, py, 36, 0x38bdf8, 0.24).setDepth(14).setBlendMode(Phaser.BlendModes.ADD);
        escena.tweens.add({ targets: halo, scale: 1.25, alpha: 0.42, duration: 900, yoyo: true, repeat: -1 });
        const modeloPortal = this.fabrica.crearPuertaPortal('portal_valquiria_f2', 11, 7, 'portal_retorno_valquiria', 'camara_jefe_muspelheim', false);
        escena.ctrlExploracion.registrarInteractivo(sp, 'portal_retorno_valquiria', { idReino: 2 }, 0x38bdf8, false, modeloPortal);
        UI.log('🌀 ¡Portal de Retorno abierto! Úsalo [E] para volver a la Cámara del Jefe y recoger la Llave del Bifröst.', 'ok');
    }

    procesarAccesoPuertaPortal(item) {
        const escena = this.escena;
        const contexto = {
            idReinoActual: escena.idReinoActual,
            subJefeDesbloqueado: escena.ctrlMisiones.debeDesbloquearSubJefe(escena.idReinoActual)
        };
        const acceso = item.modelo instanceof PuertaPortal
            ? item.modelo.interactuar(escena.kratos, contexto)
            : { permitido: true, tipoAcceso: item.tipo };

        if (item.tipo === 'entrar_cueva') {
            SFX.abrirCofre();
            UI.pulsarCasoUso('uc-exploracion');
            UI.log('⛰️ Entrando a la Cueva Helada de Midgard... Enciende tu antorcha en la oscuridad.', 'info');
            this.cargarEscenarioReino(1, false, { col: 3, fila: 13 }, true);
        } else if (item.tipo === 'salir_cueva') {
            SFX.abrirCofre();
            UI.pulsarCasoUso('uc-exploracion');
            UI.log('🌲 Saliendo al Bosque Rúnico de Midgard (luz del día).', 'info');
            this.cargarEscenarioReino(1, false, { col: 18, fila: 2 }, false);
        } else if (item.tipo === 'entrar_subjefe') {
            if (!acceso.permitido) {
                SFX.alertaFallo();
                UI.log(
                    escena.idReinoActual === 2
                        ? '🔒 Paso sellado: Completa las misiones anteriores de Muspelheim para enfrentar al Gigante de Fuego.'
                        : escena.idReinoActual === 3
                            ? '🔒 Santuario del Eclipse sellado: Completa las misiones anteriores de Alfheim para entrar.'
                            : '🔒 Cueva de Hielo sellada: Completa las misiones anteriores de Helheim para entrar.',
                    'err'
                );
                return;
            }
            SFX.abrirCofre();
            UI.pulsarCasoUso('uc-reinos');
            UI.log(
                escena.idReinoActual === 2
                    ? '🌋 Entrando al Acantilado del Gigante de Fuego (Vista Lateral: [A/D] moverse, [W] saltar)...'
                    : escena.idReinoActual === 3
                        ? '🧚 Entrando al Santuario del Eclipse... ¡Áurea (Luz) y Umbrael (Oscuridad) atacarán juntos!'
                        : '❄️ Entrando a la Cueva de Hielo del Brujo Glacial...',
                'warn'
            );
            this.cargarEscenarioReino(escena.idReinoActual, false, null, false, true);
        } else if (item.tipo === 'salir_subjefe') {
            const cfg = this.obtenerConfigReino(escena.idReinoActual);
            UI.pulsarCasoUso('uc-reinos');
            this.cargarEscenarioReino(
                escena.idReinoActual,
                false,
                { col: cfg.entradaSubJefe.col - 1, fila: cfg.entradaSubJefe.fila },
                false,
                false
            );
        } else if (item.tipo === 'puerta_jefe') {
            if (!acceso.permitido) {
                SFX.alertaFallo();
                UI.log(
                    escena.idReinoActual === 4
                        ? '🔒 Puerta sellada: Derrota al Brujo Glacial en la Cueva de Hielo para conseguir la Llave de Cámara.'
                        : escena.idReinoActual === 3
                            ? '🔒 Puerta sellada: Derrota a Áurea y Umbrael en el Santuario del Eclipse para conseguir la Llave de Cámara.'
                            : escena.idReinoActual === 2
                                ? '🔒 Puerta sellada: Derrota al Gigante de Fuego en el Acantilado para conseguir el Cristal de Muspelheim.'
                                : '🔒 Puerta sellada: Completa las misiones del reino para obtener la Llave de Cámara.',
                    'err'
                );
                return;
            }
            SFX.abrirCofre();
            UI.pulsarCasoUso('uc-reinos');
            UI.log(`⚔️ Entrando a la Cámara Aislada del Jefe de ${escena.reinos[escena.idReinoActual].nombre}...`, 'warn');
            this.cargarEscenarioReino(escena.idReinoActual, true);
        } else if (item.tipo === 'puerta_salida') {
            const cfg = this.obtenerConfigReino(escena.idReinoActual);
            UI.pulsarCasoUso('uc-reinos');
            this.cargarEscenarioReino(
                escena.idReinoActual,
                false,
                { col: cfg.puertaJefe.col, fila: cfg.puertaJefe.fila + 1 },
                escena.idReinoActual === 1
            );
        } else if (item.tipo === 'portal_retorno_valquiria') {
            SFX.abrirCofre();
            UI.pulsarCasoUso('uc-reinos');
            UI.log('🌀 Regresando a la Cámara del Jefe de Muspelheim... ¡Recoge la Llave del Bifröst!', 'ok');
            this.cargarEscenarioReino(2, true, { col: 11, fila: 9 }, false, false, false);
        } else if (item.tipo === 'portal_bifrost') {
            if (!acceso.permitido) {
                SFX.alertaFallo();
                UI.log('🔒 El Portal Bifröst exige la Llave del Jefe Final de este reino.', 'err');
                return;
            }
            const siguienteId = escena.idReinoActual + 1;
            UI.pulsarCasoUso('uc-reinos');
            if (siguienteId <= 4) {
                escena.reinos[siguienteId].desbloquearAcceso();
                this.guardarCheckpointReino(siguienteId);
                SFX.abrirCofre();
                UI.log(`🌈 ¡Viajando por el Bifröst hacia ${escena.reinos[siguienteId].nombre}!`, 'ok');
                if (this.gestorEventos) {
                    this.gestorEventos.publicar(EVENTOS_JUEGO.REINO_DESBLOQUEADO, {
                        idReino: siguienteId,
                        reino: escena.reinos[siguienteId]
                    });
                }
                this.cargarEscenarioReino(siguienteId, false);
            } else {
                escena.mostrarModalFin(true);
            }
        }
    }

    cargarEscenarioReino(idReino, enSalaJefe = false, spawnOverride = null, enCuevaMidgard = false, enSalaSubJefe = false, enFase2Valquiria = false, animarEntradaFase2 = false) {
        const escena = this.escena;
        if (!escena.checkpointsPorReino[idReino]) {
            this.guardarCheckpointReino(idReino);
        }
        escena.children.removeAll(true);
        escena._idTransicionValquiria = (escena._idTransicionValquiria || 0) + 1;
        escena._idTransicionSubJefeAlf = (escena._idTransicionSubJefeAlf || 0) + 1;
        if (!animarEntradaFase2) {
            escena.cameras.main.resetFX();
        }
        escena.idReinoActual = idReino;
        escena.enSalaJefe = Boolean(enSalaJefe);
        escena.enSalaSubJefe = ((idReino === 2 || idReino === 3 || idReino === 4) && !escena.enSalaJefe) ? Boolean(enSalaSubJefe) : false;
        escena.enFase2Valquiria = (idReino === 2 && escena.enSalaJefe) ? Boolean(enFase2Valquiria) : false;
        escena.enFase2SubJefeAlf = false;
        escena.capaEclipseNegro = null;
        escena.lucesFase1Alf = [];
        escena.enTransicionJefe = false;
        escena.escudoActivo = false;
        escena.tiempoEscudoSostenido = 0;
        escena.posturaEscudo = 100;
        escena.cooldownPosturaRota = 0;
        escena.stunKratos = 0;
        escena.tiempoCombateActivo = 0;
        escena.escudoVisual = null;
        escena.enArenaLateral = (idReino === 2 && escena.enSalaSubJefe);
        escena.enCuevaMidgard = (idReino === 1 && !escena.enSalaJefe) ? Boolean(enCuevaMidgard) : false;
        escena.enemigosLista = [];
        escena.objetosInteractivos = [];
        if (escena.atreus) escena.atreus.limpiarRuta();
        escena.proyectilesEnemigos = [];
        escena.zonasHechizo = [];
        escena.dagasCielo = [];
        escena.ataquesLuzCielo = [];
        escena.espinasSueloOscuro = [];
        escena.grietasLava = [];
        escena.cooldownNuevaGrieta = 3.2;
        escena.cooldownQuemaduraGrieta = 0;
        escena.gigante = null;
        escena.rocasGigante = [];
        escena.olasFuego = [];
        escena.tiempoRalentizado = 0;
        escena.herreroActivo = null;
        escena.zonaActual = this.obtenerZonaActiva();

        const cfg = this.obtenerConfigReino(idReino);
        const esMidgardExterior = (idReino === 1 && !escena.enCuevaMidgard && !escena.enSalaJefe);
        const esArenaJefeMidgard = (idReino === 1 && escena.enSalaJefe);
        const esArenaValquiriaLava = (idReino === 2 && escena.enFase2Valquiria);
        const esArenaJefeMuspel = (idReino === 2 && escena.enSalaJefe && !esArenaValquiriaLava);
        const esArenaGiganteMuspel = (idReino === 2 && escena.enSalaSubJefe);
        const esMuspelheimPramo = (idReino === 2 && !escena.enSalaSubJefe && !escena.enSalaJefe);
        const esArenaSubJefeAlf = (idReino === 3 && escena.enSalaSubJefe);
        const esArenaSubJefeHel = (idReino === 4 && escena.enSalaSubJefe);
        const esArenaJefeHel = (idReino === 4 && escena.enSalaJefe);
        const esHelheimPramo = (idReino === 4 && !escena.enSalaSubJefe && !escena.enSalaJefe);
        const esAlfheimPramo = (idReino === 3 && !escena.enSalaSubJefe && !escena.enSalaJefe);
        const esVisibilidadAmbiental = esHelheimPramo || esMuspelheimPramo || esAlfheimPramo;
        const esArenaJefeIluminada = Boolean(escena.enSalaJefe || escena.enSalaSubJefe);
        const paleta = esMidgardExterior ? cfg.coloresExterior : cfg.colores;
        const mapaActivo = (escena.enSalaJefe || escena.enSalaSubJefe)
            ? MAPA_SALA_JEFE
            : (esMidgardExterior ? cfg.mapaExterior : cfg.mapa);

        escena.cameras.main.setBackgroundColor(
            esArenaJefeMidgard ? '#0a161c'
                : esArenaValquiriaLava ? '#1a0402'
                    : esArenaJefeMuspel ? '#1a0704'
                        : esArenaGiganteMuspel ? '#160503'
                            : esMuspelheimPramo ? '#140503'
                                : esArenaSubJefeAlf ? '#0e0d24'
                                    : esAlfheimPramo ? '#0c1220'
                                        : esArenaSubJefeHel ? '#061822'
                                            : esArenaJefeHel ? '#040e14'
                                                : esHelheimPramo ? '#050d12'
                                                    : paleta.fondo
        );

        escena.grupoMuros = escena.physics.add.staticGroup();
        escena.grupoEnemigos = escena.physics.add.group();

        if (esArenaGiganteMuspel) {
            AmbientacionReinos.pintarArenaGiganteMuspel.call(escena);
            const pisoLateral = escena.add.zone(352, 472, 704, 80);
            escena.physics.add.existing(pisoLateral, true);
            escena.grupoMuros.add(pisoLateral);
            const muroIzq = escena.add.zone(8, 256, 16, 512);
            escena.physics.add.existing(muroIzq, true);
            escena.grupoMuros.add(muroIzq);
            const muroDer = escena.add.zone(696, 256, 16, 512);
            escena.physics.add.existing(muroDer, true);
            escena.grupoMuros.add(muroDer);
        } else {
            const gMapa = escena.add.graphics();
            for (let f = 0; f < FILAS; f++) {
                for (let c = 0; c < COLS; c++) {
                    const x = c * TILE_SIZE;
                    const y = f * TILE_SIZE;
                    if (mapaActivo[f][c] === 1) {
                        const esPilarInterno = (c === 6 || c === 15) && (f === 5 || f === 10);
                        gMapa.fillStyle(
                            esArenaJefeMidgard ? 0x243842
                                : esArenaValquiriaLava ? (esPilarInterno ? 0x3b150d : 0x7c1d0c)
                                    : esArenaJefeMuspel ? 0x3b150d
                                        : esMuspelheimPramo ? 0x3b130a
                                            : esArenaSubJefeAlf ? (c < 11 ? 0x1e3a5f : 0x3b1759)
                                                : esAlfheimPramo ? 0x281947
                                                    : esArenaSubJefeHel ? 0x0e3345
                                                        : esArenaJefeHel ? 0x0f252e
                                                            : esHelheimPramo ? 0x102731
                                                                : paleta.muroBase,
                            1
                        );
                        gMapa.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                        if (!esArenaValquiriaLava || esPilarInterno) {
                            gMapa.fillStyle(paleta.muroTecho, esMidgardExterior ? 0.34 : (esArenaJefeIluminada ? 0.28 : 0.22));
                            gMapa.fillRect(x + 2, y + 2, TILE_SIZE - 4, 6);
                        }
                        if (!esMidgardExterior && !esArenaJefeIluminada && !esVisibilidadAmbiental && (f + c) % 4 === 0) {
                            gMapa.fillStyle(paleta.muroRuna, 0.55);
                            gMapa.fillRect(x + 13, y + 13, 6, 6);
                        }
                        const muroZone = escena.add.zone(x + TILE_SIZE / 2, y + TILE_SIZE / 2, TILE_SIZE, TILE_SIZE);
                        escena.physics.add.existing(muroZone, true);
                        escena.grupoMuros.add(muroZone);
                    } else {
                        const esCuevaMidgardSuelo = (idReino === 1 && !esMidgardExterior);
                        const colorSuelo = esArenaJefeMidgard
                            ? 0x18262e
                            : esArenaValquiriaLava
                                ? 0x1b0705
                                : esArenaJefeMuspel
                                    ? 0x210c08
                                    : esMuspelheimPramo
                                        ? 0x190704
                                        : esArenaSubJefeAlf
                                            ? (c < 11 ? 0x11253a : 0x1c1230)
                                            : esAlfheimPramo
                                                ? 0x11182c
                                                : esArenaSubJefeHel
                                                    ? 0x0c2836
                                                    : esArenaJefeHel
                                                        ? 0x08161d
                                                        : esHelheimPramo
                                                            ? 0x08151b
                                                            : esCuevaMidgardSuelo
                                                                ? 0x111d24
                                                                : ((f + c) % 2 === 0 ? paleta.sueloA : paleta.sueloB);
                        gMapa.fillStyle(colorSuelo, 1);
                        gMapa.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                    }
                }
            }

            if (idReino === 1) {
                if (esMidgardExterior) {
                    AmbientacionReinos.pintarBosqueDiaMidgard.call(escena, gMapa, mapaActivo);
                } else if (esArenaJefeMidgard) {
                    AmbientacionReinos.pintarArenaJefeMidgard.call(escena, gMapa, mapaActivo);
                } else {
                    AmbientacionReinos.pintarCuevaMidgard.call(escena, gMapa, mapaActivo);
                }
            } else if (idReino === 2) {
                if (esArenaValquiriaLava) {
                    AmbientacionReinos.pintarArenaLavaFase2Valquiria.call(escena, gMapa, mapaActivo);
                } else if (esArenaJefeMuspel) {
                    AmbientacionReinos.pintarArenaJefeMuspel.call(escena, gMapa, mapaActivo);
                } else {
                    AmbientacionReinos.pintarMuspelheimPramo.call(escena, gMapa, mapaActivo);
                }
            } else if (idReino === 3) {
                if (esArenaSubJefeAlf) {
                    AmbientacionReinos.pintarArenaSubJefeAlfheim.call(escena, gMapa, mapaActivo);
                } else if (esAlfheimPramo) {
                    AmbientacionReinos.pintarAlfheimPramo.call(escena, gMapa, mapaActivo);
                }
            } else if (idReino === 4) {
                if (esArenaSubJefeHel) {
                    AmbientacionReinos.pintarArenaSubJefeHelheim.call(escena, gMapa, mapaActivo);
                } else if (esArenaJefeHel) {
                    AmbientacionReinos.pintarArenaJefeHelheim.call(escena, gMapa, mapaActivo);
                } else {
                    AmbientacionReinos.pintarHelheimPramo.call(escena, gMapa, mapaActivo);
                }
            }
        }

        const puntoSpawn = spawnOverride || ((escena.enSalaJefe || escena.enSalaSubJefe) ? { col: 11, fila: 12 } : cfg.kratosSpawn);
        const kx = esArenaGiganteMuspel ? 130 : (puntoSpawn.col * TILE_SIZE + TILE_SIZE / 2);
        const ky = esArenaGiganteMuspel ? 410 : (puntoSpawn.fila * TILE_SIZE + TILE_SIZE / 2);

        escena.spriteKratos = escena.physics.add.sprite(kx, ky, 'tex_kratos').setDepth(20);
        escena.spriteKratos.body.setSize(22, 22);
        escena.spriteKratos.body.setOffset(11, 16);
        escena.spriteKratos.body.setAllowGravity(esArenaGiganteMuspel);
        escena.spriteKratos.body.setGravityY(esArenaGiganteMuspel ? 980 : 0);
        escena.spriteKratos.body.setCollideWorldBounds(esArenaGiganteMuspel);
        escena.physics.add.collider(escena.spriteKratos, escena.grupoMuros);

        escena.spriteAtreus = escena.physics.add.sprite(esArenaGiganteMuspel ? 84 : (kx - 22), esArenaGiganteMuspel ? 412 : (ky + 8), 'tex_atreus').setDepth(19);
        escena.spriteAtreus.body.setSize(18, 18);
        escena.spriteAtreus.body.setAllowGravity(false);

        if (esMidgardExterior) {
            const nx = cfg.npc.col * TILE_SIZE + TILE_SIZE / 2;
            const ny = cfg.npc.fila * TILE_SIZE + TILE_SIZE / 2;
            const spNpc = escena.add.sprite(nx, ny, cfg.npc.tex).setDepth(12);
            const modeloHerrero = this.fabrica.crearHerrero(cfg.npc, idReino);
            escena.herreroActivo = modeloHerrero;
            escena.ctrlExploracion.registrarInteractivo(spNpc, 'herrero', cfg.npc, 0xfbbf24, false, modeloHerrero);

            const ecx = cfg.entradaCueva.col * TILE_SIZE + TILE_SIZE / 2;
            const ecy = cfg.entradaCueva.fila * TILE_SIZE + TILE_SIZE / 2;
            const spEntrada = escena.add.sprite(ecx, ecy, 'tex_entrada_cueva').setDepth(11);
            const modeloCueva = this.fabrica.crearPuertaPortal('entrar_cueva_midgard', cfg.entradaCueva.col, cfg.entradaCueva.fila, 'entrar_cueva', 'cueva_midgard', false);
            escena.ctrlExploracion.registrarInteractivo(spEntrada, 'entrar_cueva', cfg, 0x38bdf8, false, modeloCueva);

            cfg.cofresExterior.forEach((cDef) => {
                const cx = cDef.col * TILE_SIZE + TILE_SIZE / 2;
                const cy = cDef.fila * TILE_SIZE + TILE_SIZE / 2;
                const yaAbierto = escena.cofresAbiertos.has(cDef.id);
                const cofreModelo = this.fabrica.crearCofre(cDef, yaAbierto);
                const texCofre = yaAbierto
                    ? 'tex_cofre_abierto'
                    : cDef.tipo === 'material'
                        ? 'tex_cofre_mat'
                        : cDef.tipo === 'vida'
                            ? 'tex_cofre_vida'
                            : 'tex_cofre_furia';
                const spCofre = escena.add.sprite(cx, cy, texCofre).setDepth(10);
                if (!yaAbierto) {
                    escena.ctrlExploracion.registrarInteractivo(spCofre, 'cofre', cDef, 0xfacc15, false, cofreModelo);
                }
            });

            if (escena.ctrlMisiones.debeMostrarLlaveCamara(1) && !escena.kratos.llavesCamara.has(1)) {
                this.generarDropLlaveCamara(cfg.npc.col + 2, cfg.npc.fila, false);
            }

            cfg.respawnExterior.forEach((pt, idx) => {
                escena.ctrlCombate.crearEnemigoEnMapa(pt.col, pt.fila, cfg.enemigoNormal, false, idx);
            });
        } else if (!escena.enSalaJefe && !escena.enSalaSubJefe) {
            if (idReino === 1 && escena.enCuevaMidgard) {
                const scx = cfg.salidaCueva.col * TILE_SIZE + TILE_SIZE / 2;
                const scy = cfg.salidaCueva.fila * TILE_SIZE + TILE_SIZE / 2;
                const spSalidaBosque = escena.add.sprite(scx, scy, 'tex_salida_cueva').setDepth(11);
                const modeloSalida = this.fabrica.crearPuertaPortal('salir_cueva_midgard', cfg.salidaCueva.col, cfg.salidaCueva.fila, 'salir_cueva', 'bosque_midgard', false);
                escena.ctrlExploracion.registrarInteractivo(spSalidaBosque, 'salir_cueva', cfg, 0x4ade80, true, modeloSalida);
            } else {
                const nx = cfg.npc.col * TILE_SIZE + TILE_SIZE / 2;
                const ny = cfg.npc.fila * TILE_SIZE + TILE_SIZE / 2;
                const spNpc = escena.add.sprite(nx, ny, cfg.npc.tex).setDepth(12);
                const modeloHerrero = this.fabrica.crearHerrero(cfg.npc, idReino);
                escena.herreroActivo = modeloHerrero;
                escena.ctrlExploracion.registrarInteractivo(spNpc, 'herrero', cfg.npc, 0xfbbf24, !esVisibilidadAmbiental, modeloHerrero);
            }

            if (cfg.entradaSubJefe) {
                const esx = cfg.entradaSubJefe.col * TILE_SIZE + TILE_SIZE / 2;
                const esy = cfg.entradaSubJefe.fila * TILE_SIZE + TILE_SIZE / 2;
                const texEntradaSub = idReino === 2 ? 'tex_entrada_cueva_muspel' : (idReino === 3 ? 'tex_entrada_cueva_alf' : 'tex_entrada_cueva_hel');
                const colorEntradaSub = idReino === 2 ? 0xf97316 : (idReino === 3 ? 0xe879f9 : 0x38bdf8);
                const spSub = escena.add.sprite(esx, esy, texEntradaSub).setDepth(11);
                const modeloSub = this.fabrica.crearPuertaPortal(`subjefe_r${idReino}`, cfg.entradaSubJefe.col, cfg.entradaSubJefe.fila, 'entrar_subjefe', `sala_subjefe_${idReino}`, true);
                escena.ctrlExploracion.registrarInteractivo(spSub, 'entrar_subjefe', cfg, colorEntradaSub, false, modeloSub);
            }

            const pjx = cfg.puertaJefe.col * TILE_SIZE + TILE_SIZE / 2;
            const pjy = cfg.puertaJefe.fila * TILE_SIZE + TILE_SIZE / 2;
            const spPuertaJefe = escena.add.sprite(pjx, pjy, 'tex_puerta_jefe').setDepth(11);
            const modeloPuertaJefe = this.fabrica.crearPuertaPortal(`puerta_jefe_r${idReino}`, cfg.puertaJefe.col, cfg.puertaJefe.fila, 'puerta_jefe', `camara_jefe_${idReino}`, true);
            escena.ctrlExploracion.registrarInteractivo(spPuertaJefe, 'puerta_jefe', cfg, 0xf43f5e, !esVisibilidadAmbiental, modeloPuertaJefe);

            const pbx = cfg.portalBifrost.col * TILE_SIZE + TILE_SIZE / 2;
            const pby = cfg.portalBifrost.fila * TILE_SIZE + TILE_SIZE / 2;
            const spPortal = escena.add.sprite(pbx, pby, 'tex_portal_bifrost').setDepth(11);
            escena.tweens.add({ targets: spPortal, angle: 360, duration: 7000, repeat: -1 });
            const modeloPortal = this.fabrica.crearPuertaPortal(`portal_bifrost_r${idReino}`, cfg.portalBifrost.col, cfg.portalBifrost.fila, 'portal_bifrost', `reino_${idReino + 1}`, true);
            escena.ctrlExploracion.registrarInteractivo(spPortal, 'portal_bifrost', cfg, 0x38bdf8, !esVisibilidadAmbiental, modeloPortal);

            if (cfg.altarEspadas) {
                const ax = cfg.altarEspadas.col * TILE_SIZE + TILE_SIZE / 2;
                const ay = cfg.altarEspadas.fila * TILE_SIZE + TILE_SIZE / 2;
                const spAltar = escena.add.sprite(ax, ay, 'tex_altar_espadas').setDepth(11);
                escena.ctrlExploracion.registrarInteractivo(spAltar, 'altar_espadas', cfg, 0xf97316, !esMuspelheimPramo);
            }

            cfg.cofresDef.forEach((cDef) => {
                const cx = cDef.col * TILE_SIZE + TILE_SIZE / 2;
                const cy = cDef.fila * TILE_SIZE + TILE_SIZE / 2;
                const yaAbierto = escena.cofresAbiertos.has(cDef.id);
                const cofreModelo = this.fabrica.crearCofre(cDef, yaAbierto);
                const texCofre = yaAbierto
                    ? 'tex_cofre_abierto'
                    : cDef.tipo === 'material'
                        ? 'tex_cofre_mat'
                        : cDef.tipo === 'vida'
                            ? 'tex_cofre_vida'
                            : 'tex_cofre_furia';
                const spCofre = escena.add.sprite(cx, cy, texCofre).setDepth(10);
                const colorDestello = cDef.tipo === 'material' ? 0xfacc15 : cDef.tipo === 'vida' ? 0x34d399 : 0xf87171;
                if (!yaAbierto) {
                    escena.ctrlExploracion.registrarInteractivo(spCofre, 'cofre', cDef, colorDestello, !esVisibilidadAmbiental, cofreModelo);
                }
            });

            if (escena.ctrlMisiones.debeMostrarLlaveCamara(idReino) && !escena.kratos.llavesCamara.has(idReino)) {
                const dropCol = idReino === 1 ? 5 : cfg.npc.col + 2;
                const dropFila = idReino === 1 ? 13 : cfg.npc.fila;
                this.generarDropLlaveCamara(dropCol, dropFila, !esVisibilidadAmbiental);
            }

            cfg.respawnPuntos.forEach((pt, idx) => {
                const defEnemigo = (cfg.enemigoLuz && idx % 2 === 0) ? cfg.enemigoLuz : cfg.enemigoNormal;
                escena.ctrlCombate.crearEnemigoEnMapa(pt.col, pt.fila, defEnemigo, false, idx);
            });
        } else if (escena.enSalaSubJefe) {
            if (esArenaGiganteMuspel) {
                const spSalida = escena.add.sprite(46, 416, 'tex_puerta_salida').setDepth(11);
                const modeloSalidaSub = this.fabrica.crearPuertaPortal('salir_subjefe_2', 1, 13, 'salir_subjefe', 'paramo_muspelheim', false);
                escena.ctrlExploracion.registrarInteractivo(spSalida, 'salir_subjefe', cfg, 0x34d399, false, modeloSalidaSub);

                if (!escena.subJefesDerrotados.has(idReino)) {
                    escena.ctrlCombate.iniciarGiganteFuego(cfg);
                } else if (!escena.kratos.llavesCamara.has(idReino)) {
                    this.generarDropLlaveCamara(11, 12, false, { x: 352, y: 414 });
                }
            } else {
                const sx = 11 * TILE_SIZE + TILE_SIZE / 2;
                const sy = 13 * TILE_SIZE + TILE_SIZE / 2;
                const spSalida = escena.add.sprite(sx, sy, 'tex_puerta_salida').setDepth(11);
                const modeloSalidaSub = this.fabrica.crearPuertaPortal(`salir_subjefe_${idReino}`, 11, 13, 'salir_subjefe', `laberinto_${idReino}`, false);
                escena.ctrlExploracion.registrarInteractivo(spSalida, 'salir_subjefe', cfg, 0x34d399, false, modeloSalidaSub);

                if (!escena.subJefesDerrotados.has(idReino)) {
                    escena.ctrlCombate.crearEnemigoEnMapa(cfg.enemigoSubJefe.col, cfg.enemigoSubJefe.fila, cfg.enemigoSubJefe, true, 98);
                    if (cfg.enemigoSubJefePareja) {
                        escena.ctrlCombate.crearEnemigoEnMapa(cfg.enemigoSubJefePareja.col, cfg.enemigoSubJefePareja.fila, cfg.enemigoSubJefePareja, true, 97);
                    }
                } else if (!escena.kratos.llavesCamara.has(idReino)) {
                    this.generarDropLlaveCamara(11, 8, false);
                }
            }
        } else {
            if (esArenaValquiriaLava) {
                let regValkF2 = null;
                if (!escena.jefesDerrotados.has(idReino)) {
                    const defFase2 = {
                        ...cfg.enemigoJefe,
                        tipo: 'Göndul, Valquiria (Fase 2)',
                        vida: 440,
                        velocidad: 88,
                        dano: 32,
                        rango: 54,
                        faseValquiria: 2
                    };
                    regValkF2 = escena.ctrlCombate.crearEnemigoEnMapa(cfg.enemigoJefe.col, cfg.enemigoJefe.fila, defFase2, true, 99);
                } else {
                    this.generarPortalRetornoValquiria();
                }
                if (animarEntradaFase2) {
                    escena.ctrlCombate.ejecutarLlegadaFase2Valquiria(regValkF2);
                }
            } else {
                const sx = 11 * TILE_SIZE + TILE_SIZE / 2;
                const sy = 13 * TILE_SIZE + TILE_SIZE / 2;
                const spSalida = escena.add.sprite(sx, sy, 'tex_puerta_salida').setDepth(11);
                const modeloSalidaJefe = this.fabrica.crearPuertaPortal(`salir_jefe_${idReino}`, 11, 13, 'puerta_salida', `laberinto_${idReino}`, false);
                escena.ctrlExploracion.registrarInteractivo(spSalida, 'puerta_salida', cfg, 0x34d399, !esArenaJefeIluminada, modeloSalidaJefe);

                if (!escena.jefesDerrotados.has(idReino)) {
                    const defJefe = cfg.enemigoJefe.esValquiria
                        ? { ...cfg.enemigoJefe, faseValquiria: 1 }
                        : cfg.enemigoJefe;
                    escena.ctrlCombate.crearEnemigoEnMapa(cfg.enemigoJefe.col, cfg.enemigoJefe.fila, defJefe, true, 99);
                } else if (!escena.kratos.llavesBifrost.has(idReino)) {
                    this.generarDropLlaveBifrost(cfg.enemigoJefe.col, cfg.enemigoJefe.fila + 2);
                }
            }
        }

        escena.physics.add.collider(escena.grupoEnemigos, escena.grupoMuros);
        escena.physics.add.collider(escena.grupoEnemigos, escena.grupoEnemigos);

        const mAct = escena.misionActiva;
        if (mAct && !mAct.completada && mAct.tiempoLimiteSeg > 0) {
            escena.tiempoRestanteMision = mAct.tiempoLimiteSeg;
        } else {
            escena.tiempoRestanteMision = 0;
        }

        if (esHelheimPramo) {
            escena.ctrlExploracion.configurarNeblinaHelheim();
            escena.ctrlExploracion.actualizarIluminacionKratos();
        } else if (esMuspelheimPramo) {
            escena.ctrlExploracion.configurarCalorMuspelheim();
            escena.ctrlExploracion.actualizarIluminacionKratos();
        } else if (esAlfheimPramo) {
            escena.ctrlExploracion.configurarLuzAlfheim();
            escena.ctrlExploracion.actualizarIluminacionKratos();
        } else if (!esMidgardExterior && !esArenaJefeIluminada) {
            escena.ctrlExploracion.configurarSistemaOscuridad(enSalaJefe);
            escena.ctrlExploracion.actualizarIluminacionKratos();
        } else {
            escena.rtMemoria = null;
            escena.rtPenumbra = null;
        }
        UI.actualizarPaneles(escena);
    }
}
