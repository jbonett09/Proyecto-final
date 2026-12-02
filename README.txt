================================================================================
GOD OF WAR 2D WEBGL - LABERINTO DE LOS REINOS
Arquitectura Orientada a Objetos Modular (JavaScript ES6+ y Phaser 3 WebGL)
================================================================================

1. DESCRIPCION GENERAL DEL PROYECTO
--------------------------------------------------------------------------------
God of War 2D WebGL: Laberinto de los Reinos es un videojuego de accion y
exploracion 2D renderizado obligatoriamente con Phaser.WEBGL y texturas
procedurales generadas por codigo en GPU, sin dependencias de empaquetadores ni
modulos ES (compatible con apertura directa local mediante file:// y GitHub Pages).

Kratos y su aliado Atreus recorren cuatro reinos nordicos con mecanicas,
ambientaciones, enemigos y combates contra sub-jefes y jefes de camara:
  - Midgard: Bosque diurno exterior y cueva helada oscura con memoria de luz.
  - Muspelheim: Paramo volcanico, acantilado lateral del Gigante de Fuego y
    combate en dos fases contra Gondul, Reina Valquiria (Caldera de Lava).
  - Alfheim: Bosque feerico con Elfos de Luz y Oscuridad, Santuario del Eclipse
    con sub-boss dual simultaneo (Aurea y Umbrael) y Fase 2 condicional
    (Eclipse Negro), ademas de la Camara de Svartaljofurr.
  - Helheim: Ciudadela brumosa, Cueva de Hielo del Brujo Glacial y la Parca.

Incluye sistema de combate con tres armas (Hacha Leviatan, Espadas del Caos y
Espada del Olimpo), escudo guardian con bloqueo, parry con aturdimiento y barra
de postura, Furia Espartana, forja de herreros, cofres, misiones con recompensa
y guardado en almacenamiento local.

2. ENLACES DEL PROYECTO
--------------------------------------------------------------------------------
- Repositorio en GitHub:
  https://github.com/jbonett09/Proyecto-final

- Proyecto desplegado (GitHub Pages):
  https://jbonett09.github.io/Proyecto-final/

3. INSTRUCCIONES DE EJECUCION (LOCAL Y WEB)
--------------------------------------------------------------------------------
A. Ejecucion web (GitHub Pages):
   1. Abrir https://jbonett09.github.io/Proyecto-final/ en un navegador moderno
      con aceleracion WebGL habilitada (Chrome, Edge, Firefox o Brave).
   2. Esperar a que el indicador superior muestre "WebGL Activo (GPU)".

B. Ejecucion local (sin CORS ni compilacion):
   1. Descargar o clonar el repositorio en una carpeta local.
   2. Abrir directamente el archivo index.html con doble clic en el navegador
      (todos los scripts se cargan mediante etiquetas <script src="..."> en
      orden estricto de dependencia, sin import/export ni type="module").
   3. Opcionalmente, servir la carpeta con un servidor estatico local (por
      ejemplo Live Server en VS Code o http-server) y abrir index.html.

C. Controles principales:
   - WASD / Flechas       : Mover a Kratos (W / Arriba salta en vista lateral)
   - ESPACIO / Clic Izq.  : Atacar con el arma equipada
   - Clic Der. / Shift    : Escudo guardian (bloqueo y parry en los primeros 0.26s)
   - Q                    : Cambiar arma (Hacha, Espadas del Caos, Espada del Olimpo)
   - R                    : Activar Furia Espartana
   - E                    : Interactuar (Herrero, Cofres, Puertas, Llaves, Portales)
   - G                    : Guardar partida
   - ESC                  : Cerrar menu de herrero

4. ESTRUCTURA DE CARPETAS Y MODULOS
--------------------------------------------------------------------------------
- index.html                      : Punto de entrada y carga ordenada de scripts
- css/styles.css                  : Estilos del HUD, menus y contenedor WebGL
- src/abstracts/                  : 2 clases abstractas base
- src/interfaces/                 : 2 contratos de interfaz con validacion en ejecucion
- src/models/                     : 10 clases del modelo de dominio
- src/controllers/                : 5 controladores de casos de uso
- src/patterns/                   : 3 patrones de diseno (Factory Method, Strategy, Observer)
- src/graphics/texturas.js        : Texturas WebGL procedurales y ambientacion de reinos
- src/data/reinos.js              : Mapas, enemigos, cofres y misiones de los 4 reinos
- src/scenes/JuegoScene.js        : Escena principal Phaser 3 integrada con controladores
- src/main.js                     : Arranque Phaser.WEBGL, audio Web Audio API y HUD
- diagramas/                      : Diagramas UML (.puml y .svg) de casos de uso y clases

5. PATRONES DE DISENO EMPLEADOS (src/patterns/)
--------------------------------------------------------------------------------
A. Factory Method (src/patterns/FabricaEntidades.js)
   - Clase: FabricaEntidades
   - Proposito: Centralizar la creacion de enemigos normales, sub-jefes, jefes
     de camara, cofres, puertas/portales, herreros, armas con su estrategia y
     zonas de juego segun la configuracion de cada reino.
   - Metodos principales: crearEnemigoNormal(), crearSubJefe(), crearJefe(),
     crearCofre(), crearPuertaPortal(), crearHerrero(), crearArma() y
     crearZonasReino().

B. Strategy (src/patterns/EstrategiaArma.js)
   - Clases que lo conforman:
     * EstrategiaArma (clase base abstracta de estrategia)
     * EstrategiaHacha (alcance 58px, enfriamiento 340ms, arco gelido cian)
     * EstrategiaEspadasCaos (alcance 78px, enfriamiento 260ms, anillo igneo)
     * EstrategiaEspadaOlimpo (alcance 95px, enfriamiento 340ms, onda divina)
   - Proposito: Encapsular el alcance, enfriamiento, calculo de dano y efecto
     visual WebGL de cada arma, permitiendo intercambiar el comportamiento de
     ataque de Arma en tiempo de ejecucion al presionar [Q].

C. Observer (src/patterns/GestorEventos.js)
   - Clases/estructuras que lo conforman:
     * GestorEventos (suscribir, desuscribir, publicar, limpiar)
     * EVENTOS_JUEGO (enemigoDerrotado, objetoRecogido, misionCompletada,
       armaEquipada, reinoDesbloqueado)
   - Proposito: Desacoplar los modelos y controladores de combate/exploracion
     respecto a ControladorMisiones y al HUD (UI), reaccionando automaticamente
     ante enemigos derrotados, cofres/objetos recogidos y misiones completadas.

6. CLASES ABSTRACTAS EMPLEADAS (src/abstracts/)
--------------------------------------------------------------------------------
Ambas clases simulan abstraccion estricta en JavaScript ES6+ lanzando Error si
se intenta instanciarlas directamente (new.target === ClaseAbstracta) y si las
subclases no sobrescriben sus metodos abstractos:

A. Entidad (src/abstracts/Entidad.js)
   - Atributos: idEntidad, nombre, vidaMax, vidaActual, velocidad.
   - Metodos abstractos: actualizar(dt), recibirDano(cantidad).
   - Metodo comun: estaVivo().
   - Subclases: Personaje, Aliado, Enemigo, Herrero.

B. ElementoEscenario (src/abstracts/ElementoEscenario.js)
   - Atributos: idElemento, col, fila, activo.
   - Metodo abstracto: interactuar(personaje).
   - Metodo comun: desactivar().
   - Subclases: Cofre, PuertaPortal.

7. INTERFACES EMPLEADAS (src/interfaces/)
--------------------------------------------------------------------------------
Ambas interfaces definen contratos explicitos y validan en tiempo de ejecucion
(mediante el metodo estatico verificar(instancia)) que cada clase implementadora
posea todos los metodos requeridos:

A. IAtacante (src/interfaces/IAtacante.js)
   - Metodos del contrato:
     * atacar(objetivo)
     * calcularDano()
   - Clases implementadoras: Personaje, Aliado, Enemigo.

B. IInteractuable (src/interfaces/IInteractuable.js)
   - Metodos del contrato:
     * puedeInteractuar(personaje)
     * ejecutarInteraccion(personaje)
   - Clases implementadoras: Herrero, Cofre, PuertaPortal.

8. DIAGRAMAS UML DIGITALIZADOS (diagramas/)
--------------------------------------------------------------------------------
- diagramas/casos_de_uso.svg y diagramas/casos_de_uso.puml:
  Actor Jugador, los 5 casos de uso y su relacion con ControladorExploracion,
  ControladorCombate, ControladorForja, ControladorMisiones y ControladorReinos.

- diagramas/diagrama_clases.svg y diagramas/diagrama_clases.puml:
  Las 2 clases abstractas, las 2 interfaces, las 10 clases del modelo, los 3
  patrones de diseno y los 5 controladores con sus atributos, metodos y
  relaciones UML de herencia, implementacion, asociacion y dependencia.
================================================================================
