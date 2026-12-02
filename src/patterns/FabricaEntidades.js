/**
 * Patrón Factory Method: FabricaEntidades
 * Centraliza la creación de enemigos normales, sub-jefes, jefes de cámara,
 * cofres, puertas/portales, herreros, armas con estrategia y zonas de cada reino.
 */
class FabricaEntidades {
    crearEstrategiaArma(idArma) {
        if (idArma === 2) return new EstrategiaEspadasCaos();
        if (idArma === 3) return new EstrategiaEspadaOlimpo();
        return new EstrategiaHacha();
    }

    crearArma(idArma, nombre, danoBase, nivelMejora = 1, elemento = 'Físico') {
        const estrategia = this.crearEstrategiaArma(idArma);
        return new Arma(idArma, nombre, danoBase, nivelMejora, elemento, estrategia);
    }

    crearEnemigoNormal(def, indiceSpawn = 0) {
        return new Enemigo(
            100 + indiceSpawn,
            def.tipo,
            def.vida,
            def.velocidad,
            def.tipo,
            def.dano,
            def.exp,
            def.rango,
            false
        );
    }

    crearSubJefe(def, indiceSpawn = 98) {
        return new Enemigo(
            100 + indiceSpawn,
            def.tipo,
            def.vida,
            def.velocidad,
            def.tipo,
            def.dano,
            def.exp,
            def.rango,
            true
        );
    }

    crearJefe(def, indiceSpawn = 99) {
        return new Enemigo(
            100 + indiceSpawn,
            def.tipo,
            def.vida,
            def.velocidad,
            def.tipo,
            def.dano,
            def.exp,
            def.rango,
            true
        );
    }

    crearEnemigo(def, esJefe = false, indiceSpawn = 0) {
        if (esJefe) {
            return indiceSpawn === 99 ? this.crearJefe(def, indiceSpawn) : this.crearSubJefe(def, indiceSpawn);
        }
        return this.crearEnemigoNormal(def, indiceSpawn);
    }

    crearCofre(defCofre, yaAbierto = false) {
        const cantidad = defCofre.tipo === 'material' ? 1 : (defCofre.tipo === 'vida' ? 55 : 55);
        return new Cofre(
            defCofre.id,
            defCofre.col,
            defCofre.fila,
            defCofre.tipo,
            cantidad,
            yaAbierto
        );
    }

    crearPuertaPortal(idElemento, col, fila, tipoAcceso, destino, requiereLlave = false) {
        return new PuertaPortal(idElemento, col, fila, tipoAcceso, destino, requiereLlave);
    }

    crearHerrero(npcDef, idReino = 1) {
        return new Herrero(
            500 + idReino,
            npcDef.nombre,
            npcDef.especialidad || 'Forja Rúnica y Misiones',
            npcDef.saludo,
            npcDef
        );
    }

    crearZonasReino(cfgReino) {
        const zonas = [];
        if (cfgReino.mapaExterior) {
            zonas.push(new ZonaJuego(`r${cfgReino.idReino}_exterior`, `${cfgReino.nombre} - Bosque Diurno`, false, cfgReino.mapaExterior, 220));
        }
        if (cfgReino.mapa) {
            const esOscura = cfgReino.idReino === 1 || cfgReino.idReino === 4;
            zonas.push(new ZonaJuego(`r${cfgReino.idReino}_laberinto`, `${cfgReino.nombre} - Laberinto`, esOscura, cfgReino.mapa, 110));
        }
        if (cfgReino.enemigoSubJefe) {
            zonas.push(new ZonaJuego(`r${cfgReino.idReino}_subjefe`, `${cfgReino.nombre} - Sala Sub-Boss`, false, MAPA_SALA_JEFE, 220));
        }
        zonas.push(new ZonaJuego(`r${cfgReino.idReino}_jefe`, `${cfgReino.nombre} - Cámara del Jefe`, false, MAPA_SALA_JEFE, 220));
        return zonas;
    }
}
