// Generación procedural de texturas WebGL y ambientación visual de los 4 reinos
// Texturas procedurales
function generarTexturasWebGL(scene) {
    if (scene.textures.exists('tex_kratos')) return;
    const g = scene.make.graphics({ x: 0, y: 0, add: false });

    // Kratos
    g.clear();
    g.fillStyle(0x000000, 0.42); g.fillEllipse(22, 38, 26, 10);
    g.lineStyle(3, 0x78350f, 1); g.lineBetween(10, 32, 33, 8);
    g.fillStyle(0x38bdf8, 1); g.fillTriangle(31, 6, 39, 11, 30, 16);
    g.fillStyle(0xf1f5f9, 1); g.fillRoundedRect(12, 18, 20, 15, 5);
    g.lineStyle(3, 0xdc2626, 1); g.lineBetween(13, 19, 28, 31);
    g.fillStyle(0x92400e, 1); g.fillCircle(14, 21, 5.5);
    g.lineStyle(1.5, 0xfbbf24, 1); g.strokeCircle(14, 21, 5.5);
    g.fillStyle(0x451a03, 1); g.fillRect(12, 29, 20, 4);
    g.fillStyle(0xfacc15, 1); g.fillRect(20, 29, 4, 4);
    g.fillStyle(0xf8fafc, 1); g.fillCircle(22, 13, 8);
    g.lineStyle(2.5, 0xdc2626, 1); g.lineBetween(17, 7, 17, 15);
    g.fillStyle(0x1e293b, 1); g.fillTriangle(16, 16, 28, 16, 22, 23);
    g.fillStyle(0x0f172a, 1); g.fillCircle(19, 12, 1.4); g.fillCircle(25, 12, 1.4);
    g.generateTexture('tex_kratos', 44, 44);

    // Atreus
    g.clear();
    g.fillStyle(0x000000, 0.36); g.fillEllipse(19, 33, 20, 8);
    g.lineStyle(2.5, 0x92400e, 1); g.lineBetween(27, 8, 27, 29);
    g.lineStyle(2, 0xd97706, 1);
    g.beginPath(); g.arc(11, 19, 10, -Math.PI * 0.45, Math.PI * 0.45, false); g.strokePath();
    g.fillStyle(0x78350f, 1); g.fillRoundedRect(12, 16, 14, 13, 4);
    g.fillStyle(0xd97706, 1); g.fillRect(12, 16, 14, 3);
    g.fillStyle(0xfde68a, 1); g.fillCircle(19, 11, 6.5);
    g.fillStyle(0x451a03, 1);
    g.beginPath(); g.arc(19, 11, 7, Math.PI, 0, false); g.closePath(); g.fillPath();
    g.fillStyle(0x0f172a, 1); g.fillCircle(17, 11, 1.2); g.fillCircle(21, 11, 1.2);
    g.generateTexture('tex_atreus', 38, 38);

    // Draugr (Midgard)
    g.clear();
    g.fillStyle(0x000000, 0.38); g.fillEllipse(18, 32, 22, 8);
    g.fillStyle(0x1e293b, 1); g.fillRoundedRect(10, 15, 16, 14, 4);
    g.fillStyle(0x15803d, 0.9); g.fillCircle(10, 17, 4.5); g.fillCircle(26, 17, 4.5);
    g.lineStyle(1.8, 0x2dd4bf, 0.95); g.lineBetween(13, 18, 23, 25); g.lineBetween(23, 18, 13, 25);
    g.fillStyle(0x334155, 1); g.fillCircle(18, 11, 6.5);
    g.fillStyle(0xbae6fd, 1); g.fillTriangle(12, 9, 7, 3, 14, 6); g.fillTriangle(24, 9, 29, 3, 22, 6);
    g.fillStyle(0x38bdf8, 1); g.fillCircle(16, 11, 1.5); g.fillCircle(20, 11, 1.5);
    g.lineStyle(2.5, 0x78350f, 1); g.lineBetween(29, 9, 29, 29);
    g.fillStyle(0x38bdf8, 1); g.fillTriangle(29, 8, 35, 12, 29, 16);
    g.generateTexture('tex_draugr', 38, 38);

    // Troll (Jefe Midgard)
    g.clear();
    g.fillStyle(0x000000, 0.55); g.fillEllipse(34, 62, 52, 14);
    g.lineStyle(1.5, 0x2dd4bf, 0.45); g.strokeEllipse(34, 61, 46, 11);
    // Piernas robustas con grebas de piedra
    g.fillStyle(0x1e293b, 1); g.fillRoundedRect(18, 42, 12, 17, 4); g.fillRoundedRect(36, 42, 12, 17, 4);
    g.fillStyle(0x475569, 1); g.fillRect(19, 47, 10, 6); g.fillRect(37, 47, 10, 6);
    // Torso colosal de roca y placas pectorales
    g.fillStyle(0x334155, 1); g.fillRoundedRect(12, 19, 42, 27, 9);
    g.fillStyle(0x475569, 1); g.fillRoundedRect(15, 21, 17, 12, 4); g.fillRoundedRect(34, 21, 17, 12, 4);
    // Cinturón de cadenas y cráneo trofeo
    g.fillStyle(0x451a03, 1); g.fillRect(14, 40, 38, 5);
    g.fillStyle(0xfbbf24, 1); g.fillCircle(21, 42.5, 2); g.fillCircle(45, 42.5, 2);
    g.fillStyle(0xe2e8f0, 1); g.fillCircle(33, 42, 4.5);
    g.fillStyle(0x0f172a, 1); g.fillCircle(31.5, 41.5, 1); g.fillCircle(34.5, 41.5, 1);
    // Runas de escarcha brillantes en el pecho
    g.lineStyle(2.2, 0x2dd4bf, 0.95);
    g.strokeCircle(33, 31, 6);
    g.lineBetween(33, 22, 33, 39);
    g.lineBetween(22, 27, 28, 31); g.lineBetween(44, 27, 38, 31);
    // Hombrera izquierda de raíces antiguas y musgo, derecha de cristales de hielo
    g.fillStyle(0x14532d, 1); g.fillCircle(12, 23, 8);
    g.fillStyle(0x22c55e, 0.9); g.fillCircle(10, 21, 5);
    g.lineStyle(2, 0x78350f, 1); g.lineBetween(6, 25, 17, 19); g.lineBetween(8, 18, 16, 27);
    g.fillStyle(0x0284c7, 0.95); g.fillTriangle(48, 24, 54, 10, 59, 25);
    g.fillStyle(0x7dd3fc, 0.95); g.fillTriangle(44, 22, 49, 12, 53, 23);
    // Cabeza feroz con cuernos, barba trenzada y colmillos
    g.fillStyle(0x475569, 1); g.fillCircle(33, 14, 10);
    g.fillStyle(0x94a3b8, 1);
    g.fillTriangle(24, 12, 14, 3, 27, 8);
    g.fillTriangle(42, 12, 52, 3, 39, 8);
    g.fillStyle(0x1e293b, 1); g.fillTriangle(26, 17, 40, 17, 33, 27);
    g.fillStyle(0xfef3c7, 1);
    g.fillTriangle(27, 18, 29, 13, 31, 18);
    g.fillTriangle(35, 18, 37, 13, 39, 18);
    g.fillStyle(0x38bdf8, 1); g.fillCircle(29, 13, 2.2); g.fillCircle(37, 13, 2.2);
    g.fillStyle(0xe0f2fe, 1); g.fillCircle(29, 13, 1); g.fillCircle(37, 13, 1);
    // Tótem monolítico rúnico gigante en su mano derecha
    g.fillStyle(0x1e293b, 1); g.fillRoundedRect(52, 5, 13, 52, 4);
    g.lineStyle(2, 0x64748b, 1); g.strokeRoundedRect(52, 5, 13, 52, 4);
    g.fillStyle(0x38bdf8, 0.9); g.fillTriangle(52, 12, 47, 8, 52, 6); g.fillTriangle(65, 18, 68, 13, 65, 10);
    g.fillStyle(0x2dd4bf, 1); g.fillRect(57, 12, 3, 36);
    g.lineStyle(1.8, 0x99f6e4, 1); g.strokeCircle(58.5, 28, 4);
    g.generateTexture('tex_boss_midgard', 68, 68);

    // Guerrero de Magma (Muspelheim)
    g.clear();
    g.fillStyle(0x000000, 0.45); g.fillEllipse(22, 39, 30, 10);
    g.lineStyle(1.4, 0xf97316, 0.45); g.strokeEllipse(22, 38, 26, 8);
    g.fillStyle(0x270c07, 1); g.fillRoundedRect(10, 15, 24, 19, 5);
    g.fillStyle(0x451a03, 1); g.fillTriangle(10, 18, 4, 12, 13, 24); g.fillTriangle(34, 18, 40, 12, 31, 24);
    g.lineStyle(1.8, 0xf97316, 0.9); g.strokeRoundedRect(11, 16, 22, 17, 4);
    g.fillStyle(0xef4444, 1); g.fillCircle(22, 24, 5.2);
    g.fillStyle(0xfef08a, 1); g.fillCircle(22, 24, 2.4);
    g.fillStyle(0x1c0805, 1); g.fillCircle(22, 11, 7.5);
    g.fillStyle(0xf59e0b, 1);
    g.fillTriangle(16, 8, 11, 2, 18, 6);
    g.fillTriangle(28, 8, 33, 2, 26, 6);
    g.fillStyle(0xfef08a, 1); g.fillRect(18, 10, 3, 2.2); g.fillRect(23, 10, 3, 2.2);
    g.lineStyle(2.5, 0x78350f, 1); g.lineBetween(36, 7, 36, 36);
    g.fillStyle(0xf97316, 1); g.fillTriangle(36, 5, 43, 12, 36, 18);
    g.fillStyle(0xfef08a, 0.9); g.fillTriangle(36, 7, 40, 12, 36, 15);
    g.generateTexture('tex_muspel_enemy', 44, 44);

    // Göndul, Reina Valquiria (Jefe Muspelheim)
    g.clear();
    g.fillStyle(0x000000, 0.52); g.fillEllipse(34, 62, 46, 12);
    g.lineStyle(1.6, 0xfacc15, 0.58); g.strokeEllipse(34, 61, 40, 10);
    // Grandes alas metálicas doradas e ígneas extendidas
    g.fillStyle(0x451a03, 1);
    g.fillTriangle(31, 27, 2, 7, 11, 36);
    g.fillTriangle(37, 27, 66, 7, 57, 36);
    g.fillStyle(0xd97706, 0.92);
    g.fillTriangle(31, 25, 5, 11, 14, 29);
    g.fillTriangle(37, 25, 63, 11, 54, 29);
    g.fillStyle(0xf97316, 0.85);
    g.fillTriangle(31, 32, 9, 37, 20, 49);
    g.fillTriangle(37, 32, 59, 37, 48, 49);
    g.lineStyle(1.6, 0xfef08a, 0.95);
    g.lineBetween(31, 26, 3, 9); g.lineBetween(37, 26, 65, 9);
    g.lineBetween(27, 30, 8, 25); g.lineBetween(41, 30, 60, 25);
    // Faldón de guerra carmesí y coraza valquiria dorada
    g.fillStyle(0x7f1d1d, 1); g.fillTriangle(34, 34, 21, 57, 47, 57);
    g.fillStyle(0x270c07, 1); g.fillRoundedRect(24, 20, 20, 23, 6);
    g.lineStyle(2, 0xfacc15, 1); g.strokeRoundedRect(24, 20, 20, 23, 6);
    g.fillStyle(0xf97316, 1); g.fillCircle(34, 29, 4.4);
    g.fillStyle(0xfef08a, 1); g.fillCircle(34, 29, 2);
    // Hombreras aladas doradas
    g.fillStyle(0xfbbf24, 1);
    g.fillTriangle(24, 22, 14, 15, 22, 27);
    g.fillTriangle(44, 22, 54, 15, 46, 27);
    // Yelmo coronado de Valquiria con penacho y ojos incandescentes
    g.fillStyle(0xb45309, 1); g.fillCircle(34, 14, 8);
    g.fillStyle(0xfacc15, 1);
    g.fillTriangle(26, 13, 19, 2, 29, 9);
    g.fillTriangle(42, 13, 49, 2, 39, 9);
    g.fillStyle(0xef4444, 1); g.fillTriangle(31, 7, 34, 0, 37, 7);
    g.fillStyle(0x1c0805, 1); g.fillRect(28, 12, 12, 3.2);
    g.fillStyle(0xfef08a, 1); g.fillCircle(31, 13.5, 1.5); g.fillCircle(37, 13.5, 1.5);
    // Lanza-hoz valquiria incandescente en mano
    g.lineStyle(2.8, 0xfbbf24, 1); g.lineBetween(54, 7, 52, 58);
    g.fillStyle(0xfef08a, 1); g.fillTriangle(54, 2, 48, 13, 60, 13);
    g.fillStyle(0xef4444, 0.9); g.fillTriangle(54, 10, 62, 18, 53, 25);
    g.generateTexture('tex_boss_muspel', 68, 68);

    // Elfo Oscuro Alado (Alfheim - cuerpo a cuerpo)
    g.clear();
    g.fillStyle(0x000000, 0.42); g.fillEllipse(21, 37, 26, 9);
    g.fillStyle(0x7e22ce, 0.6); g.fillTriangle(21, 19, 2, 8, 8, 27); g.fillTriangle(21, 19, 40, 8, 34, 27);
    g.fillStyle(0xc084fc, 0.45); g.fillTriangle(21, 23, 6, 26, 12, 34); g.fillTriangle(21, 23, 36, 26, 30, 34);
    g.fillStyle(0x1e1b4b, 1); g.fillRoundedRect(13, 16, 16, 17, 5);
    g.lineStyle(1.6, 0xa855f7, 0.9); g.strokeRoundedRect(13, 16, 16, 17, 5);
    g.fillStyle(0x312e81, 1); g.fillCircle(21, 11, 6.8);
    g.fillStyle(0xa855f7, 1); g.fillTriangle(15, 8, 12, 2, 18, 6); g.fillTriangle(27, 8, 30, 2, 24, 6);
    g.fillStyle(0xf43f5e, 1); g.fillRect(17, 10, 8, 2.4);
    g.lineStyle(2.4, 0x94a3b8, 1); g.lineBetween(33, 6, 33, 35);
    g.fillStyle(0xe879f9, 1); g.fillTriangle(33, 4, 38, 12, 29, 12);
    g.generateTexture('tex_alfheim_enemy', 42, 42);

    // Elfo de Luz Feérico (Alfheim - rápido y tirador)
    g.clear();
    g.fillStyle(0x67e8f9, 0.25); g.fillEllipse(21, 37, 24, 8);
    g.fillStyle(0x67e8f9, 0.62); g.fillTriangle(21, 18, 2, 6, 7, 25); g.fillTriangle(21, 18, 40, 6, 35, 25);
    g.fillStyle(0xfef08a, 0.55); g.fillTriangle(21, 22, 6, 25, 13, 33); g.fillTriangle(21, 22, 36, 25, 29, 33);
    g.fillStyle(0xe0f2fe, 1); g.fillRoundedRect(14, 16, 14, 16, 5);
    g.lineStyle(1.6, 0xfacc15, 0.95); g.strokeRoundedRect(14, 16, 14, 16, 5);
    g.fillStyle(0x38bdf8, 1); g.fillCircle(21, 24, 3.2);
    g.fillStyle(0xfef3c7, 1); g.fillCircle(21, 11, 6);
    g.fillStyle(0xfacc15, 1); g.fillTriangle(16, 7, 14, 2, 19, 6); g.fillTriangle(26, 7, 28, 2, 23, 6);
    g.fillStyle(0x2dd4bf, 1); g.fillCircle(19, 11, 1.3); g.fillCircle(23, 11, 1.3);
    g.lineStyle(2, 0xfef08a, 1); g.beginPath(); g.arc(32, 20, 10, -Math.PI * 0.45, Math.PI * 0.45, false); g.strokePath();
    g.fillStyle(0x67e8f9, 1); g.fillCircle(34, 20, 2.8);
    g.generateTexture('tex_alfheim_luz', 42, 42);

    // Rayo/Esfera de Luz feérica
    g.clear();
    g.fillStyle(0x2dd4bf, 0.42); g.fillCircle(10, 10, 9);
    g.fillStyle(0xfacc15, 0.95); g.fillCircle(10, 10, 5.5);
    g.fillStyle(0xecfeff, 1); g.fillCircle(10, 10, 2.8);
    g.generateTexture('tex_orbe_luz', 20, 20);

    // Svartáljofurr (Jefe Alfheim)
    g.clear();
    g.fillStyle(0x000000, 0.5); g.fillEllipse(34, 62, 48, 13);
    g.lineStyle(1.5, 0xc084fc, 0.5); g.strokeEllipse(34, 61, 42, 10);
    // 4 alas reales iridiscentes (superiores e inferiores)
    g.fillStyle(0x7e22ce, 0.65);
    g.fillTriangle(33, 26, 2, 6, 8, 32);
    g.fillTriangle(35, 26, 66, 6, 60, 32);
    g.fillStyle(0xc084fc, 0.55);
    g.fillTriangle(33, 31, 6, 34, 15, 51);
    g.fillTriangle(35, 31, 62, 34, 53, 51);
    g.lineStyle(1.5, 0xfacc15, 0.85);
    g.lineBetween(33, 26, 4, 8); g.lineBetween(35, 26, 64, 8);
    g.lineBetween(33, 31, 10, 42); g.lineBetween(35, 31, 58, 42);
    // Túnica y coraza real élfica oscura con filigrana dorada
    g.fillStyle(0x1e1b4b, 1); g.fillTriangle(34, 22, 18, 56, 50, 56);
    g.fillStyle(0x3b0764, 1); g.fillRoundedRect(22, 20, 24, 28, 6);
    g.lineStyle(2, 0xfacc15, 0.95); g.strokeRoundedRect(22, 20, 24, 28, 6);
    // Hombreras reales puntiagudas y núcleo de luz de Alfheim
    g.fillStyle(0xfacc15, 1);
    g.fillTriangle(22, 22, 12, 16, 20, 28);
    g.fillTriangle(46, 22, 56, 16, 48, 28);
    g.fillStyle(0xe879f9, 1); g.fillCircle(34, 31, 5);
    g.fillStyle(0xfdf4ff, 1); g.fillCircle(34, 31, 2.3);
    // Yelmo y corona de guerra del Rey Elfo con triple visor carmesí
    g.fillStyle(0x1e1b4b, 1); g.fillCircle(34, 14, 8.5);
    g.fillStyle(0xfacc15, 1);
    g.fillTriangle(26, 11, 21, 2, 30, 8);
    g.fillTriangle(34, 9, 34, 1, 37, 9);
    g.fillTriangle(42, 11, 47, 2, 38, 8);
    g.fillStyle(0xf43f5e, 1); g.fillRect(28, 13, 12, 2.5);
    g.fillStyle(0xfda4af, 1); g.fillCircle(34, 11.5, 1.5);
    // Lanza bidente de luz y oscuridad
    g.lineStyle(3, 0xfacc15, 1); g.lineBetween(56, 9, 54, 60);
    g.lineStyle(2.5, 0xe879f9, 1);
    g.lineBetween(56, 12, 51, 2); g.lineBetween(56, 12, 62, 2);
    g.fillStyle(0xfdf4ff, 1); g.fillCircle(56, 9, 3);
    g.generateTexture('tex_boss_alfheim', 68, 68);

    // Espectro de Hel (Helheim)
    g.clear();
    g.fillStyle(0x06b6d4, 0.25); g.fillCircle(19, 19, 15);
    g.fillStyle(0x083344, 1); g.fillTriangle(19, 5, 7, 33, 31, 33);
    g.fillStyle(0x22d3ee, 1); g.fillCircle(19, 12, 5);
    g.fillStyle(0x0f172a, 1); g.fillCircle(17, 12, 1.3); g.fillCircle(21, 12, 1.3);
    g.lineStyle(2, 0x67e8f9, 1); g.lineBetween(30, 8, 30, 32);
    g.beginPath(); g.arc(26, 10, 7, -Math.PI * 0.5, Math.PI * 0.2, false); g.strokePath();
    g.generateTexture('tex_helwalker', 38, 38);

    // Parca Guardiana de Hel (Jefe Helheim)
    g.clear();
    // Vórtice espectral de escarcha de Hel
    g.fillStyle(0x06b6d4, 0.22); g.fillCircle(33, 34, 30);
    g.lineStyle(2, 0x22d3ee, 0.55); g.strokeEllipse(33, 60, 48, 12);
    // Manto espectral desgarrado en capas
    g.fillStyle(0x022c22, 1);
    g.fillTriangle(32, 6, 8, 58, 56, 58);
    g.fillTriangle(14, 46, 6, 63, 23, 57);
    g.fillTriangle(50, 46, 58, 63, 41, 57);
    g.fillStyle(0x0f766e, 0.85); g.fillTriangle(32, 12, 15, 54, 49, 54);
    // Costillas óseas heladas, hombreras de cráneo y corazón de ánima
    g.lineStyle(2, 0xcbd5e1, 0.9);
    g.lineBetween(24, 28, 40, 28);
    g.lineBetween(25, 33, 39, 33);
    g.lineBetween(27, 38, 37, 38);
    g.fillStyle(0x94a3b8, 1); g.fillCircle(18, 25, 5.5); g.fillCircle(46, 25, 5.5);
    g.fillStyle(0x22d3ee, 1); g.fillCircle(32, 32, 4.5);
    g.fillStyle(0xe0f2fe, 1); g.fillCircle(32, 32, 2);
    // Capucha abismal con corona de agujas de hielo y faz de calavera
    g.fillStyle(0x020617, 1); g.fillCircle(32, 17, 10.5);
    g.fillStyle(0x67e8f9, 0.95);
    g.fillTriangle(24, 10, 21, 2, 28, 8);
    g.fillTriangle(32, 8, 32, 0, 35, 8);
    g.fillTriangle(40, 10, 43, 2, 36, 8);
    g.fillStyle(0xe2e8f0, 1); g.fillCircle(32, 17, 6.8);
    g.fillStyle(0x020617, 1); g.fillCircle(29.5, 16, 2); g.fillCircle(34.5, 16, 2);
    g.fillStyle(0x22d3ee, 1); g.fillCircle(29.5, 16, 1.1); g.fillCircle(34.5, 16, 1.1);
    // Gran Guadaña de la Muerte Helada
    g.lineStyle(3.2, 0x94a3b8, 1); g.lineBetween(54, 7, 48, 62);
    g.fillStyle(0x06b6d4, 0.9);
    g.fillTriangle(55, 8, 26, 4, 38, 16);
    g.lineStyle(3, 0xe0f2fe, 1);
    g.beginPath(); g.arc(43, 15, 16, Math.PI * 1.02, Math.PI * 1.88, false); g.strokePath();
    g.generateTexture('tex_boss_helheim', 68, 68);

    // Herreros
    const dibujarHerrero = (key, colorRopa, colorBarba, colorGorro) => {
        g.clear();
        g.fillStyle(0x000000, 0.36); g.fillEllipse(19, 34, 22, 8);
        g.fillStyle(colorRopa, 1); g.fillRoundedRect(10, 16, 18, 15, 5);
        g.fillStyle(0xfde68a, 1); g.fillCircle(19, 11, 6.5);
        g.fillStyle(colorBarba, 1); g.fillTriangle(13, 13, 25, 13, 19, 23);
        g.fillStyle(colorGorro, 1); g.fillRect(13, 5, 12, 4);
        g.fillStyle(0x94a3b8, 1); g.fillRect(28, 14, 6, 4);
        g.lineStyle(2, 0x78350f, 1); g.lineBetween(31, 18, 31, 30);
        g.generateTexture(key, 38, 38);
    };
    dibujarHerrero('tex_npc_brok', 0x0369a1, 0x1e293b, 0x38bdf8);
    dibujarHerrero('tex_npc_sindri', 0xb45309, 0x92400e, 0xfbbf24);
    dibujarHerrero('tex_npc_alfheim', 0x6d28d9, 0xd97706, 0xe879f9);
    dibujarHerrero('tex_npc_helheim', 0x0f766e, 0xf8fafc, 0x22d3ee);

    // Cofres
    const dibujarCofre = (key, colorBorde, colorGema) => {
        g.clear();
        g.fillStyle(0x000000, 0.42); g.fillEllipse(16, 28, 24, 7);
        g.fillStyle(0x451a03, 1); g.fillRoundedRect(5, 10, 22, 16, 4);
        g.lineStyle(2, colorBorde, 1); g.strokeRoundedRect(5, 10, 22, 16, 4);
        g.lineBetween(5, 17, 27, 17);
        g.fillStyle(colorGema, 1); g.fillCircle(16, 17, 3.2);
        g.generateTexture(key, 32, 32);
    };
    dibujarCofre('tex_cofre_mat', 0xfacc15, 0xfbbf24);
    dibujarCofre('tex_cofre_vida', 0x34d399, 0x10b981);
    dibujarCofre('tex_cofre_furia', 0xf87171, 0xef4444);
    dibujarCofre('tex_cofre_abierto', 0x475569, 0x334155);

    // Llaves, puertas y portales
    g.clear();
    g.fillStyle(0xf43f5e, 1); g.fillCircle(12, 10, 5);
    g.fillStyle(0x0f172a, 1); g.fillCircle(12, 10, 2);
    g.fillStyle(0xf43f5e, 1); g.fillRect(11, 14, 3, 12); g.fillRect(14, 21, 4, 2); g.fillRect(14, 24, 4, 2);
    g.generateTexture('tex_llave_camara', 26, 28);

    g.clear();
    g.fillStyle(0x38bdf8, 1); g.fillCircle(12, 10, 5.5);
    g.fillStyle(0x0f172a, 1); g.fillCircle(12, 10, 2);
    g.fillStyle(0x38bdf8, 1); g.fillRect(11, 15, 3, 12); g.fillRect(14, 21, 5, 2); g.fillRect(14, 25, 4, 2);
    g.generateTexture('tex_llave_bifrost', 26, 28);

    g.clear();
    g.fillStyle(0x7f1d1d, 1); g.fillRoundedRect(2, 2, 28, 28, 5);
    g.lineStyle(2.5, 0xf43f5e, 1); g.strokeRoundedRect(2, 2, 28, 28, 5);
    g.fillStyle(0xfecdd3, 1); g.fillCircle(16, 16, 4);
    g.generateTexture('tex_puerta_jefe', 32, 32);

    g.clear();
    g.fillStyle(0x064e3b, 1); g.fillRoundedRect(2, 2, 28, 28, 5);
    g.lineStyle(2.5, 0x34d399, 1); g.strokeRoundedRect(2, 2, 28, 28, 5);
    g.fillStyle(0xa7f3d0, 1); g.fillTriangle(16, 9, 10, 22, 22, 22);
    g.generateTexture('tex_puerta_salida', 32, 32);

    g.clear();
    g.lineStyle(3, 0x38bdf8, 0.95); g.strokeCircle(18, 18, 14);
    g.lineStyle(2, 0xfacc15, 0.9); g.strokeCircle(18, 18, 9);
    g.fillStyle(0xe0f2fe, 0.65); g.fillCircle(18, 18, 5);
    g.generateTexture('tex_portal_bifrost', 36, 36);

    g.clear();
    g.fillStyle(0x451a03, 1); g.fillRoundedRect(4, 16, 28, 14, 4);
    g.lineStyle(2.5, 0xf97316, 1); g.lineBetween(10, 6, 26, 22); g.lineBetween(26, 6, 10, 22);
    g.lineStyle(2.5, 0xfacc15, 1); g.lineBetween(18, 3, 18, 24);
    g.generateTexture('tex_altar_espadas', 36, 36);

    g.clear();
    g.fillStyle(0x334155, 1); g.fillRoundedRect(2, 3, 32, 30, 8);
    g.fillStyle(0x020617, 1); g.fillRoundedRect(7, 9, 22, 24, 7);
    g.lineStyle(2, 0x38bdf8, 0.9); g.strokeRoundedRect(4, 5, 28, 27, 7);
    g.fillStyle(0x2dd4bf, 1); g.fillCircle(18, 6, 2.2);
    g.generateTexture('tex_entrada_cueva', 36, 36);

    g.clear();
    g.fillStyle(0x1e293b, 1); g.fillRoundedRect(2, 3, 32, 30, 8);
    g.fillStyle(0x22c55e, 0.85); g.fillRoundedRect(7, 9, 22, 24, 7);
    g.fillStyle(0xfef08a, 0.75); g.fillCircle(18, 17, 6);
    g.lineStyle(2, 0x4ade80, 1); g.strokeRoundedRect(4, 5, 28, 27, 7);
    g.generateTexture('tex_salida_cueva', 36, 36);

    // Brujo Glacial de Niflheim (Sub-Boss Helheim)
    g.clear();
    g.fillStyle(0x0284c7, 0.24); g.fillCircle(30, 31, 24);
    g.lineStyle(1.6, 0x67e8f9, 0.65); g.strokeEllipse(30, 53, 40, 10);
    g.fillStyle(0x082f49, 1); g.fillTriangle(30, 11, 12, 52, 48, 52);
    g.fillStyle(0x0c4a6e, 1); g.fillRoundedRect(20, 19, 20, 26, 5);
    g.lineStyle(1.8, 0x38bdf8, 0.9); g.strokeRoundedRect(20, 19, 20, 26, 5);
    g.fillStyle(0x38bdf8, 0.9);
    g.fillTriangle(20, 22, 11, 14, 18, 28);
    g.fillTriangle(40, 22, 49, 14, 42, 28);
    g.fillStyle(0x7dd3fc, 1); g.fillCircle(30, 29, 3.8);
    g.fillStyle(0x020617, 1); g.fillCircle(30, 14, 8.5);
    g.fillStyle(0xbae6fd, 1);
    g.fillTriangle(23, 8, 20, 1, 27, 6);
    g.fillTriangle(30, 6, 30, 0, 33, 6);
    g.fillTriangle(37, 8, 40, 1, 33, 6);
    g.fillStyle(0xe0f2fe, 1); g.fillCircle(27.5, 13.5, 1.8); g.fillCircle(32.5, 13.5, 1.8);
    g.lineStyle(2.8, 0x94a3b8, 1); g.lineBetween(49, 10, 47, 54);
    g.fillStyle(0x38bdf8, 1); g.fillTriangle(49, 2, 44, 10, 54, 10);
    g.fillStyle(0xe0f2fe, 1); g.fillCircle(49, 8, 3);
    g.generateTexture('tex_subboss_helheim', 60, 60);

    // Entrada a la Cueva de Hielo de Helheim
    g.clear();
    g.fillStyle(0x0e7490, 1); g.fillRoundedRect(2, 3, 32, 30, 8);
    g.fillStyle(0x67e8f9, 0.85); g.fillTriangle(4, 9, 10, 1, 15, 9); g.fillTriangle(21, 9, 26, 1, 32, 9);
    g.fillStyle(0x020617, 1); g.fillRoundedRect(8, 10, 20, 23, 7);
    g.lineStyle(2, 0x38bdf8, 0.95); g.strokeRoundedRect(4, 5, 28, 27, 7);
    g.fillStyle(0xe0f2fe, 0.9); g.fillCircle(18, 7, 2.2);
    g.generateTexture('tex_entrada_cueva_hel', 36, 36);

    // Orbe de hielo del Brujo Glacial
    g.clear();
    g.fillStyle(0x0284c7, 0.45); g.fillCircle(10, 10, 9);
    g.fillStyle(0x38bdf8, 0.95); g.fillCircle(10, 10, 6);
    g.fillStyle(0xe0f2fe, 1); g.fillCircle(10, 10, 3);
    g.generateTexture('tex_orbe_hielo', 20, 20);

    // Entrada al Acantilado del Gigante en Muspelheim
    g.clear();
    g.fillStyle(0x431407, 1); g.fillRoundedRect(2, 3, 32, 30, 8);
    g.fillStyle(0x9a3412, 1); g.fillTriangle(4, 9, 10, 1, 16, 9); g.fillTriangle(20, 9, 26, 1, 32, 9);
    g.fillStyle(0x140402, 1); g.fillRoundedRect(8, 10, 20, 23, 7);
    g.lineStyle(2, 0xf97316, 0.95); g.strokeRoundedRect(4, 5, 28, 27, 7);
    g.fillStyle(0xfacc15, 0.9); g.fillCircle(18, 7, 2.5);
    g.generateTexture('tex_entrada_cueva_muspel', 36, 36);

    // Cristal de Muspelheim (Llave del Gigante de Fuego)
    g.clear();
    g.fillStyle(0xef4444, 0.35); g.fillCircle(13, 14, 12);
    g.fillStyle(0xea580c, 1); g.fillTriangle(13, 2, 5, 14, 13, 26);
    g.fillStyle(0xf97316, 1); g.fillTriangle(13, 2, 21, 14, 13, 26);
    g.fillStyle(0xfef08a, 0.95); g.fillTriangle(13, 6, 9, 14, 17, 14);
    g.lineStyle(1.4, 0xfacc15, 1); g.strokeTriangle(13, 2, 5, 14, 21, 14);
    g.generateTexture('tex_cristal_muspel', 26, 28);

    // Gigante de Fuego (Cuerpo colosal en vista lateral 2D)
    g.clear();
    g.fillStyle(0x270c07, 1); g.fillRoundedRect(34, 92, 152, 168, 26);
    g.fillStyle(0x431407, 1); g.fillRoundedRect(18, 98, 46, 56, 14); g.fillRoundedRect(156, 98, 46, 56, 14);
    g.lineStyle(3.5, 0xf97316, 0.9); g.strokeRoundedRect(36, 94, 148, 162, 24);
    g.fillStyle(0x9a3412, 1);
    g.fillTriangle(26, 102, 8, 66, 46, 96);
    g.fillTriangle(194, 102, 212, 66, 174, 96);
    // Grietas de lava y horno ardiente en el pecho del coloso
    g.lineStyle(4, 0xea580c, 0.95);
    g.lineBetween(54, 122, 110, 162); g.lineBetween(166, 122, 110, 162);
    g.lineBetween(62, 198, 110, 162); g.lineBetween(158, 198, 110, 162);
    g.fillStyle(0xef4444, 0.9); g.fillCircle(110, 162, 28);
    g.fillStyle(0xf97316, 1); g.fillCircle(110, 162, 19);
    g.fillStyle(0xfef08a, 1); g.fillCircle(110, 162, 10);
    // Cabeza gigante con corona de llamas, cuernos y ojos incandescentes
    g.fillStyle(0x1c0805, 1); g.fillCircle(110, 62, 42);
    g.fillStyle(0xf59e0b, 1);
    g.fillTriangle(72, 48, 42, 6, 86, 30);
    g.fillTriangle(148, 48, 178, 6, 134, 30);
    g.fillStyle(0xef4444, 0.95);
    g.fillTriangle(86, 26, 96, 2, 106, 24);
    g.fillTriangle(102, 24, 110, 0, 118, 24);
    g.fillTriangle(114, 24, 124, 2, 134, 26);
    g.fillStyle(0xf97316, 0.9); g.fillTriangle(78, 80, 142, 80, 110, 126);
    g.fillStyle(0xfacc15, 1); g.fillTriangle(90, 82, 130, 82, 110, 112);
    g.fillStyle(0xfef08a, 1); g.fillEllipse(93, 56, 14, 8); g.fillEllipse(127, 56, 14, 8);
    g.generateTexture('tex_gigante_torso', 220, 270);

    // Puño gigante de magma
    g.clear();
    g.fillStyle(0x000000, 0.4); g.fillEllipse(39, 61, 64, 12);
    g.fillStyle(0x2d0e08, 1); g.fillRoundedRect(8, 10, 62, 48, 14);
    g.lineStyle(3, 0xf97316, 0.95); g.strokeRoundedRect(9, 11, 60, 46, 13);
    g.fillStyle(0x572013, 1);
    g.fillRoundedRect(10, 44, 13, 16, 4);
    g.fillRoundedRect(25, 45, 13, 17, 4);
    g.fillRoundedRect(40, 45, 13, 17, 4);
    g.fillRoundedRect(55, 44, 13, 16, 4);
    g.lineStyle(2.5, 0xfacc15, 0.95);
    g.lineBetween(18, 22, 38, 34); g.lineBetween(38, 34, 58, 22);
    g.fillStyle(0xfef08a, 0.9); g.fillCircle(39, 32, 5);
    g.generateTexture('tex_gigante_mano', 78, 68);

    // Roca volcánica en llamas
    g.clear();
    g.fillStyle(0xef4444, 0.45); g.fillCircle(14, 14, 13);
    g.fillStyle(0x3b150d, 1); g.fillCircle(14, 14, 10);
    g.lineStyle(2, 0xf97316, 0.95); g.lineBetween(8, 10, 18, 17); g.lineBetween(17, 8, 11, 20);
    g.fillStyle(0xfacc15, 1); g.fillCircle(14, 13, 3);
    g.generateTexture('tex_roca_volcanica', 28, 28);

    // Daga celestial de la Valquiria (cae desde el cielo)
    g.clear();
    g.fillStyle(0xf97316, 0.35); g.fillEllipse(9, 16, 14, 28);
    g.fillStyle(0xfbbf24, 1); g.fillRect(7, 2, 4, 8);
    g.fillRect(3, 9, 12, 3);
    g.fillStyle(0xfef08a, 1); g.fillTriangle(9, 30, 4, 12, 14, 12);
    g.lineStyle(1.4, 0xef4444, 0.95); g.strokeTriangle(9, 30, 5, 12, 13, 12);
    g.generateTexture('tex_daga_valquiria', 18, 32);

    // Pequeño portal dorado/ígneo de regreso a la sala del jefe
    g.clear();
    g.fillStyle(0xf97316, 0.25); g.fillCircle(20, 20, 18);
    g.lineStyle(3, 0xfacc15, 0.95); g.strokeCircle(20, 20, 14);
    g.lineStyle(2, 0xf97316, 0.9); g.strokeCircle(20, 20, 9);
    g.fillStyle(0xfef08a, 0.85); g.fillCircle(20, 20, 4.5);
    g.generateTexture('tex_portal_retorno', 40, 40);

    // Acceso al Santuario del Eclipse (Sub-Boss Dual de Alfheim)
    g.clear();
    g.fillStyle(0x3b1f5e, 1); g.fillRoundedRect(2, 3, 32, 30, 8);
    g.fillStyle(0x67e8f9, 0.8); g.fillTriangle(4, 10, 10, 1, 16, 10);
    g.fillStyle(0xc084fc, 0.8); g.fillTriangle(20, 10, 26, 1, 32, 10);
    g.fillStyle(0x09061a, 1); g.fillRoundedRect(8, 10, 20, 23, 7);
    g.lineStyle(2, 0xfef08a, 0.95); g.strokeRoundedRect(4, 5, 28, 27, 7);
    g.fillStyle(0x67e8f9, 1); g.fillCircle(15, 19, 3);
    g.fillStyle(0xe879f9, 1); g.fillCircle(21, 19, 3);
    g.generateTexture('tex_entrada_cueva_alf', 36, 36);

    // Áurea, Hada de la Luz (Sub-Boss Mujer - alas feéricas y cetro celestial)
    g.clear();
    g.fillStyle(0x67e8f9, 0.28); g.fillEllipse(34, 62, 46, 12);
    g.lineStyle(1.6, 0xfef08a, 0.72); g.strokeEllipse(34, 61, 40, 10);
    // Grandes alas iridiscentes de mariposa/hada (superiores e inferiores)
    g.fillStyle(0x2dd4bf, 0.65);
    g.fillTriangle(31, 27, 1, 6, 8, 36);
    g.fillTriangle(37, 27, 67, 6, 60, 36);
    g.fillStyle(0x67e8f9, 0.72);
    g.fillTriangle(31, 25, 6, 12, 14, 30);
    g.fillTriangle(37, 25, 62, 12, 54, 30);
    g.fillStyle(0xfef08a, 0.65);
    g.fillTriangle(31, 32, 8, 38, 18, 52);
    g.fillTriangle(37, 32, 60, 38, 50, 52);
    g.lineStyle(1.5, 0xfef08a, 0.95);
    g.lineBetween(31, 26, 3, 8); g.lineBetween(37, 26, 65, 8);
    // Vestido celestial largo estilizado + coraza dorada
    g.fillStyle(0xe0f2fe, 1); g.fillTriangle(34, 24, 21, 58, 47, 58);
    g.fillStyle(0x0284c7, 0.9); g.fillTriangle(34, 32, 24, 58, 44, 58);
    g.fillStyle(0xf8fafc, 1); g.fillRoundedRect(26, 20, 16, 18, 5);
    g.lineStyle(1.8, 0xfacc15, 1); g.strokeRoundedRect(26, 20, 16, 18, 5);
    g.fillStyle(0x67e8f9, 1); g.fillCircle(34, 27, 3.8);
    g.fillStyle(0xfef08a, 1); g.fillCircle(34, 27, 1.8);
    // Melena dorada, tiara de hada y rostro luminoso
    g.fillStyle(0xfbbf24, 1); g.fillEllipse(34, 15, 18, 13);
    g.fillStyle(0xfef3c7, 1); g.fillCircle(34, 14, 6.2);
    g.fillStyle(0xfef08a, 1);
    g.fillTriangle(27, 10, 23, 2, 31, 8);
    g.fillTriangle(34, 8, 34, 0, 37, 8);
    g.fillTriangle(41, 10, 45, 2, 37, 8);
    g.fillStyle(0x06b6d4, 1); g.fillCircle(32, 13.5, 1.4); g.fillCircle(36, 13.5, 1.4);
    // Cetro estelar luminoso
    g.lineStyle(2.6, 0xfacc15, 1); g.lineBetween(54, 8, 52, 57);
    g.fillStyle(0x67e8f9, 1); g.fillCircle(54, 8, 5);
    g.fillStyle(0xfef08a, 1); g.fillCircle(54, 8, 2.5);
    g.generateTexture('tex_subboss_alfheim_luz', 68, 68);

    // Umbrael, Campeón Oscuro (Sub-Boss Hombre - armadura pesada y espadón abisal)
    g.clear();
    g.fillStyle(0x000000, 0.56); g.fillEllipse(34, 62, 48, 13);
    g.lineStyle(1.6, 0xa855f7, 0.58); g.strokeEllipse(34, 61, 42, 10);
    // Alas nocturnas afiladas de obsidiana y amatista
    g.fillStyle(0x1e1b4b, 1);
    g.fillTriangle(30, 26, 2, 10, 10, 38);
    g.fillTriangle(38, 26, 66, 10, 58, 38);
    g.fillStyle(0x7e22ce, 0.78);
    g.fillTriangle(30, 30, 8, 34, 17, 50);
    g.fillTriangle(38, 30, 60, 34, 51, 50);
    g.lineStyle(1.6, 0xe879f9, 0.9);
    g.lineBetween(30, 26, 3, 12); g.lineBetween(38, 26, 65, 12);
    // Cuerpo robusto acorazado con hombreras con púas
    g.fillStyle(0x0f172a, 1); g.fillRoundedRect(21, 19, 26, 30, 6);
    g.fillStyle(0x4c1d95, 1);
    g.fillTriangle(21, 21, 10, 13, 19, 29);
    g.fillTriangle(47, 21, 58, 13, 49, 29);
    g.lineStyle(2, 0xc084fc, 0.95); g.strokeRoundedRect(21, 19, 26, 30, 6);
    g.fillStyle(0xf43f5e, 1); g.fillCircle(34, 30, 4.5);
    g.fillStyle(0xfda4af, 1); g.fillCircle(34, 30, 2);
    // Piernas acorazadas
    g.fillStyle(0x1e1b4b, 1); g.fillRect(24, 48, 7, 12); g.fillRect(37, 48, 7, 12);
    // Yelmo de guerra cornudo con visor carmesí
    g.fillStyle(0x1e1b4b, 1); g.fillCircle(34, 13, 8.2);
    g.fillStyle(0xe879f9, 1);
    g.fillTriangle(26, 11, 16, 1, 29, 7);
    g.fillTriangle(42, 11, 52, 1, 39, 7);
    g.fillStyle(0xf43f5e, 1); g.fillRect(28, 12, 12, 2.8);
    // Gran Espadón abisal en mano
    g.lineStyle(4, 0x94a3b8, 1); g.lineBetween(56, 4, 53, 59);
    g.fillStyle(0xc084fc, 0.95); g.fillTriangle(56, 1, 51, 22, 61, 22);
    g.fillStyle(0xf43f5e, 1); g.fillRect(49, 36, 12, 3);
    g.generateTexture('tex_subboss_alfheim_oscuro', 68, 68);

    // Rayo celestial vertical de Áurea
    g.clear();
    g.fillStyle(0x67e8f9, 0.35); g.fillRect(2, 0, 24, 120);
    g.fillStyle(0xfef08a, 0.72); g.fillRect(7, 0, 14, 120);
    g.fillStyle(0xffffff, 0.95); g.fillRect(11, 0, 6, 120);
    g.generateTexture('tex_rayo_luz', 28, 120);

    // Sombra de Umbrael (clon ágil oscuro con ojos carmesí brillantes)
    g.clear();
    g.fillStyle(0x000000, 0.65); g.fillEllipse(19, 34, 24, 7);
    g.fillStyle(0x1e1b4b, 0.95);
    g.fillTriangle(16, 15, 2, 7, 7, 25);
    g.fillTriangle(22, 15, 36, 7, 31, 25);
    g.lineStyle(1.2, 0xa855f7, 0.85);
    g.lineBetween(16, 15, 3, 8); g.lineBetween(22, 15, 35, 8);
    g.fillStyle(0x090514, 1); g.fillRoundedRect(13, 12, 12, 18, 4);
    g.lineStyle(1.4, 0x9333ea, 0.9); g.strokeRoundedRect(13, 12, 12, 18, 4);
    g.fillStyle(0x11071f, 1); g.fillCircle(19, 9, 5.2);
    g.fillStyle(0xf43f5e, 1); g.fillCircle(17, 8.5, 1.5); g.fillCircle(21, 8.5, 1.5);
    g.lineStyle(2, 0xc084fc, 1);
    g.lineBetween(9, 24, 3, 14); g.lineBetween(29, 24, 35, 14);
    g.generateTexture('tex_sombra_elfo', 38, 38);

    // Púa abisal que brota del suelo en Fase 2
    g.clear();
    g.fillStyle(0x4c1d95, 0.85); g.fillEllipse(17, 46, 28, 9);
    g.fillStyle(0x090514, 1);
    g.fillTriangle(17, 2, 6, 46, 28, 46);
    g.fillTriangle(7, 17, 2, 46, 13, 46);
    g.fillTriangle(27, 19, 21, 46, 32, 46);
    g.lineStyle(1.8, 0xe879f9, 0.95);
    g.lineBetween(17, 2, 6, 46); g.lineBetween(17, 2, 28, 46);
    g.lineStyle(1.4, 0xf43f5e, 0.95); g.lineBetween(17, 6, 17, 44);
    g.generateTexture('tex_pua_oscura', 34, 52);

    // Cuerpo caído de Áurea, Hada de la Luz (para cinemática de Fase 2)
    g.clear();
    g.fillStyle(0x67e8f9, 0.22); g.fillEllipse(27, 21, 46, 22);
    g.fillStyle(0x2dd4bf, 0.48);
    g.fillEllipse(20, 12, 20, 10);
    g.fillEllipse(22, 24, 18, 9);
    g.fillStyle(0xe0f2fe, 0.92); g.fillRoundedRect(14, 13, 24, 11, 5);
    g.fillStyle(0x0284c7, 0.85); g.fillRect(15, 16, 12, 6);
    g.fillStyle(0xfbbf24, 1); g.fillCircle(40, 17, 6.2);
    g.fillStyle(0xfef3c7, 1); g.fillCircle(41, 17, 4.4);
    g.lineStyle(1.5, 0xfacc15, 0.85); g.lineBetween(6, 22, 29, 27);
    g.generateTexture('tex_cuerpo_elfa_luz', 54, 34);

    // Destello guía
    const cDestello = scene.textures.createCanvas('tex_destello_guia', 56, 56);
    const ctxD = cDestello.getContext();
    const gradD = ctxD.createRadialGradient(28, 28, 2, 28, 28, 26);
    gradD.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
    gradD.addColorStop(0.5, 'rgba(255, 255, 255, 0.14)');
    gradD.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctxD.fillStyle = gradD;
    ctxD.fillRect(0, 0, 56, 56);
    cDestello.refresh();

    // Halo de luz alrededor de Kratos
    const cLuz = scene.textures.createCanvas('tex_halo_kratos', 220, 220);
    const ctxL = cLuz.getContext();
    const gradL = ctxL.createRadialGradient(110, 110, 18, 110, 110, 106);
    gradL.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradL.addColorStop(0.65, 'rgba(255, 255, 255, 0.85)');
    gradL.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctxL.fillStyle = gradL;
    ctxL.fillRect(0, 0, 220, 220);
    cLuz.refresh();

    // Brocha de memoria en penumbra
    const cMem = scene.textures.createCanvas('tex_brocha_memoria', 190, 190);
    const ctxM = cMem.getContext();
    const gradM = ctxM.createRadialGradient(95, 95, 25, 95, 95, 92);
    gradM.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradM.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctxM.fillStyle = gradM;
    ctxM.fillRect(0, 0, 190, 190);
    cMem.refresh();
}

// Ambientación procedural WebGL de escenarios y arenas (ejecutar con .call(escena, ...))
const AmbientacionReinos = {
    pintarBosqueDiaMidgard(gMapa, mapaActivo) {
        const gMagiaBosque = this.add.graphics().setDepth(3);

        for (let f = 1; f < FILAS - 1; f++) {
            for (let c = 1; c < COLS - 1; c++) {
                const x = c * TILE_SIZE;
                const y = f * TILE_SIZE;
                const hash = (f * 29 + c * 13) % 17;

                if (mapaActivo[f][c] === 1) {
                    gMapa.fillStyle(0x166534, 1);
                    gMapa.fillCircle(x + 16, y + 17, 13);
                    gMapa.fillStyle(0x22c55e, 0.85);
                    gMapa.fillCircle(x + 14, y + 13, 9);
                    if (hash % 3 === 0) {
                        gMapa.fillStyle(0x86efac, 0.65);
                        gMapa.fillCircle(x + 12, y + 10, 4);
                    }
                } else {
                    if (f === 3 || f === 13) {
                        gMapa.fillStyle(0xd6d3d1, 0.22);
                        gMapa.fillRoundedRect(x + 4, y + 6, 24, 20, 6);
                    }

                    if (hash === 1 || hash === 6 || hash === 11) {
                        gMapa.lineStyle(1.5, 0x4ade80, 0.85);
                        gMapa.lineBetween(x + 9, y + 22, x + 7, y + 15);
                        gMapa.lineBetween(x + 12, y + 22, x + 14, y + 15);
                        gMapa.fillStyle(0xfef08a, 0.95);
                        gMapa.fillCircle(x + 22, y + 12, 2.3);
                        gMapa.fillStyle(0x38bdf8, 0.9);
                        gMapa.fillCircle(x + 10, y + 11, 2);
                    } else if (hash === 4 || hash === 14) {
                        gMagiaBosque.fillStyle(0xf8fafc, 0.9);
                        gMagiaBosque.fillRect(x + 9, y + 20, 2, 5);
                        gMagiaBosque.fillStyle(0x2dd4bf, 0.95);
                        gMagiaBosque.fillEllipse(x + 10, y + 19, 8, 5);
                        gMagiaBosque.lineStyle(1.4, 0xfef08a, 0.75);
                        gMagiaBosque.strokeCircle(x + 21, y + 20, 5);
                    }
                }
            }
        }

        const sol1 = this.add.circle(170, 120, 95, 0xfef08a, 0.08).setDepth(28);
        const sol2 = this.add.circle(510, 290, 110, 0xfef08a, 0.07).setDepth(28);
        this.tweens.add({
            targets: [sol1, sol2],
            alpha: { from: 0.04, to: 0.11 },
            duration: 2600,
            yoyo: true,
            repeat: -1
        });

        for (let i = 0; i < 14; i++) {
            const wx = Phaser.Math.Between(48, (COLS - 2) * TILE_SIZE);
            const wy = Phaser.Math.Between(48, (FILAS - 2) * TILE_SIZE);
            const hada = this.add.circle(wx, wy, 2.3, i % 2 === 0 ? 0xfef08a : 0x5eead4, 0.85).setDepth(25);
            this.tweens.add({
                targets: hada,
                x: wx + Phaser.Math.Between(-28, 28),
                y: wy + Phaser.Math.Between(-24, 24),
                alpha: { from: 0.35, to: 0.95 },
                duration: Phaser.Math.Between(2000, 3400),
                yoyo: true,
                repeat: -1
            });
        }
    },

    pintarCuevaMidgard(gMapa, mapaActivo) {
        const gMagia = this.add.graphics().setDepth(3);

        for (let f = 1; f < FILAS - 1; f++) {
            for (let c = 1; c < COLS - 1; c++) {
                const x = c * TILE_SIZE;
                const y = f * TILE_SIZE;
                const hash = (f * 31 + c * 17) % 19;

                if (mapaActivo[f][c] === 1) {
                    if (hash === 2 || hash === 9 || hash === 15) {
                        gMapa.fillStyle(0x38bdf8, 0.55);
                        gMapa.fillTriangle(x + 10, y + 26, x + 15, y + 8, x + 20, y + 26);
                        gMapa.fillStyle(0xe0f2fe, 0.7);
                        gMapa.fillTriangle(x + 18, y + 26, x + 22, y + 12, x + 26, y + 26);
                    } else if (hash === 5 || hash === 12) {
                        gMapa.fillStyle(0x0f766e, 0.75);
                        gMapa.fillRect(x + 6, y + 2, 4, 14);
                        gMapa.fillRect(x + 20, y + 2, 3, 18);
                    }
                } else {
                    // Estratos irregulares de roca natural en el suelo de la cueva
                    gMapa.fillStyle(hash % 2 === 0 ? 0x15242d : 0x0d171d, 0.65);
                    gMapa.fillEllipse(x + 16 + (hash % 5) - 2, y + 16 + (hash % 3) - 1, 28, 20);

                    if (hash % 3 === 0) {
                        gMapa.fillStyle(0x1b2e38, 0.45);
                        gMapa.fillEllipse(x + 12, y + 19, 18, 12);
                    }

                    // Sombra de borde y gravilla junto a las paredes de la cueva
                    if (mapaActivo[f - 1][c] === 1) {
                        gMapa.fillStyle(0x070f14, 0.55);
                        gMapa.fillRect(x, y, TILE_SIZE, 6);
                    }
                    if (mapaActivo[f + 1][c] === 1) {
                        gMapa.fillStyle(0x070f14, 0.45);
                        gMapa.fillRect(x, y + TILE_SIZE - 5, TILE_SIZE, 5);
                    }
                    if (mapaActivo[f][c - 1] === 1) {
                        gMapa.fillStyle(0x070f14, 0.45);
                        gMapa.fillRect(x, y, 5, TILE_SIZE);
                    }
                    if (mapaActivo[f][c + 1] === 1) {
                        gMapa.fillStyle(0x070f14, 0.45);
                        gMapa.fillRect(x + TILE_SIZE - 5, y, 5, TILE_SIZE);
                    }

                    // Grietas de roca, guijarros y musgo húmedo subterráneo
                    if (hash === 1 || hash === 7 || hash === 13) {
                        gMapa.lineStyle(1.2, 0x070e13, 0.75);
                        gMapa.lineBetween(x + 5, y + 9, x + 16, y + 15);
                        gMapa.lineBetween(x + 16, y + 15, x + 26, y + 12);
                        gMapa.fillStyle(0x2a404d, 0.8);
                        gMapa.fillCircle(x + 9, y + 23, 2.2);
                        gMapa.fillCircle(x + 23, y + 8, 1.8);
                    } else if (hash === 3 || hash === 11 || hash === 17) {
                        gMapa.fillStyle(0x134e4a, 0.4);
                        gMapa.fillEllipse(x + 18, y + 22, 12, 7);
                        gMapa.fillStyle(0x283d47, 0.85);
                        gMapa.fillCircle(x + 11, y + 12, 2.5);
                        gMapa.fillCircle(x + 15, y + 15, 1.6);
                    }

                    if (hash === 4 || hash === 16) {
                        gMagia.fillStyle(0x22d3ee, 0.9);
                        gMagia.fillTriangle(x + 8, y + 24, x + 11, y + 14, x + 14, y + 24);
                        gMagia.fillStyle(0x34d399, 0.85);
                        gMagia.fillTriangle(x + 14, y + 24, x + 17, y + 17, x + 20, y + 24);
                    } else if (hash === 10) {
                        gMagia.lineStyle(1.4, 0x2dd4bf, 0.65);
                        gMagia.lineBetween(x + 7, y + 18, x + 16, y + 13);
                        gMagia.lineBetween(x + 16, y + 13, x + 25, y + 19);
                    }
                }
            }
        }

        this.tweens.add({
            targets: gMagia,
            alpha: { from: 0.45, to: 1.0 },
            duration: 1600,
            yoyo: true,
            repeat: -1
        });
    },

    pintarArenaJefeMidgard(gMapa, mapaActivo) {
        const gArena = this.add.graphics().setDepth(2);
        const gFuego = this.add.graphics().setDepth(12);
        const esPilar = (c, f) => (c === 6 || c === 15) && (f === 5 || f === 10);

        // Grandes formaciones de roca natural en el subsuelo de la caverna
        const manchasRoca = [
            { x: 230, y: 160, rx: 110, ry: 68, col: 0x142129 },
            { x: 470, y: 175, rx: 120, ry: 74, col: 0x1d2f3a },
            { x: 220, y: 345, rx: 115, ry: 70, col: 0x1d2f3a },
            { x: 480, y: 340, rx: 110, ry: 66, col: 0x142129 },
            { x: 352, y: 256, rx: 245, ry: 155, col: 0x1c2e38 }
        ];
        manchasRoca.forEach((m) => {
            gArena.fillStyle(m.col, 0.55);
            gArena.fillEllipse(m.x, m.y, m.rx * 2, m.ry * 2);
        });

        for (let f = 0; f < FILAS; f++) {
            for (let c = 0; c < COLS; c++) {
                const x = c * TILE_SIZE;
                const y = f * TILE_SIZE;
                const hash = (f * 37 + c * 19) % 13;

                if (mapaActivo[f][c] === 1) {
                    if (esPilar(c, f)) {
                        // Pilar rocoso tallado con brasero en la cima
                        gArena.fillStyle(0x0b1318, 0.55);
                        gArena.fillEllipse(x + 16, y + 27, 30, 12);
                        gArena.fillStyle(0x2d434f, 1);
                        gArena.fillCircle(x + 16, y + 16, 14);
                        gArena.lineStyle(2, 0x64748b, 0.85);
                        gArena.strokeCircle(x + 16, y + 16, 13);
                        gArena.fillStyle(0x0f172a, 1);
                        gArena.fillCircle(x + 16, y + 16, 9);
                        gArena.lineStyle(1.5, 0xf59e0b, 0.8);
                        gArena.strokeCircle(x + 16, y + 16, 9);
                    } else {
                        const tocaSuelo =
                            (mapaActivo[f - 1] && mapaActivo[f - 1][c] === 0) ||
                            (mapaActivo[f + 1] && mapaActivo[f + 1][c] === 0) ||
                            mapaActivo[f][c - 1] === 0 ||
                            mapaActivo[f][c + 1] === 0;

                        if (!tocaSuelo) {
                            gMapa.fillStyle(0x0e1a21, 0.62);
                            gMapa.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                            if (hash === 3 || hash === 9) {
                                gMapa.lineStyle(1, 0x1e323d, 0.7);
                                gMapa.lineBetween(x + 4, y + 10, x + 26, y + 22);
                            }
                        } else {
                            // Borde rocoso irregular de la caverna con raíces y estalactitas
                            gArena.fillStyle(0x2c4450, 0.75);
                            gArena.fillCircle(x + 10, y + 16, 9);
                            gArena.fillCircle(x + 22, y + 16, 9);

                            if (mapaActivo[f + 1] && mapaActivo[f + 1][c] === 0 && hash % 3 === 0) {
                                gArena.fillStyle(0x38bdf8, 0.75);
                                gArena.fillTriangle(x + 7, y + 26, x + 11, y + 36, x + 15, y + 26);
                                gArena.fillStyle(0xe0f2fe, 0.8);
                                gArena.fillTriangle(x + 18, y + 27, x + 21, y + 34, x + 24, y + 27);
                            }

                            if (hash === 1 || hash === 7 || hash === 11) {
                                gArena.fillStyle(0x166534, 0.85);
                                gArena.fillCircle(x + 10, y + 20, 5);
                                gArena.fillStyle(0x22c55e, 0.7);
                                gArena.fillCircle(x + 21, y + 16, 4);
                                gArena.lineStyle(2, 0x5c3a21, 0.85);
                                gArena.lineBetween(x + 4, y + 28, x + 26, y + 14);
                            }
                        }
                    }
                } else {
                    // Suelo orgánico de caverna (sin cuadrícula): relieve de roca, escombros y fisuras
                    gArena.fillStyle(hash % 2 === 0 ? 0x1f333e : 0x14222a, 0.55);
                    gArena.fillEllipse(x + 16 + (hash % 5) - 2, y + 16 + (hash % 3) - 1, 28, 19);

                    // Sombra natural y rocas sueltas junto a los muros de la caverna
                    const juntoMuroNorte = mapaActivo[f - 1] && mapaActivo[f - 1][c] === 1 && !esPilar(c, f - 1);
                    const juntoMuroSur = mapaActivo[f + 1] && mapaActivo[f + 1][c] === 1 && !esPilar(c, f + 1);
                    const juntoMuroOeste = mapaActivo[f][c - 1] === 1 && !esPilar(c - 1, f);
                    const juntoMuroEste = mapaActivo[f][c + 1] === 1 && !esPilar(c + 1, f);

                    if (juntoMuroNorte || juntoMuroSur || juntoMuroOeste || juntoMuroEste) {
                        gArena.fillStyle(0x0a141a, 0.5);
                        gArena.fillEllipse(x + 16, y + 16, 30, 24);
                        if (hash % 2 === 0) {
                            gArena.fillStyle(0x2e4754, 0.9);
                            gArena.fillCircle(x + 9 + (hash % 7), y + 11 + (hash % 5), 3.2);
                            gArena.fillStyle(0x14532d, 0.55);
                            gArena.fillEllipse(x + 21, y + 20, 10, 6);
                        }
                    }

                    // Grietas de piedra y guijarros dispersos en el suelo
                    if (hash === 2 || hash === 8 || hash === 12) {
                        gArena.lineStyle(1.3, 0x0b151b, 0.7);
                        gArena.lineBetween(x + 4, y + 12, x + 15, y + 18);
                        gArena.lineBetween(x + 15, y + 18, x + 27, y + 14);
                        gArena.fillStyle(0x2c4452, 0.8);
                        gArena.fillCircle(x + 22, y + 23, 2);
                    } else if (hash === 5 || hash === 10) {
                        gArena.fillStyle(0x283f4b, 0.75);
                        gArena.fillCircle(x + 10, y + 9, 2.3);
                        gArena.fillCircle(x + 14, y + 12, 1.5);
                    }
                }
            }
        }

        // Zona central de combate tallada y desgastada sobre la roca viva de la cueva
        const cx = 11 * TILE_SIZE;
        const cy = 8 * TILE_SIZE;

        gArena.fillStyle(0x223844, 0.38);
        gArena.fillEllipse(cx, cy, 248, 224);

        // Anillo de piedras rúnicas ancestrales incrustadas en la roca
        for (let i = 0; i < 12; i++) {
            const ang = (i * Math.PI * 2) / 12;
            const rx = cx + Math.cos(ang) * 116;
            const ry = cy + Math.sin(ang) * 104;
            gArena.fillStyle(0x334d5c, 0.8);
            gArena.fillCircle(rx, ry, 6.5);
            gArena.fillStyle(0x2dd4bf, 0.45);
            gArena.fillCircle(rx, ry, 2.2);
        }

        gArena.lineStyle(2, 0x2dd4bf, 0.32);
        gArena.strokeEllipse(cx, cy, 214, 192);
        gArena.lineStyle(1.5, 0x476574, 0.55);
        gArena.strokeEllipse(cx, cy, 140, 126);

        // Vetas rúnicas y fisuras naturales que convergen al centro
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3 + 0.25;
            const mx = cx + Math.cos(ang + 0.12) * 68;
            const my = cy + Math.sin(ang + 0.12) * 60;
            gArena.lineStyle(1.5, 0x0a141a, 0.65);
            gArena.lineBetween(cx + Math.cos(ang) * 28, cy + Math.sin(ang) * 25, mx, my);
            gArena.lineBetween(mx, my, cx + Math.cos(ang) * 106, cy + Math.sin(ang) * 95);
        }

        gArena.fillStyle(0x152630, 0.85);
        gArena.fillCircle(cx, cy, 28);
        gArena.lineStyle(1.8, 0x38bdf8, 0.5);
        gArena.strokeCircle(cx, cy, 28);

        // Sendero de lajas de piedra desde la entrada sur y cráter de impacto bajo el Troll
        for (let i = 0; i < 4; i++) {
            gArena.fillStyle(0x29414d, 0.55);
            gArena.fillEllipse(11 * TILE_SIZE + 14 + (i % 2) * 4, 11 * TILE_SIZE + 14 + i * 16, 34 - i * 2, 13);
        }

        const bxJefe = 11 * TILE_SIZE + 16;
        const byJefe = 3 * TILE_SIZE + 16;
        gArena.fillStyle(0x0d181f, 0.55);
        gArena.fillEllipse(bxJefe, byJefe + 6, 62, 34);
        gArena.lineStyle(2, 0x081015, 0.75);
        gArena.lineBetween(bxJefe - 28, byJefe + 12, bxJefe + 22, byJefe - 4);
        gArena.lineBetween(bxJefe - 10, byJefe - 16, bxJefe + 24, byJefe + 18);
        gArena.lineBetween(bxJefe + 4, byJefe + 2, bxJefe - 18, byJefe + 22);

        // 4 braseros encendidos en los pilares interiores
        const pilares = [
            { c: 6, f: 5 },
            { c: 15, f: 5 },
            { c: 6, f: 10 },
            { c: 15, f: 10 }
        ];
        pilares.forEach((p, idx) => {
            const px = p.c * TILE_SIZE + 16;
            const py = p.f * TILE_SIZE + 16;

            gFuego.fillStyle(0xf97316, 0.95);
            gFuego.fillCircle(px, py, 6.5);
            gFuego.fillStyle(0xfacc15, 1);
            gFuego.fillTriangle(px - 5, py + 2, px, py - 9, px + 5, py + 2);
            gFuego.fillStyle(0xfef08a, 1);
            gFuego.fillCircle(px, py - 1, 2.5);

            const haloExt = this.add.circle(px, py, 108, 0xf97316, 0.12)
                .setDepth(27)
                .setBlendMode(Phaser.BlendModes.ADD);
            const haloInt = this.add.circle(px, py, 54, 0xfbbf24, 0.16)
                .setDepth(27)
                .setBlendMode(Phaser.BlendModes.ADD);

            this.tweens.add({
                targets: [haloExt, haloInt],
                alpha: { from: 0.09, to: 0.2 },
                scale: { from: 0.94, to: 1.06 },
                duration: 750 + idx * 140,
                yoyo: true,
                repeat: -1
            });
        });

        // Cristales rúnicos iluminando los muros de la caverna
        const cristales = [
            { c: 3, f: 2 },
            { c: 18, f: 2 },
            { c: 8, f: 1 },
            { c: 13, f: 1 },
            { c: 3, f: 13 },
            { c: 18, f: 13 }
        ];
        cristales.forEach((cr, idx) => {
            const kx = cr.c * TILE_SIZE + 16;
            const ky = cr.f * TILE_SIZE + 16;

            gFuego.fillStyle(0x0ea5e9, 0.9);
            gFuego.fillTriangle(kx - 7, ky + 6, kx - 2, ky - 8, kx + 3, ky + 6);
            gFuego.fillStyle(0x2dd4bf, 0.9);
            gFuego.fillTriangle(kx, ky + 7, kx + 5, ky - 5, kx + 9, ky + 7);
            gFuego.fillStyle(0xe0f2fe, 0.9);
            gFuego.fillCircle(kx + 1, ky + 1, 2);

            const glowCristal = this.add.circle(kx, ky, 68, 0x38bdf8, 0.11)
                .setDepth(27)
                .setBlendMode(Phaser.BlendModes.ADD);
            this.tweens.add({
                targets: glowCristal,
                alpha: { from: 0.07, to: 0.15 },
                duration: 1500 + idx * 180,
                yoyo: true,
                repeat: -1
            });
        });

        // Haz de luz natural desde la bóveda superior sobre el centro de la arena
        const luzCenit1 = this.add.circle(cx, cy - 6, 155, 0xe0f2fe, 0.08)
            .setDepth(27)
            .setBlendMode(Phaser.BlendModes.ADD);
        const luzCenit2 = this.add.circle(cx, cy - 10, 92, 0xbae6fd, 0.08)
            .setDepth(27)
            .setBlendMode(Phaser.BlendModes.ADD);
        this.tweens.add({
            targets: [luzCenit1, luzCenit2],
            alpha: { from: 0.05, to: 0.11 },
            duration: 2400,
            yoyo: true,
            repeat: -1
        });

        // Partículas flotantes de escarcha y brasas en la caverna
        for (let i = 0; i < 14; i++) {
            const mx = Phaser.Math.Between(112, 592);
            const my = Phaser.Math.Between(80, 416);
            const mota = this.add.circle(mx, my, 2, i % 2 === 0 ? 0xfde68a : 0x5eead4, 0.8).setDepth(25);
            this.tweens.add({
                targets: mota,
                x: mx + Phaser.Math.Between(-24, 24),
                y: my + Phaser.Math.Between(-24, 18),
                alpha: { from: 0.25, to: 0.9 },
                duration: Phaser.Math.Between(1800, 3200),
                yoyo: true,
                repeat: -1
            });
        }
    },

    pintarArenaJefeMuspel(gMapa, mapaActivo) {
        const gArena = this.add.graphics().setDepth(2);
        const gFuego = this.add.graphics().setDepth(12);
        const esPilar = (c, f) => (c === 6 || c === 15) && (f === 5 || f === 10);

        // Estratos volcánicos de basalto y obsidiana en el subsuelo del cráter
        const manchasVolcanicas = [
            { x: 230, y: 165, rx: 112, ry: 70, col: 0x160705 },
            { x: 472, y: 175, rx: 118, ry: 72, col: 0x2b110b },
            { x: 222, y: 345, rx: 114, ry: 68, col: 0x2b110b },
            { x: 482, y: 340, rx: 110, ry: 66, col: 0x160705 },
            { x: 352, y: 256, rx: 245, ry: 155, col: 0x240d08 }
        ];
        manchasVolcanicas.forEach((m) => {
            gArena.fillStyle(m.col, 0.58);
            gArena.fillEllipse(m.x, m.y, m.rx * 2, m.ry * 2);
        });

        for (let f = 0; f < FILAS; f++) {
            for (let c = 0; c < COLS; c++) {
                const x = c * TILE_SIZE;
                const y = f * TILE_SIZE;
                const hash = (f * 37 + c * 19) % 13;

                if (mapaActivo[f][c] === 1) {
                    if (esPilar(c, f)) {
                        // Pedestal de crisol de bronce y obsidiana
                        gArena.fillStyle(0x120503, 0.65);
                        gArena.fillEllipse(x + 16, y + 27, 30, 12);
                        gArena.fillStyle(0x451a03, 1);
                        gArena.fillCircle(x + 16, y + 16, 14);
                        gArena.lineStyle(2, 0xf59e0b, 0.9);
                        gArena.strokeCircle(x + 16, y + 16, 13);
                        gArena.fillStyle(0x1c0805, 1);
                        gArena.fillCircle(x + 16, y + 16, 9);
                        gArena.lineStyle(1.5, 0xf97316, 0.95);
                        gArena.strokeCircle(x + 16, y + 16, 9);
                    } else {
                        const tocaSuelo =
                            (mapaActivo[f - 1] && mapaActivo[f - 1][c] === 0) ||
                            (mapaActivo[f + 1] && mapaActivo[f + 1][c] === 0) ||
                            mapaActivo[f][c - 1] === 0 ||
                            mapaActivo[f][c + 1] === 0;

                        if (!tocaSuelo) {
                            gMapa.fillStyle(0x180705, 0.65);
                            gMapa.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                            if (hash === 3 || hash === 9) {
                                gMapa.lineStyle(1.2, 0x9a3412, 0.75);
                                gMapa.lineBetween(x + 5, y + 10, x + 26, y + 22);
                            }
                        } else {
                            // Borde irregular del cráter con púas de obsidiana y vetas de magma
                            gArena.fillStyle(0x4a1a10, 0.85);
                            gArena.fillCircle(x + 10, y + 16, 9);
                            gArena.fillCircle(x + 22, y + 16, 9);

                            if (mapaActivo[f + 1] && mapaActivo[f + 1][c] === 0 && hash % 3 === 0) {
                                gArena.fillStyle(0x29110c, 0.95);
                                gArena.fillTriangle(x + 6, y + 26, x + 11, y + 36, x + 16, y + 26);
                                gArena.fillStyle(0xf97316, 0.85);
                                gArena.fillTriangle(x + 17, y + 27, x + 21, y + 34, x + 25, y + 27);
                            }

                            if (hash === 1 || hash === 7 || hash === 11) {
                                gArena.lineStyle(1.8, 0xea580c, 0.85);
                                gArena.lineBetween(x + 5, y + 26, x + 18, y + 16);
                                gArena.lineStyle(1.2, 0xfacc15, 0.8);
                                gArena.lineBetween(x + 18, y + 16, x + 27, y + 12);
                            }
                        }
                    }
                } else {
                    // Relieve orgánico de obsidiana y ceniza en el suelo volcánico
                    gArena.fillStyle(hash % 2 === 0 ? 0x2c100a : 0x190805, 0.6);
                    gArena.fillEllipse(x + 16 + (hash % 5) - 2, y + 16 + (hash % 3) - 1, 28, 19);

                    const juntoMuroNorte = mapaActivo[f - 1] && mapaActivo[f - 1][c] === 1 && !esPilar(c, f - 1);
                    const juntoMuroSur = mapaActivo[f + 1] && mapaActivo[f + 1][c] === 1 && !esPilar(c, f + 1);
                    const juntoMuroOeste = mapaActivo[f][c - 1] === 1 && !esPilar(c - 1, f);
                    const juntoMuroEste = mapaActivo[f][c + 1] === 1 && !esPilar(c + 1, f);

                    if (juntoMuroNorte || juntoMuroSur || juntoMuroOeste || juntoMuroEste) {
                        gArena.fillStyle(0x110403, 0.55);
                        gArena.fillEllipse(x + 16, y + 16, 30, 24);
                        if (hash % 2 === 0) {
                            gArena.fillStyle(0x572013, 0.9);
                            gArena.fillCircle(x + 9 + (hash % 7), y + 11 + (hash % 5), 3.2);
                            gArena.fillStyle(0xea580c, 0.45);
                            gArena.fillEllipse(x + 21, y + 20, 9, 5);
                        }
                    }

                    // Grietas incandescentes y rocas ígneas dispersas
                    if (hash === 2 || hash === 8 || hash === 12) {
                        gArena.lineStyle(1.6, 0xea580c, 0.82);
                        gArena.lineBetween(x + 4, y + 12, x + 15, y + 18);
                        gArena.lineBetween(x + 15, y + 18, x + 27, y + 14);
                        gArena.lineStyle(1, 0xfacc15, 0.75);
                        gArena.lineBetween(x + 11, y + 16, x + 19, y + 17);
                    } else if (hash === 5 || hash === 10) {
                        gArena.fillStyle(0x431407, 0.85);
                        gArena.fillCircle(x + 10, y + 9, 2.4);
                        gArena.fillStyle(0xf97316, 0.65);
                        gArena.fillCircle(x + 14, y + 12, 1.5);
                    }
                }
            }
        }

        // Crisol ceremonial de Surtr en el centro de la arena
        const cx = 11 * TILE_SIZE;
        const cy = 8 * TILE_SIZE;

        gArena.fillStyle(0x2f1009, 0.48);
        gArena.fillEllipse(cx, cy, 248, 224);

        // Anillo de 12 monolitos de basalto con runas incandescentes
        for (let i = 0; i < 12; i++) {
            const ang = (i * Math.PI * 2) / 12;
            const rx = cx + Math.cos(ang) * 116;
            const ry = cy + Math.sin(ang) * 104;
            gArena.fillStyle(0x431407, 0.9);
            gArena.fillCircle(rx, ry, 6.5);
            gArena.fillStyle(0xf97316, 0.85);
            gArena.fillCircle(rx, ry, 2.6);
        }

        gArena.lineStyle(2.5, 0xea580c, 0.55);
        gArena.strokeEllipse(cx, cy, 214, 192);
        gArena.lineStyle(1.5, 0xfacc15, 0.48);
        gArena.strokeEllipse(cx, cy, 140, 126);

        // 8 canales radiales de magma hacia el sello de fuego central
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const mx = cx + Math.cos(ang + 0.1) * 66;
            const my = cy + Math.sin(ang + 0.1) * 58;
            gArena.lineStyle(1.8, 0xea580c, 0.62);
            gArena.lineBetween(cx + Math.cos(ang) * 28, cy + Math.sin(ang) * 25, mx, my);
            gArena.lineBetween(mx, my, cx + Math.cos(ang) * 106, cy + Math.sin(ang) * 95);
        }

        gArena.fillStyle(0x1f0906, 0.92);
        gArena.fillCircle(cx, cy, 29);
        gArena.lineStyle(2.2, 0xf97316, 0.8);
        gArena.strokeCircle(cx, cy, 29);
        gArena.lineStyle(1.5, 0xfacc15, 0.7);
        gArena.strokeCircle(cx, cy, 16);

        // Lajas de basalto desde la salida sur y cráter de ceniza bajo el Centauro
        for (let i = 0; i < 4; i++) {
            gArena.fillStyle(0x3f170e, 0.65);
            gArena.fillEllipse(11 * TILE_SIZE + 14 + (i % 2) * 4, 11 * TILE_SIZE + 14 + i * 16, 34 - i * 2, 13);
        }

        const bxJefe = 11 * TILE_SIZE + 16;
        const byJefe = 3 * TILE_SIZE + 16;
        gArena.fillStyle(0x120503, 0.65);
        gArena.fillEllipse(bxJefe, byJefe + 6, 66, 36);
        gArena.lineStyle(2, 0xea580c, 0.85);
        gArena.lineBetween(bxJefe - 28, byJefe + 12, bxJefe + 22, byJefe - 4);
        gArena.lineBetween(bxJefe - 10, byJefe - 16, bxJefe + 24, byJefe + 18);
        gArena.lineBetween(bxJefe + 4, byJefe + 2, bxJefe - 18, byJefe + 22);

        // 4 braseros de fuego vivo en los pilares interiores
        const pilares = [
            { c: 6, f: 5 },
            { c: 15, f: 5 },
            { c: 6, f: 10 },
            { c: 15, f: 10 }
        ];
        pilares.forEach((p, idx) => {
            const px = p.c * TILE_SIZE + 16;
            const py = p.f * TILE_SIZE + 16;

            gFuego.fillStyle(0xef4444, 0.95);
            gFuego.fillCircle(px, py, 7);
            gFuego.fillStyle(0xf97316, 1);
            gFuego.fillTriangle(px - 6, py + 2, px, py - 11, px + 6, py + 2);
            gFuego.fillStyle(0xfef08a, 1);
            gFuego.fillCircle(px, py - 1, 3);

            const haloExt = this.add.circle(px, py, 114, 0xef4444, 0.13)
                .setDepth(27)
                .setBlendMode(Phaser.BlendModes.ADD);
            const haloInt = this.add.circle(px, py, 58, 0xfbbf24, 0.18)
                .setDepth(27)
                .setBlendMode(Phaser.BlendModes.ADD);

            this.tweens.add({
                targets: [haloExt, haloInt],
                alpha: { from: 0.1, to: 0.22 },
                scale: { from: 0.94, to: 1.07 },
                duration: 680 + idx * 130,
                yoyo: true,
                repeat: -1
            });
        });

        // 6 respiraderos y cristales de magma iluminando el perímetro del cráter
        const respiraderos = [
            { c: 3, f: 2 },
            { c: 18, f: 2 },
            { c: 8, f: 1 },
            { c: 13, f: 1 },
            { c: 3, f: 13 },
            { c: 18, f: 13 }
        ];
        respiraderos.forEach((cr, idx) => {
            const kx = cr.c * TILE_SIZE + 16;
            const ky = cr.f * TILE_SIZE + 16;

            gFuego.fillStyle(0xea580c, 0.95);
            gFuego.fillTriangle(kx - 7, ky + 6, kx - 2, ky - 8, kx + 3, ky + 6);
            gFuego.fillStyle(0xfacc15, 0.95);
            gFuego.fillTriangle(kx, ky + 7, kx + 5, ky - 5, kx + 9, ky + 7);
            gFuego.fillStyle(0xfef08a, 0.95);
            gFuego.fillCircle(kx + 1, ky + 1, 2.2);

            const glowMagma = this.add.circle(kx, ky, 72, 0xf97316, 0.13)
                .setDepth(27)
                .setBlendMode(Phaser.BlendModes.ADD);
            this.tweens.add({
                targets: glowMagma,
                alpha: { from: 0.08, to: 0.18 },
                duration: 1300 + idx * 170,
                yoyo: true,
                repeat: -1
            });
        });

        // Resplandor ígneo cenital sobre el centro del crisol
        const luzCenit1 = this.add.circle(cx, cy - 6, 162, 0xf97316, 0.09)
            .setDepth(27)
            .setBlendMode(Phaser.BlendModes.ADD);
        const luzCenit2 = this.add.circle(cx, cy - 10, 96, 0xfef08a, 0.08)
            .setDepth(27)
            .setBlendMode(Phaser.BlendModes.ADD);
        this.tweens.add({
            targets: [luzCenit1, luzCenit2],
            alpha: { from: 0.06, to: 0.13 },
            duration: 2100,
            yoyo: true,
            repeat: -1
        });

        // Brasas y chispas volcánicas flotantes en la arena
        for (let i = 0; i < 16; i++) {
            const mx = Phaser.Math.Between(112, 592);
            const my = Phaser.Math.Between(80, 416);
            const brasa = this.add.circle(mx, my, 2.1, i % 2 === 0 ? 0xfacc15 : 0xf97316, 0.88).setDepth(25);
            this.tweens.add({
                targets: brasa,
                x: mx + Phaser.Math.Between(-22, 22),
                y: my - Phaser.Math.Between(14, 34),
                alpha: { from: 0.25, to: 0.95 },
                duration: Phaser.Math.Between(1500, 2800),
                yoyo: true,
                repeat: -1
            });
        }
    },

    pintarMuspelheimPramo(gMapa, mapaActivo) {
        const gMus = this.add.graphics().setDepth(2);
        const gBrasas = this.add.graphics().setDepth(4);

        // Estratos volcánicos y ríos subterráneos de basalto ardiente
        const parchesVolcan = [
            { x: 165, y: 120, rx: 115, ry: 72, col: 0x2a0b05 },
            { x: 525, y: 145, rx: 128, ry: 78, col: 0x350e06 },
            { x: 352, y: 265, rx: 165, ry: 96, col: 0x260a05 },
            { x: 185, y: 390, rx: 120, ry: 70, col: 0x330d06 },
            { x: 530, y: 382, rx: 115, ry: 68, col: 0x290b05 }
        ];
        parchesVolcan.forEach((p) => {
            gMus.fillStyle(p.col, 0.58);
            gMus.fillEllipse(p.x, p.y, p.rx * 2, p.ry * 2);
        });

        for (let f = 0; f < FILAS; f++) {
            for (let c = 0; c < COLS; c++) {
                const x = c * TILE_SIZE;
                const y = f * TILE_SIZE;
                const hash = (f * 31 + c * 19) % 17;

                if (mapaActivo[f][c] === 1) {
                    const tocaSuelo =
                        (mapaActivo[f - 1] && mapaActivo[f - 1][c] === 0) ||
                        (mapaActivo[f + 1] && mapaActivo[f + 1][c] === 0) ||
                        mapaActivo[f][c - 1] === 0 ||
                        mapaActivo[f][c + 1] === 0;

                    if (!tocaSuelo) {
                        gMapa.fillStyle(0x160503, 0.72);
                        gMapa.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                    } else {
                        // Formaciones de obsidiana, vetas de lava y escoria ardiente
                        gMus.fillStyle(0x4a180d, 0.88);
                        gMus.fillCircle(x + 10, y + 16, 9);
                        gMus.fillCircle(x + 22, y + 16, 9);

                        if (mapaActivo[f + 1] && mapaActivo[f + 1][c] === 0 && hash % 3 === 0) {
                            gMus.fillStyle(0xea580c, 0.78);
                            gMus.fillTriangle(x + 7, y + 26, x + 11, y + 35, x + 15, y + 26);
                            gMus.fillStyle(0xfacc15, 0.72);
                            gMus.fillTriangle(x + 18, y + 27, x + 21, y + 34, x + 24, y + 27);
                        }

                        if (hash === 2 || hash === 9 || hash === 14) {
                            gMus.lineStyle(2, 0xea580c, 0.75);
                            gMus.lineBetween(x + 6, y + 10, x + 17, y + 18);
                            gMus.lineBetween(x + 17, y + 18, x + 26, y + 14);
                            gMus.lineStyle(1, 0xfacc15, 0.8);
                            gMus.lineBetween(x + 12, y + 15, x + 20, y + 17);
                        } else if (hash === 5 || hash === 12) {
                            gBrasas.fillStyle(0xf97316, 0.85);
                            gBrasas.fillCircle(x + 16, y + 16, 4);
                            gBrasas.fillStyle(0xfef08a, 0.9);
                            gBrasas.fillCircle(x + 16, y + 16, 1.8);
                        }
                    }
                } else {
                    // Suelo volcánico de basalto agrietado y ríos incandescentes
                    gMus.fillStyle(hash % 2 === 0 ? 0x260c06 : 0x150503, 0.62);
                    gMus.fillEllipse(x + 16 + (hash % 5) - 2, y + 16 + (hash % 3) - 1, 28, 19);

                    if (
                        (mapaActivo[f - 1] && mapaActivo[f - 1][c] === 1) ||
                        (mapaActivo[f + 1] && mapaActivo[f + 1][c] === 1) ||
                        mapaActivo[f][c - 1] === 1 ||
                        mapaActivo[f][c + 1] === 1
                    ) {
                        gMus.fillStyle(0x0c0302, 0.52);
                        gMus.fillEllipse(x + 16, y + 16, 30, 24);
                    }

                    if (hash === 1 || hash === 6 || hash === 11) {
                        gMus.lineStyle(2.4, 0xdc2626, 0.82);
                        gMus.lineBetween(x + 4, y + 12, x + 15, y + 18);
                        gMus.lineBetween(x + 15, y + 18, x + 27, y + 13);
                        gMus.lineStyle(1.1, 0xfacc15, 0.9);
                        gMus.lineBetween(x + 7, y + 14, x + 22, y + 16);
                        if (hash === 6) {
                            this.add.circle(x + 16, y + 16, 26, 0xf97316, 0.09)
                                .setDepth(26)
                                .setBlendMode(Phaser.BlendModes.ADD);
                        }
                    } else if (hash === 4 || hash === 10) {
                        gMus.fillStyle(0x431407, 0.85);
                        gMus.fillCircle(x + 10, y + 22, 2.3);
                        gMus.fillCircle(x + 22, y + 10, 1.9);
                    } else if (hash === 8 || hash === 15) {
                        gBrasas.fillStyle(0xf97316, 0.55);
                        gBrasas.fillCircle(x + 16, y + 16, 2.8);
                    }
                }
            }
        }

        // Vaharadas de calor cenizo y brasas ascendentes por todo Muspelheim
        for (let i = 0; i < 8; i++) {
            const nx = Phaser.Math.Between(70, COLS * TILE_SIZE - 70);
            const ny = Phaser.Math.Between(60, FILAS * TILE_SIZE - 60);
            const calima = this.add.ellipse(
                nx,
                ny,
                Phaser.Math.Between(120, 200),
                Phaser.Math.Between(42, 72),
                i % 2 === 0 ? 0xea580c : 0x7c2d12,
                0.06
            ).setDepth(36);
            this.tweens.add({
                targets: calima,
                x: nx + (i % 2 === 0 ? 40 : -40),
                alpha: { from: 0.03, to: 0.1 },
                duration: Phaser.Math.Between(3400, 5600),
                yoyo: true,
                repeat: -1
            });
        }

        for (let i = 0; i < 26; i++) {
            const bx = Phaser.Math.Between(48, COLS * TILE_SIZE - 48);
            const by = Phaser.Math.Between(48, FILAS * TILE_SIZE - 48);
            const chispita = this.add.circle(
                bx,
                by,
                Phaser.Math.FloatBetween(1.4, 2.5),
                i % 3 === 0 ? 0xfacc15 : 0xf97316,
                0.85
            ).setDepth(25);
            this.tweens.add({
                targets: chispita,
                x: bx + Phaser.Math.Between(-16, 16),
                y: by - Phaser.Math.Between(18, 42),
                alpha: { from: 0.25, to: 0.95 },
                duration: Phaser.Math.Between(1300, 2600),
                yoyo: true,
                repeat: -1
            });
        }
    },

    pintarArenaGiganteMuspel() {
        const gCielo = this.add.graphics().setDepth(1);
        const gVolcan = this.add.graphics().setDepth(2);
        const gRisco = this.add.graphics().setDepth(10);

        // Cielo volcánico crepuscular en capas de fuego y humo
        const bandasCielo = [
            { y: 0, h: 90, col: 0x160504 },
            { y: 90, h: 95, col: 0x2c0a06 },
            { y: 185, h: 95, col: 0x4b1209 },
            { y: 280, h: 85, col: 0x7c1d0c },
            { y: 365, h: 75, col: 0xb4340a }
        ];
        bandasCielo.forEach((b) => {
            gCielo.fillStyle(b.col, 1);
            gCielo.fillRect(0, b.y, COLS * TILE_SIZE, b.h);
        });

        // Resplandor incandescente del abismo detrás del acantilado
        const glowCaldera1 = this.add.circle(465, 395, 220, 0xf97316, 0.22)
            .setDepth(3)
            .setBlendMode(Phaser.BlendModes.ADD);
        const glowCaldera2 = this.add.circle(465, 415, 130, 0xfacc15, 0.16)
            .setDepth(3)
            .setBlendMode(Phaser.BlendModes.ADD);
        this.tweens.add({
            targets: [glowCaldera1, glowCaldera2],
            alpha: { from: 0.12, to: 0.28 },
            duration: 1900,
            yoyo: true,
            repeat: -1
        });

        // Siluetas de montañas volcánicas lejanas con cascadas de lava
        gVolcan.fillStyle(0x260805, 1);
        gVolcan.fillTriangle(-20, 440, 120, 195, 260, 440);
        gVolcan.fillTriangle(190, 440, 355, 230, 520, 440);
        gVolcan.fillTriangle(470, 440, 620, 175, 740, 440);
        gVolcan.fillStyle(0xea580c, 0.65);
        gVolcan.fillRect(114, 210, 10, 225);
        gVolcan.fillRect(614, 192, 12, 240);
        gVolcan.fillStyle(0xfacc15, 0.55);
        gVolcan.fillRect(117, 215, 4, 220);
        gVolcan.fillRect(617, 196, 5, 236);

        // Plataforma rocosa del acantilado en vista lateral (suelo jugable en y = 432)
        gRisco.fillStyle(0x1b0704, 1);
        gRisco.fillRect(0, 432, COLS * TILE_SIZE, 80);
        gRisco.fillStyle(0x3b130a, 1);
        gRisco.fillRect(0, 432, COLS * TILE_SIZE, 14);
        gRisco.fillStyle(0x7c2d12, 0.9);
        gRisco.fillRect(0, 432, COLS * TILE_SIZE, 4);
        gRisco.lineStyle(2, 0xf97316, 0.75);
        gRisco.lineBetween(0, 432, COLS * TILE_SIZE, 432);

        for (let x = 24; x < COLS * TILE_SIZE; x += 68) {
            gRisco.fillStyle(0x2b0e08, 0.9);
            gRisco.fillRoundedRect(x, 448, 42, 26, 4);
            gRisco.lineStyle(1.8, 0xea580c, 0.72);
            gRisco.lineBetween(x + 6, 446, x + 22, 476);
            gRisco.lineBetween(x + 22, 476, x + 36, 498);
            gRisco.lineStyle(1, 0xfacc15, 0.7);
            gRisco.lineBetween(x + 14, 460, x + 24, 480);
        }

        // Bruma ígnea y ceniza caliente flotando hacia arriba
        for (let i = 0; i < 24; i++) {
            const mx = Phaser.Math.Between(30, COLS * TILE_SIZE - 30);
            const my = Phaser.Math.Between(210, 440);
            const brasa = this.add.circle(mx, my, Phaser.Math.FloatBetween(1.6, 2.8), i % 2 === 0 ? 0xfacc15 : 0xf97316, 0.85).setDepth(25);
            this.tweens.add({
                targets: brasa,
                x: mx + Phaser.Math.Between(-24, 24),
                y: my - Phaser.Math.Between(28, 70),
                alpha: { from: 0.25, to: 0.95 },
                duration: Phaser.Math.Between(1400, 2600),
                yoyo: true,
                repeat: -1
            });
        }
    },

    pintarArenaLavaFase2Valquiria(gMapa, mapaActivo) {
        const gLava = this.add.graphics().setDepth(2);
        const gFuego = this.add.graphics().setDepth(4);
        const esPilar = (c, f) => (c === 6 || c === 15) && (f === 5 || f === 10);

        for (let f = 0; f < FILAS; f++) {
            for (let c = 0; c < COLS; c++) {
                const x = c * TILE_SIZE;
                const y = f * TILE_SIZE;
                const hash = (f * 41 + c * 23) % 17;

                if (mapaActivo[f][c] === 1) {
                    if (esPilar(c, f)) {
                        gLava.fillStyle(0x270c07, 1);
                        gLava.fillRoundedRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4, 6);
                        gLava.lineStyle(2, 0xfacc15, 0.9);
                        gLava.strokeRoundedRect(x + 3, y + 3, TILE_SIZE - 6, TILE_SIZE - 6, 5);
                    } else {
                        // Lago hirviente de magma ardiente alrededor de la plataforma
                        gMapa.fillStyle(hash % 2 === 0 ? 0xc2410c : 0x991b1b, 1);
                        gMapa.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                        gLava.fillStyle(0xea580c, 0.85);
                        gLava.fillEllipse(x + 16, y + 16, 28, 18);
                        gLava.fillStyle(0xf97316, 0.72);
                        gLava.fillEllipse(x + 14 + (hash % 5), y + 14, 16, 9);
                        if (hash % 4 === 0) {
                            gLava.fillStyle(0xfef08a, 0.85);
                            gLava.fillCircle(x + 16, y + 16, 3.2);
                            const burbuja = this.add.circle(x + 16, y + 16, 5, 0xfacc15, 0.35).setDepth(3);
                            this.tweens.add({
                                targets: burbuja,
                                scale: { from: 0.6, to: 1.5 },
                                alpha: { from: 0.45, to: 0.1 },
                                duration: 1100 + hash * 80,
                                yoyo: true,
                                repeat: -1
                            });
                        }

                        // Borde rocoso al rojo vivo donde la isla toca el mar de lava
                        const bordeNorte = mapaActivo[f - 1] && mapaActivo[f - 1][c] === 0;
                        const bordeSur = mapaActivo[f + 1] && mapaActivo[f + 1][c] === 0;
                        const bordeOeste = mapaActivo[f][c - 1] === 0;
                        const bordeEste = mapaActivo[f][c + 1] === 0;
                        if (bordeNorte || bordeSur || bordeOeste || bordeEste) {
                            gLava.fillStyle(0x431407, 0.95);
                            gLava.fillRoundedRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4, 5);
                            gLava.lineStyle(2.2, 0xf97316, 0.9);
                            gLava.strokeRoundedRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4, 5);
                        }
                    }
                } else {
                    // Plataforma volcánica oscura salpicada de escoria ardiente
                    gLava.fillStyle(hash % 2 === 0 ? 0x2a0c06 : 0x170604, 0.65);
                    gLava.fillEllipse(x + 16 + (hash % 4) - 2, y + 16, 29, 20);
                    if (hash === 3 || hash === 9 || hash === 14) {
                        gLava.lineStyle(1.4, 0xf97316, 0.48);
                        gLava.lineBetween(x + 5, y + 12, x + 16, y + 18);
                        gLava.lineBetween(x + 16, y + 18, x + 27, y + 14);
                    }
                }
            }
        }

        // Sello rúnico dorado y carmesí en el centro de la caldera
        const cx = 11 * TILE_SIZE;
        const cy = 8 * TILE_SIZE;
        gLava.lineStyle(2.5, 0xf97316, 0.72);
        gLava.strokeEllipse(cx, cy, 200, 180);
        gLava.lineStyle(1.8, 0xfacc15, 0.6);
        gLava.strokeEllipse(cx, cy, 128, 114);
        gLava.lineStyle(2, 0xef4444, 0.7);
        gLava.strokeCircle(cx, cy, 34);

        // Pilares flameantes de la Caldera
        [
            { c: 6, f: 5 },
            { c: 15, f: 5 },
            { c: 6, f: 10 },
            { c: 15, f: 10 }
        ].forEach((p, idx) => {
            const px = p.c * TILE_SIZE + 16;
            const py = p.f * TILE_SIZE + 16;
            gFuego.fillStyle(0xef4444, 1); gFuego.fillCircle(px, py, 8);
            gFuego.fillStyle(0xf97316, 1); gFuego.fillTriangle(px - 7, py + 2, px, py - 13, px + 7, py + 2);
            gFuego.fillStyle(0xfef08a, 1); gFuego.fillCircle(px, py - 1, 3.4);

            const h1 = this.add.circle(px, py, 128, 0xef4444, 0.16).setDepth(27).setBlendMode(Phaser.BlendModes.ADD);
            const h2 = this.add.circle(px, py, 64, 0xfacc15, 0.2).setDepth(27).setBlendMode(Phaser.BlendModes.ADD);
            this.tweens.add({
                targets: [h1, h2],
                alpha: { from: 0.12, to: 0.26 },
                scale: { from: 0.94, to: 1.08 },
                duration: 620 + idx * 120,
                yoyo: true,
                repeat: -1
            });
        });

        // Resplandor cenital intenso de magma y chispas ascendentes
        const cenit = this.add.circle(cx, cy, 185, 0xf97316, 0.11).setDepth(27).setBlendMode(Phaser.BlendModes.ADD);
        this.tweens.add({ targets: cenit, alpha: { from: 0.07, to: 0.16 }, duration: 1700, yoyo: true, repeat: -1 });

        for (let i = 0; i < 24; i++) {
            const mx = Phaser.Math.Between(96, 608);
            const my = Phaser.Math.Between(64, 448);
            const brasa = this.add.circle(mx, my, Phaser.Math.FloatBetween(1.6, 2.8), i % 2 === 0 ? 0xfacc15 : 0xf97316, 0.88).setDepth(25);
            this.tweens.add({
                targets: brasa,
                x: mx + Phaser.Math.Between(-24, 24),
                y: my - Phaser.Math.Between(18, 42),
                alpha: { from: 0.25, to: 0.95 },
                duration: Phaser.Math.Between(1300, 2400),
                yoyo: true,
                repeat: -1
            });
        }
    },

    pintarHelheimPramo(gMapa, mapaActivo) {
        const gHel = this.add.graphics().setDepth(2);
        const gAlmas = this.add.graphics().setDepth(4);

        // Estratos helados y sombríos del páramo de los muertos
        const parchesHielo = [
            { x: 160, y: 120, rx: 110, ry: 72, col: 0x0c1e27 },
            { x: 520, y: 140, rx: 125, ry: 76, col: 0x102935 },
            { x: 352, y: 265, rx: 160, ry: 95, col: 0x0b1a22 },
            { x: 185, y: 390, rx: 120, ry: 70, col: 0x102935 },
            { x: 530, y: 380, rx: 115, ry: 68, col: 0x0c1e27 }
        ];
        parchesHielo.forEach((p) => {
            gHel.fillStyle(p.col, 0.55);
            gHel.fillEllipse(p.x, p.y, p.rx * 2, p.ry * 2);
        });

        for (let f = 0; f < FILAS; f++) {
            for (let c = 0; c < COLS; c++) {
                const x = c * TILE_SIZE;
                const y = f * TILE_SIZE;
                const hash = (f * 37 + c * 23) % 17;

                if (mapaActivo[f][c] === 1) {
                    const tocaSuelo =
                        (mapaActivo[f - 1] && mapaActivo[f - 1][c] === 0) ||
                        (mapaActivo[f + 1] && mapaActivo[f + 1][c] === 0) ||
                        mapaActivo[f][c - 1] === 0 ||
                        mapaActivo[f][c + 1] === 0;

                    if (!tocaSuelo) {
                        gMapa.fillStyle(0x061117, 0.7);
                        gMapa.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                    } else {
                        // Ruinas quebradas, pilares congelados, tumbas y ramas muertas
                        gHel.fillStyle(0x163240, 0.85);
                        gHel.fillCircle(x + 10, y + 16, 9);
                        gHel.fillCircle(x + 22, y + 16, 9);

                        if (mapaActivo[f + 1] && mapaActivo[f + 1][c] === 0 && hash % 3 === 0) {
                            gHel.fillStyle(0x67e8f9, 0.65);
                            gHel.fillTriangle(x + 7, y + 26, x + 11, y + 36, x + 15, y + 26);
                            gHel.fillStyle(0xcffafe, 0.7);
                            gHel.fillTriangle(x + 18, y + 27, x + 21, y + 34, x + 24, y + 27);
                        }

                        if (hash === 2 || hash === 9) {
                            // Lápida o monolito roto en el muro
                            gHel.fillStyle(0x1e293b, 0.95);
                            gHel.fillRoundedRect(x + 10, y + 7, 12, 18, 4);
                            gHel.lineStyle(1.2, 0x38bdf8, 0.35);
                            gHel.lineBetween(x + 16, y + 11, x + 16, y + 21);
                        } else if (hash === 5 || hash === 13) {
                            // Ramas secas y muertas congeladas
                            gHel.lineStyle(1.8, 0x334155, 0.9);
                            gHel.lineBetween(x + 6, y + 27, x + 19, y + 12);
                            gHel.lineBetween(x + 14, y + 18, x + 24, y + 18);
                        }
                    }
                } else {
                    // Suelo orgánico desolado de hielo agrietado, ceniza fría y tumbas
                    gHel.fillStyle(hash % 2 === 0 ? 0x0d212b : 0x071319, 0.6);
                    gHel.fillEllipse(x + 16 + (hash % 5) - 2, y + 16 + (hash % 3) - 1, 28, 19);

                    if (
                        (mapaActivo[f - 1] && mapaActivo[f - 1][c] === 1) ||
                        (mapaActivo[f + 1] && mapaActivo[f + 1][c] === 1) ||
                        mapaActivo[f][c - 1] === 1 ||
                        mapaActivo[f][c + 1] === 1
                    ) {
                        gHel.fillStyle(0x040b0f, 0.55);
                        gHel.fillEllipse(x + 16, y + 16, 30, 24);
                    }

                    if (hash === 1 || hash === 7 || hash === 14) {
                        gHel.lineStyle(1.2, 0x164e63, 0.65);
                        gHel.lineBetween(x + 5, y + 11, x + 16, y + 17);
                        gHel.lineBetween(x + 16, y + 17, x + 26, y + 13);
                    } else if (hash === 4 || hash === 11) {
                        gHel.fillStyle(0x1e293b, 0.75);
                        gHel.fillCircle(x + 10, y + 22, 2.2);
                        gHel.fillCircle(x + 22, y + 10, 1.8);
                    } else if (hash === 8) {
                        gAlmas.fillStyle(0x2dd4bf, 0.35);
                        gAlmas.fillCircle(x + 16, y + 16, 3.5);
                    }
                }
            }
        }

        // Bancos de neblina helada desplazándose lentamente por Helheim
        for (let i = 0; i < 10; i++) {
            const nx = Phaser.Math.Between(60, COLS * TILE_SIZE - 60);
            const ny = Phaser.Math.Between(50, FILAS * TILE_SIZE - 50);
            const nube = this.add.ellipse(
                nx,
                ny,
                Phaser.Math.Between(120, 210),
                Phaser.Math.Between(42, 76),
                i % 2 === 0 ? 0x94a3b8 : 0x67e8f9,
                0.07
            ).setDepth(36);
            this.tweens.add({
                targets: nube,
                x: nx + (i % 2 === 0 ? 48 : -48),
                alpha: { from: 0.04, to: 0.11 },
                duration: Phaser.Math.Between(3800, 6200),
                yoyo: true,
                repeat: -1
            });
        }

        // Nieve triste y cenizas frías cayendo en diagonal
        for (let i = 0; i < 20; i++) {
            const sx = Phaser.Math.Between(24, COLS * TILE_SIZE - 24);
            const sy = Phaser.Math.Between(24, FILAS * TILE_SIZE - 24);
            const copo = this.add.circle(sx, sy, 1.6, i % 3 === 0 ? 0x67e8f9 : 0xcbd5e1, 0.65).setDepth(37);
            this.tweens.add({
                targets: copo,
                x: sx - Phaser.Math.Between(14, 34),
                y: sy + Phaser.Math.Between(24, 52),
                alpha: { from: 0.15, to: 0.72 },
                duration: Phaser.Math.Between(2200, 3800),
                repeat: -1
            });
        }
    },

    pintarArenaSubJefeHelheim(gMapa, mapaActivo) {
        const gArena = this.add.graphics().setDepth(2);
        const gHielo = this.add.graphics().setDepth(12);
        const esPilar = (c, f) => (c === 6 || c === 15) && (f === 5 || f === 10);

        // Capas de glaciar translúcido en el suelo de la Cueva de Hielo
        const capasGlaciar = [
            { x: 240, y: 170, rx: 110, ry: 68, col: 0x09202b },
            { x: 465, y: 175, rx: 115, ry: 70, col: 0x133b4d },
            { x: 230, y: 340, rx: 112, ry: 68, col: 0x133b4d },
            { x: 475, y: 335, rx: 108, ry: 65, col: 0x09202b },
            { x: 352, y: 256, rx: 240, ry: 150, col: 0x103242 }
        ];
        capasGlaciar.forEach((m) => {
            gArena.fillStyle(m.col, 0.6);
            gArena.fillEllipse(m.x, m.y, m.rx * 2, m.ry * 2);
        });

        for (let f = 0; f < FILAS; f++) {
            for (let c = 0; c < COLS; c++) {
                const x = c * TILE_SIZE;
                const y = f * TILE_SIZE;
                const hash = (f * 37 + c * 19) % 13;

                if (mapaActivo[f][c] === 1) {
                    if (esPilar(c, f)) {
                        // Columna de hielo glaciar coronada por cristal luminoso
                        gArena.fillStyle(0x041118, 0.55);
                        gArena.fillEllipse(x + 16, y + 27, 30, 12);
                        gArena.fillStyle(0x0e7490, 1);
                        gArena.fillCircle(x + 16, y + 16, 14);
                        gArena.lineStyle(2, 0x67e8f9, 0.9);
                        gArena.strokeCircle(x + 16, y + 16, 13);
                        gArena.fillStyle(0x082f49, 1);
                        gArena.fillCircle(x + 16, y + 16, 8);
                    } else {
                        const tocaSuelo =
                            (mapaActivo[f - 1] && mapaActivo[f - 1][c] === 0) ||
                            (mapaActivo[f + 1] && mapaActivo[f + 1][c] === 0) ||
                            mapaActivo[f][c - 1] === 0 ||
                            mapaActivo[f][c + 1] === 0;

                        if (!tocaSuelo) {
                            gMapa.fillStyle(0x071a24, 0.68);
                            gMapa.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                        } else {
                            gArena.fillStyle(0x15475e, 0.85);
                            gArena.fillCircle(x + 10, y + 16, 9);
                            gArena.fillCircle(x + 22, y + 16, 9);
                            if (mapaActivo[f + 1] && mapaActivo[f + 1][c] === 0 && hash % 2 === 0) {
                                gArena.fillStyle(0x38bdf8, 0.85);
                                gArena.fillTriangle(x + 6, y + 26, x + 11, y + 37, x + 16, y + 26);
                                gArena.fillStyle(0xe0f2fe, 0.9);
                                gArena.fillTriangle(x + 17, y + 27, x + 21, y + 35, x + 25, y + 27);
                            }
                        }
                    }
                } else {
                    gArena.fillStyle(hash % 2 === 0 ? 0x12394a : 0x0a222e, 0.55);
                    gArena.fillEllipse(x + 16 + (hash % 5) - 2, y + 16 + (hash % 3) - 1, 28, 19);
                    if (hash === 2 || hash === 8 || hash === 11) {
                        gArena.lineStyle(1.4, 0x67e8f9, 0.32);
                        gArena.lineBetween(x + 5, y + 12, x + 16, y + 18);
                        gArena.lineBetween(x + 16, y + 18, x + 27, y + 13);
                    }
                }
            }
        }

        // Círculo arcano de escarcha del Brujo Glacial
        const cx = 11 * TILE_SIZE;
        const cy = 8 * TILE_SIZE;
        gArena.fillStyle(0x0c3447, 0.45);
        gArena.fillEllipse(cx, cy, 210, 188);
        gArena.lineStyle(2, 0x38bdf8, 0.48);
        gArena.strokeEllipse(cx, cy, 198, 176);
        gArena.lineStyle(1.5, 0xbae6fd, 0.4);
        gArena.strokeEllipse(cx, cy, 122, 108);

        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            gArena.lineStyle(1.4, 0x67e8f9, 0.35);
            gArena.lineBetween(
                cx + Math.cos(ang) * 26,
                cy + Math.sin(ang) * 23,
                cx + Math.cos(ang) * 98,
                cy + Math.sin(ang) * 87
            );
        }

        // 4 pilares cristalinos iluminando la Cueva de Hielo
        const pilares = [
            { c: 6, f: 5 },
            { c: 15, f: 5 },
            { c: 6, f: 10 },
            { c: 15, f: 10 }
        ];
        pilares.forEach((p, idx) => {
            const px = p.c * TILE_SIZE + 16;
            const py = p.f * TILE_SIZE + 16;

            gHielo.fillStyle(0x38bdf8, 0.95);
            gHielo.fillTriangle(px - 6, py + 5, px, py - 10, px + 6, py + 5);
            gHielo.fillStyle(0xe0f2fe, 1);
            gHielo.fillCircle(px, py, 3);

            const haloHielo = this.add.circle(px, py, 98, 0x38bdf8, 0.14)
                .setDepth(27)
                .setBlendMode(Phaser.BlendModes.ADD);
            this.tweens.add({
                targets: haloHielo,
                alpha: { from: 0.1, to: 0.2 },
                scale: { from: 0.95, to: 1.05 },
                duration: 1200 + idx * 140,
                yoyo: true,
                repeat: -1
            });
        });

        // Iluminación fría central y nieve en suspensión
        const luzCueva = this.add.circle(cx, cy, 145, 0xbae6fd, 0.09)
            .setDepth(27)
            .setBlendMode(Phaser.BlendModes.ADD);
        this.tweens.add({
            targets: luzCueva,
            alpha: { from: 0.06, to: 0.12 },
            duration: 2200,
            yoyo: true,
            repeat: -1
        });

        for (let i = 0; i < 14; i++) {
            const mx = Phaser.Math.Between(112, 592);
            const my = Phaser.Math.Between(80, 416);
            const mota = this.add.circle(mx, my, 1.9, i % 2 === 0 ? 0xe0f2fe : 0x38bdf8, 0.78).setDepth(25);
            this.tweens.add({
                targets: mota,
                x: mx + Phaser.Math.Between(-20, 20),
                y: my + Phaser.Math.Between(-16, 22),
                alpha: { from: 0.25, to: 0.88 },
                duration: Phaser.Math.Between(1800, 3000),
                yoyo: true,
                repeat: -1
            });
        }
    },

    pintarArenaJefeHelheim(gMapa, mapaActivo) {
        const gArena = this.add.graphics().setDepth(2);
        const gAlmas = this.add.graphics().setDepth(12);
        const esPilar = (c, f) => (c === 6 || c === 15) && (f === 5 || f === 10);

        // Estratos abisales del santuario de Hel
        const manchasAbismo = [
            { x: 230, y: 165, rx: 112, ry: 70, col: 0x051015 },
            { x: 472, y: 175, rx: 118, ry: 72, col: 0x0c222c },
            { x: 222, y: 345, rx: 114, ry: 68, col: 0x0c222c },
            { x: 482, y: 340, rx: 110, ry: 66, col: 0x051015 },
            { x: 352, y: 256, rx: 245, ry: 155, col: 0x0a1c25 }
        ];
        manchasAbismo.forEach((m) => {
            gArena.fillStyle(m.col, 0.62);
            gArena.fillEllipse(m.x, m.y, m.rx * 2, m.ry * 2);
        });

        // Venas espectrales del río de las almas fluyendo a los costados de la sala
        gArena.lineStyle(4, 0x0f766e, 0.45);
        gArena.lineBetween(118, 128, 128, 384);
        gArena.lineBetween(586, 128, 576, 384);
        gArena.lineStyle(1.8, 0x2dd4bf, 0.55);
        gArena.lineBetween(118, 128, 128, 384);
        gArena.lineBetween(586, 128, 576, 384);

        for (let f = 0; f < FILAS; f++) {
            for (let c = 0; c < COLS; c++) {
                const x = c * TILE_SIZE;
                const y = f * TILE_SIZE;
                const hash = (f * 37 + c * 19) % 13;

                if (mapaActivo[f][c] === 1) {
                    if (esPilar(c, f)) {
                        // Monolito fúnebre de obsidiana y fuego espectral de Hel
                        gArena.fillStyle(0x03080c, 0.65);
                        gArena.fillEllipse(x + 16, y + 27, 30, 12);
                        gArena.fillStyle(0x132c38, 1);
                        gArena.fillCircle(x + 16, y + 16, 14);
                        gArena.lineStyle(2, 0x2dd4bf, 0.85);
                        gArena.strokeCircle(x + 16, y + 16, 13);
                        gArena.fillStyle(0x041218, 1);
                        gArena.fillCircle(x + 16, y + 16, 9);
                        gArena.lineStyle(1.5, 0x67e8f9, 0.9);
                        gArena.strokeCircle(x + 16, y + 16, 9);
                    } else {
                        const tocaSuelo =
                            (mapaActivo[f - 1] && mapaActivo[f - 1][c] === 0) ||
                            (mapaActivo[f + 1] && mapaActivo[f + 1][c] === 0) ||
                            mapaActivo[f][c - 1] === 0 ||
                            mapaActivo[f][c + 1] === 0;

                        if (!tocaSuelo) {
                            gMapa.fillStyle(0x050f14, 0.72);
                            gMapa.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                            if (hash === 3 || hash === 9) {
                                gMapa.lineStyle(1, 0x155e75, 0.5);
                                gMapa.lineBetween(x + 5, y + 10, x + 26, y + 22);
                            }
                        } else {
                            gArena.fillStyle(0x142e3b, 0.85);
                            gArena.fillCircle(x + 10, y + 16, 9);
                            gArena.fillCircle(x + 22, y + 16, 9);

                            if (mapaActivo[f + 1] && mapaActivo[f + 1][c] === 0 && hash % 3 === 0) {
                                gArena.fillStyle(0x22d3ee, 0.75);
                                gArena.fillTriangle(x + 6, y + 26, x + 11, y + 37, x + 16, y + 26);
                                gArena.fillStyle(0xcffafe, 0.8);
                                gArena.fillTriangle(x + 17, y + 27, x + 21, y + 35, x + 25, y + 27);
                            }

                            if (hash === 1 || hash === 7 || hash === 11) {
                                // Lápidas y rejas rotas de hierro en el perímetro
                                gArena.fillStyle(0x1e293b, 0.95);
                                gArena.fillRoundedRect(x + 9, y + 7, 14, 18, 4);
                                gArena.lineStyle(1.4, 0x2dd4bf, 0.5);
                                gArena.lineBetween(x + 16, y + 10, x + 16, y + 22);
                            }
                        }
                    }
                } else {
                    gArena.fillStyle(hash % 2 === 0 ? 0x0d222c : 0x06131a, 0.58);
                    gArena.fillEllipse(x + 16 + (hash % 5) - 2, y + 16 + (hash % 3) - 1, 28, 19);

                    if (hash === 2 || hash === 8 || hash === 12) {
                        gArena.lineStyle(1.4, 0x14b8a6, 0.42);
                        gArena.lineBetween(x + 4, y + 12, x + 15, y + 18);
                        gArena.lineBetween(x + 15, y + 18, x + 27, y + 14);
                    } else if (hash === 5 || hash === 10) {
                        gArena.fillStyle(0x1e3a46, 0.78);
                        gArena.fillCircle(x + 10, y + 9, 2.3);
                        gArena.fillCircle(x + 15, y + 13, 1.5);
                    }
                }
            }
        }

        // Gran sello ritual del Inframundo en el centro de la cámara
        const cx = 11 * TILE_SIZE;
        const cy = 8 * TILE_SIZE;

        gArena.fillStyle(0x0c242e, 0.52);
        gArena.fillEllipse(cx, cy, 256, 232);

        for (let i = 0; i < 12; i++) {
            const ang = (i * Math.PI * 2) / 12;
            const rx = cx + Math.cos(ang) * 118;
            const ry = cy + Math.sin(ang) * 106;
            gArena.fillStyle(0x132c38, 0.95);
            gArena.fillCircle(rx, ry, 7);
            gArena.fillStyle(i % 2 === 0 ? 0x2dd4bf : 0x38bdf8, 0.85);
            gArena.fillCircle(rx, ry, 2.6);
        }

        gArena.lineStyle(2.5, 0x14b8a6, 0.58);
        gArena.strokeEllipse(cx, cy, 218, 196);
        gArena.lineStyle(1.6, 0x67e8f9, 0.45);
        gArena.strokeEllipse(cx, cy, 144, 130);

        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const mx = cx + Math.cos(ang + 0.1) * 66;
            const my = cy + Math.sin(ang + 0.1) * 58;
            gArena.lineStyle(1.8, 0x2dd4bf, 0.52);
            gArena.lineBetween(cx + Math.cos(ang) * 30, cy + Math.sin(ang) * 26, mx, my);
            gArena.lineBetween(mx, my, cx + Math.cos(ang) * 108, cy + Math.sin(ang) * 97);
        }

        gArena.fillStyle(0x05131a, 0.94);
        gArena.fillCircle(cx, cy, 31);
        gArena.lineStyle(2.4, 0x2dd4bf, 0.85);
        gArena.strokeCircle(cx, cy, 31);
        gArena.lineStyle(1.6, 0xa7f3d0, 0.75);
        gArena.strokeCircle(cx, cy, 17);

        // Calzada fúnebre desde la salida sur y altar roto bajo la Parca de Hel
        for (let i = 0; i < 4; i++) {
            gArena.fillStyle(0x142c38, 0.65);
            gArena.fillEllipse(11 * TILE_SIZE + 14 + (i % 2) * 4, 11 * TILE_SIZE + 14 + i * 16, 34 - i * 2, 13);
        }

        const bxJefe = 11 * TILE_SIZE + 16;
        const byJefe = 3 * TILE_SIZE + 16;
        gArena.fillStyle(0x040d12, 0.7);
        gArena.fillEllipse(bxJefe, byJefe + 6, 70, 38);
        gArena.lineStyle(2, 0x2dd4bf, 0.75);
        gArena.lineBetween(bxJefe - 28, byJefe + 12, bxJefe + 22, byJefe - 4);
        gArena.lineBetween(bxJefe - 10, byJefe - 16, bxJefe + 24, byJefe + 18);
        gArena.lineBetween(bxJefe + 4, byJefe + 2, bxJefe - 18, byJefe + 22);

        // 4 pilares con llamas espectrales frías de turquesa y jade
        const pilares = [
            { c: 6, f: 5 },
            { c: 15, f: 5 },
            { c: 6, f: 10 },
            { c: 15, f: 10 }
        ];
        pilares.forEach((p, idx) => {
            const px = p.c * TILE_SIZE + 16;
            const py = p.f * TILE_SIZE + 16;

            gAlmas.fillStyle(0x0d9488, 0.95);
            gAlmas.fillCircle(px, py, 7);
            gAlmas.fillStyle(0x2dd4bf, 1);
            gAlmas.fillTriangle(px - 6, py + 2, px, py - 12, px + 6, py + 2);
            gAlmas.fillStyle(0xd1fae5, 1);
            gAlmas.fillCircle(px, py - 1, 3);

            const haloExt = this.add.circle(px, py, 118, 0x14b8a6, 0.14)
                .setDepth(27)
                .setBlendMode(Phaser.BlendModes.ADD);
            const haloInt = this.add.circle(px, py, 58, 0x67e8f9, 0.18)
                .setDepth(27)
                .setBlendMode(Phaser.BlendModes.ADD);

            this.tweens.add({
                targets: [haloExt, haloInt],
                alpha: { from: 0.1, to: 0.22 },
                scale: { from: 0.94, to: 1.07 },
                duration: 780 + idx * 140,
                yoyo: true,
                repeat: -1
            });
        });

        // 6 antorchas de almas en el perímetro de la cámara
        const antorchasAlmas = [
            { c: 3, f: 2 },
            { c: 18, f: 2 },
            { c: 8, f: 1 },
            { c: 13, f: 1 },
            { c: 3, f: 13 },
            { c: 18, f: 13 }
        ];
        antorchasAlmas.forEach((cr, idx) => {
            const kx = cr.c * TILE_SIZE + 16;
            const ky = cr.f * TILE_SIZE + 16;

            gAlmas.fillStyle(0x0891b2, 0.95);
            gAlmas.fillTriangle(kx - 7, ky + 6, kx - 2, ky - 8, kx + 3, ky + 6);
            gAlmas.fillStyle(0x5eead4, 0.95);
            gAlmas.fillTriangle(kx, ky + 7, kx + 5, ky - 5, kx + 9, ky + 7);
            gAlmas.fillStyle(0xecfeff, 0.95);
            gAlmas.fillCircle(kx + 1, ky + 1, 2.2);

            const glowAlma = this.add.circle(kx, ky, 74, 0x2dd4bf, 0.12)
                .setDepth(27)
                .setBlendMode(Phaser.BlendModes.ADD);
            this.tweens.add({
                targets: glowAlma,
                alpha: { from: 0.08, to: 0.17 },
                duration: 1350 + idx * 160,
                yoyo: true,
                repeat: -1
            });
        });

        // Resplandor cenital pálido sobre el santuario y neblina/almas flotantes
        const luzCenit1 = this.add.circle(cx, cy - 6, 165, 0x5eead4, 0.08)
            .setDepth(27)
            .setBlendMode(Phaser.BlendModes.ADD);
        const luzCenit2 = this.add.circle(cx, cy - 10, 96, 0xe0f2fe, 0.08)
            .setDepth(27)
            .setBlendMode(Phaser.BlendModes.ADD);
        this.tweens.add({
            targets: [luzCenit1, luzCenit2],
            alpha: { from: 0.05, to: 0.12 },
            duration: 2300,
            yoyo: true,
            repeat: -1
        });

        for (let i = 0; i < 6; i++) {
            const nx = Phaser.Math.Between(140, 560);
            const ny = Phaser.Math.Between(95, 400);
            const bruma = this.add.ellipse(nx, ny, 140, 48, 0x94a3b8, 0.05).setDepth(28);
            this.tweens.add({
                targets: bruma,
                x: nx + (i % 2 === 0 ? 32 : -32),
                alpha: { from: 0.03, to: 0.08 },
                duration: 3600 + i * 300,
                yoyo: true,
                repeat: -1
            });
        }

        for (let i = 0; i < 18; i++) {
            const mx = Phaser.Math.Between(112, 592);
            const my = Phaser.Math.Between(80, 416);
            const alma = this.add.circle(mx, my, 2.2, i % 2 === 0 ? 0x5eead4 : 0xbae6fd, 0.82).setDepth(25);
            this.tweens.add({
                targets: alma,
                x: mx + Phaser.Math.Between(-24, 24),
                y: my - Phaser.Math.Between(14, 34),
                alpha: { from: 0.2, to: 0.9 },
                duration: Phaser.Math.Between(1700, 3000),
                yoyo: true,
                repeat: -1
            });
        }
    },

    pintarArenaSubJefeAlfheim(gMapa, mapaActivo) {
        const gAura = this.add.graphics().setDepth(2);
        const gSello = this.add.graphics().setDepth(3);
        const gCristales = this.add.graphics().setDepth(14);
        this.lucesFase1Alf = [];

        const cx = 11 * TILE_SIZE;
        const cy = 8 * TILE_SIZE;
        // Fondos duales sobre zona caminable (c=3..18, f=2..13)
        gAura.fillStyle(0x2dd4bf, 0.12);
        gAura.fillRect(TILE_SIZE * 3, TILE_SIZE * 2, TILE_SIZE * 8, TILE_SIZE * 12);
        gAura.fillStyle(0x9333ea, 0.13);
        gAura.fillRect(cx, TILE_SIZE * 2, TILE_SIZE * 8, TILE_SIZE * 12);

        // Haces de luz sagrada (izquierda) y penumbra violeta (derecha) que se extinguirán en Fase 2
        const rayoIzq = this.add.triangle(210, 210, 0, -140, -90, 150, 90, 150, 0x99f6e4, 0.06).setDepth(3).setBlendMode(Phaser.BlendModes.ADD);
        const rayoDer = this.add.triangle(494, 210, 0, -140, -90, 150, 90, 150, 0xa855f7, 0.06).setDepth(3).setBlendMode(Phaser.BlendModes.ADD);
        this.lucesFase1Alf.push(rayoIzq, rayoDer);

        // Detalles en muros perimetrales, raíces y mosaico de suelo
        for (let f = 0; f < mapaActivo.length; f++) {
            for (let c = 0; c < mapaActivo[0].length; c++) {
                const px = c * TILE_SIZE;
                const py = f * TILE_SIZE;
                const seed = (f * 31 + c * 17) % 13;

                if (mapaActivo[f][c] === 1) {
                    if (c < 11) {
                        gMapa.lineStyle(1.1, 0x5eead4, 0.30);
                        gMapa.strokeRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);
                        if ((f + c) % 3 === 0) {
                            gMapa.fillStyle(0x34d399, 0.32);
                            gMapa.fillCircle(px + 10, py + 26, 4);
                            gMapa.fillStyle(0xfef08a, 0.50);
                            gMapa.fillRect(px + 13, py + 13, 5, 5);
                        }
                    } else {
                        gMapa.lineStyle(1.1, 0xc084fc, 0.32);
                        gMapa.strokeRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);
                        if ((f + c) % 3 === 0) {
                            gMapa.fillStyle(0x7e22ce, 0.40);
                            gMapa.fillTriangle(px + 8, py + 30, px + 16, py + 18, px + 24, py + 30);
                            gMapa.fillStyle(0xe879f9, 0.50);
                            gMapa.fillRect(px + 13, py + 13, 5, 5);
                        }
                    }
                    continue;
                }

                if (c < 11) {
                    if (seed < 3) {
                        gMapa.lineStyle(1.2, 0x99f6e4, 0.52);
                        gMapa.lineBetween(px + 5, py + 24, px + 14, py + 10);
                        gMapa.lineBetween(px + 14, py + 10, px + 24, py + 22);
                        gMapa.fillStyle(0xfef08a, 0.78);
                        gMapa.fillCircle(px + 14, py + 10, 2.3);
                    } else if (seed === 7) {
                        gMapa.fillStyle(0x2dd4bf, 0.25);
                        gMapa.fillCircle(px + 16, py + 16, 8);
                    } else if (seed === 10) {
                        gMapa.lineStyle(1, 0x34d399, 0.42);
                        gMapa.lineBetween(px + 4, py + 18, px + 18, py + 14);
                        gMapa.fillStyle(0xfde68a, 0.7);
                        gMapa.fillCircle(px + 18, py + 14, 1.8);
                    }
                } else {
                    if (seed < 3) {
                        gMapa.lineStyle(1.4, 0xa855f7, 0.58);
                        gMapa.lineBetween(px + 6, py + 8, px + 18, py + 19);
                        gMapa.lineBetween(px + 18, py + 19, px + 25, py + 26);
                        gMapa.fillStyle(0xd8b4fe, 0.68);
                        gMapa.fillCircle(px + 18, py + 19, 1.9);
                    } else if (seed === 7) {
                        gMapa.fillStyle(0x581c87, 0.38);
                        gMapa.fillCircle(px + 16, py + 16, 8);
                    } else if (seed === 10) {
                        gMapa.lineStyle(1, 0xf43f5e, 0.38);
                        gMapa.lineBetween(px + 7, py + 22, px + 20, py + 11);
                    }
                }
            }
        }

        // Cristales feéricos gigantes (borde Luz) y estalagmitas abisales (borde Oscuridad)
        const cristalesLuz = [
            { x: 112, y: 78, h: 24 },
            { x: 116, y: 422, h: 22 },
            { x: 162, y: 432, h: 18 }
        ];
        cristalesLuz.forEach((cr) => {
            gCristales.fillStyle(0x0d9488, 0.9);
            gCristales.fillTriangle(cr.x - 10, cr.y + 8, cr.x, cr.y - cr.h, cr.x + 10, cr.y + 8);
            gCristales.fillStyle(0x5eead4, 0.95);
            gCristales.fillTriangle(cr.x - 6, cr.y + 8, cr.x + 2, cr.y - cr.h + 4, cr.x + 12, cr.y + 8);
            gCristales.fillStyle(0xfef08a, 0.95);
            gCristales.fillCircle(cr.x + 1, cr.y - cr.h + 8, 2.5);
        });

        const estalagmitasOsc = [
            { x: 590, y: 78, h: 25 },
            { x: 586, y: 422, h: 23 },
            { x: 540, y: 432, h: 19 }
        ];
        estalagmitasOsc.forEach((es) => {
            gCristales.fillStyle(0x1e1b4b, 0.98);
            gCristales.fillTriangle(es.x - 11, es.y + 8, es.x, es.y - es.h, es.x + 11, es.y + 8);
            gCristales.fillStyle(0x7e22ce, 0.88);
            gCristales.fillTriangle(es.x - 6, es.y + 8, es.x - 1, es.y - es.h + 5, es.x + 5, es.y + 8);
            gCristales.fillStyle(0xf43f5e, 0.9);
            gCristales.fillCircle(es.x, es.y - es.h + 10, 2.3);
        });

        // Altar ceremonial escalonado del Santuario del Eclipse al centro
        gSello.fillStyle(0x132b42, 0.72);
        gSello.fillRect(cx - 72, cy - 72, 72, 144);
        gSello.fillStyle(0x221238, 0.76);
        gSello.fillRect(cx, cy - 72, 72, 144);
        gSello.lineStyle(2, 0x5eead4, 0.55);
        gSello.strokeRect(cx - 72, cy - 72, 72, 144);
        gSello.lineStyle(2, 0xc084fc, 0.58);
        gSello.strokeRect(cx, cy - 72, 72, 144);

        // Escalinatas en los 4 ejes cardinales del altar
        for (let step = 0; step < 3; step++) {
            const off = 72 + step * 8;
            gSello.fillStyle(step % 2 === 0 ? 0x1e3a5f : 0x2dd4bf, 0.34);
            gSello.fillRect(cx - off - 8, cy - 22, 8, 44);
            gSello.fillStyle(step % 2 === 0 ? 0x3b1759 : 0xa855f7, 0.36);
            gSello.fillRect(cx + off, cy - 22, 8, 44);
            gSello.fillStyle(0x1e293b, 0.55);
            gSello.fillRect(cx - 24, cy - off - 8, 48, 8);
            gSello.fillRect(cx - 24, cy + off, 48, 8);
        }

        // Frontera luminosa norte-sur entre Luz y Sombra
        for (let y = TILE_SIZE * 2 + 12; y < TILE_SIZE * 14 - 8; y += 18) {
            gAura.fillStyle(0xfde68a, 0.30);
            gAura.fillCircle(cx - 2, y, 2.5);
            gAura.fillStyle(0xc084fc, 0.32);
            gAura.fillCircle(cx + 2, y + 6, 2.5);
        }

        // Sello central dual Sol / Luna
        gSello.lineStyle(3.4, 0xfde68a, 0.85);
        gSello.beginPath();
        gSello.arc(cx, cy, 50, Math.PI * 0.5, Math.PI * 1.5, false);
        gSello.strokePath();
        gSello.lineStyle(3.4, 0xc084fc, 0.88);
        gSello.beginPath();
        gSello.arc(cx, cy, 50, -Math.PI * 0.5, Math.PI * 0.5, false);
        gSello.strokePath();
        gSello.lineStyle(1.6, 0xe2e8f0, 0.52);
        gSello.strokeCircle(cx, cy, 34);
        gSello.fillStyle(0x0f172a, 0.72);
        gSello.fillCircle(cx, cy, 19);
        gSello.lineStyle(2.4, 0xf59e0b, 0.90);
        gSello.strokeCircle(cx, cy, 19);

        // 2 Obeliscos centinela al norte (Luz y Oscuridad)
        const obeliscos = [
            { x: 4 * TILE_SIZE + 16, y: 2 * TILE_SIZE + 22, base: 0x0f766e, gema: 0xfef08a, aura: 0x5eead4 },
            { x: 17 * TILE_SIZE + 16, y: 2 * TILE_SIZE + 22, base: 0x4c1d95, gema: 0xf43f5e, aura: 0xc084fc }
        ];
        obeliscos.forEach((ob, idx) => {
            gCristales.fillStyle(ob.base, 0.95);
            gCristales.fillRoundedRect(ob.x - 8, ob.y - 6, 16, 18, 3);
            gCristales.fillStyle(ob.aura, 0.95);
            gCristales.fillTriangle(ob.x - 6, ob.y - 6, ob.x, ob.y - 20, ob.x + 6, ob.y - 6);
            gCristales.fillStyle(ob.gema, 1);
            gCristales.fillCircle(ob.x, ob.y - 10, 3);
            const auraOb = this.add.circle(ob.x, ob.y - 10, 42, ob.aura, 0.16).setDepth(27).setBlendMode(Phaser.BlendModes.ADD);
            this.lucesFase1Alf.push(auraOb);
            this.tweens.add({ targets: auraOb, alpha: { from: 0.10, to: 0.24 }, duration: 1100 + idx * 250, yoyo: true, repeat: -1 });
        });

        // 4 pebeteros cristalinos en los pilares de la arena (2 de Luz, 2 de Oscuridad)
        const pebeteros = [
            { col: 6, fila: 5, color: 0x5eead4, halo: 0xfef08a },
            { col: 6, fila: 10, color: 0x5eead4, halo: 0xfef08a },
            { col: 15, fila: 5, color: 0xc084fc, halo: 0xf43f5e },
            { col: 15, fila: 10, color: 0xc084fc, halo: 0xf43f5e }
        ];
        pebeteros.forEach((p, idx) => {
            const px = p.col * TILE_SIZE + TILE_SIZE / 2;
            const py = p.fila * TILE_SIZE + TILE_SIZE / 2;
            gSello.lineStyle(2, p.color, 0.45);
            gSello.strokeCircle(px, py, 22);
            gCristales.fillStyle(p.color, 0.94);
            gCristales.fillCircle(px, py, 7.5);
            gCristales.fillStyle(p.halo, 0.96);
            gCristales.fillTriangle(px - 6.5, py + 2, px, py - 13, px + 6.5, py + 2);
            gCristales.fillStyle(0xffffff, 0.95);
            gCristales.fillCircle(px, py - 1, 2.8);

            const haloExt = this.add.circle(px, py, 96, p.color, 0.15)
                .setDepth(27)
                .setBlendMode(Phaser.BlendModes.ADD);
            const haloInt = this.add.circle(px, py, 46, p.halo, 0.22)
                .setDepth(27)
                .setBlendMode(Phaser.BlendModes.ADD);
            if (p.col < 11) {
                this.lucesFase1Alf.push(haloExt, haloInt);
            }
            this.tweens.add({
                targets: [haloExt, haloInt],
                alpha: { from: 0.10, to: 0.25 },
                scale: { from: 0.94, to: 1.09 },
                duration: 780 + idx * 160,
                yoyo: true,
                repeat: -1
            });
        });

        // Luciérnagas feéricas y esporas oscuras flotando por la arena
        for (let i = 0; i < 20; i++) {
            const esLadoLuz = i < 10;
            const wx = esLadoLuz
                ? 106 + ((i * 53) % 210)
                : 374 + ((i * 59) % 210);
            const wy = 80 + ((i * 71) % 344);
            const colWisp = esLadoLuz
                ? (i % 2 === 0 ? 0x99f6e4 : 0xfef08a)
                : (i % 2 === 0 ? 0xd8b4fe : 0xe879f9);
            const wisp = this.add.circle(wx, wy, 2.6 + (i % 2), colWisp, 0.78).setDepth(25);
            wisp.setBlendMode(Phaser.BlendModes.ADD);
            if (esLadoLuz) this.lucesFase1Alf.push(wisp);
            this.tweens.add({
                targets: wisp,
                x: wx + (i % 2 === 0 ? 18 : -18),
                y: wy - 16,
                alpha: 0.22,
                duration: 1700 + (i % 4) * 400,
                yoyo: true,
                repeat: -1
            });
        }
    },

    pintarAlfheimPramo(gMapa, mapaActivo) {
        const gHada = this.add.graphics().setDepth(2);
        const gPolvo = this.add.graphics().setDepth(4);

        // Claros encantados de luz dorada, jade y penumbra violeta
        const parchesHada = [
            { x: 165, y: 120, rx: 118, ry: 74, col: 0x1e1842 },
            { x: 525, y: 140, rx: 126, ry: 78, col: 0x132b38 },
            { x: 352, y: 265, rx: 170, ry: 98, col: 0x241945 },
            { x: 190, y: 392, rx: 122, ry: 72, col: 0x142c39 },
            { x: 530, y: 382, rx: 118, ry: 70, col: 0x22183f }
        ];
        parchesHada.forEach((p) => {
            gHada.fillStyle(p.col, 0.56);
            gHada.fillEllipse(p.x, p.y, p.rx * 2, p.ry * 2);
        });

        for (let f = 0; f < FILAS; f++) {
            for (let c = 0; c < COLS; c++) {
                const x = c * TILE_SIZE;
                const y = f * TILE_SIZE;
                const hash = (f * 37 + c * 19) % 17;

                if (mapaActivo[f][c] === 1) {
                    const tocaSuelo =
                        (mapaActivo[f - 1] && mapaActivo[f - 1][c] === 0) ||
                        (mapaActivo[f + 1] && mapaActivo[f + 1][c] === 0) ||
                        mapaActivo[f][c - 1] === 0 ||
                        mapaActivo[f][c + 1] === 0;

                    if (!tocaSuelo) {
                        gMapa.fillStyle(0x0c0a1d, 0.72);
                        gMapa.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                    } else {
                        // Raíces oscuras y cristales luminosos unidos en los muros del templo élfico
                        gHada.fillStyle(0x4c1d95, 0.85);
                        gHada.fillCircle(x + 10, y + 16, 9);
                        gHada.fillCircle(x + 22, y + 16, 9);

                        if (mapaActivo[f + 1] && mapaActivo[f + 1][c] === 0 && hash % 3 === 0) {
                            gHada.fillStyle(hash % 2 === 0 ? 0x67e8f9 : 0xf0abfc, 0.78);
                            gHada.fillTriangle(x + 7, y + 26, x + 11, y + 35, x + 15, y + 26);
                            gHada.fillStyle(0xfef08a, 0.75);
                            gHada.fillTriangle(x + 18, y + 27, x + 21, y + 34, x + 24, y + 27);
                        }

                        if (hash === 2 || hash === 9 || hash === 14) {
                            // Enredaderas entrelazadas de luz (cian/dorado) y sombra (violeta)
                            gHada.lineStyle(2, 0x5eead4, 0.78);
                            gHada.lineBetween(x + 5, y + 24, x + 16, y + 12);
                            gHada.lineBetween(x + 16, y + 12, x + 26, y + 18);
                            gPolvo.fillStyle(0xfef08a, 0.85);
                            gPolvo.fillCircle(x + 16, y + 12, 2.6);
                        } else if (hash === 5 || hash === 12) {
                            gPolvo.fillStyle(0xe879f9, 0.78);
                            gPolvo.fillCircle(x + 16, y + 16, 3.6);
                            gPolvo.fillStyle(0xfef08a, 0.9);
                            gPolvo.fillCircle(x + 16, y + 16, 1.6);
                        }
                    }
                } else {
                    // Suelo orgánico musgoso de claros feéricos y flores bioluminiscentes
                    gHada.fillStyle(hash % 2 === 0 ? 0x1b2546 : 0x132738, 0.62);
                    gHada.fillEllipse(x + 16 + (hash % 5) - 2, y + 16 + (hash % 3) - 1, 28, 19);

                    if (
                        (mapaActivo[f - 1] && mapaActivo[f - 1][c] === 1) ||
                        (mapaActivo[f + 1] && mapaActivo[f + 1][c] === 1) ||
                        mapaActivo[f][c - 1] === 1 ||
                        mapaActivo[f][c + 1] === 1
                    ) {
                        gHada.fillStyle(0x0c1024, 0.45);
                        gHada.fillEllipse(x + 16, y + 16, 30, 24);
                    }

                    if (hash === 1 || hash === 6 || hash === 11) {
                        // Pequeñas flores y setas mágicas con polen brillante
                        const colFlor = hash === 1 ? 0xf0abfc : (hash === 6 ? 0x67e8f9 : 0x6ee7b7);
                        gPolvo.fillStyle(colFlor, 0.85);
                        gPolvo.fillCircle(x + 10, y + 12, 2.3);
                        gPolvo.fillCircle(x + 21, y + 20, 2.1);
                        gPolvo.fillStyle(0xfef08a, 0.95);
                        gPolvo.fillCircle(x + 15, y + 16, 1.8);
                        if (hash === 6) {
                            this.add.circle(x + 16, y + 16, 28, 0x67e8f9, 0.09)
                                .setDepth(26)
                                .setBlendMode(Phaser.BlendModes.ADD);
                        }
                    } else if (hash === 4 || hash === 10) {
                        gHada.lineStyle(1.2, 0xc084fc, 0.48);
                        gHada.lineBetween(x + 6, y + 20, x + 16, y + 14);
                        gHada.lineBetween(x + 16, y + 14, x + 25, y + 18);
                    } else if (hash === 8 || hash === 15) {
                        gPolvo.fillStyle(0xfef08a, 0.6);
                        gPolvo.fillCircle(x + 16, y + 16, 2.5);
                    }
                }
            }
        }

        // Haces de luz feérica suave y bruma pastel violeta/cian
        for (let i = 0; i < 8; i++) {
            const nx = Phaser.Math.Between(75, COLS * TILE_SIZE - 75);
            const ny = Phaser.Math.Between(65, FILAS * TILE_SIZE - 65);
            const brumaHada = this.add.ellipse(
                nx,
                ny,
                Phaser.Math.Between(125, 200),
                Phaser.Math.Between(44, 72),
                i % 2 === 0 ? 0xc084fc : 0x67e8f9,
                0.05
            ).setDepth(36);
            this.tweens.add({
                targets: brumaHada,
                x: nx + (i % 2 === 0 ? 40 : -40),
                alpha: { from: 0.03, to: 0.09 },
                duration: Phaser.Math.Between(3600, 5800),
                yoyo: true,
                repeat: -1
            });
        }

        // Luciérnagas y polen mágico flotante estilo hada
        const coloresHadas = [0xfef08a, 0x67e8f9, 0xf0abfc, 0x6ee7b7];
        for (let i = 0; i < 28; i++) {
            const hx = Phaser.Math.Between(48, COLS * TILE_SIZE - 48);
            const hy = Phaser.Math.Between(48, FILAS * TILE_SIZE - 48);
            const colorHada = coloresHadas[i % coloresHadas.length];
            const luciernaga = this.add.circle(
                hx,
                hy,
                Phaser.Math.FloatBetween(1.5, 2.7),
                colorHada,
                0.88
            ).setDepth(25);
            this.tweens.add({
                targets: luciernaga,
                x: hx + Phaser.Math.Between(-22, 22),
                y: hy + Phaser.Math.Between(-24, 24),
                alpha: { from: 0.25, to: 0.95 },
                scale: { from: 0.75, to: 1.35 },
                duration: Phaser.Math.Between(1400, 2800),
                yoyo: true,
                repeat: -1
            });
        }
    },

    dibujarBrechaMuroNorte(cx, cy) {
        // Resplandor del abismo volcánico al otro lado del muro destruido
        const gBrecha = this.add.graphics().setDepth(13);
        gBrecha.fillStyle(0x7c1d0c, 1);
        gBrecha.fillEllipse(cx, cy, 84, 62);
        gBrecha.fillStyle(0x160402, 1);
        gBrecha.fillEllipse(cx, cy - 2, 62, 48);
        gBrecha.lineStyle(3.5, 0xf97316, 0.95);
        gBrecha.strokeEllipse(cx, cy, 76, 56);
        gBrecha.lineStyle(2, 0xfacc15, 0.9);
        gBrecha.lineBetween(cx - 38, cy - 12, cx - 24, cy + 16);
        gBrecha.lineBetween(cx + 38, cy - 10, cx + 22, cy + 18);
        gBrecha.lineBetween(cx - 18, cy + 28, cx + 16, cy + 32);

        const luzBrecha = this.add.circle(cx, cy + 16, 85, 0xf97316, 0.28)
            .setDepth(27)
            .setBlendMode(Phaser.BlendModes.ADD);
        this.tweens.add({ targets: luzBrecha, alpha: 0.45, scale: 1.15, duration: 400, yoyo: true, repeat: -1 });

        // Escombros de roca volcánica y llamas saliendo del impacto
        for (let i = 0; i < 14; i++) {
            const esRoca = i % 3 !== 0;
            const px = cx + Phaser.Math.Between(-24, 24);
            const py = cy + Phaser.Math.Between(-10, 22);
            const frag = esRoca
                ? this.add.rectangle(px, py, Phaser.Math.Between(6, 12), Phaser.Math.Between(5, 10), i % 2 === 0 ? 0x3b150d : 0x572013).setDepth(28)
                : this.add.circle(px, py, Phaser.Math.Between(3, 6), 0xf97316, 0.9).setDepth(28);
            this.tweens.add({
                targets: frag,
                x: px + Phaser.Math.Between(-85, 85),
                y: py + Phaser.Math.Between(36, 115),
                angle: Phaser.Math.Between(-260, 260),
                alpha: 0,
                duration: Phaser.Math.Between(420, 680),
                ease: 'Cubic.easeOut',
                onComplete: () => frag.destroy()
            });
        }
    }
};
