// Configuración de los 4 reinos, mapas, enemigos, cofres y misiones
// Datos de los 4 reinos
const TILE_SIZE = 32;
const COLS = 22;
const FILAS = 16;

const DATOS_REINOS = [
    // Midgard
    {
        idReino: 1,
        nombre: 'Midgard',
        nivelRecomendado: 1,
        desbloqueadoInicial: true,
        colores: {
            fondo: '#050b0e',
            sueloA: 0x132229,
            sueloB: 0x182b33,
            muroBase: 0x2d424b,
            muroTecho: 0xcbd5e1,
            muroRuna: 0x2dd4bf,
            portalRespawn: 0xf97316
        },
        coloresExterior: {
            fondo: '#0c2416',
            sueloA: 0x1f6336,
            sueloB: 0x267340,
            muroBase: 0x144526,
            muroTecho: 0x4ade80,
            muroRuna: 0xfacc15
        },
        npc: {
            nombre: 'Brok (Herrero Huldra)',
            tex: 'tex_npc_brok',
            col: 3,
            fila: 13,
            saludo: '"¡Buen día en el bosque, hermano! Despeja los Draugrs del claro y adéntrate en la Cueva Helada del noreste. Junta materiales y EXP para forjar tu hacha antes de enfrentar al Troll."'
        },
        kratosSpawn: { col: 10, fila: 13 },
        entradaCueva: { col: 19, fila: 1 },
        salidaCueva: { col: 2, fila: 13 },
        puertaJefe: { col: 11, fila: 1 },
        portalBifrost: { col: 19, fila: 1 },
        altarEspadas: null,
        cofresExterior: [
            { id: 'm1', col: 1, fila: 1, tipo: 'material' },
            { id: 'm4', col: 20, fila: 14, tipo: 'furia' }
        ],
        cofresDef: [
            { id: 'm2', col: 20, fila: 14, tipo: 'material' },
            { id: 'm3', col: 9, fila: 7, tipo: 'vida' },
            { id: 'm5', col: 14, fila: 5, tipo: 'material' }
        ],
        respawnExterior: [
            { col: 4, fila: 3 },
            { col: 16, fila: 3 },
            { col: 10, fila: 8 }
        ],
        respawnPuntos: [
            { col: 2, fila: 5 },
            { col: 19, fila: 5 },
            { col: 10, fila: 7 },
            { col: 4, fila: 2 }
        ],
        enemigoNormal: {
            tipo: 'Draugr de Bosque y Escarcha',
            tex: 'tex_draugr',
            vida: 64,
            velocidad: 84,
            dano: 12,
            exp: 32,
            rango: 44
        },
        enemigoJefe: {
            tipo: 'Troll de Raíces y Escarcha',
            tex: 'tex_boss_midgard',
            col: 11,
            fila: 3,
            vida: 360,
            velocidad: 82,
            dano: 27,
            exp: 150,
            rango: 58
        },
        misionesDef: [
            {
                idMision: 101,
                titulo: 'Caza en el Bosque y la Cueva',
                descripcion: 'Derrota 4 Draugrs entre el bosque de día y la cueva helada de Midgard.',
                recompensaExp: 70,
                recompensaMaterial: 1,
                tipoObjetivo: 'kill',
                metaCantidad: 4,
                tiempoLimiteSeg: 0
            },
            {
                idMision: 102,
                titulo: 'Furia Contra el Reloj',
                descripcion: 'Contrarreloj: Abate 5 Draugrs en 45 segundos.',
                recompensaExp: 115,
                recompensaMaterial: 2,
                tipoObjetivo: 'timed_kill',
                metaCantidad: 5,
                tiempoLimiteSeg: 45
            },
            {
                idMision: 103,
                titulo: 'El Guardián de Raíces',
                descripcion: 'Con la Llave de Cámara, abre la puerta dentro de la cueva y vence al Troll.',
                recompensaExp: 160,
                recompensaMaterial: 2,
                tipoObjetivo: 'boss',
                metaCantidad: 1,
                tiempoLimiteSeg: 0
            }
        ],
        mapaExterior: [
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
            [1,0,0,1,0,1,0,1,1,0,0,1,1,0,1,0,1,0,0,0,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,0,1,1,0,1,0,1,1,1,1,0,1,0,1,1,0,1,0,1],
            [1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1],
            [1,0,0,0,1,0,1,1,0,0,0,0,0,0,1,1,0,1,0,0,0,1],
            [1,0,1,0,1,0,0,0,0,1,0,0,1,0,0,0,0,1,0,1,0,1],
            [1,0,1,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,1,0,1],
            [1,0,0,0,1,0,1,0,1,1,0,0,1,1,0,1,0,1,0,0,0,1],
            [1,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,1],
            [1,0,0,0,0,0,1,1,0,1,1,1,1,0,1,1,0,0,0,0,0,1],
            [1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,0,1,0,1,0,0,0,0,0,0,0,0,1,0,1,0,1,0,1],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
        ],
        mapa: [
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
            [1,0,1,1,0,0,1,0,0,0,0,0,0,0,1,0,0,1,1,0,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,0,1,1,1,0,1,1,0,0,1,1,0,1,1,1,0,1,0,1],
            [1,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,1],
            [1,1,1,0,1,0,1,0,1,0,0,0,0,1,0,1,0,1,0,1,1,1],
            [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
            [1,0,1,1,1,0,1,1,0,1,0,0,1,0,1,1,0,1,1,1,0,1],
            [1,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,1],
            [1,0,1,0,1,1,0,1,0,0,0,0,0,0,1,0,1,1,0,1,0,1],
            [1,0,1,0,0,0,0,1,0,1,1,1,1,0,1,0,0,0,0,1,0,1],
            [1,0,1,1,1,0,1,1,0,0,0,0,0,0,1,1,0,1,1,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,0,1,0,1,0,0,0,0,0,0,0,0,1,0,1,0,1,0,1],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
        ]
    },

    // Muspelheim
    {
        idReino: 2,
        nombre: 'Muspelheim',
        nivelRecomendado: 2,
        desbloqueadoInicial: false,
        colores: {
            fondo: '#110604',
            sueloA: 0x26110c,
            sueloB: 0x33160f,
            muroBase: 0x572013,
            muroTecho: 0xfb923c,
            muroRuna: 0xfacc15,
            portalRespawn: 0xef4444
        },
        npc: {
            nombre: 'Sindri (Maestro Forjador)',
            tex: 'tex_npc_sindri',
            col: 3,
            fila: 13,
            saludo: '"¡Qué calor tan insoportable! Busca el Altar de Esparta al noreste, derrota a los Guerreros de Magma y enfréntate al Gigante de Fuego en el acantilado norte para arrebatarle el Cristal de Muspelheim."'
        },
        kratosSpawn: { col: 10, fila: 13 },
        entradaSubJefe: { col: 11, fila: 1 },
        puertaJefe: { col: 3, fila: 1 },
        portalBifrost: { col: 20, fila: 14 },
        altarEspadas: { col: 18, fila: 2 },
        cofresDef: [
            { id: 'mu1', col: 1, fila: 2, tipo: 'material' },
            { id: 'mu2', col: 20, fila: 1, tipo: 'material' },
            { id: 'mu3', col: 10, fila: 7, tipo: 'vida' },
            { id: 'mu4', col: 3, fila: 7, tipo: 'furia' },
            { id: 'mu5', col: 18, fila: 7, tipo: 'material' }
        ],
        respawnPuntos: [
            { col: 2, fila: 4 },
            { col: 19, fila: 4 },
            { col: 4, fila: 10 },
            { col: 17, fila: 10 }
        ],
        enemigoNormal: {
            tipo: 'Guerrero de Magma',
            tex: 'tex_muspel_enemy',
            vida: 85,
            velocidad: 92,
            dano: 16,
            exp: 44,
            rango: 46
        },
        enemigoSubJefe: {
            tipo: 'Gigante de Fuego de Muspelheim',
            tex: 'tex_gigante_torso',
            col: 11,
            fila: 6,
            vida: 520,
            velocidad: 0,
            dano: 26,
            exp: 260,
            rango: 70,
            esGiganteLateral: true
        },
        enemigoJefe: {
            tipo: 'Göndul, Reina Valquiria',
            tex: 'tex_boss_muspel',
            col: 11,
            fila: 3,
            vida: 380,
            velocidad: 76,
            dano: 28,
            exp: 320,
            rango: 54,
            esValquiria: true
        },
        misionesDef: [
            {
                idMision: 201,
                titulo: 'El Legado de Esparta',
                descripcion: 'Encuentra el Altar en Muspelheim y reclama las Espadas del Caos y la Espada del Olimpo.',
                recompensaExp: 120,
                recompensaMaterial: 2,
                tipoObjetivo: 'pickup_weapon',
                metaCantidad: 1,
                tiempoLimiteSeg: 0
            },
            {
                idMision: 202,
                titulo: 'Crisol de Surtr',
                descripcion: 'Contrarreloj: Destruye 6 Guerreros de Magma en 50 segundos.',
                recompensaExp: 165,
                recompensaMaterial: 2,
                tipoObjetivo: 'timed_kill',
                metaCantidad: 6,
                tiempoLimiteSeg: 50
            },
            {
                idMision: 203,
                titulo: 'El Coloso del Acantilado',
                descripcion: 'Sal por el acceso norte y vence al Gigante de Fuego atacando sus manos para obtener el Cristal de Muspelheim.',
                recompensaExp: 240,
                recompensaMaterial: 3,
                tipoObjetivo: 'subboss',
                metaCantidad: 1,
                tiempoLimiteSeg: 0
            },
            {
                idMision: 204,
                titulo: 'Juicio de la Valquiria',
                descripcion: 'Usa el Cristal de Muspelheim para abrir la Cámara Final y derrotar a Göndul, Reina Valquiria.',
                recompensaExp: 260,
                recompensaMaterial: 4,
                tipoObjetivo: 'boss',
                metaCantidad: 1,
                tiempoLimiteSeg: 0
            }
        ],
        mapa: [
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1],
            [1,0,1,1,0,1,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,0,1],
            [1,0,1,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,1,0,1],
            [1,0,1,1,0,1,0,1,0,1,0,0,1,0,1,0,1,0,1,1,0,1],
            [1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1],
            [1,0,1,1,0,1,0,1,0,1,0,0,1,0,1,0,1,0,1,1,0,1],
            [1,0,1,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,1,0,1],
            [1,0,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,1,1,0,1,1,0,1,1,1,1,0,1,1,0,1,1,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,0,1,0,1,0,0,0,0,1,0,1,0,1,0,1,0,1,0,1],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
        ]
    },

    // Alfheim
    {
        idReino: 3,
        nombre: 'Alfheim',
        nivelRecomendado: 3,
        desbloqueadoInicial: false,
        colores: {
            fondo: '#0c1220',
            sueloA: 0x181c36,
            sueloB: 0x212445,
            muroBase: 0x3b1f5e,
            muroTecho: 0x67e8f9,
            muroRuna: 0xfef08a,
            portalRespawn: 0x2dd4bf
        },
        npc: {
            nombre: 'Lúnda (Herrera Enana)',
            tex: 'tex_npc_alfheim',
            col: 3,
            fila: 13,
            saludo: '"¡Qué bosque tan mágico! Los Elfos de Luz y de Oscuridad unieron fuerzas: los de Luz son veloces y disparan rayos desde lejos; los Oscuros avanzan más lento buscando el cuerpo a cuerpo."'
        },
        kratosSpawn: { col: 10, fila: 13 },
        entradaSubJefe: { col: 18, fila: 1 },
        puertaJefe: { col: 11, fila: 1 },
        portalBifrost: { col: 20, fila: 14 },
        altarEspadas: null,
        cofresDef: [
            { id: 'a1', col: 1, fila: 2, tipo: 'material' },
            { id: 'a2', col: 20, fila: 2, tipo: 'material' },
            { id: 'a3', col: 11, fila: 7, tipo: 'vida' },
            { id: 'a4', col: 2, fila: 8, tipo: 'furia' },
            { id: 'a5', col: 19, fila: 8, tipo: 'material' }
        ],
        respawnPuntos: [
            { col: 3, fila: 4 },
            { col: 18, fila: 4 },
            { col: 10, fila: 6 },
            { col: 6, fila: 11 },
            { col: 15, fila: 11 },
            { col: 11, fila: 3 }
        ],
        enemigoNormal: {
            tipo: 'Elfo Oscuro Alado',
            tex: 'tex_alfheim_enemy',
            vida: 120,
            velocidad: 72,
            dano: 22,
            exp: 58,
            rango: 48
        },
        enemigoLuz: {
            tipo: 'Elfo de Luz Feérico',
            tex: 'tex_alfheim_luz',
            vida: 82,
            velocidad: 112,
            dano: 16,
            exp: 60,
            rango: 185,
            esElfoLuz: true
        },
        enemigoSubJefe: {
            tipo: 'Umbrael, Campeón Oscuro',
            tex: 'tex_subboss_alfheim_oscuro',
            col: 8,
            fila: 4,
            vida: 390,
            velocidad: 72,
            dano: 28,
            exp: 220,
            rango: 56,
            esSubJefeOscuro: true
        },
        enemigoSubJefePareja: {
            tipo: 'Áurea, Hada de la Luz',
            tex: 'tex_subboss_alfheim_luz',
            col: 14,
            fila: 4,
            vida: 340,
            velocidad: 108,
            dano: 22,
            exp: 220,
            rango: 190,
            esSubJefeLuz: true
        },
        enemigoJefe: {
            tipo: 'Svartáljofurr Rey Elfo',
            tex: 'tex_boss_alfheim',
            col: 11,
            fila: 3,
            vida: 540,
            velocidad: 102,
            dano: 36,
            exp: 250,
            rango: 62
        },
        misionesDef: [
            {
                idMision: 301,
                titulo: 'Alianza de Luz y Sombra',
                descripcion: 'Abate 6 Elfos de Luz y Oscuridad en el bosque feérico de Alfheim.',
                recompensaExp: 140,
                recompensaMaterial: 2,
                tipoObjetivo: 'kill',
                metaCantidad: 6,
                tiempoLimiteSeg: 0
            },
            {
                idMision: 302,
                titulo: 'Destello y Penumbra',
                descripcion: 'Contrarreloj: Derrota 7 Elfos de Alfheim en 50 segundos.',
                recompensaExp: 190,
                recompensaMaterial: 3,
                tipoObjetivo: 'timed_kill',
                metaCantidad: 7,
                tiempoLimiteSeg: 50
            },
            {
                idMision: 303,
                titulo: 'Eclipse de Luz y Sombra',
                descripcion: 'Cruza el acceso noreste y vence a Áurea (Luz) y Umbrael (Oscuridad) a la vez por la Llave de Cámara.',
                recompensaExp: 260,
                recompensaMaterial: 3,
                tipoObjetivo: 'subboss',
                metaCantidad: 1,
                tiempoLimiteSeg: 0
            },
            {
                idMision: 304,
                titulo: 'Caída del Rey Oscuro',
                descripcion: 'Abre la Cámara con tu llave y extermina a Svartáljofurr.',
                recompensaExp: 280,
                recompensaMaterial: 3,
                tipoObjetivo: 'boss',
                metaCantidad: 1,
                tiempoLimiteSeg: 0
            }
        ],
        mapa: [
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],
            [1,0,1,1,1,0,1,0,1,1,0,0,1,1,0,1,0,1,1,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,0,1,1,1,0,1,0,1,1,0,1,0,1,1,1,0,1,0,1],
            [1,0,1,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,1,0,1],
            [1,0,1,1,0,1,1,0,0,0,0,0,0,0,0,1,1,0,1,1,0,1],
            [1,0,0,0,0,1,0,0,1,1,0,0,1,1,0,0,1,0,0,0,0,1],
            [1,0,1,1,0,1,0,0,0,0,0,0,0,0,0,0,1,0,1,1,0,1],
            [1,0,0,0,0,0,0,1,0,1,1,1,1,0,1,0,0,0,0,0,0,1],
            [1,0,1,0,1,1,0,1,0,0,0,0,0,0,1,0,1,1,0,1,0,1],
            [1,0,1,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,1,0,1],
            [1,0,1,1,1,0,1,1,0,1,0,0,1,0,1,1,0,1,1,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,0,1,0,1,0,1,0,0,0,0,1,0,1,0,1,0,1,0,1],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
        ]
    },

    // Helheim
    {
        idReino: 4,
        nombre: 'Helheim',
        nivelRecomendado: 4,
        desbloqueadoInicial: false,
        colores: {
            fondo: '#020b0d',
            sueloA: 0x0a1f24,
            sueloB: 0x102c33,
            muroBase: 0x164e63,
            muroTecho: 0x67e8f9,
            muroRuna: 0x22d3ee,
            portalRespawn: 0x06b6d4
        },
        npc: {
            nombre: 'Freya y Mimir (Forja Rúnica)',
            tex: 'tex_npc_helheim',
            col: 3,
            fila: 13,
            saludo: '"El frío de Helheim consume a los desprevenidos. Completa las primeras pruebas para romper el sello de la Cueva de Hielo al noreste, vence al Brujo Glacial y arrebátale la llave de la Parca."'
        },
        kratosSpawn: { col: 10, fila: 13 },
        entradaSubJefe: { col: 18, fila: 1 },
        puertaJefe: { col: 11, fila: 1 },
        portalBifrost: { col: 1, fila: 1 },
        altarEspadas: null,
        cofresDef: [
            { id: 'h1', col: 20, fila: 1, tipo: 'material' },
            { id: 'h2', col: 20, fila: 14, tipo: 'material' },
            { id: 'h3', col: 10, fila: 7, tipo: 'vida' },
            { id: 'h4', col: 1, fila: 7, tipo: 'furia' },
            { id: 'h5', col: 15, fila: 5, tipo: 'material' }
        ],
        respawnPuntos: [
            { col: 2, fila: 4 },
            { col: 19, fila: 4 },
            { col: 10, fila: 8 },
            { col: 5, fila: 11 }
        ],
        enemigoNormal: {
            tipo: 'Espectro de Hel',
            tex: 'tex_helwalker',
            vida: 125,
            velocidad: 98,
            dano: 22,
            exp: 68,
            rango: 48
        },
        enemigoSubJefe: {
            tipo: 'Brujo Glacial de Niflheim',
            tex: 'tex_subboss_helheim',
            col: 11,
            fila: 3,
            vida: 380,
            velocidad: 88,
            dano: 24,
            exp: 220,
            rango: 46,
            esMagoHielo: true
        },
        enemigoJefe: {
            tipo: 'Parca Guardiana de Hel',
            tex: 'tex_boss_helheim',
            col: 11,
            fila: 3,
            vida: 640,
            velocidad: 96,
            dano: 40,
            exp: 320,
            rango: 64
        },
        misionesDef: [
            {
                idMision: 401,
                titulo: 'Cosecha de Almas Heladas',
                descripcion: 'Extermina 7 Espectros de Hel en la ciudadela brumosa.',
                recompensaExp: 170,
                recompensaMaterial: 2,
                tipoObjetivo: 'kill',
                metaCantidad: 7,
                tiempoLimiteSeg: 0
            },
            {
                idMision: 402,
                titulo: 'Ventisca Mortal',
                descripcion: 'Contrarreloj: Abate 8 Espectros de Hel en 55 segundos.',
                recompensaExp: 230,
                recompensaMaterial: 3,
                tipoObjetivo: 'timed_kill',
                metaCantidad: 8,
                tiempoLimiteSeg: 55
            },
            {
                idMision: 403,
                titulo: 'El Hechicero de la Cueva Helada',
                descripcion: 'Entra a la Cueva de Hielo al noreste y derrota al Brujo Glacial para obtener la Llave de Cámara.',
                recompensaExp: 240,
                recompensaMaterial: 3,
                tipoObjetivo: 'subboss',
                metaCantidad: 1,
                tiempoLimiteSeg: 0
            },
            {
                idMision: 404,
                titulo: 'Juicio de la Parca de Hel',
                descripcion: 'Abre la Cámara Final con la llave del Brujo y vence a la Parca Guardiana de Hel.',
                recompensaExp: 350,
                recompensaMaterial: 4,
                tipoObjetivo: 'boss',
                metaCantidad: 1,
                tiempoLimiteSeg: 0
            }
        ],
        mapa: [
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1],
            [1,0,1,1,0,1,0,1,1,0,0,0,0,1,1,0,1,0,1,1,0,1],
            [1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
            [1,0,1,0,1,1,0,1,0,1,1,1,1,0,1,0,1,1,0,1,0,1],
            [1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1],
            [1,0,1,1,1,0,1,1,0,1,0,0,1,0,1,1,0,1,1,1,0,1],
            [1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],
            [1,0,1,1,1,0,1,0,1,1,0,0,1,1,0,1,0,1,1,1,0,1],
            [1,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,1],
            [1,0,1,0,1,1,1,0,1,0,1,1,0,1,0,1,1,1,0,1,0,1],
            [1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1],
            [1,0,1,1,0,1,1,0,1,1,0,0,1,1,0,1,1,0,1,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,0,1,0,1,0,1,0,0,0,0,1,0,1,0,1,0,1,0,1],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
        ]
    }
];

const MAPA_SALA_JEFE = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1],
    [1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],
    [1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1],
    [1,1,1,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,1,1,1],
    [1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1],
    [1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1],
    [1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1],
    [1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1],
    [1,1,1,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,1,1,1],
    [1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1],
    [1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],
    [1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];
