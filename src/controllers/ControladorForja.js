/**
 * Caso de Uso 3: Gestionar Forja, Curación y Misiones con Herrero
 * Controla la interacción con instancias de Herrero (IInteractuable), mejora de armas,
 * curación completa de Kratos y selección de misiones activas.
 */
class ControladorForja {
    constructor(escena, gestorEventos) {
        this.escena = escena;
        this.gestorEventos = gestorEventos;
    }

    calcularCostoForja() {
        const arma = this.escena.kratos.armaActiva;
        const niv = arma ? arma.nivelMejora : 1;
        return {
            exp: 50 + (niv - 1) * 65,
            materiales: niv
        };
    }

    abrirModalHerrero(herreroODatos) {
        const escena = this.escena;
        let info = herreroODatos;
        if (herreroODatos && IInteractuable.esImplementadoPor(herreroODatos)) {
            const res = herreroODatos.ejecutarInteraccion(escena.kratos);
            if (!res) return;
            info = res;
        }
        const modal = document.getElementById('modal-herrero');
        document.getElementById('herrero-nombre').textContent = info.nombre;
        document.getElementById('herrero-saludo').textContent = info.saludo || info.dialogoSaludo || '';
        document.getElementById('herrero-feedback').textContent = '';

        UI.pulsarCasoUso('uc-forja');
        this.refrescarContenidoModalHerrero();
        modal.classList.remove('hidden');
    }

    refrescarContenidoModalHerrero() {
        const escena = this.escena;
        const costo = this.calcularCostoForja();
        document.getElementById('herrero-costo-txt').textContent = `${costo.exp} EXP + ${costo.materiales} ⚒️`;

        const listaCont = document.getElementById('herrero-lista-misiones');
        const misiones = escena.misionesPorReino[escena.idReinoActual] || [];
        const activa = escena.misionActiva;

        listaCont.innerHTML = misiones.map((m) => {
            const esActiva = activa && activa.idMision === m.idMision && !m.completada;
            const estadoBadge = m.completada
                ? '<span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">✅ Completada</span>'
                : esActiva
                    ? '<span class="px-2 py-0.5 rounded bg-sky-500/25 text-sky-300 text-[10px] font-bold">▶ Activa</span>'
                    : `<button data-elegir-mision="${m.idMision}" class="btn-elegir-mision px-2.5 py-1 rounded-lg bg-amber-500/25 hover:bg-amber-500/40 border border-amber-400/50 text-amber-200 text-[10px] font-bold">Elegir</button>`;

            return `
                <div class="p-2.5 rounded-xl bg-slate-950/90 border ${esActiva ? 'border-sky-500/60' : 'border-slate-800'} flex items-center justify-between gap-2">
                    <div>
                        <div class="text-xs font-bold text-slate-100">${m.titulo}</div>
                        <div class="text-[11px] text-slate-400">${m.descripcion}</div>
                        <div class="text-[10px] text-amber-400 mt-0.5">Recompensa: +${m.recompensaExp} EXP · +${m.recompensaMaterial} ⚒️</div>
                    </div>
                    <div class="shrink-0">${estadoBadge}</div>
                </div>
            `;
        }).join('');

        listaCont.querySelectorAll('.btn-elegir-mision').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idSel = Number(btn.dataset.elegirMision);
                const lista = escena.misionesPorReino[escena.idReinoActual];
                const idx = lista.findIndex((x) => x.idMision === idSel);
                if (idx > 0) {
                    const [elegida] = lista.splice(idx, 1);
                    lista.unshift(elegida);
                    elegida.iniciarMision();
                    escena.tiempoRestanteMision = elegida.tiempoLimiteSeg || 0;
                    document.getElementById('herrero-feedback').textContent = `📜 Misión seleccionada: "${elegida.titulo}"`;
                    UI.pulsarCasoUso('uc-forja');
                    UI.log(`Misión activa cambiada a "${elegida.titulo}".`, 'info');
                    this.refrescarContenidoModalHerrero();
                    UI.actualizarPaneles(escena);
                }
            });
        });
    }

    cerrarModalHerrero() {
        const modal = document.getElementById('modal-herrero');
        if (modal) modal.classList.add('hidden');
    }

    forjarArmaEnHerrero() {
        const escena = this.escena;
        const costo = this.calcularCostoForja();
        const fb = document.getElementById('herrero-feedback');
        if (escena.kratos.experiencia < costo.exp || escena.kratos.materialesForja < costo.materiales) {
            SFX.alertaFallo();
            fb.className = 'text-xs text-center font-medium text-rose-400 min-h-[18px]';
            fb.textContent = `Recursos insuficientes: necesitas ${costo.exp} EXP y ${costo.materiales} Materiales ⚒️.`;
            return;
        }

        escena.kratos.experiencia -= costo.exp;
        escena.kratos.materialesForja -= costo.materiales;
        const arma = escena.kratos.armaActiva;
        const nuevoNiv = arma.subirNivel();
        SFX.forjarArma();

        UI.pulsarCasoUso('uc-forja');
        UI.log(`CU3 (Forja): ${arma.nombre} mejorada a Nv.${nuevoNiv} (-${costo.exp} EXP, -${costo.materiales} Mat.).`, 'ok');

        fb.className = 'text-xs text-center font-medium text-emerald-400 min-h-[18px]';
        fb.textContent = `⚒️ ¡${arma.nombre} mejorada a Nivel ${nuevoNiv} (Daño base: ${arma.danoBase})!`;

        this.refrescarContenidoModalHerrero();
        UI.actualizarPaneles(escena);
    }

    restaurarVidaEnHerrero() {
        const escena = this.escena;
        const fb = document.getElementById('herrero-feedback');
        escena.kratos.curarCompleto();
        SFX.abrirCofre();
        UI.pulsarCasoUso('uc-forja');
        fb.className = 'text-xs text-center font-medium text-emerald-400 min-h-[18px]';
        fb.textContent = `💚 ¡Salud de Kratos restaurada al 100% (${escena.kratos.vidaActual}/${escena.kratos.vidaMax})!`;
        UI.log('CU3 (Forja): Salud restaurada por completo en la forja del herrero.', 'ok');
        UI.actualizarPaneles(escena);
    }
}
