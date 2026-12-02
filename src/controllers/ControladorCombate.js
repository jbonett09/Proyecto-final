/**
 * Caso de Uso 2: Combatir Enemigos y Jefes de Cámara
 * Gestiona ataques de Kratos (IAtacante + Patrón Strategy), escudo/parry/postura,
 * Furia Espartana, apoyo de Atreus (Aliado), creación y muerte de enemigos (Factory Method + Observer),
 * e IA de enemigos normales, sub-jefes y jefes de los 4 reinos.
 */
class ControladorCombate {
    constructor(escena, gestorEventos, fabrica) {
        this.escena = escena;
        this.gestorEventos = gestorEventos;
        this.fabrica = fabrica;
    }

    crearEnemigoEnMapa(col, fila, def, esJefe, indiceSpawn) {
        const escena = this.escena;
        const ex = col * TILE_SIZE + TILE_SIZE / 2;
        const ey = fila * TILE_SIZE + TILE_SIZE / 2;

        const modelo = this.fabrica.crearEnemigo(def, esJefe, indiceSpawn);

        const sprite = escena.physics.add.sprite(ex, ey, def.tex).setDepth(18);
        sprite.body.setSize(esJefe ? 34 : 22, esJefe ? 34 : 22);
        escena.grupoEnemigos.add(sprite);

        const barraBg = escena.add.rectangle(ex, ey - (esJefe ? 38 : 22), esJefe ? 54 : 28, 4, 0x0f172a).setDepth(def.esSombraFase2 ? 40 : 25);
        const barraFg = escena.add.rectangle(ex, ey - (esJefe ? 38 : 22), esJefe ? 54 : 28, 4, def.esSombraFase2 ? 0xc026d3 : (esJefe ? 0xf43f5e : 0xef4444)).setDepth(def.esSombraFase2 ? 41 : 26);

        let ojoAura = null;
        if (def.esSombraFase2) {
            ojoAura = escena.add.circle(ex, ey - 4, 10, 0xf43f5e, 0.42).setDepth(41).setBlendMode(Phaser.BlendModes.ADD);
        }

        const registro = {
            modelo,
            sprite,
            barraBg,
            barraFg,
            ojoAura,
            spawnCol: col,
            spawnFila: fila,
            defOriginal: def,
            indiceSpawn,
            cooldownGolpe: 0,
            esMagoHielo: Boolean(def.esMagoHielo),
            cooldownOrbe: 1100,
            cooldownNova: 3000,
            cooldownBlink: 2500,
            strafeDir: 1,
            strafeTimer: 1500,
            esValquiria: Boolean(def.esValquiria),
            faseValquiria: def.faseValquiria || 1,
            estadoValquiria: 'acecho',
            timerEstado: 0,
            cooldownAccion: 1.25,
            indicePatronValquiria: 0,
            dashAng: 0,
            dashVx: 0,
            dashVy: 0,
            saltoX: 352,
            saltoY: 256,
            auraEscudo: null,
            avisoVisual: null,
            stunTimer: 0,
            estadoAtaque: 'idle',
            timerAtaque: 0,
            ataqueImbloqueable: false,
            avisoGolpeVisual: null,
            contadorGolpes: 0,
            enCombate: Boolean((esJefe && (escena.enSalaJefe || escena.enSalaSubJefe)) || def.esSombraFase2),
            esElfoLuz: Boolean(def.esElfoLuz),
            estadoLuz: 'idle',
            cooldownDisparoLuz: 1400 + (indiceSpawn % 3) * 350,
            timerDisparoLuz: 0,
            esSubJefeLuz: Boolean(def.esSubJefeLuz),
            esSubJefeOscuro: Boolean(def.esSubJefeOscuro),
            esSombraFase2: Boolean(def.esSombraFase2),
            enFase2SubJefe: Boolean(def.enFase2SubJefe),
            ocultoEnOscuridad: false,
            estadoSubJefe: 'idle',
            timerSubJefe: 0,
            cooldownSubJefe: def.esSubJefeLuz ? 1.55 : 1.95,
            indicePatronSubJefe: 0,
            subTargetX: 352,
            subTargetY: 256,
            subDashVx: 0,
            subDashVy: 0,
            subGolpeoDash: false
        };

        if (registro.esValquiria && registro.faseValquiria === 2) {
            sprite.setTint(0xfca5a5);
        }

        escena.enemigosLista.push(registro);
        escena.ultimoEnemigoRef = modelo;
        return registro;
    }

    ejecutarAtaqueKratos() {
        const escena = this.escena;
        if (escena.cooldownAtaque > 0 || escena.enTransicionJefe || escena.escudoActivo || escena.stunKratos > 0) return;

        const arma = escena.kratos.armaActiva;
        if (!arma) return;
        const multiplicadorFuria = escena.furiaActiva ? 1.75 : 1.0;

        escena.cooldownAtaque = arma.obtenerCooldown();
        UI.pulsarCasoUso('uc-combate');

        const kx = escena.spriteKratos.x;
        const ky = escena.spriteKratos.y;
        const dirX = escena.spriteKratos.flipX ? -1 : 1;
        const radioGolpe = arma.obtenerAlcance();

        arma.ejecutarEfectoVisual(escena, kx, ky, dirX);

        if (escena.enArenaLateral) {
            if (escena.gigante && escena.gigante.registro && escena.gigante.registro.modelo.estaVivo()) {
                const manos = [escena.gigante.manoIzq, escena.gigante.manoDer];
                let golpeoMano = false;
                for (const mano of manos) {
                    if (!mano || mano.estado !== 'resting') continue;
                    const dx = Math.abs(kx - mano.sprite.x);
                    const dy = Math.abs(ky - mano.sprite.y);
                    if (dx <= radioGolpe + 36 && dy <= 68) {
                        const infligido = escena.kratos.atacar(escena.gigante.registro.modelo, multiplicadorFuria);
                        escena.tiempoCombateActivo = 5.5;
                        escena.mostrarTextoFlotante(mano.sprite.x, mano.sprite.y - 30, `-${infligido}`, '#fbbf24');
                        mano.sprite.setTint(0xfef08a);
                        escena.time.delayedCall(100, () => {
                            if (mano.sprite && mano.sprite.active) mano.sprite.clearTint();
                        });
                        golpeoMano = true;
                        break;
                    }
                }
                if (golpeoMano && !escena.gigante.registro.modelo.estaVivo()) {
                    this.procesarMuerteEnemigo(escena.gigante.registro);
                }
            }
            UI.actualizarPaneles(escena);
            return;
        }

        const copiaEnemigos = [...escena.enemigosLista];
        copiaEnemigos.forEach((reg) => {
            if (!reg.modelo.estaVivo()) return;
            if (reg.ocultoEnOscuridad) return;
            if (reg.esValquiria && reg.estadoValquiria === 'en_aire') return;
            const dist = Phaser.Math.Distance.Between(kx, ky, reg.sprite.x, reg.sprite.y);
            if (dist <= radioGolpe + (reg.modelo.esJefe ? 14 : 0)) {
                if (reg.esValquiria && reg.estadoValquiria === 'cubierta') {
                    const rompeGuardia = escena.furiaActiva || arma.idArma === 3;
                    if (!rompeGuardia) {
                        SFX.alertaFallo();
                        escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 26, '🛡️ ¡BLOQUEADO!', '#facc15');
                        return;
                    }
                    this.romperGuardiaValquiria(reg);
                }

                const infligido = escena.kratos.atacar(reg.modelo, multiplicadorFuria);
                escena.tiempoCombateActivo = 5.5;
                reg.enCombate = true;
                escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 18, `-${infligido}`, '#fbbf24');

                if (!reg.modelo.esJefe) {
                    const ang = Phaser.Math.Angle.Between(kx, ky, reg.sprite.x, reg.sprite.y);
                    reg.sprite.x += Math.cos(ang) * 14;
                    reg.sprite.y += Math.sin(ang) * 14;
                }

                if (!reg.modelo.estaVivo()) {
                    this.procesarMuerteEnemigo(reg);
                }
            }
        });

        UI.actualizarPaneles(escena);
    }

    ejecutarCambiarArma() {
        const escena = this.escena;
        if (escena.kratos.armas.length <= 1) {
            UI.log('Aún solo posees el Hacha Leviatán. Busca el Altar en Muspelheim.', 'warn');
            return;
        }
        const nueva = escena.kratos.cambiarArma();
        UI.pulsarCasoUso('uc-combate');
        UI.log(`⚔️ Arma equipada (${nueva.estrategiaAtaque ? nueva.estrategiaAtaque.nombreEstrategia : 'Strategy'}): ${nueva.nombre} (${nueva.elemento}).`, 'info');
        if (this.gestorEventos) {
            this.gestorEventos.publicar(EVENTOS_JUEGO.ARMA_EQUIPADA, { arma: nueva });
        }
        UI.actualizarPaneles(escena);
    }

    ejecutarActivarFuria() {
        const escena = this.escena;
        if (escena.furiaActiva) return;
        if (!escena.kratos.activarFuria()) {
            UI.log('Necesitas al menos 50 puntos de Furia Espartana para activarla.', 'warn');
            return;
        }
        escena.furiaActiva = true;
        escena.tiempoFuriaRestante = 6.0;
        escena.escudoActivo = false;
        escena.tiempoEscudoSostenido = 0;
        this.actualizarVisualEscudoKratos();
        SFX.furiaEspartana();
        escena.spriteKratos.setTint(0xf87171);

        UI.pulsarCasoUso('uc-combate');
        UI.log('🔥 Furia Espartana activada: Daño y velocidad aumentados por 6s.', 'warn');
        UI.actualizarPaneles(escena);
    }

    actualizarEscudoYPostura(dt, puedeMoverKratos) {
        const escena = this.escena;
        const pointer = escena.input.activePointer;
        const quiereEscudo =
            puedeMoverKratos &&
            !escena.furiaActiva &&
            escena.cooldownPosturaRota <= 0 &&
            ((pointer && pointer.rightButtonDown()) || escena.teclas.shift.isDown);

        let permiteMover = puedeMoverKratos;
        if (quiereEscudo) {
            if (!escena.escudoActivo) {
                escena.escudoActivo = true;
                escena.tiempoEscudoSostenido = 0;
            } else {
                escena.tiempoEscudoSostenido += dt;
            }
            escena.posturaEscudo = Math.max(0, escena.posturaEscudo - 16 * dt);
            if (escena.posturaEscudo <= 0) {
                this.romperPosturaKratos();
                permiteMover = false;
            }
        } else {
            escena.escudoActivo = false;
            escena.tiempoEscudoSostenido = 0;
            if (escena.cooldownPosturaRota <= 0 && escena.posturaEscudo < 100) {
                escena.posturaEscudo = Math.min(100, escena.posturaEscudo + 28 * dt);
            }
        }

        this.actualizarVisualEscudoKratos();
        UI.actualizarPosturaHUD(escena);
        return permiteMover;
    }

    actualizarAtreus(dt) {
        const escena = this.escena;
        if (!escena.spriteAtreus || !escena.atreus) return;
        escena.atreus.actualizar(dt);

        if (escena.enArenaLateral) {
            const targetAx = Phaser.Math.Clamp(escena.spriteKratos.x - 34, 28, 676);
            const dAx = targetAx - escena.spriteAtreus.x;
            if (Math.abs(dAx) > 160) {
                const flash = escena.add.circle(escena.spriteAtreus.x, escena.spriteAtreus.y, 14, 0x38bdf8, 0.7).setDepth(22);
                escena.tweens.add({ targets: flash, alpha: 0, scale: 1.6, duration: 250, onComplete: () => flash.destroy() });
                escena.spriteAtreus.setPosition(targetAx, 416);
            } else if (Math.abs(dAx) > 6) {
                escena.spriteAtreus.x += Math.sign(dAx) * Math.min(Math.abs(dAx), 170 * dt);
                escena.spriteAtreus.setFlipX(dAx < 0);
            }
            escena.spriteAtreus.y += (416 - escena.spriteAtreus.y) * Math.min(1, 10 * dt);

            if (escena.atreus.cooldownFlecha <= 0 && escena.tiempoCombateActivo > 0 && escena.gigante && escena.gigante.registro && escena.gigante.registro.modelo.estaVivo()) {
                const manos = [escena.gigante.manoIzq, escena.gigante.manoDer];
                let blancoMano = null;
                let minD = 280;
                for (const mano of manos) {
                    if (!mano || mano.estado !== 'resting') continue;
                    const d = Phaser.Math.Distance.Between(escena.spriteAtreus.x, escena.spriteAtreus.y, mano.sprite.x, mano.sprite.y);
                    if (d < minD) {
                        minD = d;
                        blancoMano = mano;
                    }
                }
                if (blancoMano) {
                    SFX.flechaAtreus();
                    const flecha = escena.add.line(0, 0, escena.spriteAtreus.x, escena.spriteAtreus.y, blancoMano.sprite.x, blancoMano.sprite.y, 0x38bdf8, 0.9).setOrigin(0, 0).setDepth(24);
                    escena.tweens.add({ targets: flecha, alpha: 0, duration: 160, onComplete: () => flecha.destroy() });

                    const danoFlecha = escena.atreus.atacar(escena.gigante.registro.modelo, escena.kratos.nivel);
                    escena.mostrarTextoFlotante(blancoMano.sprite.x, blancoMano.sprite.y - 22, `-${danoFlecha}`, '#7dd3fc');
                    if (!escena.gigante.registro.modelo.estaVivo()) {
                        this.procesarMuerteEnemigo(escena.gigante.registro);
                    } else {
                        UI.actualizarPaneles(escena);
                    }
                }
            }
            return;
        }

        const distKratos = Phaser.Math.Distance.Between(
            escena.spriteAtreus.x,
            escena.spriteAtreus.y,
            escena.spriteKratos.x,
            escena.spriteKratos.y
        );

        if (distKratos > 135) {
            const flash = escena.add.circle(escena.spriteAtreus.x, escena.spriteAtreus.y, 14, 0x38bdf8, 0.7).setDepth(22);
            escena.tweens.add({ targets: flash, alpha: 0, scale: 1.6, duration: 250, onComplete: () => flash.destroy() });
            escena.spriteAtreus.setPosition(escena.spriteKratos.x - 18, escena.spriteKratos.y + 10);
            escena.atreus.limpiarRuta();
        } else if (escena.atreus.rutaPasos.length > 3) {
            const objetivoPaso = escena.atreus.obtenerSiguientePaso();
            const dPaso = Phaser.Math.Distance.Between(escena.spriteAtreus.x, escena.spriteAtreus.y, objetivoPaso.x, objetivoPaso.y);
            if (dPaso < 12) {
                escena.atreus.consumirPaso();
            } else {
                const ang = Phaser.Math.Angle.Between(escena.spriteAtreus.x, escena.spriteAtreus.y, objetivoPaso.x, objetivoPaso.y);
                escena.spriteAtreus.x += Math.cos(ang) * escena.atreus.velocidad * dt;
                escena.spriteAtreus.y += Math.sin(ang) * escena.atreus.velocidad * dt;
                escena.spriteAtreus.setFlipX(Math.cos(ang) < 0);
            }
        } else if (distKratos > 32) {
            const ang = Phaser.Math.Angle.Between(escena.spriteAtreus.x, escena.spriteAtreus.y, escena.spriteKratos.x - 18, escena.spriteKratos.y + 10);
            escena.spriteAtreus.x += Math.cos(ang) * 145 * dt;
            escena.spriteAtreus.y += Math.sin(ang) * 145 * dt;
        }

        if (escena.atreus.cooldownFlecha <= 0 && escena.tiempoCombateActivo > 0 && escena.enemigosLista.length > 0) {
            let blanco = null;
            let minD = escena.atreus.rangoApoyo;
            for (const reg of escena.enemigosLista) {
                if (!reg.modelo.estaVivo()) continue;
                if (reg.ocultoEnOscuridad) continue;
                if (reg.esValquiria && reg.estadoValquiria === 'en_aire') continue;
                if (!reg.enCombate && !reg.modelo.esJefe && reg.modelo.vidaActual >= reg.modelo.vidaMax) continue;
                const d = Phaser.Math.Distance.Between(escena.spriteAtreus.x, escena.spriteAtreus.y, reg.sprite.x, reg.sprite.y);
                if (d < minD) {
                    minD = d;
                    blanco = reg;
                }
            }
            if (blanco) {
                SFX.flechaAtreus();
                const flecha = escena.add.line(0, 0, escena.spriteAtreus.x, escena.spriteAtreus.y, blanco.sprite.x, blanco.sprite.y, 0x38bdf8, 0.9).setOrigin(0, 0).setDepth(24);
                escena.tweens.add({ targets: flecha, alpha: 0, duration: 160, onComplete: () => flecha.destroy() });

                if (blanco.esValquiria && blanco.estadoValquiria === 'cubierta') {
                    escena.atreus.cooldownFlecha = 2800;
                    escena.mostrarTextoFlotante(blanco.sprite.x, blanco.sprite.y - 22, '🛡️ ¡Bloqueado!', '#facc15');
                } else {
                    const danoFlecha = escena.atreus.atacar(blanco.modelo, escena.kratos.nivel);
                    escena.mostrarTextoFlotante(blanco.sprite.x, blanco.sprite.y - 14, `-${danoFlecha}`, '#7dd3fc');
                    if (!blanco.modelo.estaVivo()) {
                        this.procesarMuerteEnemigo(blanco);
                    } else if (blanco.modelo.esJefe) {
                        UI.actualizarPaneles(escena);
                    }
                }
            }
        }
    }

    procesarMuerteEnemigo(reg) {
        const escena = this.escena;
        if (reg.esValquiria && reg.faseValquiria === 1) {
            this.iniciarTransicionFase2Valquiria(reg);
            return;
        }

        const umbraelParejaF2 = (escena.idReinoActual === 3 && escena.enSalaSubJefe && reg.esSubJefeLuz)
            ? escena.enemigosLista.find((e) => e !== reg && e.esSubJefeOscuro && !e.enFase2SubJefe && e.modelo && e.modelo.estaVivo())
            : null;

        const botin = reg.modelo.soltarBotin();
        escena.kratos.experiencia += botin.exp;
        escena.kratos.furiaActual = Math.min(escena.kratos.furiaMax, escena.kratos.furiaActual + botin.furia);

        const fxX = (escena.enArenaLateral && escena.gigante && escena.gigante.registro === reg) ? 352 : reg.sprite.x;
        const fxY = (escena.enArenaLateral && escena.gigante && escena.gigante.registro === reg) ? 360 : reg.sprite.y;
        escena.mostrarTextoFlotante(fxX, fxY - 26, `+${botin.exp} EXP`, '#38bdf8');
        UI.log(`${reg.modelo.nombre} derrotado (+${botin.exp} EXP, +${botin.furia} Furia).`, 'ok');

        if (umbraelParejaF2) {
            escena.ctrlMisiones.subirNivelKratosSiAplica();
            const cuerpoX = reg.sprite.x;
            const cuerpoY = reg.sprite.y;
            const flipCuerpo = reg.sprite.flipX;
            this.limpiarAtaquesLuzCielo();
            this.limpiarAvisosEnemigo(reg);
            reg.sprite.destroy();
            reg.barraBg.destroy();
            reg.barraFg.destroy();
            escena.enemigosLista = escena.enemigosLista.filter((e) => e !== reg);
            this.iniciarTransicionFase2SubJefeAlfheim(cuerpoX, cuerpoY, flipCuerpo, umbraelParejaF2);
            UI.actualizarPaneles(escena);
            return;
        }

        const quedanSubJefes = reg.modelo.esJefe && escena.enSalaSubJefe && escena.enemigosLista.some((e) => e !== reg && e.modelo && e.modelo.esJefe && e.modelo.estaVivo());

        const ex = reg.sprite.x;
        const ey = reg.sprite.y;
        const esJefe = reg.modelo.esJefe;
        const esValqFase2 = Boolean(reg.esValquiria && reg.faseValquiria === 2);
        const sCol = reg.spawnCol;
        const sFila = reg.spawnFila;
        const defOrig = reg.defOriginal;
        const idxSpawn = reg.indiceSpawn;

        if (escena.enArenaLateral && escena.gigante && escena.gigante.registro === reg) {
            this.destruirVisualesGigante(true);
        }
        if (reg.esValquiria) {
            this.limpiarEfectosValquiria(reg);
        }
        if (reg.ojoAura) {
            reg.ojoAura.destroy();
            reg.ojoAura = null;
        }
        this.limpiarAvisosEnemigo(reg);

        reg.sprite.destroy();
        reg.barraBg.destroy();
        reg.barraFg.destroy();
        escena.enemigosLista = escena.enemigosLista.filter((e) => e !== reg);

        // Publicar evento Observer para que ControladorMisiones procese progreso y recompensas
        if (this.gestorEventos) {
            this.gestorEventos.publicar(EVENTOS_JUEGO.ENEMIGO_DERROTADO, {
                enemigo: reg.modelo,
                esJefe,
                quedanSubJefes,
                idReino: escena.idReinoActual
            });
        }

        if (esJefe && escena.enSalaSubJefe) {
            if (reg.esSubJefeLuz || !quedanSubJefes) {
                this.limpiarAtaquesLuzCielo();
            }
            if (!quedanSubJefes) {
                this.limpiarEspinasSueloOscuro();
                escena.enemigosLista.filter((e) => e.esSombraFase2).forEach((s) => {
                    this.limpiarAvisosEnemigo(s);
                    if (s.ojoAura) s.ojoAura.destroy();
                    if (s.sprite) s.sprite.destroy();
                    if (s.barraBg) s.barraBg.destroy();
                    if (s.barraFg) s.barraFg.destroy();
                });
                escena.enemigosLista = escena.enemigosLista.filter((e) => !e.esSombraFase2);
                if (escena.enFase2SubJefeAlf) {
                    escena.enFase2SubJefeAlf = false;
                    escena.cameras.main.setBackgroundColor('#0e0d24');
                    if (escena.rtPenumbra) {
                        escena.rtPenumbra.destroy();
                        escena.rtPenumbra = null;
                    }
                    if (escena.capaEclipseNegro) {
                        escena.tweens.add({
                            targets: escena.capaEclipseNegro,
                            alpha: 0,
                            duration: 500,
                            onComplete: () => {
                                if (escena.capaEclipseNegro) {
                                    escena.capaEclipseNegro.destroy();
                                    escena.capaEclipseNegro = null;
                                }
                            }
                        });
                    }
                }
            }
            if (quedanSubJefes) {
                const sobreviviente = escena.enemigosLista.find((e) => e.modelo && e.modelo.esJefe && e.modelo.estaVivo());
                if (sobreviviente) {
                    sobreviviente.modelo.velocidad += 14;
                    sobreviviente.cooldownSubJefe = Math.min(sobreviviente.cooldownSubJefe || 1.2, 0.9);
                    escena.mostrarTextoFlotante(sobreviviente.sprite.x, sobreviviente.sprite.y - 26, '⚡ ECLIPSE DESATADO', '#fde047');
                }
                UI.log('⚡ ¡Uno de los guardianes élficos ha caído! Derrota al compañero restante para romper el sello.', 'warn');
            } else {
                escena.subJefesDerrotados.add(escena.idReinoActual);
                if (escena.enArenaLateral) {
                    escena.ctrlReinos.generarDropLlaveCamara(11, 12, false, { x: 352, y: 414 });
                } else {
                    escena.ctrlReinos.generarDropLlaveCamara(Math.floor(ex / TILE_SIZE), Math.floor(ey / TILE_SIZE), false);
                }
            }
        } else if (esJefe && esValqFase2) {
            escena.jefesDerrotados.add(escena.idReinoActual);
            escena.kratos.materialesForja += 2;
            this.enfriarGrietasLava();
            escena.ctrlReinos.generarPortalRetornoValquiria();
        } else if (esJefe) {
            escena.jefesDerrotados.add(escena.idReinoActual);
            escena.ctrlReinos.generarDropLlaveBifrost(Math.floor(ex / TILE_SIZE), Math.floor(ey / TILE_SIZE));
        } else if (!escena.enSalaJefe && !escena.enSalaSubJefe) {
            const cfgReino = escena.obtenerConfigReino(escena.idReinoActual);
            const estabaEnCuevaMidgard = escena.enCuevaMidgard;
            const rx = sCol * TILE_SIZE + TILE_SIZE / 2;
            const ry = sFila * TILE_SIZE + TILE_SIZE / 2;
            escena.time.delayedCall(6500, () => {
                if (escena.idReinoActual !== cfgReino.idReino || escena.enSalaJefe || escena.enSalaSubJefe || escena.enCuevaMidgard !== estabaEnCuevaMidgard) return;
                const sello = escena.add.circle(rx, ry, 14, cfgReino.colores.portalRespawn, 0.45).setDepth(8);
                escena.tweens.add({
                    targets: sello,
                    alpha: 0,
                    scale: 1.5,
                    duration: 600,
                    onComplete: () => sello.destroy()
                });
                this.crearEnemigoEnMapa(sCol, sFila, defOrig, false, idxSpawn);
            });
        }

        UI.actualizarPaneles(escena);
    }

    actualizarEnemigos(delta) {
        const radioDeteccionNormal = 122;
        const dt = delta / 1000;
        const mapaVis = this.escena.obtenerMapaActivoActual();
        for (const reg of [...this.escena.enemigosLista]) {
            if (!reg.modelo.estaVivo()) continue;
            if (reg.defOriginal && reg.defOriginal.esGiganteLateral) continue;
            if (reg.cooldownGolpe > 0) reg.cooldownGolpe -= delta;

            if (reg.stunTimer > 0) {
                reg.stunTimer = Math.max(0, reg.stunTimer - dt);
                reg.sprite.setVelocity(0, 0);
                reg.sprite.setTint(0x94a3b8);
                if (reg.stunTimer <= 0) {
                    if (reg.esValquiria && reg.faseValquiria === 2) reg.sprite.setTint(0xfca5a5);
                    else if (reg.enFase2SubJefe) reg.sprite.setTint(0xfda4af);
                    else reg.sprite.clearTint();
                }
                if (reg.ojoAura) {
                    reg.ojoAura.setPosition(reg.sprite.x, reg.sprite.y - 4);
                    reg.ojoAura.setVisible(reg.sprite.visible && !reg.ocultoEnOscuridad);
                }
                const offsetBar = reg.modelo.esJefe ? 38 : 22;
                const anchoBar = reg.modelo.esJefe ? 54 : 28;
                const ratio = Math.max(0, reg.modelo.vidaActual / reg.modelo.vidaMax);
                reg.barraBg.setPosition(reg.sprite.x, reg.sprite.y - offsetBar);
                reg.barraFg.setPosition(reg.sprite.x - (anchoBar * (1 - ratio)) / 2, reg.sprite.y - offsetBar);
                reg.barraFg.width = anchoBar * ratio;
                continue;
            }

            const dist = Phaser.Math.Distance.Between(
                reg.sprite.x,
                reg.sprite.y,
                this.escena.spriteKratos.x,
                this.escena.spriteKratos.y
            );
            const rangoVision = reg.modelo.esJefe ? 340 : radioDeteccionNormal;
            const veKratos = (this.escena.enSalaJefe || this.escena.enSalaSubJefe)
                ? true
                : this.escena.tieneLineaVision(reg.sprite.x, reg.sprite.y, this.escena.spriteKratos.x, this.escena.spriteKratos.y, mapaVis);

            if (reg.esValquiria) {
                this.actualizarValquiria(reg, dt, delta, dist);
            } else if (reg.esSubJefeLuz) {
                this.actualizarSubJefeLuz(reg, dt, delta, dist);
            } else if (reg.esSubJefeOscuro) {
                this.actualizarSubJefeOscuro(reg, dt, delta, dist);
            } else if (reg.esMagoHielo) {
                reg.cooldownOrbe -= delta;
                reg.cooldownNova -= delta;
                reg.cooldownBlink -= delta;
                reg.strafeTimer -= delta;
                if (reg.strafeTimer <= 0) {
                    reg.strafeDir *= -1;
                    reg.strafeTimer = 1500;
                }

                const ang = Phaser.Math.Angle.Between(reg.sprite.x, reg.sprite.y, this.escena.spriteKratos.x, this.escena.spriteKratos.y);
                reg.sprite.setFlipX(Math.cos(ang) < 0);

                if (dist < 95 && reg.cooldownBlink <= 0) {
                    reg.cooldownBlink = 6500;
                    this.teletransportarMagoHielo(reg);
                } else if (dist < 105) {
                    reg.sprite.setVelocity(-Math.cos(ang) * reg.modelo.velocidad * 0.78, -Math.sin(ang) * reg.modelo.velocidad * 0.78);
                } else if (dist > 195) {
                    reg.sprite.setVelocity(Math.cos(ang) * reg.modelo.velocidad * 0.85, Math.sin(ang) * reg.modelo.velocidad * 0.85);
                } else {
                    const angStrafe = ang + (Math.PI / 2) * reg.strafeDir;
                    reg.sprite.setVelocity(Math.cos(angStrafe) * reg.modelo.velocidad * 0.72, Math.sin(angStrafe) * reg.modelo.velocidad * 0.72);
                }

                if (reg.cooldownOrbe <= 0) {
                    reg.cooldownOrbe = 1750;
                    this.lanzarOrbeHielo(reg);
                }
                if (reg.cooldownNova <= 0) {
                    reg.cooldownNova = 4600;
                    this.invocarZonaCongelada();
                }
            } else if (reg.esElfoLuz) {
                reg.strafeTimer -= delta;
                if (reg.strafeTimer <= 0) {
                    reg.strafeDir *= -1;
                    reg.strafeTimer = 1350;
                }
                const ang = Phaser.Math.Angle.Between(reg.sprite.x, reg.sprite.y, this.escena.spriteKratos.x, this.escena.spriteKratos.y);

                if (reg.estadoLuz === 'telegrafo_disparo') {
                    reg.timerDisparoLuz -= dt;
                    reg.sprite.setVelocity(0, 0);
                    reg.sprite.setFlipX(Math.cos(ang) < 0);
                    if (!veKratos) {
                        this.limpiarAvisosEnemigo(reg);
                        reg.sprite.clearTint();
                        reg.cooldownDisparoLuz = 550;
                    } else {
                        if (reg.avisoGolpeVisual) {
                            reg.avisoGolpeVisual.setPosition(reg.sprite.x, reg.sprite.y);
                            reg.avisoGolpeVisual.setScale(0.85 + 0.25 * Math.abs(Math.sin(this.escena.time.now * 0.03)));
                        }
                        if (reg.timerDisparoLuz <= 0) {
                            this.limpiarAvisosEnemigo(reg);
                            reg.sprite.clearTint();
                            reg.estadoLuz = 'idle';
                            reg.cooldownDisparoLuz = 2150;
                            this.lanzarOrbeLuz(reg);
                        }
                    }
                } else {
                    const rangoAlertaLuz = 148;
                    if ((veKratos && dist <= rangoAlertaLuz) || reg.enCombate) {
                        if (!veKratos && dist > 205) {
                            reg.enCombate = false;
                            reg.sprite.setVelocity(0, 0);
                        } else {
                            reg.enCombate = true;
                            reg.sprite.setFlipX(Math.cos(ang) < 0);
                            if (!veKratos) {
                                reg.sprite.setVelocity(Math.cos(ang) * reg.modelo.velocidad * 0.72, Math.sin(ang) * reg.modelo.velocidad * 0.72);
                            } else if (dist < 102) {
                                reg.sprite.setVelocity(-Math.cos(ang) * reg.modelo.velocidad, -Math.sin(ang) * reg.modelo.velocidad);
                            } else if (dist > 168) {
                                reg.sprite.setVelocity(Math.cos(ang) * reg.modelo.velocidad * 0.92, Math.sin(ang) * reg.modelo.velocidad * 0.92);
                            } else {
                                const angStrafe = ang + (Math.PI / 2) * reg.strafeDir;
                                reg.sprite.setVelocity(Math.cos(angStrafe) * reg.modelo.velocidad * 0.85, Math.sin(angStrafe) * reg.modelo.velocidad * 0.85);
                            }

                            reg.cooldownDisparoLuz -= delta;
                            if (veKratos && reg.cooldownDisparoLuz <= 0 && dist <= 185) {
                                this.escena.tiempoCombateActivo = 5.5;
                                reg.estadoLuz = 'telegrafo_disparo';
                                reg.timerDisparoLuz = 0.44;
                                reg.sprite.setVelocity(0, 0);
                                reg.sprite.setTint(0x67e8f9);
                                const aviso = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 23, 0xfacc15, 0.22).setDepth(17);
                                aviso.setStrokeStyle(2.2, 0x67e8f9, 0.95);
                                reg.avisoGolpeVisual = aviso;
                                this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 28, '✨ ¡DISPARO DE LUZ!', '#67e8f9');
                            }
                        }
                    } else {
                        reg.sprite.setVelocity(0, 0);
                    }
                }
            } else if (reg.estadoAtaque === 'telegrafo') {
                reg.timerAtaque -= dt;
                reg.sprite.setVelocity(0, 0);
                if (reg.avisoGolpeVisual) {
                    reg.avisoGolpeVisual.setPosition(reg.sprite.x, reg.sprite.y);
                    reg.avisoGolpeVisual.setScale(0.84 + 0.24 * Math.abs(Math.sin(this.escena.time.now * 0.025)));
                }
                if (reg.timerAtaque <= 0) {
                    this.limpiarAvisosEnemigo(reg);
                    reg.sprite.clearTint();
                    reg.estadoAtaque = 'idle';
                    reg.cooldownGolpe = reg.modelo.esJefe ? 950 : 1050;
                    if (dist <= reg.modelo.rangoAtaque + 18) {
                        this.resolverImpactoFisicoEnKratos(
                            reg,
                            reg.modelo.realizarAtaque() + (reg.ataqueImbloqueable ? 6 : 0),
                            reg.ataqueImbloqueable,
                            reg.ataqueImbloqueable ? '🔴' : '❤️'
                        );
                        if (!this.escena.kratos.estaVivo()) return;
                    }
                }
            } else {
                const rangoPersec = reg.esSombraFase2 ? 900 : rangoVision * 1.35;
                if ((veKratos && dist <= (reg.esSombraFase2 ? 900 : rangoVision) || (reg.enCombate && dist <= rangoPersec)) && dist > reg.modelo.rangoAtaque * 0.72) {
                    reg.enCombate = true;
                    const ang = Phaser.Math.Angle.Between(reg.sprite.x, reg.sprite.y, this.escena.spriteKratos.x, this.escena.spriteKratos.y);
                    reg.sprite.setVelocity(Math.cos(ang) * reg.modelo.velocidad, Math.sin(ang) * reg.modelo.velocidad);
                    reg.sprite.setFlipX(Math.cos(ang) < 0);
                } else {
                    if (!veKratos && dist > 175 && !reg.esSombraFase2) reg.enCombate = false;
                    reg.sprite.setVelocity(0, 0);
                }

                if (dist <= reg.modelo.rangoAtaque && reg.cooldownGolpe <= 0 && veKratos) {
                    reg.enCombate = true;
                    this.escena.tiempoCombateActivo = 5.5;
                    reg.contadorGolpes += 1;
                    const esImbloqueable = Boolean(reg.modelo.esJefe && reg.contadorGolpes % 3 === 0);
                    reg.ataqueImbloqueable = esImbloqueable;
                    reg.estadoAtaque = 'telegrafo';
                    reg.timerAtaque = esImbloqueable ? 0.68 : (reg.modelo.esJefe ? 0.52 : 0.44);
                    reg.sprite.setVelocity(0, 0);
                    reg.sprite.setTint(esImbloqueable ? 0xef4444 : 0xfef08a);

                    const aviso = this.escena.add.circle(
                        reg.sprite.x,
                        reg.sprite.y,
                        reg.modelo.esJefe ? 36 : 24,
                        esImbloqueable ? 0xef4444 : 0xfacc15,
                        0.24
                    ).setDepth(this.escena.enFase2SubJefeAlf ? 40 : 17);
                    aviso.setStrokeStyle(2.5, esImbloqueable ? 0xef4444 : 0xfacc15, 0.95);
                    reg.avisoGolpeVisual = aviso;
                    this.escena.mostrarTextoFlotante(
                        reg.sprite.x,
                        reg.sprite.y - (reg.modelo.esJefe ? 42 : 28),
                        esImbloqueable ? '🔴 ¡IMBLOQUEABLE!' : '🟡 ¡ATACA!',
                        esImbloqueable ? '#f87171' : '#facc15'
                    );
                }
            }

            if (reg.ojoAura) {
                reg.ojoAura.setPosition(reg.sprite.x, reg.sprite.y - 4);
                reg.ojoAura.setVisible(reg.sprite.visible && !reg.ocultoEnOscuridad);
            }
            const offsetBar = reg.modelo.esJefe ? 38 : 22;
            const anchoBar = reg.modelo.esJefe ? 54 : 28;
            const ratio = Math.max(0, reg.modelo.vidaActual / reg.modelo.vidaMax);
            reg.barraBg.setVisible(!reg.ocultoEnOscuridad);
            reg.barraFg.setVisible(!reg.ocultoEnOscuridad);
            reg.barraBg.setPosition(reg.sprite.x, reg.sprite.y - offsetBar);
            reg.barraFg.setPosition(reg.sprite.x - (anchoBar * (1 - ratio)) / 2, reg.sprite.y - offsetBar);
            reg.barraFg.width = anchoBar * ratio;
        }
    }

    actualizarSubJefeLuz(reg, dt, delta, dist) {
        reg.enCombate = true;
        this.escena.tiempoCombateActivo = 5.5;
        const ang = Phaser.Math.Angle.Between(reg.sprite.x, reg.sprite.y, this.escena.spriteKratos.x, this.escena.spriteKratos.y);
        reg.sprite.setFlipX(Math.cos(ang) < 0);

        const soloViva = this.escena.enemigosLista.filter((e) => e.modelo && e.modelo.esJefe && e.modelo.estaVivo()).length === 1;
        reg.strafeTimer -= delta;
        if (reg.strafeTimer <= 0) {
            reg.strafeDir *= -1;
            reg.strafeTimer = 1400;
        }

        if (reg.estadoSubJefe === 'cast_rayos' || reg.estadoSubJefe === 'cast_pilar' || reg.estadoSubJefe === 'cast_rafaga') {
            reg.timerSubJefe -= dt;
            reg.sprite.setVelocity(0, 0);
            if (reg.avisoVisual && reg.avisoVisual[0]) {
                reg.avisoVisual[0].setPosition(reg.sprite.x, reg.sprite.y);
                reg.avisoVisual[0].setScale(0.9 + 0.24 * Math.abs(Math.sin(this.escena.time.now * 0.025)));
            }
            if (reg.timerSubJefe <= 0) {
                const modo = reg.estadoSubJefe;
                this.limpiarAvisosEnemigo(reg);
                reg.sprite.clearTint();
                reg.cooldownSubJefe = soloViva ? 1.45 : 2.05;

                if (modo === 'cast_rayos') {
                    this.invocarRayosLuzCielo(soloViva ? 7 : 5, reg.modelo.dano || 22);
                } else if (modo === 'cast_pilar') {
                    this.invocarPilarSolar((reg.modelo.dano || 22) + 6);
                } else {
                    SFX.flechaAtreus();
                    [-0.24, 0, 0.24].forEach((offset) => {
                        const a = ang + offset;
                        const orbe = this.escena.add.image(reg.sprite.x, reg.sprite.y, 'tex_orbe_luz').setDepth(23).setScale(1.15);
                        this.escena.proyectilesEnemigos.push({
                            sprite: orbe,
                            vx: Math.cos(a) * 230,
                            vy: Math.sin(a) * 230,
                            dano: Math.max(14, Math.round((reg.modelo.dano || 22) * 0.85)),
                            colorChispas: 0xfde047,
                            colorTexto: '#fef08a',
                            icono: '✨'
                        });
                    });
                }
            }
            return;
        }

        if (dist < 135) {
            reg.sprite.setVelocity(-Math.cos(ang) * reg.modelo.velocidad, -Math.sin(ang) * reg.modelo.velocidad);
        } else if (dist > 225) {
            reg.sprite.setVelocity(Math.cos(ang) * reg.modelo.velocidad * 0.92, Math.sin(ang) * reg.modelo.velocidad * 0.92);
        } else {
            const angStrafe = ang + (Math.PI / 2) * reg.strafeDir;
            reg.sprite.setVelocity(Math.cos(angStrafe) * reg.modelo.velocidad * 0.86, Math.sin(angStrafe) * reg.modelo.velocidad * 0.86);
        }

        reg.cooldownSubJefe -= dt;
        if (reg.cooldownSubJefe <= 0) {
            this.limpiarAvisosValquiria(reg);
            reg.avisoVisual = [];
            reg.sprite.setVelocity(0, 0);
            const patron = reg.indicePatronSubJefe % 3;
            reg.indicePatronSubJefe += 1;

            if (patron === 0) {
                reg.estadoSubJefe = 'cast_rayos';
                reg.timerSubJefe = 0.50;
                reg.sprite.setTint(0xfef08a);
                const halo = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 38, 0xfde047, 0.22).setDepth(17);
                halo.setStrokeStyle(2.5, 0x67e8f9, 0.95);
                reg.avisoVisual.push(halo);
                this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 44, '✨ ¡LLUVIA DE LUZ CELESTIAL!', '#fef08a');
            } else if (patron === 1) {
                reg.estadoSubJefe = 'cast_pilar';
                reg.timerSubJefe = 0.48;
                reg.sprite.setTint(0x67e8f9);
                const halo = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 40, 0x67e8f9, 0.24).setDepth(17);
                halo.setStrokeStyle(2.5, 0xfde047, 0.95);
                reg.avisoVisual.push(halo);
                this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 44, '☀️ ¡COLUMNA SOLAR!', '#67e8f9');
            } else {
                reg.estadoSubJefe = 'cast_rafaga';
                reg.timerSubJefe = 0.46;
                reg.sprite.setTint(0xfde68a);
                const halo = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 34, 0x99f6e4, 0.22).setDepth(17);
                halo.setStrokeStyle(2.2, 0xfacc15, 0.95);
                reg.avisoVisual.push(halo);
                this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 44, '🌟 ¡RÁFAGA FEÉRICA!', '#99f6e4');
            }
        }
    }

    actualizarSubJefeOscuro(reg, dt, delta, dist) {
        if (reg.enFase2SubJefe) {
            this.actualizarSubJefeOscuroFase2(reg, dt, delta, dist);
            return;
        }
        reg.enCombate = true;
        this.escena.tiempoCombateActivo = 5.5;
        const soloVivo = this.escena.enemigosLista.filter((e) => e.modelo && e.modelo.esJefe && e.modelo.estaVivo()).length === 1;

        if (reg.estadoSubJefe === 'carga_tajo') {
            reg.timerSubJefe -= dt;
            reg.sprite.setVelocity(0, 0);
            if (reg.avisoGolpeVisual) {
                reg.avisoGolpeVisual.setPosition(reg.sprite.x, reg.sprite.y);
                reg.avisoGolpeVisual.setScale(0.86 + 0.22 * Math.abs(Math.sin(this.escena.time.now * 0.025)));
            }
            if (reg.timerSubJefe <= 0) {
                this.limpiarAvisosEnemigo(reg);
                reg.sprite.clearTint();
                reg.cooldownSubJefe = soloVivo ? 1.15 : 1.55;
                const onda = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 58, 0xa855f7, 0.28).setDepth(17);
                this.escena.tweens.add({ targets: onda, alpha: 0, scale: 1.25, duration: 210, onComplete: () => onda.destroy() });
                if (dist <= 76) {
                    this.resolverImpactoFisicoEnKratos(reg, reg.modelo.realizarAtaque(), false, '⚔️');
                    if (!this.escena.kratos.estaVivo()) return;
                }
            }
            return;
        }

        if (reg.estadoSubJefe === 'carga_dash_oscuro') {
            reg.timerSubJefe -= dt;
            reg.sprite.setVelocity(0, 0);
            if (reg.timerSubJefe > 0.42) {
                reg.subTargetX = this.escena.spriteKratos.x;
                reg.subTargetY = this.escena.spriteKratos.y;
            }
            const angDash = Phaser.Math.Angle.Between(reg.sprite.x, reg.sprite.y, reg.subTargetX, reg.subTargetY);
            reg.sprite.setFlipX(Math.cos(angDash) < 0);
            const gfx = reg.avisoVisual && reg.avisoVisual[0];
            if (gfx && gfx.clear) {
                const ex = reg.sprite.x + Math.cos(angDash) * 190;
                const ey = reg.sprite.y + Math.sin(angDash) * 190;
                gfx.clear();
                gfx.lineStyle(22, 0xef4444, 0.24);
                gfx.lineBetween(reg.sprite.x, reg.sprite.y, ex, ey);
                gfx.lineStyle(3, 0xf87171, 0.9);
                gfx.lineBetween(reg.sprite.x, reg.sprite.y, ex, ey);
            }
            if (reg.timerSubJefe <= 0) {
                this.limpiarAvisosValquiria(reg);
                reg.estadoSubJefe = 'dash_oscuro';
                reg.timerSubJefe = 0.44;
                reg.subGolpeoDash = false;
                const velDash = soloVivo ? 350 : 315;
                reg.subDashVx = Math.cos(angDash) * velDash;
                reg.subDashVy = Math.sin(angDash) * velDash;
                reg.sprite.setTint(0xc084fc);
                SFX.espadaOlimpo();
            }
            return;
        }

        if (reg.estadoSubJefe === 'dash_oscuro') {
            reg.timerSubJefe -= dt;
            reg.sprite.setVelocity(reg.subDashVx, reg.subDashVy);
            if (Math.random() < 0.45) {
                const estela = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 16, 0x9333ea, 0.35).setDepth(17);
                this.escena.tweens.add({ targets: estela, alpha: 0, scale: 0.4, duration: 190, onComplete: () => estela.destroy() });
            }
            if (!reg.subGolpeoDash && dist <= 32) {
                reg.subGolpeoDash = true;
                this.resolverImpactoFisicoEnKratos(reg, reg.modelo.realizarAtaque() + 4, true, '🌑');
                if (!this.escena.kratos.estaVivo()) return;
            }
            const chocoMuro = reg.sprite.body && (reg.sprite.body.blocked.left || reg.sprite.body.blocked.right || reg.sprite.body.blocked.up || reg.sprite.body.blocked.down);
            if (reg.timerSubJefe <= 0 || chocoMuro) {
                reg.sprite.setVelocity(0, 0);
                reg.sprite.clearTint();
                reg.estadoSubJefe = 'recuperacion';
                reg.timerSubJefe = 0.68;
            }
            return;
        }

        if (reg.estadoSubJefe === 'carga_sismo') {
            reg.timerSubJefe -= dt;
            reg.sprite.setVelocity(0, 0);
            const anilloInt = reg.avisoVisual && reg.avisoVisual[1];
            if (anilloInt) {
                const prog = Math.min(1, 1 - Math.max(0, reg.timerSubJefe) / 0.92);
                anilloInt.setScale(0.18 + 0.82 * prog);
            }
            if (reg.timerSubJefe <= 0) {
                this.limpiarAvisosValquiria(reg);
                reg.sprite.clearTint();
                SFX.golpeHacha();
                this.escena.cameras.main.shake(210, 0.011);

                const onda = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 82, 0xa855f7, 0.34).setDepth(15);
                onda.setStrokeStyle(3.5, 0xf43f5e, 0.95);
                this.escena.tweens.add({ targets: onda, alpha: 0, scale: 1.24, duration: 360, onComplete: () => onda.destroy() });

                const grietas = this.escena.add.graphics().setDepth(14);
                grietas.lineStyle(2.2, 0xd8b4fe, 0.85);
                for (let k = 0; k < 8; k++) {
                    const a = (Math.PI * 2 * k) / 8;
                    grietas.lineBetween(reg.sprite.x + Math.cos(a) * 14, reg.sprite.y + Math.sin(a) * 14, reg.sprite.x + Math.cos(a) * 76, reg.sprite.y + Math.sin(a) * 76);
                }
                this.escena.tweens.add({ targets: grietas, alpha: 0, duration: 480, onComplete: () => grietas.destroy() });

                if (dist <= 82) {
                    this.resolverImpactoFisicoEnKratos(reg, reg.modelo.realizarAtaque() + 6, true, '💥');
                    if (!this.escena.kratos.estaVivo()) return;
                }
                reg.estadoSubJefe = 'recuperacion';
                reg.timerSubJefe = 0.72;
            }
            return;
        }

        if (reg.estadoSubJefe === 'recuperacion') {
            reg.timerSubJefe -= dt;
            reg.sprite.setVelocity(0, 0);
            if (reg.timerSubJefe <= 0) {
                reg.estadoSubJefe = 'idle';
                reg.cooldownSubJefe = soloVivo ? 1.15 : 1.65;
            }
            return;
        }

        const ang = Phaser.Math.Angle.Between(reg.sprite.x, reg.sprite.y, this.escena.spriteKratos.x, this.escena.spriteKratos.y);
        reg.sprite.setFlipX(Math.cos(ang) < 0);
        if (dist > 52) {
            reg.sprite.setVelocity(Math.cos(ang) * reg.modelo.velocidad, Math.sin(ang) * reg.modelo.velocidad);
        } else {
            reg.sprite.setVelocity(0, 0);
        }

        reg.cooldownSubJefe -= dt;
        if (reg.cooldownSubJefe <= 0) {
            this.limpiarAvisosValquiria(reg);
            reg.avisoVisual = [];
            let patron = reg.indicePatronSubJefe % 3;
            if (patron === 0 && dist > 96) patron = 1;
            reg.indicePatronSubJefe += 1;
            reg.sprite.setVelocity(0, 0);

            if (patron === 0) {
                reg.estadoSubJefe = 'carga_tajo';
                reg.timerSubJefe = 0.56;
                reg.sprite.setTint(0xfef08a);
                const aviso = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 40, 0xfacc15, 0.24).setDepth(17);
                aviso.setStrokeStyle(2.6, 0xfacc15, 0.96);
                reg.avisoGolpeVisual = aviso;
                this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 44, '🟡 ¡TAJO SOMBRÍO!', '#facc15');
            } else if (patron === 1) {
                reg.estadoSubJefe = 'carga_dash_oscuro';
                reg.timerSubJefe = 0.85;
                reg.subTargetX = this.escena.spriteKratos.x;
                reg.subTargetY = this.escena.spriteKratos.y;
                reg.sprite.setTint(0xf43f5e);
                const gfx = this.escena.add.graphics().setDepth(15);
                reg.avisoVisual.push(gfx);
                this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 44, '🔴 ¡EMBESTIDA UMBRÍA!', '#fb7185');
            } else {
                reg.estadoSubJefe = 'carga_sismo';
                reg.timerSubJefe = 0.92;
                reg.sprite.setTint(0xe879f9);
                const anilloExt = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 82, 0x7e22ce, 0.2).setDepth(14);
                anilloExt.setStrokeStyle(2.5, 0xf43f5e, 0.95);
                const anilloInt = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 82, 0xc084fc, 0.26).setDepth(15).setScale(0.18);
                reg.avisoVisual.push(anilloExt, anilloInt);
                this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 46, '🔴 ¡ESQUIVA EL SUELO!', '#e879f9');
            }
        }
    }

    invocarRayosLuzCielo(cantidad, dano = 22) {
        SFX.flechaAtreus();
        for (let i = 0; i < cantidad; i++) {
            let tx;
            let ty;
            if (i === 0) {
                tx = Phaser.Math.Clamp(this.escena.spriteKratos.x, 120, 584);
                ty = Phaser.Math.Clamp(this.escena.spriteKratos.y, 88, 424);
            } else {
                let col = Phaser.Math.Between(4, 17);
                let fila = Phaser.Math.Between(3, 12);
                for (let tries = 0; tries < 10; tries++) {
                    if (MAPA_SALA_JEFE[fila] && MAPA_SALA_JEFE[fila][col] === 0) break;
                    col = Phaser.Math.Between(4, 17);
                    fila = Phaser.Math.Between(3, 12);
                }
                tx = col * TILE_SIZE + TILE_SIZE / 2 + Phaser.Math.Between(-8, 8);
                ty = fila * TILE_SIZE + TILE_SIZE / 2 + Phaser.Math.Between(-8, 8);
            }

            const anilloExt = this.escena.add.circle(tx, ty, 28, 0x0ea5e9, 0.16).setDepth(14);
            anilloExt.setStrokeStyle(2.2, 0xfde047, 0.95);
            const anilloInt = this.escena.add.circle(tx, ty, 28, 0x99f6e4, 0.28).setDepth(15).setScale(0.16);
            const hazGuia = this.escena.add.rectangle(tx, ty - 115, 6, 230, 0x67e8f9, 0.22).setDepth(16);

            this.escena.ataquesLuzCielo.push({
                tipo: 'rayo',
                x: tx,
                y: ty,
                radio: 30,
                tiempoTotal: 0.95 + i * 0.08,
                tiempoRestante: 0.95 + i * 0.08,
                tiempoSigue: 0,
                dano,
                anilloExt,
                anilloInt,
                hazGuia
            });
        }
    }

    invocarPilarSolar(dano = 28) {
        SFX.espadaOlimpo();
        const tx = Phaser.Math.Clamp(this.escena.spriteKratos.x, 126, 578);
        const ty = Phaser.Math.Clamp(this.escena.spriteKratos.y, 94, 418);
        const radio = 54;

        const anilloExt = this.escena.add.circle(tx, ty, radio, 0xfacc15, 0.15).setDepth(14);
        anilloExt.setStrokeStyle(2.8, 0x67e8f9, 0.96);
        const anilloInt = this.escena.add.circle(tx, ty, radio, 0xfef08a, 0.26).setDepth(15).setScale(0.16);
        const hazGuia = this.escena.add.rectangle(tx, ty - 120, 14, 240, 0xfde047, 0.2).setDepth(16);

        this.escena.ataquesLuzCielo.push({
            tipo: 'pilar',
            x: tx,
            y: ty,
            radio,
            tiempoTotal: 1.05,
            tiempoRestante: 1.05,
            tiempoSigue: 0.42,
            dano,
            anilloExt,
            anilloInt,
            hazGuia
        });
    }

    limpiarAtaquesLuzCielo() {
        if (!this.escena.ataquesLuzCielo || this.escena.ataquesLuzCielo.length === 0) {
            this.escena.ataquesLuzCielo = [];
            return;
        }
        this.escena.ataquesLuzCielo.forEach((a) => {
            if (a.anilloExt) a.anilloExt.destroy();
            if (a.anilloInt) a.anilloInt.destroy();
            if (a.hazGuia) a.hazGuia.destroy();
        });
        this.escena.ataquesLuzCielo = [];
    }

    actualizarAtaquesLuzCielo(dt) {
        if (!this.escena.ataquesLuzCielo || this.escena.ataquesLuzCielo.length === 0) return;
        const activos = [];
        for (const a of this.escena.ataquesLuzCielo) {
            a.tiempoRestante -= dt;
            if (a.tiempoSigue > 0) {
                a.tiempoSigue -= dt;
                const ang = Phaser.Math.Angle.Between(a.x, a.y, this.escena.spriteKratos.x, this.escena.spriteKratos.y);
                a.x = Phaser.Math.Clamp(a.x + Math.cos(ang) * 52 * dt, 126, 578);
                a.y = Phaser.Math.Clamp(a.y + Math.sin(ang) * 52 * dt, 94, 418);
                a.anilloExt.setPosition(a.x, a.y);
                a.anilloInt.setPosition(a.x, a.y);
                a.hazGuia.setPosition(a.x, a.y - 120);
            }

            const prog = Math.min(1, 1 - Math.max(0, a.tiempoRestante) / a.tiempoTotal);
            a.anilloInt.setScale(0.16 + 0.84 * prog);
            a.hazGuia.setAlpha(0.16 + 0.42 * prog);

            if (a.tiempoRestante <= 0) {
                a.anilloExt.destroy();
                a.anilloInt.destroy();
                a.hazGuia.destroy();

                const esPilar = a.tipo === 'pilar';
                const rayoImg = this.escena.add.image(a.x, a.y - 52, 'tex_rayo_luz')
                    .setDepth(27)
                    .setScale(esPilar ? 2.1 : 1.2, esPilar ? 1.55 : 1.15);
                rayoImg.setBlendMode(Phaser.BlendModes.ADD);
                const destello = this.escena.add.circle(a.x, a.y, a.radio, esPilar ? 0xfde047 : 0x67e8f9, 0.56).setDepth(24);
                destello.setBlendMode(Phaser.BlendModes.ADD);
                this.escena.tweens.add({ targets: rayoImg, alpha: 0, scaleX: esPilar ? 2.5 : 1.5, duration: 280, onComplete: () => rayoImg.destroy() });
                this.escena.tweens.add({ targets: destello, alpha: 0, scale: 1.32, duration: 260, onComplete: () => destello.destroy() });
                this.escena.cameras.main.shake(esPilar ? 160 : 80, esPilar ? 0.008 : 0.003);

                const distK = Phaser.Math.Distance.Between(a.x, a.y, this.escena.spriteKratos.x, this.escena.spriteKratos.y);
                if (distK <= a.radio + 3) {
                    this.escena.tiempoCombateActivo = 5.5;
                    const mitigado = Math.max(3, a.dano - Math.floor(this.escena.kratos.armaduraTotal * 0.25));
                    const final = this.escena.furiaActiva ? Math.max(1, Math.floor(mitigado * 0.5)) : mitigado;
                    this.escena.kratos.recibirDano(final);
                    SFX.recibirDano();
                    this.escena.mostrarTextoFlotante(this.escena.spriteKratos.x, this.escena.spriteKratos.y - 26, `-${final} ${esPilar ? '☀️' : '✨'}`, '#fef08a');
                    UI.actualizarPaneles(this.escena);
                    if (!this.escena.kratos.estaVivo()) {
                        this.escena.mostrarModalFin(false);
                        return;
                    }
                }
            } else {
                activos.push(a);
            }
        }
        this.escena.ataquesLuzCielo = activos;
    }

    obtenerPuntoAparicionOscuro(minDist = 90, maxDist = 175) {
        for (let tries = 0; tries < 36; tries++) {
            const col = Phaser.Math.Between(4, 17);
            const fila = Phaser.Math.Between(3, 12);
            if (!MAPA_SALA_JEFE[fila] || MAPA_SALA_JEFE[fila][col] !== 0) continue;
            const px = col * TILE_SIZE + TILE_SIZE / 2;
            const py = fila * TILE_SIZE + TILE_SIZE / 2;
            const d = Phaser.Math.Distance.Between(px, py, this.escena.spriteKratos.x, this.escena.spriteKratos.y);
            if (d >= minDist && d <= maxDist) {
                return { col, fila, x: px, y: py };
            }
        }
        return { col: 11, fila: 4, x: 11 * TILE_SIZE + 16, y: 4 * TILE_SIZE + 16 };
    }

    iniciarTransicionFase2SubJefeAlfheim(cuerpoX, cuerpoY, flipCuerpo, regUmbrael) {
        if (this.escena.enTransicionJefe) return;
        this.escena.enTransicionJefe = true;
        const idTrans = (this.escena._idTransicionSubJefeAlf = (this.escena._idTransicionSubJefeAlf || 0) + 1);
        const activo = () => this.escena.scene && this.escena.scene.isActive() && this.escena._idTransicionSubJefeAlf === idTrans;

        this.escena.proyectilesEnemigos.forEach((p) => { if (p.sprite) p.sprite.destroy(); });
        this.escena.proyectilesEnemigos = [];
        this.limpiarAvisosEnemigo(regUmbrael);

        regUmbrael.sprite.setVelocity(0, 0);
        regUmbrael.sprite.clearTint();
        if (regUmbrael.sprite.body) regUmbrael.sprite.body.checkCollision.none = true;
        regUmbrael.barraBg.setVisible(false);
        regUmbrael.barraFg.setVisible(false);
        this.escena.spriteKratos.setVelocity(0, 0);
        if (this.escena.spriteKratos.body) this.escena.spriteKratos.body.checkCollision.none = true;

        const cuerpo = this.escena.add.sprite(cuerpoX, cuerpoY, 'tex_cuerpo_elfa_luz').setDepth(17).setFlipX(flipCuerpo);
        const luzCuerpo = this.escena.add.circle(cuerpoX, cuerpoY, 34, 0xfef08a, 0.34).setDepth(16).setBlendMode(Phaser.BlendModes.ADD);
        this.escena.tweens.add({ targets: luzCuerpo, alpha: 0.14, scale: 1.15, duration: 500, yoyo: true, repeat: -1 });

        const destX = Phaser.Math.Clamp(cuerpoX + (regUmbrael.sprite.x < cuerpoX ? -26 : 26), 112, 592);
        const destY = Phaser.Math.Clamp(cuerpoY + 4, 84, 412);
        regUmbrael.sprite.setFlipX(destX < regUmbrael.sprite.x);

        this.escena.mostrarTextoFlotante(regUmbrael.sprite.x, regUmbrael.sprite.y - 38, '🌑 ...¿Áurea...?', '#d8b4fe');
        UI.log('🌑 Umbrael observa caer a Áurea y se acerca lentamente a su cuerpo...', 'warn');

        const distPaso = Phaser.Math.Distance.Between(regUmbrael.sprite.x, regUmbrael.sprite.y, destX, destY);
        const durCamino = Math.max(520, Math.min(1050, Math.round(distPaso * 4.4)));

        const pasosEvt = this.escena.time.addEvent({
            delay: 130,
            repeat: 7,
            callback: () => {
                if (!activo() || !regUmbrael.sprite) return;
                const tr = this.escena.add.circle(regUmbrael.sprite.x, regUmbrael.sprite.y + 12, 8, 0x7e22ce, 0.38).setDepth(16);
                this.escena.tweens.add({ targets: tr, alpha: 0, scale: 1.5, duration: 280, onComplete: () => tr.destroy() });
            }
        });

        // Paso 1: Umbrael camina hacia el cuerpo de Áurea
        this.escena.tweens.add({
            targets: regUmbrael.sprite,
            x: destX,
            y: destY,
            duration: durCamino,
            ease: 'Sine.easeInOut',
            onComplete: () => {
                if (pasosEvt) pasosEvt.remove(false);
                if (!activo()) return;

                regUmbrael.sprite.setFlipX(cuerpoX < regUmbrael.sprite.x);
                this.escena.tweens.killTweensOf(luzCuerpo);
                this.escena.tweens.add({ targets: luzCuerpo, alpha: 0, scale: 0.3, duration: 420 });

                // Paso 2: Estallido de duelo y rabia junto al cuerpo
                this.escena.time.delayedCall(420, () => {
                    if (!activo()) return;
                    SFX.furiaEspartana();
                    SFX.golpeHacha();
                    this.escena.cameras.main.shake(320, 0.015);
                    regUmbrael.sprite.setTint(0xf43f5e);
                    this.escena.mostrarTextoFlotante(regUmbrael.sprite.x, regUmbrael.sprite.y - 44, '🖤 ¡PAGARÁS EN LAS TINIEBLAS!', '#f43f5e');

                    const onda = this.escena.add.circle(regUmbrael.sprite.x, regUmbrael.sprite.y, 26, 0x7e22ce, 0.55).setDepth(24);
                    onda.setStrokeStyle(3, 0xf43f5e, 0.95);
                    this.escena.tweens.add({ targets: onda, alpha: 0, scale: 5.5, duration: 540, onComplete: () => onda.destroy() });

                    // Paso 3: Todo se vuelve negro y nace el Eclipse Negro
                    this.escena.time.delayedCall(380, () => {
                        if (!activo()) return;
                        const cortina = this.escena.add.rectangle(352, 256, COLS * TILE_SIZE, FILAS * TILE_SIZE, 0x000000, 0).setDepth(48);
                        this.escena.tweens.add({
                            targets: cortina,
                            alpha: 0.97,
                            duration: 420,
                            onComplete: () => {
                                if (!activo()) return;

                                // Extinguir luces claras de Fase 1
                                if (this.escena.lucesFase1Alf) {
                                    this.escena.lucesFase1Alf.forEach((l) => { if (l && l.destroy) l.destroy(); });
                                    this.escena.lucesFase1Alf = [];
                                }
                                if (luzCuerpo && luzCuerpo.destroy) luzCuerpo.destroy();
                                if (cuerpo && cuerpo.destroy) {
                                    for (let p = 0; p < 8; p++) {
                                        const ceniza = this.escena.add.circle(cuerpo.x + Phaser.Math.Between(-16, 16), cuerpo.y + Phaser.Math.Between(-8, 8), 3, 0xc084fc, 0.85).setDepth(41);
                                        this.escena.tweens.add({ targets: ceniza, y: ceniza.y - 24, alpha: 0, duration: 750, onComplete: () => ceniza.destroy() });
                                    }
                                    cuerpo.destroy();
                                }

                                // Arena sumida en oscuridad corrompida
                                this.escena.enFase2SubJefeAlf = true;
                                this.escena.cameras.main.setBackgroundColor('#030008');

                                const gNegro = this.escena.add.graphics().setDepth(15);
                                gNegro.fillStyle(0x04010a, 0.68);
                                gNegro.fillRect(TILE_SIZE * 3, TILE_SIZE * 2, TILE_SIZE * 16, TILE_SIZE * 12);
                                gNegro.lineStyle(2, 0x9333ea, 0.72);
                                gNegro.strokeCircle(352, 256, 52);
                                gNegro.lineStyle(2.2, 0xf43f5e, 0.82);
                                for (let k = 0; k < 10; k++) {
                                    const a = (Math.PI * 2 * k) / 10;
                                    gNegro.lineBetween(352 + Math.cos(a) * 20, 256 + Math.sin(a) * 20, 352 + Math.cos(a) * 145, 256 + Math.sin(a) * 125);
                                }
                                this.escena.capaEclipseNegro = gNegro;

                                // Transformación de Umbrael al 100% de vida con estética de furia
                                regUmbrael.enFase2SubJefe = true;
                                regUmbrael.ocultoEnOscuridad = false;
                                regUmbrael.estadoSubJefe = 'idle';
                                regUmbrael.cooldownSubJefe = 1.05;
                                regUmbrael.indicePatronSubJefe = 0;
                                regUmbrael.modelo.nombre = 'Umbrael, Señor del Eclipse Negro';
                                regUmbrael.modelo.vidaMax = 440;
                                regUmbrael.modelo.vidaActual = 440;
                                regUmbrael.modelo.velocidad = 88;
                                regUmbrael.modelo.dano = 32;
                                regUmbrael.sprite.setTint(0xfda4af);
                                regUmbrael.barraBg.setDepth(40).setVisible(true);
                                regUmbrael.barraFg.setDepth(41).setFillStyle(0xe11d48).setVisible(true);
                                regUmbrael.barraFg.width = 54;
                                regUmbrael.ojoAura = this.escena.add.circle(regUmbrael.sprite.x, regUmbrael.sprite.y - 4, 15, 0xf43f5e, 0.48)
                                    .setDepth(41)
                                    .setBlendMode(Phaser.BlendModes.ADD);

                                // Oscuridad abisal alrededor de Kratos (aura visible + ojos/avisos brillando)
                                this.escena.rtPenumbra = this.escena.add.renderTexture(0, 0, COLS * TILE_SIZE, FILAS * TILE_SIZE).setOrigin(0, 0).setDepth(39);
                                this.escena.actualizarIluminacionKratos();

                                UI.log('🌑 ¡FASE 2: ECLIPSE NEGRO! La arena se sume en las tinieblas y Umbrael libera toda su furia.', 'err');
                                UI.actualizarPaneles(this.escena);

                                const banner = this.escena.add.text(352, 160, '🌑 FASE 2: ECLIPSE NEGRO', {
                                    fontFamily: 'Cinzel, serif',
                                    fontSize: '21px',
                                    fontStyle: 'bold',
                                    color: '#fda4af',
                                    stroke: '#09020f',
                                    strokeThickness: 6
                                }).setOrigin(0.5).setDepth(50);

                                this.escena.tweens.add({
                                    targets: cortina,
                                    alpha: 0,
                                    duration: 520,
                                    onComplete: () => cortina.destroy()
                                });
                                this.escena.tweens.add({
                                    targets: banner,
                                    alpha: 0,
                                    y: 140,
                                    delay: 900,
                                    duration: 550,
                                    onComplete: () => banner.destroy()
                                });

                                this.escena.time.delayedCall(340, () => {
                                    if (!activo()) return;
                                    if (this.escena.spriteKratos && this.escena.spriteKratos.body) this.escena.spriteKratos.body.checkCollision.none = false;
                                    if (regUmbrael.sprite && regUmbrael.sprite.body) regUmbrael.sprite.body.checkCollision.none = false;
                                    this.escena.enTransicionJefe = false;
                                });
                            }
                        });
                    });
                });
            }
        });
    }

    actualizarSubJefeOscuroFase2(reg, dt, delta, dist) {
        reg.enCombate = true;
        this.escena.tiempoCombateActivo = 5.5;
        if (reg.ojoAura) {
            reg.ojoAura.setPosition(reg.sprite.x, reg.sprite.y - 4);
            reg.ojoAura.setVisible(reg.sprite.visible && !reg.ocultoEnOscuridad);
        }

        if (reg.estadoSubJefe === 'fase2_pre_picos') {
            reg.timerSubJefe -= dt;
            reg.sprite.setVelocity(0, 0);
            if (reg.timerSubJefe <= 0) {
                const humo = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 24, 0x9333ea, 0.55).setDepth(41);
                this.escena.tweens.add({ targets: humo, alpha: 0, scale: 1.8, duration: 280, onComplete: () => humo.destroy() });
                reg.ocultoEnOscuridad = true;
                reg.sprite.setVisible(false).setVelocity(0, 0);
                if (reg.sprite.body) reg.sprite.body.checkCollision.none = true;
                reg.barraBg.setVisible(false);
                reg.barraFg.setVisible(false);
                if (reg.ojoAura) reg.ojoAura.setVisible(false);

                reg.estadoSubJefe = 'fase2_en_picos';
                reg.timerSubJefe = 2.35;
                reg.wavePicos2Enviada = false;
                this.invocarEspinasSueloOscuro('linea', reg.modelo.dano || 32);
            }
            return;
        }

        if (reg.estadoSubJefe === 'fase2_en_picos') {
            reg.timerSubJefe -= dt;
            reg.sprite.setVelocity(0, 0);
            if (!reg.wavePicos2Enviada && reg.timerSubJefe <= 1.2) {
                reg.wavePicos2Enviada = true;
                this.invocarEspinasSueloOscuro('anillo', reg.modelo.dano || 32);
            }
            if (reg.timerSubJefe <= 0) {
                const pt = this.obtenerPuntoAparicionOscuro(90, 145);
                reg.sprite.setPosition(pt.x, pt.y);
                reg.ocultoEnOscuridad = false;
                reg.sprite.setVisible(true).setTint(0xfda4af);
                if (reg.sprite.body) reg.sprite.body.checkCollision.none = false;
                reg.barraBg.setVisible(true);
                reg.barraFg.setVisible(true);
                if (reg.ojoAura) reg.ojoAura.setPosition(pt.x, pt.y - 4).setVisible(true);

                const brote = this.escena.add.circle(pt.x, pt.y, 28, 0xf43f5e, 0.55).setDepth(41);
                this.escena.tweens.add({ targets: brote, alpha: 0, scale: 1.7, duration: 280, onComplete: () => brote.destroy() });
                reg.estadoSubJefe = 'recuperacion';
                reg.timerSubJefe = 0.52;
            }
            return;
        }

        if (reg.estadoSubJefe === 'fase2_pre_sombras') {
            reg.timerSubJefe -= dt;
            reg.sprite.setVelocity(0, 0);
            if (reg.timerSubJefe <= 0) {
                const humo = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 28, 0xf43f5e, 0.55).setDepth(41);
                this.escena.tweens.add({ targets: humo, alpha: 0, scale: 2.0, duration: 320, onComplete: () => humo.destroy() });
                reg.ocultoEnOscuridad = true;
                reg.sprite.setVisible(false).setVelocity(0, 0);
                if (reg.sprite.body) reg.sprite.body.checkCollision.none = true;
                reg.barraBg.setVisible(false);
                reg.barraFg.setVisible(false);
                if (reg.ojoAura) reg.ojoAura.setVisible(false);

                reg.estadoSubJefe = 'fase2_en_sombras';
                reg.timerSubJefe = 0.5;
                this.invocarSombrasEclipse(3);
            }
            return;
        }

        if (reg.estadoSubJefe === 'fase2_en_sombras') {
            reg.sprite.setVelocity(0, 0);
            if (reg.timerSubJefe > 0) {
                reg.timerSubJefe -= dt;
                return;
            }
            const sombrasVivas = this.escena.enemigosLista.some((e) => e.esSombraFase2 && e.modelo && e.modelo.estaVivo());
            if (sombrasVivas) return;

            const pt = this.obtenerPuntoAparicionOscuro(90, 145);
            reg.sprite.setPosition(pt.x, pt.y);
            reg.ocultoEnOscuridad = false;
            reg.sprite.setVisible(true).setTint(0xfda4af);
            if (reg.sprite.body) reg.sprite.body.checkCollision.none = false;
            reg.barraBg.setVisible(true);
            reg.barraFg.setVisible(true);
            if (reg.ojoAura) reg.ojoAura.setPosition(pt.x, pt.y - 4).setVisible(true);

            SFX.furiaEspartana();
            this.escena.cameras.main.shake(200, 0.01);
            const auraRegreso = this.escena.add.circle(pt.x, pt.y, 38, 0xf43f5e, 0.52).setDepth(41);
            this.escena.tweens.add({ targets: auraRegreso, alpha: 0, scale: 1.7, duration: 320, onComplete: () => auraRegreso.destroy() });
            this.escena.mostrarTextoFlotante(pt.x, pt.y - 42, '🌑 ¡EL SEÑOR DEL ECLIPSE REGRESA!', '#fda4af');
            reg.estadoSubJefe = 'recuperacion';
            reg.timerSubJefe = 0.65;
            return;
        }

        if (reg.estadoSubJefe === 'carga_tajo') {
            reg.timerSubJefe -= dt;
            reg.sprite.setVelocity(0, 0);
            if (reg.avisoGolpeVisual) {
                reg.avisoGolpeVisual.setPosition(reg.sprite.x, reg.sprite.y);
                reg.avisoGolpeVisual.setScale(0.86 + 0.24 * Math.abs(Math.sin(this.escena.time.now * 0.028)));
            }
            if (reg.timerSubJefe <= 0) {
                this.limpiarAvisosEnemigo(reg);
                reg.sprite.setTint(0xfda4af);
                reg.cooldownSubJefe = 1.05;
                const onda = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 64, 0xe11d48, 0.34).setDepth(40);
                this.escena.tweens.add({ targets: onda, alpha: 0, scale: 1.25, duration: 210, onComplete: () => onda.destroy() });
                if (dist <= 82) {
                    this.resolverImpactoFisicoEnKratos(reg, reg.modelo.realizarAtaque(), false, '⚔️');
                    if (!this.escena.kratos.estaVivo()) return;
                }
            }
            return;
        }

        if (reg.estadoSubJefe === 'carga_dash_oscuro') {
            reg.timerSubJefe -= dt;
            reg.sprite.setVelocity(0, 0);
            if (reg.timerSubJefe > 0.34) {
                reg.subTargetX = this.escena.spriteKratos.x;
                reg.subTargetY = this.escena.spriteKratos.y;
            }
            const angDash = Phaser.Math.Angle.Between(reg.sprite.x, reg.sprite.y, reg.subTargetX, reg.subTargetY);
            reg.sprite.setFlipX(Math.cos(angDash) < 0);
            const gfx = reg.avisoVisual && reg.avisoVisual[0];
            if (gfx && gfx.clear) {
                const ex = reg.sprite.x + Math.cos(angDash) * 210;
                const ey = reg.sprite.y + Math.sin(angDash) * 210;
                gfx.clear();
                gfx.lineStyle(22, 0xe11d48, 0.28);
                gfx.lineBetween(reg.sprite.x, reg.sprite.y, ex, ey);
                gfx.lineStyle(3.2, 0xf87171, 0.96);
                gfx.lineBetween(reg.sprite.x, reg.sprite.y, ex, ey);
            }
            if (reg.timerSubJefe <= 0) {
                this.limpiarAvisosValquiria(reg);
                reg.estadoSubJefe = 'dash_oscuro';
                reg.timerSubJefe = 0.42;
                reg.subGolpeoDash = false;
                reg.subDashVx = Math.cos(angDash) * 375;
                reg.subDashVy = Math.sin(angDash) * 375;
                reg.sprite.setTint(0xf43f5e);
                SFX.espadaOlimpo();
            }
            return;
        }

        if (reg.estadoSubJefe === 'dash_oscuro') {
            reg.timerSubJefe -= dt;
            reg.sprite.setVelocity(reg.subDashVx, reg.subDashVy);
            if (Math.random() < 0.5) {
                const estela = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 17, 0xe11d48, 0.40).setDepth(40);
                this.escena.tweens.add({ targets: estela, alpha: 0, scale: 0.4, duration: 190, onComplete: () => estela.destroy() });
            }
            if (!reg.subGolpeoDash && dist <= 34) {
                reg.subGolpeoDash = true;
                this.resolverImpactoFisicoEnKratos(reg, reg.modelo.realizarAtaque() + 4, true, '🩸');
                if (!this.escena.kratos.estaVivo()) return;
            }
            const chocoMuro = reg.sprite.body && (reg.sprite.body.blocked.left || reg.sprite.body.blocked.right || reg.sprite.body.blocked.up || reg.sprite.body.blocked.down);
            if (reg.timerSubJefe <= 0 || chocoMuro) {
                reg.sprite.setVelocity(0, 0).setTint(0xfda4af);
                reg.estadoSubJefe = 'recuperacion';
                reg.timerSubJefe = 0.55;
            }
            return;
        }

        if (reg.estadoSubJefe === 'carga_sismo') {
            reg.timerSubJefe -= dt;
            reg.sprite.setVelocity(0, 0);
            const anilloInt = reg.avisoVisual && reg.avisoVisual[1];
            if (anilloInt) {
                const prog = Math.min(1, 1 - Math.max(0, reg.timerSubJefe) / 0.84);
                anilloInt.setScale(0.18 + 0.82 * prog);
            }
            if (reg.timerSubJefe <= 0) {
                this.limpiarAvisosValquiria(reg);
                reg.sprite.setTint(0xfda4af);
                SFX.golpeHacha();
                this.escena.cameras.main.shake(240, 0.013);

                const onda = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 92, 0x9333ea, 0.36).setDepth(41);
                onda.setStrokeStyle(3.5, 0xf43f5e, 0.98);
                this.escena.tweens.add({ targets: onda, alpha: 0, scale: 1.24, duration: 360, onComplete: () => onda.destroy() });

                const grietas = this.escena.add.graphics().setDepth(40);
                grietas.lineStyle(2.4, 0xf43f5e, 0.9);
                for (let k = 0; k < 10; k++) {
                    const a = (Math.PI * 2 * k) / 10;
                    grietas.lineBetween(reg.sprite.x + Math.cos(a) * 14, reg.sprite.y + Math.sin(a) * 14, reg.sprite.x + Math.cos(a) * 86, reg.sprite.y + Math.sin(a) * 86);
                }
                this.escena.tweens.add({ targets: grietas, alpha: 0, duration: 480, onComplete: () => grietas.destroy() });

                if (dist <= 92) {
                    this.resolverImpactoFisicoEnKratos(reg, reg.modelo.realizarAtaque() + 6, true, '💥');
                    if (!this.escena.kratos.estaVivo()) return;
                }
                reg.estadoSubJefe = 'recuperacion';
                reg.timerSubJefe = 0.58;
            }
            return;
        }

        if (reg.estadoSubJefe === 'recuperacion') {
            reg.timerSubJefe -= dt;
            reg.sprite.setVelocity(0, 0);
            if (reg.timerSubJefe <= 0) {
                reg.estadoSubJefe = 'idle';
                reg.cooldownSubJefe = 0.92;
            }
            return;
        }

        const ang = Phaser.Math.Angle.Between(reg.sprite.x, reg.sprite.y, this.escena.spriteKratos.x, this.escena.spriteKratos.y);
        reg.sprite.setFlipX(Math.cos(ang) < 0);
        if (dist > 52) {
            reg.sprite.setVelocity(Math.cos(ang) * reg.modelo.velocidad, Math.sin(ang) * reg.modelo.velocidad);
        } else {
            reg.sprite.setVelocity(0, 0);
        }

        reg.cooldownSubJefe -= dt;
        if (reg.cooldownSubJefe <= 0) {
            this.limpiarAvisosValquiria(reg);
            reg.avisoVisual = [];
            let patron = reg.indicePatronSubJefe % 5;
            if (patron === 0 && dist > 105) patron = 2;
            reg.indicePatronSubJefe += 1;
            reg.sprite.setVelocity(0, 0);

            if (patron === 0) {
                reg.estadoSubJefe = 'carga_tajo';
                reg.timerSubJefe = 0.46;
                reg.sprite.setTint(0xfef08a);
                const aviso = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 44, 0xfacc15, 0.28).setDepth(40);
                aviso.setStrokeStyle(2.8, 0xfacc15, 0.98);
                reg.avisoGolpeVisual = aviso;
                this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 44, '🟡 ¡TAJO DEL ECLIPSE!', '#facc15');
            } else if (patron === 1) {
                reg.estadoSubJefe = 'fase2_pre_picos';
                reg.timerSubJefe = 0.48;
                reg.sprite.setTint(0xc084fc);
                this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 44, '🌑 ¡LAS TINIEBLAS BROTAN DEL SUELO!', '#e879f9');
            } else if (patron === 2) {
                reg.estadoSubJefe = 'carga_dash_oscuro';
                reg.timerSubJefe = 0.70;
                reg.subTargetX = this.escena.spriteKratos.x;
                reg.subTargetY = this.escena.spriteKratos.y;
                reg.sprite.setTint(0xf43f5e);
                const gfx = this.escena.add.graphics().setDepth(40);
                reg.avisoVisual.push(gfx);
                this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 44, '🔴 ¡EMBESTIDA DEL ECLIPSE!', '#fb7185');
            } else if (patron === 3) {
                reg.estadoSubJefe = 'fase2_pre_sombras';
                reg.timerSubJefe = 0.55;
                reg.sprite.setTint(0x9333ea);
                this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 44, '👁️ ¡SURGID, SOMBRAS!', '#f43f5e');
            } else {
                reg.estadoSubJefe = 'carga_sismo';
                reg.timerSubJefe = 0.84;
                reg.sprite.setTint(0xe879f9);
                const anilloExt = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 92, 0x7e22ce, 0.24).setDepth(40);
                anilloExt.setStrokeStyle(2.8, 0xf43f5e, 0.98);
                const anilloInt = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 92, 0xf43f5e, 0.26).setDepth(40).setScale(0.18);
                reg.avisoVisual.push(anilloExt, anilloInt);
                this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 46, '🔴 ¡ABISMO SÍSMICO!', '#f43f5e');
            }
        }
    }

    invocarSombrasEclipse(cantidad = 3) {
        SFX.furiaEspartana();
        UI.log(`👁️ ¡Umbrael desapareció en la oscuridad! Elimina a las ${cantidad} Sombras para obligarlo a salir.`, 'warn');
        this.escena.mostrarTextoFlotante(this.escena.spriteKratos.x, this.escena.spriteKratos.y - 38, '👁️ ¡MATA A LAS 3 SOMBRAS!', '#f43f5e');
        for (let i = 0; i < cantidad; i++) {
            const pt = this.obtenerPuntoAparicionOscuro(95, 195);
            const spawnFx = this.escena.add.circle(pt.x, pt.y, 26, 0x7e22ce, 0.52).setDepth(40);
            spawnFx.setStrokeStyle(2.5, 0xf43f5e, 0.95);
            this.escena.tweens.add({ targets: spawnFx, alpha: 0, scale: 1.5, duration: 360, onComplete: () => spawnFx.destroy() });

            this.crearEnemigoEnMapa(pt.col, pt.fila, {
                tipo: 'Sombra de Umbrael',
                tex: 'tex_sombra_elfo',
                vida: 48,
                velocidad: 122,
                dano: 16,
                exp: 25,
                rango: 44,
                esSombraFase2: true
            }, false, 200 + i);
        }
    }

    invocarEspinasSueloOscuro(modo = 'linea', danoBase = 32) {
        SFX.golpeHacha();
        const kx = Phaser.Math.Clamp(this.escena.spriteKratos.x, 120, 584);
        const ky = Phaser.Math.Clamp(this.escena.spriteKratos.y, 88, 424);
        const puntos = [{ x: kx, y: ky }];

        if (modo === 'linea') {
            const baseAng = Math.random() * Math.PI * 2;
            for (let s = 1; s <= 4; s++) {
                const off = (s - 2.5) * 38;
                const tx = Phaser.Math.Clamp(kx + Math.cos(baseAng) * off, 120, 584);
                const ty = Phaser.Math.Clamp(ky + Math.sin(baseAng) * off, 88, 424);
                if (Math.abs(tx - kx) > 12 || Math.abs(ty - ky) > 12) {
                    puntos.push({ x: tx, y: ty });
                }
            }
        } else {
            for (let s = 0; s < 4; s++) {
                const a = (Math.PI * 2 * s) / 4 + 0.4;
                const tx = Phaser.Math.Clamp(kx + Math.cos(a) * 58, 120, 584);
                const ty = Phaser.Math.Clamp(ky + Math.sin(a) * 58, 88, 424);
                puntos.push({ x: tx, y: ty });
            }
        }

        const danoEspina = Math.max(22, danoBase - 6);
        puntos.forEach((pt, idx) => {
            const anilloExt = this.escena.add.circle(pt.x, pt.y, 28, 0x7e22ce, 0.24).setDepth(40);
            anilloExt.setStrokeStyle(2.4, 0xf43f5e, 0.98);
            const anilloInt = this.escena.add.circle(pt.x, pt.y, 28, 0xf43f5e, 0.34).setDepth(40).setScale(0.16);
            this.escena.espinasSueloOscuro.push({
                estado: 'aviso',
                x: pt.x,
                y: pt.y,
                radio: 29,
                dano: danoEspina,
                tiempoTotal: 0.78 + idx * 0.06,
                tiempoRestante: 0.78 + idx * 0.06,
                anilloExt,
                anilloInt,
                spritePua: null
            });
        });
    }

    limpiarEspinasSueloOscuro() {
        if (!this.escena.espinasSueloOscuro || this.escena.espinasSueloOscuro.length === 0) {
            this.escena.espinasSueloOscuro = [];
            return;
        }
        this.escena.espinasSueloOscuro.forEach((sp) => {
            if (sp.anilloExt) sp.anilloExt.destroy();
            if (sp.anilloInt) sp.anilloInt.destroy();
            if (sp.spritePua) sp.spritePua.destroy();
        });
        this.escena.espinasSueloOscuro = [];
    }

    actualizarEspinasSueloOscuro(dt) {
        if (!this.escena.espinasSueloOscuro || this.escena.espinasSueloOscuro.length === 0) return;
        const activas = [];
        for (const sp of this.escena.espinasSueloOscuro) {
            sp.tiempoRestante -= dt;
            if (sp.estado === 'aviso') {
                const prog = Math.min(1, 1 - Math.max(0, sp.tiempoRestante) / sp.tiempoTotal);
                sp.anilloInt.setScale(0.16 + 0.84 * prog);
                if (sp.tiempoRestante <= 0) {
                    sp.anilloExt.destroy();
                    sp.anilloInt.destroy();
                    sp.anilloExt = null;
                    sp.anilloInt = null;
                    sp.estado = 'brotada';
                    sp.tiempoRestante = 0.44;
                    sp.spritePua = this.escena.add.image(sp.x, sp.y - 12, 'tex_pua_oscura').setDepth(41).setScale(1, 0.25);
                    this.escena.tweens.add({ targets: sp.spritePua, scaleY: 1, duration: 110, ease: 'Back.easeOut' });

                    const estallido = this.escena.add.circle(sp.x, sp.y, sp.radio, 0xe11d48, 0.45).setDepth(40);
                    this.escena.tweens.add({ targets: estallido, alpha: 0, scale: 1.3, duration: 240, onComplete: () => estallido.destroy() });

                    const distK = Phaser.Math.Distance.Between(sp.x, sp.y, this.escena.spriteKratos.x, this.escena.spriteKratos.y);
                    if (distK <= sp.radio + 3) {
                        this.resolverImpactoFisicoEnKratos(null, sp.dano, true, '🩸');
                        if (!this.escena.kratos.estaVivo()) return;
                    }
                }
                activas.push(sp);
            } else if (sp.estado === 'brotada') {
                if (sp.tiempoRestante <= 0) {
                    if (sp.spritePua) sp.spritePua.destroy();
                } else {
                    if (sp.tiempoRestante < 0.16 && sp.spritePua) {
                        sp.spritePua.setAlpha(sp.tiempoRestante / 0.16);
                    }
                    activas.push(sp);
                }
            }
        }
        this.escena.espinasSueloOscuro = activas;
    }

    lanzarOrbeHielo(reg) {
        reg.enCombate = true;
        this.escena.tiempoCombateActivo = 5.5;
        const ang = Phaser.Math.Angle.Between(reg.sprite.x, reg.sprite.y, this.escena.spriteKratos.x, this.escena.spriteKratos.y);
        const orbe = this.escena.add.image(reg.sprite.x, reg.sprite.y, 'tex_orbe_hielo').setDepth(23);
        const destello = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 16, 0x38bdf8, 0.5).setDepth(24);
        this.escena.tweens.add({ targets: destello, alpha: 0, scale: 1.5, duration: 220, onComplete: () => destello.destroy() });
        SFX.flechaAtreus();

        this.escena.proyectilesEnemigos.push({
            sprite: orbe,
            vx: Math.cos(ang) * 195,
            vy: Math.sin(ang) * 195,
            dano: 16
        });
    }

    lanzarOrbeLuz(reg) {
        reg.enCombate = true;
        this.escena.tiempoCombateActivo = 5.5;
        const ang = Phaser.Math.Angle.Between(reg.sprite.x, reg.sprite.y, this.escena.spriteKratos.x, this.escena.spriteKratos.y);
        const orbe = this.escena.add.image(reg.sprite.x, reg.sprite.y, 'tex_orbe_luz').setDepth(23);
        const destello = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 15, 0xfef08a, 0.55).setDepth(24);
        this.escena.tweens.add({ targets: destello, alpha: 0, scale: 1.5, duration: 200, onComplete: () => destello.destroy() });
        SFX.flechaAtreus();

        this.escena.proyectilesEnemigos.push({
            sprite: orbe,
            vx: Math.cos(ang) * 235,
            vy: Math.sin(ang) * 235,
            dano: reg.modelo.dano || 16,
            colorChispas: 0xfacc15,
            colorTexto: '#fef08a',
            icono: '✨'
        });
    }

    invocarZonaCongelada() {
        const tx = Phaser.Math.Clamp(this.escena.spriteKratos.x, 128, 576);
        const ty = Phaser.Math.Clamp(this.escena.spriteKratos.y, 96, 416);
        const radio = 46;

        const anilloExt = this.escena.add.circle(tx, ty, radio, 0x0284c7, 0.16).setDepth(14);
        anilloExt.setStrokeStyle(2, 0x67e8f9, 0.9);
        const anilloInt = this.escena.add.circle(tx, ty, radio, 0xe0f2fe, 0.35).setDepth(15).setScale(0.12);

        this.escena.zonasHechizo.push({
            x: tx,
            y: ty,
            radio,
            tiempoTotal: 1.05,
            tiempoRestante: 1.05,
            anilloExt,
            anilloInt,
            dano: 22
        });
    }

    teletransportarMagoHielo(reg) {
        const esquinas = [
            { col: 4, fila: 3 },
            { col: 17, fila: 3 },
            { col: 4, fila: 12 },
            { col: 17, fila: 12 }
        ];
        let mejor = esquinas[0];
        let maxD = -1;
        esquinas.forEach((esq) => {
            const ex = esq.col * TILE_SIZE + TILE_SIZE / 2;
            const ey = esq.fila * TILE_SIZE + TILE_SIZE / 2;
            const d = Phaser.Math.Distance.Between(ex, ey, this.escena.spriteKratos.x, this.escena.spriteKratos.y);
            if (d > maxD) {
                maxD = d;
                mejor = esq;
            }
        });

        const flashOut = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 24, 0x38bdf8, 0.65).setDepth(24);
        this.escena.tweens.add({ targets: flashOut, alpha: 0, scale: 1.6, duration: 280, onComplete: () => flashOut.destroy() });

        const nx = mejor.col * TILE_SIZE + TILE_SIZE / 2;
        const ny = mejor.fila * TILE_SIZE + TILE_SIZE / 2;
        reg.sprite.setPosition(nx, ny);
        reg.sprite.setVelocity(0, 0);

        const flashIn = this.escena.add.circle(nx, ny, 24, 0xe0f2fe, 0.7).setDepth(24);
        this.escena.tweens.add({ targets: flashIn, alpha: 0, scale: 1.5, duration: 280, onComplete: () => flashIn.destroy() });
        this.escena.mostrarTextoFlotante(nx, ny - 26, '❄️ ¡Teletransporte!', '#7dd3fc');
    }

    actualizarHechizos(dt) {
        if (this.escena.proyectilesEnemigos.length > 0) {
            const mapaActual = this.escena.obtenerMapaActivoActual();
            const restantes = [];
            for (const p of this.escena.proyectilesEnemigos) {
                p.sprite.x += p.vx * dt;
                p.sprite.y += p.vy * dt;

                const col = Math.floor(p.sprite.x / TILE_SIZE);
                const fila = Math.floor(p.sprite.y / TILE_SIZE);
                const chocaMuro =
                    fila < 0 || fila >= FILAS || col < 0 || col >= COLS ||
                    (mapaActual && mapaActual[fila][col] === 1);

                if (chocaMuro) {
                    const chispas = this.escena.add.circle(p.sprite.x, p.sprite.y, 10, p.colorChispas || 0x38bdf8, 0.55).setDepth(24);
                    this.escena.tweens.add({ targets: chispas, alpha: 0, scale: 1.5, duration: 180, onComplete: () => chispas.destroy() });
                    p.sprite.destroy();
                    continue;
                }

                const distK = Phaser.Math.Distance.Between(p.sprite.x, p.sprite.y, this.escena.spriteKratos.x, this.escena.spriteKratos.y);
                if (distK < 22) {
                    this.escena.tiempoCombateActivo = 5.5;
                    const mitigado = Math.max(2, p.dano - Math.floor(this.escena.kratos.armaduraTotal * 0.25));
                    const final = this.escena.furiaActiva ? Math.max(1, Math.floor(mitigado * 0.5)) : mitigado;
                    this.escena.kratos.recibirDano(final);
                    SFX.recibirDano();
                    this.escena.mostrarTextoFlotante(this.escena.spriteKratos.x, this.escena.spriteKratos.y - 22, `-${final} ${p.icono || '❄️'}`, p.colorTexto || '#38bdf8');
                    UI.actualizarPaneles(this.escena);
                    p.sprite.destroy();
                    if (!this.escena.kratos.estaVivo()) {
                        this.escena.mostrarModalFin(false);
                        return;
                    }
                    continue;
                }
                restantes.push(p);
            }
            this.escena.proyectilesEnemigos = restantes;
        }

        if (this.escena.zonasHechizo.length > 0) {
            const activas = [];
            for (const z of this.escena.zonasHechizo) {
                z.tiempoRestante -= dt;
                const progreso = Math.min(1, 1 - z.tiempoRestante / z.tiempoTotal);
                z.anilloInt.setScale(0.12 + 0.88 * progreso);

                if (z.tiempoRestante <= 0) {
                    z.anilloExt.destroy();
                    z.anilloInt.destroy();

                    const estallido = this.escena.add.circle(z.x, z.y, z.radio, 0x67e8f9, 0.48).setDepth(24);
                    this.escena.tweens.add({ targets: estallido, alpha: 0, scale: 1.15, duration: 280, onComplete: () => estallido.destroy() });

                    const distK = Phaser.Math.Distance.Between(z.x, z.y, this.escena.spriteKratos.x, this.escena.spriteKratos.y);
                    if (distK <= z.radio) {
                        const mitigado = Math.max(3, z.dano - Math.floor(this.escena.kratos.armaduraTotal * 0.25));
                        const final = this.escena.furiaActiva ? Math.max(1, Math.floor(mitigado * 0.5)) : mitigado;
                        this.escena.kratos.recibirDano(final);
                        this.escena.tiempoRalentizado = 2.5;
                        if (!this.escena.furiaActiva) this.escena.spriteKratos.setTint(0x7dd3fc);
                        SFX.recibirDano();
                        this.escena.mostrarTextoFlotante(this.escena.spriteKratos.x, this.escena.spriteKratos.y - 24, `-${final} ❄️ ¡CONGELADO!`, '#7dd3fc');
                        UI.actualizarPaneles(this.escena);

                        if (!this.escena.kratos.estaVivo()) {
                            this.escena.mostrarModalFin(false);
                            return;
                        }
                    }
                } else {
                    activas.push(z);
                }
            }
            this.escena.zonasHechizo = activas;
        }
    }

    iniciarGiganteFuego(cfg) {
        const reg = this.crearEnemigoEnMapa(14, 7, cfg.enemigoSubJefe, true, 98);
        reg.sprite.setVisible(false);
        reg.sprite.body.enable = false;
        reg.barraBg.setVisible(false);
        reg.barraFg.setVisible(false);

        const torso = this.escena.add.sprite(465, 290, 'tex_gigante_torso').setScale(1.15).setDepth(7);
        this.escena.tweens.add({
            targets: torso,
            y: 282,
            duration: 1650,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        const manoIzq = {
            sprite: this.escena.add.sprite(255, 222, 'tex_gigante_mano').setDepth(18),
            homeX: 255,
            homeY: 222,
            estado: 'idle',
            timer: 0,
            startX: 255,
            startY: 222,
            targetX: 255,
            anilloAviso: null,
            haloVulnerable: null
        };
        const manoDer = {
            sprite: this.escena.add.sprite(565, 222, 'tex_gigante_mano').setFlipX(true).setDepth(18),
            homeX: 565,
            homeY: 222,
            estado: 'idle',
            timer: 0,
            startX: 565,
            startY: 222,
            targetX: 565,
            anilloAviso: null,
            haloVulnerable: null
        };

        this.escena.gigante = {
            registro: reg,
            torso,
            manoIzq,
            manoDer,
            cooldownPatron: 1.5,
            indicePatron: 0,
            manoActiva: null,
            rocasPendientes: 0,
            timerRoca: 0,
            invulnKratos: 0
        };

        UI.log('🌋 ¡El Gigante de Fuego emerge tras el acantilado! Muévete con [A/D], salta con [W] y golpea sus manos en el suelo.', 'warn');
    }

    aplicarDanoGiganteAKratos(bruto, icono = '🔥') {
        if (!this.escena.kratos.estaVivo()) return;
        this.escena.tiempoCombateActivo = 5.5;
        if (this.escena.gigante && this.escena.gigante.invulnKratos > 0) return;
        if (this.escena.gigante) this.escena.gigante.invulnKratos = 0.55;

        const mitigado = Math.max(2, bruto - Math.floor(this.escena.kratos.armaduraTotal * 0.25));
        const final = this.escena.furiaActiva ? Math.max(1, Math.floor(mitigado * 0.5)) : mitigado;
        this.escena.kratos.recibirDano(final);
        SFX.recibirDano();
        this.escena.cameras.main.shake(150, 0.008);
        this.escena.mostrarTextoFlotante(this.escena.spriteKratos.x, this.escena.spriteKratos.y - 24, `-${final} ${icono}`, '#f43f5e');
        UI.actualizarPaneles(this.escena);

        if (!this.escena.kratos.estaVivo()) {
            this.escena.mostrarModalFin(false);
        }
    }

    actualizarGiganteFuego(dt) {
        if (!this.escena.gigante || !this.escena.gigante.registro || !this.escena.gigante.registro.modelo.estaVivo()) return;
        const g = this.escena.gigante;
        if (g.invulnKratos > 0) g.invulnKratos = Math.max(0, g.invulnKratos - dt);

        const ratioVida = g.registro.modelo.vidaActual / g.registro.modelo.vidaMax;
        const esEnfurecido = ratioVida <= 0.5;

        // Flotación suave de manos en reposo
        const osc = Math.sin(this.escena.time.now * 0.0032) * 8;
        if (g.manoIzq.estado === 'idle') g.manoIzq.sprite.y = g.manoIzq.homeY + osc;
        if (g.manoDer.estado === 'idle') g.manoDer.sprite.y = g.manoDer.homeY - osc;

        if (g.rocasPendientes > 0) {
            g.timerRoca -= dt;
            if (g.timerRoca <= 0) {
                g.rocasPendientes -= 1;
                g.timerRoca = esEnfurecido ? 0.34 : 0.42;
                this.lanzarRocaGigante(esEnfurecido, g.rocasPendientes === 0 || g.rocasPendientes % 2 === 1);
                if (g.rocasPendientes === 0) {
                    g.cooldownPatron = esEnfurecido ? 1.35 : 1.75;
                }
            }
            return;
        }

        if (g.manoActiva) {
            const m = g.manoActiva;
            m.timer -= dt;

            if (m.estado === 'telegraph') {
                const prog = Math.min(1, 1 - Math.max(0, m.timer) / (esEnfurecido ? 0.72 : 0.90));
                m.sprite.x = m.startX + (m.targetX - m.startX) * prog;
                m.sprite.y = m.startY - 46 * prog;
                if (m.anilloAviso) {
                    m.anilloAviso.suelo.setScale(0.75 + 0.35 * Math.sin(this.escena.time.now * 0.02));
                }
                if (m.timer <= 0) {
                    m.estado = 'slamming';
                    m.timer = 0.16;
                    m.startX = m.sprite.x;
                    m.startY = m.sprite.y;
                }
            } else if (m.estado === 'slamming') {
                const prog = Math.min(1, 1 - Math.max(0, m.timer) / 0.16);
                const ease = prog * prog;
                m.sprite.x = m.startX + (m.targetX - m.startX) * ease;
                m.sprite.y = m.startY + (398 - m.startY) * ease;

                if (m.timer <= 0) {
                    m.sprite.setPosition(m.targetX, 398);
                    m.sprite.clearTint();
                    if (m.anilloAviso) {
                        m.anilloAviso.suelo.destroy();
                        m.anilloAviso.columna.destroy();
                        m.anilloAviso = null;
                    }

                    SFX.golpeHacha();
                    this.escena.cameras.main.shake(230, 0.013);
                    const ondaImpacto = this.escena.add.ellipse(m.targetX, 430, 74, 20, 0xf97316, 0.7).setDepth(17);
                    this.escena.tweens.add({ targets: ondaImpacto, alpha: 0, scale: 1.9, duration: 300, onComplete: () => ondaImpacto.destroy() });

                    if (Math.abs(this.escena.spriteKratos.x - m.targetX) <= 50 && this.escena.spriteKratos.y > 370) {
                        this.aplicarDanoGiganteAKratos(24, '👊');
                        if (!this.escena.kratos.estaVivo()) return;
                    }

                    m.estado = 'resting';
                    m.timer = 4.0;
                    const ring = this.escena.add.ellipse(m.targetX, 430, 96, 22, 0xfacc15, 0.32).setDepth(17);
                    ring.setStrokeStyle(2, 0xfef08a, 0.9);
                    m.haloVulnerable = ring;
                    this.escena.mostrarTextoFlotante(m.targetX, 342, '⚔️ ¡ATACA LA MANO!', '#facc15');
                }
            } else if (m.estado === 'resting') {
                if (m.haloVulnerable) {
                    m.haloVulnerable.alpha = 0.25 + 0.18 * Math.abs(Math.sin(this.escena.time.now * 0.01));
                }
                if (m.timer <= 0) {
                    if (m.haloVulnerable) {
                        m.haloVulnerable.destroy();
                        m.haloVulnerable = null;
                    }
                    m.estado = 'rising';
                    m.timer = 0.45;
                    m.startX = m.sprite.x;
                    m.startY = m.sprite.y;
                }
            } else if (m.estado === 'rising') {
                const prog = Math.min(1, 1 - Math.max(0, m.timer) / 0.45);
                m.sprite.x = m.startX + (m.homeX - m.startX) * prog;
                m.sprite.y = m.startY + (m.homeY - m.startY) * prog;
                if (m.timer <= 0) {
                    m.sprite.setPosition(m.homeX, m.homeY);
                    m.estado = 'idle';
                    g.manoActiva = null;
                    g.cooldownPatron = esEnfurecido ? 1.25 : 1.65;
                }
            }
            return;
        }

        g.cooldownPatron -= dt;
        if (g.cooldownPatron <= 0) {
            const secuencia = ['slam_izq', 'rocas', 'slam_der', 'ola'];
            const accion = secuencia[g.indicePatron % secuencia.length];
            g.indicePatron += 1;

            if (accion === 'slam_izq' || accion === 'slam_der') {
                const m = accion === 'slam_izq' ? g.manoIzq : g.manoDer;
                m.targetX = Phaser.Math.Clamp(this.escena.spriteKratos.x, 96, 620);
                m.startX = m.sprite.x;
                m.startY = m.sprite.y;
                m.estado = 'telegraph';
                m.timer = esEnfurecido ? 0.72 : 0.90;
                m.sprite.setTint(0xfca5a5);

                const suelo = this.escena.add.ellipse(m.targetX, 430, 82, 20, 0xef4444, 0.45).setDepth(16);
                suelo.setStrokeStyle(2, 0xf97316, 0.95);
                const columna = this.escena.add.rectangle(m.targetX, 345, 58, 170, 0xef4444, 0.14).setDepth(16);
                m.anilloAviso = { suelo, columna };
                g.manoActiva = m;
                this.escena.mostrarTextoFlotante(m.targetX, 315, '⚠️ ¡PUÑO DEL GIGANTE!', '#f97316');
            } else if (accion === 'rocas') {
                g.rocasPendientes = esEnfurecido ? 5 : 4;
                g.timerRoca = 0.05;
                this.escena.tweens.add({ targets: g.torso, scaleX: 1.22, scaleY: 1.18, duration: 180, yoyo: true });
                this.escena.mostrarTextoFlotante(465, 165, '🪨 ¡LLUVIA VOLCÁNICA!', '#fbbf24');
            } else {
                this.lanzarOlaFuego(esEnfurecido);
                g.cooldownPatron = esEnfurecido ? 1.7 : 2.1;
            }
        }
    }

    lanzarRocaGigante(esEnfurecido, apuntarKratos = true) {
        const startX = Phaser.Math.Between(395, 535);
        const startY = 205;
        const destX = apuntarKratos
            ? Phaser.Math.Clamp(this.escena.spriteKratos.x + Phaser.Math.Between(-32, 32), 68, 648)
            : Phaser.Math.Between(90, 630);
        const destY = 422;
        const tVuelo = esEnfurecido ? 0.98 : 1.15;
        const grav = 620;
        const vx = (destX - startX) / tVuelo;
        const vy = (destY - startY - 0.5 * grav * tVuelo * tVuelo) / tVuelo;

        const sprite = this.escena.add.sprite(startX, startY, 'tex_roca_volcanica').setDepth(23);
        const sombra = this.escena.add.ellipse(destX, 431, 30, 10, 0xf97316, 0.45).setDepth(16);
        SFX.flechaAtreus();

        this.escena.rocasGigante.push({ sprite, sombra, vx, vy, grav, dano: 18 });
    }

    lanzarOlaFuego(esEnfurecido) {
        const xInicio = 648;
        const yOla = 418;
        const nucleo = this.escena.add.rectangle(xInicio, yOla, 52, 26, 0xea580c, 0.92).setDepth(23);
        const cresta = this.escena.add.rectangle(xInicio, yOla - 11, 38, 8, 0xfef08a, 0.95).setDepth(24);
        SFX.espadasCaos();
        this.escena.mostrarTextoFlotante(590, 365, '🌊 ¡SALTA LA OLA DE LAVA!', '#facc15');

        this.escena.olasFuego.push({
            x: xInicio,
            y: yOla,
            vx: esEnfurecido ? -290 : -240,
            nucleo,
            cresta,
            dano: 20
        });
    }

    actualizarProyectilesGigante(dt) {
        if (this.escena.rocasGigante.length > 0) {
            const restantes = [];
            for (const r of this.escena.rocasGigante) {
                r.vy += r.grav * dt;
                r.sprite.x += r.vx * dt;
                r.sprite.y += r.vy * dt;
                r.sprite.angle += 280 * dt;

                const distK = Phaser.Math.Distance.Between(r.sprite.x, r.sprite.y, this.escena.spriteKratos.x, this.escena.spriteKratos.y);
                if (distK < 24 || r.sprite.y >= 422) {
                    const px = r.sprite.x;
                    const py = Math.min(426, r.sprite.y);
                    const chispas = this.escena.add.circle(px, py, 20, 0xf97316, 0.65).setDepth(24);
                    this.escena.tweens.add({ targets: chispas, alpha: 0, scale: 1.7, duration: 240, onComplete: () => chispas.destroy() });

                    const impactoCercano = distK < 26 || (Math.abs(this.escena.spriteKratos.x - px) <= 28 && this.escena.spriteKratos.y > 382);
                    r.sprite.destroy();
                    r.sombra.destroy();

                    if (impactoCercano) {
                        this.aplicarDanoGiganteAKratos(r.dano, '🪨');
                        if (!this.escena.kratos.estaVivo()) return;
                    }
                    continue;
                }
                restantes.push(r);
            }
            this.escena.rocasGigante = restantes;
        }

        if (this.escena.olasFuego.length > 0) {
            const activas = [];
            for (const o of this.escena.olasFuego) {
                o.x += o.vx * dt;
                o.nucleo.x = o.x;
                o.cresta.x = o.x;

                if (Math.abs(this.escena.spriteKratos.x - o.x) <= 28 && this.escena.spriteKratos.y > 386) {
                    this.aplicarDanoGiganteAKratos(o.dano, '🔥');
                    if (!this.escena.kratos.estaVivo()) return;
                }

                if (o.x < -40) {
                    o.nucleo.destroy();
                    o.cresta.destroy();
                    continue;
                }
                activas.push(o);
            }
            this.escena.olasFuego = activas;
        }
    }

    destruirVisualesGigante(conExplosion = false) {
        if (this.escena.gigante) {
            const g = this.escena.gigante;
            if (g.torso) g.torso.destroy();
            [g.manoIzq, g.manoDer].forEach((m) => {
                if (!m) return;
                if (m.sprite) m.sprite.destroy();
                if (m.anilloAviso) {
                    m.anilloAviso.suelo.destroy();
                    m.anilloAviso.columna.destroy();
                }
                if (m.haloVulnerable) m.haloVulnerable.destroy();
            });
            this.escena.gigante = null;
        }

        this.escena.rocasGigante.forEach((r) => {
            if (r.sprite) r.sprite.destroy();
            if (r.sombra) r.sombra.destroy();
        });
        this.escena.rocasGigante = [];

        this.escena.olasFuego.forEach((o) => {
            if (o.nucleo) o.nucleo.destroy();
            if (o.cresta) o.cresta.destroy();
        });
        this.escena.olasFuego = [];

        if (conExplosion) {
            this.escena.cameras.main.shake(420, 0.015);
            const burst = this.escena.add.circle(465, 315, 70, 0xf97316, 0.72).setDepth(24);
            this.escena.tweens.add({ targets: burst, alpha: 0, scale: 2.3, duration: 550, onComplete: () => burst.destroy() });
        }
    }

    actualizarValquiria(reg, dt, delta, dist) {
        const esF2 = reg.faseValquiria === 2;
        const tintBase = esF2 ? 0xfca5a5 : null;
        const restaurarTint = () => {
            if (tintBase) reg.sprite.setTint(tintBase);
            else reg.sprite.clearTint();
        };

        if (reg.auraEscudo) {
            reg.auraEscudo.setPosition(reg.sprite.x, reg.sprite.y);
        }

        const ang = Phaser.Math.Angle.Between(reg.sprite.x, reg.sprite.y, this.escena.spriteKratos.x, this.escena.spriteKratos.y);

        if (reg.estadoValquiria === 'aturdida' || reg.estadoValquiria === 'recuperacion') {
            reg.timerEstado -= dt;
            reg.sprite.setVelocity(0, 0);
            if (reg.timerEstado <= 0) {
                reg.estadoValquiria = 'acecho';
                restaurarTint();
                reg.cooldownAccion = esF2 ? 1.05 : 1.40;
            }
            return;
        }

        if (reg.estadoValquiria === 'cubierta') {
            reg.timerEstado -= dt;
            reg.sprite.setVelocity(0, 0);
            if (reg.auraEscudo) {
                reg.auraEscudo.setScale(0.95 + 0.1 * Math.abs(Math.sin(this.escena.time.now * 0.012)));
            }
            if (reg.timerEstado <= 0) {
                if (reg.auraEscudo) {
                    reg.auraEscudo.destroy();
                    reg.auraEscudo = null;
                }
                reg.estadoValquiria = 'acecho';
                restaurarTint();
                reg.cooldownAccion = esF2 ? 1.0 : 1.35;
            }
            return;
        }

        if (reg.estadoValquiria === 'carga_tajo') {
            reg.timerEstado -= dt;
            reg.sprite.setVelocity(0, 0);
            if (reg.avisoVisual) {
                const pulse = 0.65 + 0.35 * Math.abs(Math.sin(this.escena.time.now * 0.03));
                reg.avisoVisual.forEach((v) => { if (v) v.alpha = pulse; });
            }
            if (reg.timerEstado <= 0) {
                this.limpiarAvisosValquiria(reg);
                reg.cooldownGolpe = esF2 ? 720 : 860;
                reg.estadoValquiria = 'acecho';
                restaurarTint();
                if (dist <= reg.modelo.rangoAtaque + 18) {
                    const impacto = this.resolverImpactoFisicoEnKratos(reg, reg.modelo.realizarAtaque(), false, '❤️');
                    if (impacto) {
                        const tajo = this.escena.add.circle(this.escena.spriteKratos.x, this.escena.spriteKratos.y, 26, 0xf97316, 0.45).setDepth(24);
                        this.escena.tweens.add({ targets: tajo, alpha: 0, scale: 1.4, duration: 180, onComplete: () => tajo.destroy() });
                    }
                    if (!this.escena.kratos.estaVivo()) return;
                }
            }
            return;
        }

        if (reg.estadoValquiria === 'carga_dash') {
            reg.timerEstado -= dt;
            reg.sprite.setVelocity(0, 0);
            if (reg.avisoVisual) {
                const pulse = 0.55 + 0.45 * Math.abs(Math.sin(this.escena.time.now * 0.025));
                reg.avisoVisual.forEach((v) => { if (v) v.alpha = pulse; });
            }
            if (reg.timerEstado <= 0) {
                this.limpiarAvisosValquiria(reg);
                reg.estadoValquiria = 'dash';
                reg.timerEstado = esF2 ? 0.36 : 0.34;
                reg.cooldownEstela = 0;
                reg.golpeoEnDash = false;
                reg.sprite.setTint(0xfef08a);
                SFX.espadasCaos();
            }
            return;
        }

        if (reg.estadoValquiria === 'dash') {
            reg.timerEstado -= dt;
            reg.cooldownEstela = (reg.cooldownEstela || 0) - dt;
            reg.sprite.setVelocity(reg.dashVx, reg.dashVy);

            if (reg.cooldownEstela <= 0) {
                reg.cooldownEstela = 0.05;
                const estela = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 19, esF2 ? 0xef4444 : 0xf97316, 0.44).setDepth(17);
                this.escena.tweens.add({ targets: estela, alpha: 0, scale: 1.5, duration: 200, onComplete: () => estela.destroy() });
            }

            if (!reg.golpeoEnDash && dist <= 36) {
                reg.golpeoEnDash = true;
                this.escena.cameras.main.shake(180, 0.011);
                this.resolverImpactoFisicoEnKratos(reg, reg.modelo.realizarAtaque() + 6, true, '⚡');
                if (!this.escena.kratos.estaVivo()) return;
            }

            if (reg.timerEstado <= 0) {
                reg.sprite.setVelocity(0, 0);
                reg.estadoValquiria = 'recuperacion';
                reg.timerEstado = esF2 ? 0.45 : 0.60;
                restaurarTint();
            }
            return;
        }

        if (reg.estadoValquiria === 'carga_abanico') {
            reg.timerEstado -= dt;
            reg.sprite.setVelocity(0, 0);
            if (reg.avisoVisual) {
                const pulse = 0.5 + 0.5 * Math.abs(Math.sin(this.escena.time.now * 0.025));
                reg.avisoVisual.forEach((v) => { if (v) v.alpha = pulse; });
            }
            if (reg.timerEstado <= 0) {
                this.limpiarAvisosValquiria(reg);
                this.lanzarAbanicoDagasValquiria(reg, esF2);
                reg.estadoValquiria = 'recuperacion';
                reg.timerEstado = esF2 ? 0.40 : 0.52;
                restaurarTint();
            }
            return;
        }

        if (reg.estadoValquiria === 'en_aire') {
            reg.timerEstado -= dt;
            reg.sprite.setVelocity(0, 0);
            if (reg.avisoVisual && reg.avisoVisual[1]) {
                const durTotal = esF2 ? 0.64 : 0.78;
                const prog = Math.min(1, 1 - Math.max(0, reg.timerEstado) / durTotal);
                reg.avisoVisual[1].setScale(0.2 + 0.8 * prog);
            }
            if (reg.timerEstado <= 0) {
                this.limpiarAvisosValquiria(reg);
                reg.sprite.setPosition(reg.saltoX, reg.saltoY);
                reg.sprite.setAlpha(1);
                reg.sprite.body.checkCollision.none = false;

                SFX.golpeHacha();
                this.escena.cameras.main.shake(240, 0.013);
                const ondaImpacto = this.escena.add.circle(reg.saltoX, reg.saltoY, 52, 0xf97316, 0.58).setDepth(24);
                ondaImpacto.setStrokeStyle(2.5, 0xfacc15, 0.95);
                this.escena.tweens.add({ targets: ondaImpacto, alpha: 0, scale: 1.45, duration: 280, onComplete: () => ondaImpacto.destroy() });

                const dImpacto = Phaser.Math.Distance.Between(reg.saltoX, reg.saltoY, this.escena.spriteKratos.x, this.escena.spriteKratos.y);
                if (dImpacto <= 52) {
                    this.resolverImpactoFisicoEnKratos(reg, reg.modelo.realizarAtaque() + 8, true, '🦅');
                    if (!this.escena.kratos.estaVivo()) return;
                }

                reg.estadoValquiria = 'recuperacion';
                reg.timerEstado = esF2 ? 0.58 : 0.72;
                restaurarTint();
            }
            return;
        }

        // Estado 'acecho': movimiento medido para dar aire al jugador entre ataques rápidos telegrafiados
        reg.cooldownAccion -= dt;
        reg.sprite.setFlipX(Math.cos(ang) < 0);
        if (dist > reg.modelo.rangoAtaque * 0.85) {
            reg.sprite.setVelocity(Math.cos(ang) * reg.modelo.velocidad, Math.sin(ang) * reg.modelo.velocidad);
        } else {
            const angCirc = ang + Math.PI / 2;
            reg.sprite.setVelocity(Math.cos(angCirc) * reg.modelo.velocidad * 0.55, Math.sin(angCirc) * reg.modelo.velocidad * 0.55);
        }

        if (dist <= reg.modelo.rangoAtaque && reg.cooldownGolpe <= 0) {
            this.escena.tiempoCombateActivo = 5.5;
            reg.enCombate = true;
            reg.estadoValquiria = 'carga_tajo';
            reg.timerEstado = esF2 ? 0.34 : 0.42;
            reg.sprite.setVelocity(0, 0);
            reg.sprite.setTint(0xfef08a);
            const circTajo = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 32, 0xfacc15, 0.25).setDepth(17);
            circTajo.setStrokeStyle(2.4, 0xfacc15, 0.95);
            reg.avisoVisual = [circTajo];
            this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 34, '🟡 ¡CORTE!', '#facc15');
            return;
        }

        if (reg.cooldownAccion <= 0) {
            this.escena.tiempoCombateActivo = 5.5;
            reg.enCombate = true;
            const patrones = ['dash', 'abanico', 'salto', 'cubierta'];
            const accion = patrones[reg.indicePatronValquiria % patrones.length];
            reg.indicePatronValquiria += 1;

            if (accion === 'dash') {
                reg.estadoValquiria = 'carga_dash';
                reg.timerEstado = esF2 ? 0.65 : 0.78;
                reg.dashAng = ang;
                const velDash = esF2 ? 500 : 440;
                reg.dashVx = Math.cos(ang) * velDash;
                reg.dashVy = Math.sin(ang) * velDash;
                reg.sprite.setVelocity(0, 0);
                reg.sprite.setFlipX(Math.cos(ang) < 0);
                reg.sprite.setTint(0xef4444);

                const xFin = Phaser.Math.Clamp(reg.sprite.x + Math.cos(ang) * 235, 112, 592);
                const yFin = Phaser.Math.Clamp(reg.sprite.y + Math.sin(ang) * 235, 80, 424);
                const gLinea = this.escena.add.graphics().setDepth(15);
                gLinea.lineStyle(26, 0xef4444, 0.28);
                gLinea.lineBetween(reg.sprite.x, reg.sprite.y, xFin, yFin);
                gLinea.lineStyle(2.2, 0xf87171, 0.95);
                gLinea.lineBetween(reg.sprite.x, reg.sprite.y, xFin, yFin);
                const punta = this.escena.add.circle(xFin, yFin, 12, 0xef4444, 0.6).setDepth(15);
                reg.avisoVisual = [gLinea, punta];
                this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 34, '🔴 ¡EMBESTIDA!', '#f87171');
            } else if (accion === 'abanico') {
                reg.estadoValquiria = 'carga_abanico';
                reg.timerEstado = esF2 ? 0.50 : 0.62;
                reg.dashAng = ang;
                reg.sprite.setVelocity(0, 0);
                reg.sprite.setFlipX(Math.cos(ang) < 0);
                reg.sprite.setTint(0xfacc15);

                const gAbanico = this.escena.add.graphics().setDepth(15);
                [-0.44, -0.22, 0, 0.22, 0.44].forEach((offset) => {
                    const a = ang + offset;
                    gAbanico.lineStyle(2, 0xfacc15, 0.65);
                    gAbanico.lineBetween(reg.sprite.x, reg.sprite.y, reg.sprite.x + Math.cos(a) * 185, reg.sprite.y + Math.sin(a) * 185);
                });
                reg.avisoVisual = [gAbanico];
                this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 34, '🗡️ ¡RÁFAGA DE DAGAS!', '#facc15');
            } else if (accion === 'salto') {
                let tx = Phaser.Math.Clamp(this.escena.spriteKratos.x, 128, 576);
                let ty = Phaser.Math.Clamp(this.escena.spriteKratos.y, 96, 408);
                const colT = Math.floor(tx / TILE_SIZE);
                const filaT = Math.floor(ty / TILE_SIZE);
                if (MAPA_SALA_JEFE[filaT] && MAPA_SALA_JEFE[filaT][colT] === 1) {
                    tx = 352;
                    ty = 256;
                }

                reg.saltoX = tx;
                reg.saltoY = ty;
                reg.estadoValquiria = 'en_aire';
                reg.timerEstado = esF2 ? 0.64 : 0.78;
                reg.sprite.setVelocity(0, 0);
                reg.sprite.setAlpha(0.20);
                reg.sprite.body.checkCollision.none = true;

                const circExt = this.escena.add.circle(tx, ty, 52, 0xef4444, 0.22).setDepth(15);
                circExt.setStrokeStyle(2.4, 0xf87171, 0.95);
                const circInt = this.escena.add.circle(tx, ty, 52, 0xef4444, 0.36).setDepth(15).setScale(0.2);
                reg.avisoVisual = [circExt, circInt];
                this.escena.mostrarTextoFlotante(tx, ty - 38, '🔴 ¡VALHALLA!', '#f87171');
            } else {
                reg.estadoValquiria = 'cubierta';
                reg.timerEstado = 2.3;
                reg.sprite.setVelocity(0, 0);
                reg.sprite.setTint(0xfef08a);

                const escudo = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 34, 0xfacc15, 0.22).setDepth(19);
                escudo.setStrokeStyle(3, 0xfacc15, 0.95);
                reg.auraEscudo = escudo;

                this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 36, '🛡️ ¡COBERTURA VALQUIRIA!', '#facc15');
                this.invocarDagasValquiria(esF2 ? 7 : 5, esF2);
            }
        }
    }

    lanzarAbanicoDagasValquiria(reg, esF2 = false) {
        SFX.flechaAtreus();
        const vel = esF2 ? 310 : 265;
        [-0.44, -0.22, 0, 0.22, 0.44].forEach((offset) => {
            const a = reg.dashAng + offset;
            const sprite = this.escena.add.image(reg.sprite.x, reg.sprite.y, 'tex_daga_valquiria').setDepth(24);
            sprite.setRotation(a - Math.PI / 2);
            this.escena.proyectilesEnemigos.push({
                sprite,
                vx: Math.cos(a) * vel,
                vy: Math.sin(a) * vel,
                dano: esF2 ? 22 : 18,
                colorChispas: 0xf97316,
                colorTexto: '#fb923c',
                icono: '🗡️'
            });
        });
    }

    limpiarAvisosValquiria(reg) {
        if (!reg || !reg.avisoVisual) return;
        reg.avisoVisual.forEach((v) => {
            if (v && v.destroy) v.destroy();
        });
        reg.avisoVisual = [];
    }

    romperGuardiaValquiria(reg) {
        this.limpiarAvisosValquiria(reg);
        if (reg.auraEscudo) {
            reg.auraEscudo.destroy();
            reg.auraEscudo = null;
        }
        reg.estadoValquiria = 'aturdida';
        reg.timerEstado = 1.25;
        reg.sprite.setVelocity(0, 0);
        reg.sprite.setAlpha(1);
        reg.sprite.body.checkCollision.none = false;
        reg.sprite.setTint(0x94a3b8);

        SFX.espadaOlimpo();
        this.escena.cameras.main.shake(170, 0.009);
        const onda = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 44, 0xfacc15, 0.48).setDepth(24);
        this.escena.tweens.add({ targets: onda, alpha: 0, scale: 1.5, duration: 280, onComplete: () => onda.destroy() });
        this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 36, '💥 ¡GUARDIA ROTA!', '#fef08a');
    }

    limpiarEfectosValquiria(reg) {
        this.limpiarAvisosValquiria(reg);
        if (reg && reg.sprite) {
            reg.sprite.setAlpha(1);
            if (reg.sprite.body) reg.sprite.body.checkCollision.none = false;
        }
        if (reg && reg.auraEscudo) {
            reg.auraEscudo.destroy();
            reg.auraEscudo = null;
        }
        this.escena.dagasCielo.forEach((d) => {
            if (d.anillo) d.anillo.destroy();
            if (d.sprite) d.sprite.destroy();
        });
        this.escena.dagasCielo = [];
    }

    invocarDagasValquiria(cantidad, esF2 = false) {
        SFX.flechaAtreus();
        this.escena.mostrarTextoFlotante(this.escena.spriteKratos.x, this.escena.spriteKratos.y - 42, '🗡️ ¡ESQUIVA LAS DAGAS!', '#facc15');
        const tiempoCaida = esF2 ? 0.80 : 0.92;

        for (let i = 0; i < cantidad; i++) {
            let tx;
            let ty;
            if (i === 0) {
                tx = Phaser.Math.Clamp(this.escena.spriteKratos.x, 118, 586);
                ty = Phaser.Math.Clamp(this.escena.spriteKratos.y, 88, 418);
            } else {
                let col = Phaser.Math.Between(4, 17);
                let fila = Phaser.Math.Between(3, 12);
                for (let tries = 0; tries < 10; tries++) {
                    if (MAPA_SALA_JEFE[fila] && MAPA_SALA_JEFE[fila][col] === 0) break;
                    col = Phaser.Math.Between(4, 17);
                    fila = Phaser.Math.Between(3, 12);
                }
                tx = col * TILE_SIZE + TILE_SIZE / 2 + Phaser.Math.Between(-8, 8);
                ty = fila * TILE_SIZE + TILE_SIZE / 2 + Phaser.Math.Between(-8, 8);
            }

            const anillo = this.escena.add.ellipse(tx, ty, 44, 24, 0xef4444, 0.25).setDepth(15).setScale(0.35);
            anillo.setStrokeStyle(2, 0xfacc15, 0.92);
            const sprite = this.escena.add.sprite(tx, ty - 140, 'tex_daga_valquiria').setDepth(28);

            this.escena.dagasCielo.push({
                tx,
                ty,
                startY: ty - 140,
                tiempoTotal: tiempoCaida + i * 0.08,
                tiempoRestante: tiempoCaida + i * 0.08,
                anillo,
                sprite,
                dano: esF2 ? 22 : 18
            });
        }
    }

    actualizarDagasCielo(dt) {
        if (this.escena.dagasCielo.length === 0) return;
        const activas = [];
        for (const d of this.escena.dagasCielo) {
            d.tiempoRestante -= dt;
            const prog = Math.min(1, 1 - Math.max(0, d.tiempoRestante) / d.tiempoTotal);
            d.sprite.y = d.startY + (d.ty - d.startY) * (prog * prog);
            d.anillo.setScale(0.35 + 0.65 * prog);

            if (d.tiempoRestante <= 0) {
                d.anillo.destroy();
                d.sprite.destroy();

                const estallido = this.escena.add.circle(d.tx, d.ty, 24, 0xf97316, 0.58).setDepth(24);
                this.escena.tweens.add({ targets: estallido, alpha: 0, scale: 1.4, duration: 220, onComplete: () => estallido.destroy() });

                const distK = Phaser.Math.Distance.Between(d.tx, d.ty, this.escena.spriteKratos.x, this.escena.spriteKratos.y);
                if (distK <= 27) {
                    const mitigado = Math.max(2, d.dano - Math.floor(this.escena.kratos.armaduraTotal * 0.25));
                    const final = this.escena.furiaActiva ? Math.max(1, Math.floor(mitigado * 0.5)) : mitigado;
                    this.escena.kratos.recibirDano(final);
                    SFX.recibirDano();
                    this.escena.mostrarTextoFlotante(this.escena.spriteKratos.x, this.escena.spriteKratos.y - 24, `-${final} 🗡️`, '#f97316');
                    UI.actualizarPaneles(this.escena);
                    if (!this.escena.kratos.estaVivo()) {
                        this.escena.mostrarModalFin(false);
                        return;
                    }
                }
            } else {
                activas.push(d);
            }
        }
        this.escena.dagasCielo = activas;
    }

    iniciarTransicionFase2Valquiria(reg) {
        if (this.escena.enTransicionJefe) return;
        this.escena.enTransicionJefe = true;
        const idTrans = (this.escena._idTransicionValquiria = (this.escena._idTransicionValquiria || 0) + 1);
        const activo = () => this.escena.scene && this.escena.scene.isActive() && this.escena._idTransicionValquiria === idTrans;

        this.limpiarEfectosValquiria(reg);
        reg.modelo.vidaActual = 1;
        reg.sprite.setVelocity(0, 0);
        reg.barraBg.setVisible(false);
        reg.barraFg.setVisible(false);
        this.escena.spriteKratos.setVelocity(0, 0);
        if (reg.sprite.body) reg.sprite.body.checkCollision.none = true;
        if (this.escena.spriteKratos.body) this.escena.spriteKratos.body.checkCollision.none = true;

        SFX.furiaEspartana();
        UI.log('🦅 ¡Göndul embiste contra Kratos, rompe el muro norte y lo arrastra a la Caldera de Lava!', 'warn');

        const dirCarga = this.escena.spriteKratos.x < reg.sprite.x;
        reg.sprite.setFlipX(dirCarga);
        reg.sprite.setTint(0xfef08a);
        const destello = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 40, 0xfacc15, 0.45).setDepth(24);
        this.escena.tweens.add({ targets: destello, alpha: 0, scale: 1.5, duration: 260, onComplete: () => destello.destroy() });
        this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 38, '⚡ ¡ESTO NO ACABA AQUÍ!', '#fef08a');

        // Paso 1: Breve impulso y carga rápida hacia Kratos
        this.escena.time.delayedCall(260, () => {
            if (!activo()) return;
            SFX.espadasCaos();
            const estelasEvt = this.escena.time.addEvent({
                delay: 85,
                repeat: 4,
                callback: () => {
                    if (!activo() || !reg.sprite) return;
                    const tr = this.escena.add.circle(reg.sprite.x, reg.sprite.y, 18, 0xf97316, 0.42).setDepth(17);
                    this.escena.tweens.add({ targets: tr, alpha: 0, scale: 1.5, duration: 220, onComplete: () => tr.destroy() });
                }
            });

            this.escena.tweens.add({
                targets: reg.sprite,
                x: this.escena.spriteKratos.x,
                y: this.escena.spriteKratos.y - 10,
                duration: 420,
                ease: 'Cubic.easeIn',
                onComplete: () => {
                    if (estelasEvt) estelasEvt.remove(false);
                    if (!activo()) return;

                    // Paso 2: Agarre con onda de choque y elevación
                    this.escena.cameras.main.shake(220, 0.011);
                    SFX.golpeHacha();
                    const ondaAgarre = this.escena.add.circle(this.escena.spriteKratos.x, this.escena.spriteKratos.y, 38, 0xf97316, 0.55).setDepth(24);
                    this.escena.tweens.add({ targets: ondaAgarre, alpha: 0, scale: 1.7, duration: 280, onComplete: () => ondaAgarre.destroy() });
                    this.escena.spriteKratos.setTint(0xfca5a5);
                    this.escena.mostrarTextoFlotante(this.escena.spriteKratos.x, this.escena.spriteKratos.y - 34, '🦅 ¡AGARRE!', '#fb923c');

                    this.escena.tweens.add({
                        targets: [reg.sprite, this.escena.spriteKratos],
                        y: '-=16',
                        duration: 260,
                        ease: 'Sine.easeOut',
                        onComplete: () => {
                            if (!activo()) return;

                            // Paso 3: Arrastrar hacia el muro norte y estrellarlo abriendo un hueco
                            const muroX = 352;
                            const muroY = 46;
                            const distMuro = Phaser.Math.Distance.Between(this.escena.spriteKratos.x, this.escena.spriteKratos.y, muroX, muroY);
                            const durArrastre = Math.max(380, Math.min(680, Math.round(distMuro * 1.5)));

                            const arrastreEvt = this.escena.time.addEvent({
                                delay: 75,
                                repeat: 8,
                                callback: () => {
                                    if (!activo()) return;
                                    const ch = this.escena.add.circle(this.escena.spriteKratos.x + Phaser.Math.Between(-8, 8), this.escena.spriteKratos.y + 8, 7, 0xfacc15, 0.5).setDepth(17);
                                    this.escena.tweens.add({ targets: ch, alpha: 0, scale: 1.6, duration: 240, onComplete: () => ch.destroy() });
                                }
                            });

                            this.escena.tweens.add({
                                targets: reg.sprite,
                                x: muroX,
                                y: muroY - 8,
                                duration: durArrastre,
                                ease: 'Cubic.easeIn'
                            });
                            this.escena.tweens.add({
                                targets: this.escena.spriteKratos,
                                x: muroX,
                                y: muroY + 10,
                                duration: durArrastre,
                                ease: 'Cubic.easeIn',
                                onComplete: () => {
                                    if (arrastreEvt) arrastreEvt.remove(false);
                                    if (!activo()) return;

                                    // Paso 4: Romper el muro norte + atravesar la brecha + fade-out limpio
                                    AmbientacionReinos.dibujarBrechaMuroNorte.call(this.escena, muroX, 34);
                                    SFX.golpeHacha();
                                    SFX.furiaEspartana();
                                    this.escena.cameras.main.shake(420, 0.017);

                                    this.escena.tweens.add({
                                        targets: reg.sprite,
                                        y: -38,
                                        scale: 0.72,
                                        alpha: 0.25,
                                        duration: 540,
                                        ease: 'Cubic.easeIn'
                                    });
                                    this.escena.tweens.add({
                                        targets: this.escena.spriteKratos,
                                        y: -20,
                                        scale: 0.72,
                                        alpha: 0.25,
                                        duration: 540,
                                        ease: 'Cubic.easeIn'
                                    });

                                    this.escena.cameras.main.fadeOut(540, 18, 4, 2);
                                    this.escena.cameras.main.once('camerafadeoutcomplete', () => {
                                        if (!activo()) return;
                                        this.escena.cargarEscenarioReino(2, true, { col: 11, fila: 10 }, false, false, true, true);
                                    });
                                }
                            });
                        }
                    });
                }
            });
        });
    }

    ejecutarLlegadaFase2Valquiria(regValkF2) {
        this.escena.enTransicionJefe = true;
        const idTrans = this.escena._idTransicionValquiria;
        const activo = () => this.escena.scene && this.escena.scene.isActive() && this.escena._idTransicionValquiria === idTrans;

        this.escena.cameras.main.fadeIn(580, 18, 4, 2);

        const kLandX = this.escena.spriteKratos.x;
        const kLandY = this.escena.spriteKratos.y;
        this.escena.spriteKratos.body.checkCollision.none = true;
        this.escena.spriteKratos.setPosition(kLandX, kLandY - 92).setAlpha(0.55).setScale(1.18);

        if (this.escena.spriteAtreus) {
            this.escena.spriteAtreus.setAlpha(0);
        }

        let vLandX = 368;
        let vLandY = 112;
        if (regValkF2 && regValkF2.sprite) {
            vLandX = regValkF2.sprite.x;
            vLandY = regValkF2.sprite.y;
            if (regValkF2.sprite.body) regValkF2.sprite.body.checkCollision.none = true;
            regValkF2.sprite.setPosition(vLandX, vLandY - 78).setAlpha(0.65).setScale(1.16);
        }

        const banner = this.escena.add.text(COLS * TILE_SIZE / 2, 168, '🔥 FASE 2: CALDERA DE LAVA 🔥', {
            fontFamily: 'Cinzel, serif',
            fontSize: '21px',
            fontWeight: 'bold',
            color: '#fef08a',
            stroke: '#1a0402',
            strokeThickness: 5
        }).setOrigin(0.5).setDepth(60).setAlpha(0);

        this.escena.tweens.add({ targets: banner, alpha: 1, duration: 320 });

        this.escena.tweens.add({
            targets: this.escena.spriteKratos,
            y: kLandY,
            alpha: 1,
            scale: 1,
            duration: 540,
            ease: 'Cubic.easeIn',
            onComplete: () => {
                if (!activo()) return;
                SFX.golpeHacha();
                this.escena.cameras.main.shake(170, 0.008);
                const polvo = this.escena.add.ellipse(kLandX, kLandY + 12, 52, 20, 0xf97316, 0.55).setDepth(17);
                this.escena.tweens.add({ targets: polvo, alpha: 0, scale: 1.6, duration: 300, onComplete: () => polvo.destroy() });

                if (this.escena.spriteAtreus) {
                    this.escena.spriteAtreus.setPosition(kLandX - 24, kLandY + 8);
                    const flashA = this.escena.add.circle(kLandX - 24, kLandY + 8, 16, 0x38bdf8, 0.65).setDepth(22);
                    this.escena.tweens.add({ targets: flashA, alpha: 0, scale: 1.5, duration: 260, onComplete: () => flashA.destroy() });
                    this.escena.tweens.add({ targets: this.escena.spriteAtreus, alpha: 1, duration: 220 });
                }
            }
        });

        if (regValkF2 && regValkF2.sprite) {
            this.escena.tweens.add({
                targets: regValkF2.sprite,
                y: vLandY,
                alpha: 1,
                scale: 1,
                delay: 140,
                duration: 560,
                ease: 'Sine.easeOut'
            });
        }

        this.escena.time.delayedCall(920, () => {
            if (!activo()) return;
            if (this.escena.spriteKratos && this.escena.spriteKratos.body) {
                this.escena.spriteKratos.body.checkCollision.none = false;
                if (this.escena.furiaActiva) this.escena.spriteKratos.setTint(0xf87171);
                else this.escena.spriteKratos.clearTint();
            }
            if (regValkF2 && regValkF2.sprite && regValkF2.sprite.body) {
                regValkF2.sprite.body.checkCollision.none = false;
                regValkF2.sprite.setTint(0xfca5a5);
            }
            this.escena.tweens.add({
                targets: banner,
                alpha: 0,
                y: 152,
                duration: 450,
                onComplete: () => banner.destroy()
            });
            this.escena.enTransicionJefe = false;
        });
    }

    generarGrietaLava() {
        let tx = null;
        let ty = null;
        for (let tries = 0; tries < 25; tries++) {
            const col = Phaser.Math.Between(4, 17);
            const fila = Phaser.Math.Between(3, 12);
            if (!MAPA_SALA_JEFE[fila] || MAPA_SALA_JEFE[fila][col] !== 0) continue;
            const cx = col * TILE_SIZE + TILE_SIZE / 2;
            const cy = fila * TILE_SIZE + TILE_SIZE / 2;
            if (Phaser.Math.Distance.Between(cx, cy, 352, 256) < 42) continue;
            if (this.escena.grietasLava.some((g) => Phaser.Math.Distance.Between(g.x, g.y, cx, cy) < 46)) continue;
            tx = cx;
            ty = cy;
            break;
        }
        if (tx === null) return;

        const fondo = this.escena.add.ellipse(tx, ty, 38, 22, 0x7c1d0c, 0.35).setDepth(9);
        fondo.setStrokeStyle(1.8, 0xfacc15, 0.85);
        const trazo = this.escena.add.graphics().setDepth(9);
        trazo.lineStyle(2, 0xf97316, 0.9);
        trazo.lineBetween(tx - 13, ty - 4, tx, ty + 3);
        trazo.lineBetween(tx, ty + 3, tx + 13, ty - 3);
        trazo.lineBetween(tx - 4, ty + 6, tx + 6, ty - 6);

        this.escena.grietasLava.push({
            x: tx,
            y: ty,
            estado: 'aviso',
            tiempoAviso: 1.15,
            fondo,
            trazo
        });
    }

    actualizarGrietasLavaFase2(dt) {
        if (!this.escena.enFase2Valquiria || this.escena.jefesDerrotados.has(2)) return;

        if (this.escena.cooldownQuemaduraGrieta > 0) {
            this.escena.cooldownQuemaduraGrieta = Math.max(0, this.escena.cooldownQuemaduraGrieta - dt);
        }

        this.escena.cooldownNuevaGrieta -= dt;
        if (this.escena.cooldownNuevaGrieta <= 0 && this.escena.grietasLava.length < 11) {
            this.generarGrietaLava();
            this.escena.cooldownNuevaGrieta = 3.4;
        }

        for (const g of this.escena.grietasLava) {
            if (g.estado === 'aviso') {
                g.tiempoAviso -= dt;
                g.fondo.alpha = 0.25 + 0.3 * Math.abs(Math.sin(this.escena.time.now * 0.02));
                if (g.tiempoAviso <= 0) {
                    g.estado = 'activa';
                    g.fondo.setFillStyle(0xea580c, 0.72);
                    g.fondo.setStrokeStyle(2.2, 0xfef08a, 0.95);
                    g.trazo.clear();
                    g.trazo.lineStyle(3.2, 0xf97316, 1);
                    g.trazo.lineBetween(g.x - 14, g.y - 5, g.x, g.y + 3);
                    g.trazo.lineBetween(g.x, g.y + 3, g.x + 14, g.y - 3);
                    g.trazo.lineStyle(1.6, 0xfef08a, 1);
                    g.trazo.lineBetween(g.x - 10, g.y - 2, g.x + 10, g.y);
                }
            } else {
                g.fondo.alpha = 0.58 + 0.2 * Math.sin(this.escena.time.now * 0.008 + g.x);
                if (this.escena.cooldownQuemaduraGrieta <= 0) {
                    const distK = Phaser.Math.Distance.Between(this.escena.spriteKratos.x, this.escena.spriteKratos.y, g.x, g.y);
                    if (distK <= 23) {
                        this.escena.cooldownQuemaduraGrieta = 0.70;
                        const mitigado = Math.max(2, 12 - Math.floor(this.escena.kratos.armaduraTotal * 0.25));
                        const final = this.escena.furiaActiva ? Math.max(1, Math.floor(mitigado * 0.5)) : mitigado;
                        this.escena.kratos.recibirDano(final);
                        SFX.recibirDano();
                        this.escena.mostrarTextoFlotante(this.escena.spriteKratos.x, this.escena.spriteKratos.y - 22, `-${final} 🔥`, '#fb923c');
                        UI.actualizarPaneles(this.escena);
                        if (!this.escena.kratos.estaVivo()) {
                            this.escena.mostrarModalFin(false);
                            return;
                        }
                    }
                }
            }
        }
    }

    enfriarGrietasLava() {
        this.escena.grietasLava.forEach((g) => {
            this.escena.tweens.add({
                targets: [g.fondo, g.trazo],
                alpha: 0,
                duration: 500,
                onComplete: () => {
                    if (g.fondo) g.fondo.destroy();
                    if (g.trazo) g.trazo.destroy();
                }
            });
        });
        this.escena.grietasLava = [];
    }

    actualizarVisualEscudoKratos() {
        if (!this.escena.escudoActivo || !this.escena.spriteKratos || !this.escena.kratos.estaVivo()) {
            if (this.escena.escudoVisual) {
                this.escena.escudoVisual.destroy();
                this.escena.escudoVisual = null;
            }
            return;
        }
        if (!this.escena.escudoVisual) {
            this.escena.escudoVisual = this.escena.add.graphics().setDepth(21);
        }
        const g = this.escena.escudoVisual;
        g.clear();

        const dirX = this.escena.spriteKratos.flipX ? -1 : 1;
        const sx = this.escena.spriteKratos.x + dirX * 14;
        const sy = this.escena.spriteKratos.y + 2;
        const enVentanaParry = this.escena.tiempoEscudoSostenido <= 0.26;

        g.fillStyle(enVentanaParry ? 0x38bdf8 : 0xb45309, enVentanaParry ? 0.55 : 0.72);
        g.fillEllipse(sx, sy, 12, 26);
        g.lineStyle(enVentanaParry ? 3 : 2.4, enVentanaParry ? 0x7dd3fc : 0xfacc15, 0.98);
        g.strokeEllipse(sx, sy, 12, 26);
        g.fillStyle(enVentanaParry ? 0xe0f2fe : 0xfef08a, 0.95);
        g.fillCircle(sx, sy, 2.8);
    }

    limpiarAvisosEnemigo(reg) {
        if (!reg) return;
        if (reg.avisoGolpeVisual) {
            reg.avisoGolpeVisual.destroy();
            reg.avisoGolpeVisual = null;
        }
        if (reg.esValquiria || reg.esSubJefeLuz || reg.esSubJefeOscuro || reg.avisoVisual) {
            this.limpiarAvisosValquiria(reg);
        }
        reg.estadoAtaque = 'idle';
        reg.estadoLuz = 'idle';
        reg.estadoSubJefe = 'idle';
    }

    romperPosturaKratos() {
        this.escena.escudoActivo = false;
        this.escena.tiempoEscudoSostenido = 0;
        this.escena.posturaEscudo = 0;
        this.escena.cooldownPosturaRota = 2.6;
        this.escena.stunKratos = 0.85;
        this.actualizarVisualEscudoKratos();
        SFX.alertaFallo();
        this.escena.cameras.main.shake(220, 0.012);

        if (this.escena.spriteKratos) {
            this.escena.spriteKratos.setTint(0xf43f5e);
            const roto = this.escena.add.circle(this.escena.spriteKratos.x, this.escena.spriteKratos.y, 34, 0xf43f5e, 0.45).setDepth(24);
            this.escena.tweens.add({ targets: roto, alpha: 0, scale: 1.5, duration: 280, onComplete: () => roto.destroy() });
            this.escena.mostrarTextoFlotante(this.escena.spriteKratos.x, this.escena.spriteKratos.y - 30, '💔 ¡POSTURA ROTA!', '#f43f5e');
        }
        UI.actualizarPosturaHUD(this.escena);
    }

    resolverImpactoFisicoEnKratos(reg, bruto, esImbloqueable = false, icono = '❤️') {
        if (!this.escena.kratos.estaVivo()) return false;
        this.escena.tiempoCombateActivo = 5.5;
        if (reg) reg.enCombate = true;

        if (this.escena.escudoActivo && !esImbloqueable) {
            if (this.escena.tiempoEscudoSostenido <= 0.26) {
                this.escena.posturaEscudo = Math.min(100, this.escena.posturaEscudo + 28);
                this.escena.kratos.furiaActual = Math.min(this.escena.kratos.furiaMax, this.escena.kratos.furiaActual + 18);
                SFX.parryEscudo();
                this.escena.cameras.main.shake(150, 0.009);

                const flashParry = this.escena.add.circle(this.escena.spriteKratos.x, this.escena.spriteKratos.y, 36, 0x38bdf8, 0.45).setDepth(24);
                flashParry.setStrokeStyle(3, 0xfacc15, 0.95);
                this.escena.tweens.add({ targets: flashParry, alpha: 0, scale: 1.45, duration: 250, onComplete: () => flashParry.destroy() });
                this.escena.mostrarTextoFlotante(this.escena.spriteKratos.x, this.escena.spriteKratos.y - 30, '✨ ¡PARRY!', '#38bdf8');

                const durStun = reg.esValquiria ? 1.05 : (reg.modelo.esJefe ? 1.45 : 2.25);
                reg.stunTimer = durStun;
                reg.estadoAtaque = 'idle';
                reg.cooldownGolpe = 700;
                this.limpiarAvisosEnemigo(reg);
                if (reg.esValquiria) {
                    if (reg.auraEscudo) {
                        reg.auraEscudo.destroy();
                        reg.auraEscudo = null;
                    }
                    reg.estadoValquiria = 'acecho';
                    reg.cooldownAccion = Math.max(reg.cooldownAccion || 0, 1.15);
                } else if (reg.esSubJefeOscuro || reg.esSubJefeLuz) {
                    reg.cooldownSubJefe = Math.max(reg.cooldownSubJefe || 0, 1.15);
                }
                reg.sprite.setVelocity(0, 0);
                reg.sprite.setTint(0x94a3b8);
                this.escena.mostrarTextoFlotante(reg.sprite.x, reg.sprite.y - 26, `💫 ¡ATURDIDO (${durStun.toFixed(1)}s)!`, '#7dd3fc');

                if (!reg.modelo.esJefe) {
                    const angRep = Phaser.Math.Angle.Between(this.escena.spriteKratos.x, this.escena.spriteKratos.y, reg.sprite.x, reg.sprite.y);
                    reg.sprite.x += Math.cos(angRep) * 16;
                    reg.sprite.y += Math.sin(angRep) * 16;
                }

                UI.actualizarPaneles(this.escena);
                return false;
            }

            const costoPostura = reg.modelo.esJefe ? 42 : 26;
            this.escena.posturaEscudo = Math.max(0, this.escena.posturaEscudo - costoPostura);
            if (this.escena.posturaEscudo > 0) {
                SFX.bloqueoEscudo();
                this.escena.cameras.main.shake(80, 0.004);
                const chispa = this.escena.add.circle(this.escena.spriteKratos.x, this.escena.spriteKratos.y, 24, 0xfacc15, 0.35).setDepth(24);
                this.escena.tweens.add({ targets: chispa, alpha: 0, scale: 1.35, duration: 180, onComplete: () => chispa.destroy() });
                this.escena.mostrarTextoFlotante(this.escena.spriteKratos.x, this.escena.spriteKratos.y - 26, '🛡️ ¡BLOQUEADO!', '#facc15');
                if (!reg.modelo.esJefe) {
                    const angRep = Phaser.Math.Angle.Between(this.escena.spriteKratos.x, this.escena.spriteKratos.y, reg.sprite.x, reg.sprite.y);
                    reg.sprite.x += Math.cos(angRep) * 10;
                    reg.sprite.y += Math.sin(angRep) * 10;
                }
                UI.actualizarPosturaHUD(this.escena);
                return false;
            }

            this.romperPosturaKratos();
        } else if (esImbloqueable && this.escena.escudoActivo) {
            this.escena.mostrarTextoFlotante(this.escena.spriteKratos.x, this.escena.spriteKratos.y - 36, '💥 ¡IMBLOQUEABLE!', '#f43f5e');
        }

        const mitigado = Math.max(2, bruto - Math.floor(this.escena.kratos.armaduraTotal * 0.25));
        const final = this.escena.furiaActiva ? Math.max(1, Math.floor(mitigado * 0.5)) : mitigado;
        this.escena.kratos.recibirDano(final);
        SFX.recibirDano();
        this.escena.mostrarTextoFlotante(this.escena.spriteKratos.x, this.escena.spriteKratos.y - 22, `-${final} ${icono}`, '#f43f5e');
        UI.actualizarPaneles(this.escena);
        if (!this.escena.kratos.estaVivo()) {
            this.escena.mostrarModalFin(false);
        }
        return true;
    }
}
