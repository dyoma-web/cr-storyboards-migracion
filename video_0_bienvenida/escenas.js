/* Video formal de bienvenida (parte del animático aprobado): las viñetas del storyboard con cámara suave, entradas sencillas y voces.
   Textos del Guion_Video_0_Bienvenida_v3. Los tiempos siguen a la locución real, con medio segundo entre frases
   (en la revisión se pidió un ritmo más ágil y pausas más cortas), así que el video dura 1:02 en lugar de 1:30. */
(function () {
  /* Inicio de cada escena y de cada pista de voz, en segundos. */
  const E = { e1: 0, e2: 6.4, e3: 11.3, e4: 20.6, e5: 37.0, e6: 53.6, e7: 58.5, e8: 62.6 }, FIN = 67;
  const VOZ = { g1: 0.6, g2: 2.4, m1: 7.4, g3: 12.0, g4: 15.1, g5: 21.3, g6: 31.1, g7: 37.7, g8: 45.5, g9: 54.3 };
  const D = window.AUDIO || {};
  /* Cambios grandes de imagen o personajes: el inicio de cada escena, la entrada de las siluetas y la de los bloques. */
  const planos = [E.e2, E.e3, VOZ.g3 - 0.3, E.e4, E.e5, VOZ.g8 + 0.2, E.e6, E.e7];
  const audios = Object.keys(VOZ).filter((id) => D[id]).map((id) => ({ t: VOZ[id], dur: D[id], src: '../animatico_0_bienvenida/audio/' + id + '.mp3' }));
  const fin = (id) => VOZ[id] + (D[id] || 4) + 0.25;
  const parte = (id, fr) => VOZ[id] + (D[id] || 4) * fr;            // reparte una pista larga entre varios subtítulos

  const escenas = [
    { t: E.e1, nombre: 'Lunes de febrero' }, { t: E.e2, nombre: 'La pregunta' }, { t: E.e3, nombre: 'Quien está al otro lado' },
    { t: E.e4, nombre: 'Tres instituciones' }, { t: E.e5, nombre: 'Quiénes acompañan' }, { t: E.e6, nombre: 'La respuesta empieza' }, { t: E.e7, nombre: 'Cierre' }, { t: E.e8, nombre: 'Créditos' },
  ];
  const subtitulos = [
    { a: VOZ.g1, b: fin('g1'), quien: 'Gaby', texto: 'Es un lunes de febrero.' },
    { a: VOZ.g2, b: fin('g2'), quien: 'Gaby', texto: 'Una madre espera su turno en la ventanilla de la escuela.' },
    { a: VOZ.m1, b: fin('m1') + 0.5, quien: 'Madre', texto: '«¿Qué tengo que hacer para que mi hijo tenga documentos?»' },
    { a: VOZ.g3, b: fin('g3'), quien: 'Gaby', texto: 'Quien está al otro lado puede ser usted.' },
    { a: VOZ.g4, b: fin('g4'), quien: 'Gaby', texto: 'Queremos que, ese lunes, la respuesta sea clara, correcta y amable.' },
    { a: VOZ.g5, b: parte('g5', 0.52), quien: 'Gaby', texto: 'Lo que va a recorrer son las pautas que el MEP, la DGME y el PANI acordaron' },
    { a: parte('g5', 0.52), b: fin('g5'), quien: 'Gaby', texto: 'para promover la regularización migratoria de las personas estudiantes.' },
    { a: VOZ.g6, b: fin('g6'), quien: 'Gaby', texto: 'El MEP promueve, la DGME ejecuta y el PANI protege.' },
    { a: VOZ.g7, b: parte('g7', 0.4), quien: 'Gaby', texto: 'Andrés hace las preguntas que usted se haría;' },
    { a: parte('g7', 0.4), b: parte('g7', 0.79), quien: 'Gaby', texto: 'Charly explica los trámites y los documentos;' },
    { a: parte('g7', 0.79), b: fin('g7'), quien: 'Gaby', texto: 'yo reflexiono con usted.' },
    { a: VOZ.g8, b: fin('g8'), quien: 'Gaby', texto: 'Son cuatro bloques de una hora: por qué importa, la identificación, la información y el trámite, y el seguimiento.' },
    { a: VOZ.g9, b: fin('g9'), quien: 'Gaby', texto: 'Al terminar, usted sabrá qué decirle a esa madre.' },
  ];

  function construir(tl) {
    gsap.set(['#e2', '#e4', '#e5', '#e6', '#e7', '#e8'], { autoAlpha: 0 });
    gsap.set(['#velo', '#pausa', '.fila-siluetas', '#txt-personal'], { autoAlpha: 0 });
    gsap.set(['#globo-madre', '#globo-func'], { autoAlpha: 0, scale: 0.7 });
    const pasa = (de, a, t, dur = 0.8) => { tl.to(a, { autoAlpha: 1, duration: dur, ease: 'power1.inOut' }, t); tl.set(de, { autoAlpha: 0 }, t + dur); };

    /* 1 · Lunes de febrero: la cámara se acerca despacio hacia la madre que espera */
    tl.fromTo('#e1 .plano', { scale: 1.02, xPercent: 1 }, { scale: 1.14, xPercent: 5, yPercent: -2, duration: E.e2 + 1, ease: 'sine.inOut' }, 0);

    /* 1b · Vida en la escena: el reloj anda, las nubes pasan tras la ventana y las hojas se mecen */
    const R = document.querySelector('#reloj').dataset, eje = R.cx + ' ' + R.cy, d1 = E.e2 + 1;
    gsap.set('#r-hora', { rotation: -56, svgOrigin: eje });
    tl.fromTo('#r-min', { rotation: 50, svgOrigin: eje }, { rotation: 50 + d1 * 0.1, duration: d1, ease: 'none' }, 0);
    tl.fromTo('#r-seg', { rotation: 150, svgOrigin: eje }, { rotation: 150 + d1 * 6, duration: d1, ease: 'none' }, 0);
    tl.fromTo('#nubes', { x: 0 }, { x: 11 * d1, duration: d1, ease: 'none' }, 0);
    tl.fromTo('#planta', { rotation: -1.1, skewX: -0.6 }, { rotation: 1.5, skewX: 0.9, duration: 1.9, ease: 'sine.inOut', repeat: 3, yoyo: true }, 0);
    tl.fromTo('#follaje', { rotation: -0.7, skewX: 0.5 }, { rotation: 0.9, skewX: -0.8, duration: 2.3, ease: 'sine.inOut', repeat: 3, yoyo: true }, 0);

    /* Globo de la funcionaria en la escena 1: está dando información (fecha y documento) */
    gsap.set('#globo-info', { autoAlpha: 0, scale: 0.6 });
    tl.to('#globo-info', { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(1.8)' }, 1.3);
    tl.to('#gi-cal', { scale: 1.18, duration: 0.25, repeat: 1, yoyo: true }, 2.4).to('#gi-doc', { scale: 1.18, duration: 0.25, repeat: 1, yoyo: true }, 3.5).to('#gi-cal', { scale: 1.18, duration: 0.25, repeat: 1, yoyo: true }, 4.9);

    const parpadea = (sel, t) => tl.to(sel, { opacity: 1, duration: 0.07, ease: 'none' }, t).to(sel, { opacity: 0, duration: 0.09, ease: 'none' }, t + 0.17);
    /* Habla sin voz: la boca cerrada tapa y destapa la boca abierta de la ilustración, a ritmo de conversación */
    const habla = (sel, t0, t1) => { let t = t0, i = 0; const pasos = [0.22, 0.16, 0.3, 0.14, 0.24, 0.42, 0.18, 0.26, 0.15, 0.34];
      while (t < t1) { tl.to(sel, { opacity: i % 2 ? 0 : 1, duration: 0.06, ease: 'none' }, t); t += pasos[i % pasos.length]; i++; }
      tl.to(sel, { opacity: 0, duration: 0.06, ease: 'none' }, t1); };

    /* Escena 1 (guía de animación): la funcionaria habla y parpadea; la señora de la fila parpadea, baja la mirada a su carpeta y la sube */
    habla('#e1-boca-func', 0.5, E.e2 + 0.6);
    parpadea('#e1-ojos-func', 1.7); parpadea('#e1-ojos-func', 4.6);
    parpadea('#e1-ojo-senora', 1.0); parpadea('#e1-ojo-senora', 5.4);
    tl.to('#e1-mirada-senora', { opacity: 1, duration: 0.28, ease: 'sine.inOut' }, 2.5).to('#e1-mirada-senora', { opacity: 0, duration: 0.28, ease: 'sine.inOut' }, 4.3);

    /* Escena 6: la funcionaria responde (sin voz) y las dos parpadean */
    habla('#e6-boca-func', E.e6 + 0.5, E.e7 + 0.8);
    parpadea('#e6-ojos-func', E.e6 + 1.5); parpadea('#e6-ojos-func', E.e6 + 4.0);
    parpadea('#e6-ojo-senora', E.e6 + 1.0); parpadea('#e6-ojo-senora', E.e6 + 3.3);

    /* Plantas pequeñas que se mecen mientras su escena está en pantalla */
    [['#e1', 0, E.e2 + 1], ['#e6', E.e6, E.e8 - E.e6]].forEach(([esc, t0, dur]) => document.querySelectorAll(esc + ' .mece').forEach((el) => {
      const g = +el.dataset.g, seg = +el.dataset.s;
      tl.fromTo(el, { rotation: -g * 0.7, skewX: -g * 0.4 }, { rotation: g, skewX: g * 0.5, duration: seg, ease: 'sine.inOut', repeat: Math.ceil(dur / seg), yoyo: true }, t0);
    }));

    /* 2 · La pregunta */
    pasa('#e1', '#e2', E.e2);
    tl.fromTo('#e2 .plano', { scale: 1.12, xPercent: -3 }, { scale: 1.03, xPercent: 0, duration: E.e3 - E.e2 + 1, ease: 'sine.out' }, E.e2);
    tl.to('#globo-madre', { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'back.out(1.6)' }, VOZ.m1 - 0.1);
    tl.to('#globo-madre', { autoAlpha: 0, scale: 0.92, duration: 0.35 }, E.e3 - 0.5);

    /* 2b · Parpadeo de las dos mujeres y boca de la madre al ritmo de su voz */
    parpadea('#ojo-madre', E.e2 + 0.5); parpadea('#ojos-func', E.e2 + 1.9); parpadea('#ojo-madre', VOZ.m1 + 2.0); parpadea('#ojos-func', E.e3 - 0.9);
    let ant = 0;
    ((window.CARAS_E2 || {}).boca_curva || []).concat([0]).forEach((v, i) => { if (v !== ant) { tl.to('#boca-madre', { opacity: v, duration: 0.05, ease: 'none' }, VOZ.m1 + i / 30); ant = v; } });

    /* 3 · Se congela la imagen y aparecen las siluetas */
    tl.to('#e2 .plano', { filter: 'grayscale(1) brightness(0.9)', duration: 0.3 }, E.e3);
    tl.to('#velo', { autoAlpha: 0.84, duration: 0.7 }, E.e3 + 0.1);
    tl.set('#pausa', { autoAlpha: 1 }, E.e3 + 0.1).from('#pausa', { scale: 0, duration: 0.4, ease: 'back.out(2)' }, E.e3 + 0.1).to('#pausa', { autoAlpha: 0, scale: 1.4, duration: 0.4 }, E.e3 + 1);
    tl.set('.fila-siluetas', { autoAlpha: 1 }, VOZ.g3 - 0.3);
    tl.from('.sil', { y: 120, autoAlpha: 0, duration: 0.7, stagger: 0.28, ease: 'back.out(1.3)' }, VOZ.g3 - 0.3);
    tl.to('.sil', { y: -30, duration: 0.28, stagger: 0.3, repeat: 1, yoyo: true }, VOZ.g3 + 1.6);
    tl.fromTo('#txt-personal', { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: 'back.out(1.5)' }, VOZ.g4 + 0.4);

    /* 4 · Tres instituciones: cada una entra cuando Gaby la nombra, y cada verbo cuando lo dice */
    pasa('#e2', '#e4', E.e4, 0.7);
    tl.from('#linea', { scaleX: 0, duration: 1.4, ease: 'power2.inOut' }, E.e4 + 0.9);
    tl.set('.verbo', { autoAlpha: 0, y: 50 }, E.e4);
    [['#i-mep', 2.2, 0.5], ['#i-dgme', 2.9, 2.8], ['#i-pani', 4.2, 4.6]].forEach(([s, entra, verbo]) => {
      tl.from(s + ' .ficha-i', { scale: 0, rotation: -30, duration: 0.8, ease: 'back.out(1.8)' }, VOZ.g5 + entra);
      tl.from(s + ' strong', { y: 30, autoAlpha: 0, duration: 0.5 }, VOZ.g5 + entra + 0.35);
      tl.to(s + ' .verbo', { autoAlpha: 1, y: 0, duration: 0.6, ease: 'back.out(1.7)' }, VOZ.g6 + verbo);
      tl.to(s + ' .ficha-i', { scale: 1.12, duration: 0.25, repeat: 1, yoyo: true }, VOZ.g6 + verbo);
    });

    /* 5 · Quiénes acompañan y los cuatro bloques */
    pasa('#e4', '#e5', E.e5, 0.7);
    const cinta = document.querySelector('#cinta-path'), largo = cinta.getTotalLength();
    gsap.set(cinta, { strokeDasharray: largo, strokeDashoffset: largo });
    tl.to(cinta, { strokeDashoffset: 0, duration: 2.4, ease: 'power1.inOut' }, E.e5 + 0.3);
    tl.set(cinta, { strokeDasharray: 'none' }, E.e5 + 2.75);
    tl.to(cinta, { attr: { d: 'M-40 440 C 300 515, 520 430, 800 398 S 1180 520, 1330 362 S 1520 104, 1700 150 S 1820 428, 1990 452' }, duration: 3.2, ease: 'sine.inOut', repeat: 4, yoyo: true }, E.e5 + 2.8);
    tl.from('#g-gaby', { y: 80, autoAlpha: 0, duration: 0.7, ease: 'back.out(1.4)' }, E.e5 + 0.3);
    tl.from('#g-andres', { x: -800, duration: 1.1, ease: 'back.out(1.1)' }, VOZ.g7 - 0.5);
    tl.from('#g-charly', { x: 800, duration: 1.1, ease: 'back.out(1.1)' }, parte('g7', 0.4) - 0.9);
    [['#g-andres', VOZ.g7 + 0.4], ['#g-charly', parte('g7', 0.4) + 0.2], ['#g-gaby', parte('g7', 0.79) + 0.1]].forEach(([s, t]) => tl.to(s, { y: -28, duration: 0.24, repeat: 1, yoyo: true, ease: 'power2.out' }, t));
    tl.from('#txt-bloques', { autoAlpha: 0, y: 20, duration: 0.5 }, VOZ.g8 + 0.2);
    tl.from('.bloques .teja', { y: 90, autoAlpha: 0, duration: 0.6, stagger: 1.2, ease: 'back.out(1.6)' }, VOZ.g8 + 2.1);

    /* 6 · La funcionaria empieza a responder */
    pasa('#e5', '#e6', E.e6, 0.8);
    tl.fromTo('#e6 .plano', { scale: 1.06 }, { scale: 1.14, xPercent: -2, duration: E.e7 - E.e6 + 1.5, ease: 'sine.inOut' }, E.e6);
    tl.to('#globo-func', { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(1.8)' }, VOZ.g9 + 2.2);
    tl.to('#globo-func i', { y: -12, duration: 0.3, stagger: 0.15, repeat: 3, yoyo: true, ease: 'sine.inOut' }, VOZ.g9 + 2.6);

    /* 7 · Cierre con pregunta */
    tl.to('#e7', { autoAlpha: 1, duration: 1.2, ease: 'power1.inOut' }, E.e7);
    tl.fromTo('#cinta-cierre', { attr: { d: 'M-60 905 C 320 1010, 620 730, 960 842 S 1500 985, 1620 615 S 1760 215, 1990 352' } }, { attr: { d: 'M-60 852 C 320 945, 620 815, 960 792 S 1500 915, 1620 668 S 1760 285, 1990 300' }, duration: 2.6, ease: 'sine.inOut', repeat: 2, yoyo: true }, E.e7);
    tl.from('#pregunta .pal', { y: 70, autoAlpha: 0, rotation: 4, duration: 0.7, stagger: 0.16, ease: 'back.out(1.5)' }, E.e7 + 0.8);

    /* 8 · Créditos: logos de las instituciones y nombre del curso */
    tl.to('#e8', { autoAlpha: 1, duration: 0.8, ease: 'power1.inOut' }, E.e8);
    tl.from(['#l-mep', '#e8 .logos i', '#l-unicef'], { y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.18 }, E.e8 + 0.5);
    tl.from('#curso', { y: 24, autoAlpha: 0, duration: 0.8 }, E.e8 + 1.2);
  }

  Motor.iniciar({ duracion: FIN, escenas, subtitulos, audios, planos, construir });
})();
