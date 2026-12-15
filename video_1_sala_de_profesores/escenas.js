/* Video 1 · «Una palabra en la sala de profesores». Sigue la guía de animación (seis escenas) con la técnica de parches:
   las ilustraciones aprobadas del storyboard, ediciones de Gemini de esas mismas imágenes para ojos, bocas y segundos estados,
   plantas que se mecen, cámara suave y voces. Ritmo ágil (pedido en la revisión del Video 0): dura 1:10 en lugar de 1:30. */
(function () {
  /* Inicio de cada escena y de cada pista de voz, en segundos. */
  const E = { e1: 0, e2: 7.9, e3: 16.8, e4: 24.0, e5: 36.0, e6: 45.2, e6b: 55.0, e7: 65.0 }, FIN = 70;
  const VOZ = { g1: 1.0, d1: 9.2, g2: 17.8, g3: 25.3, g4: 30.9, dg1: 37.2, m1: 40.2, g5: 46.0, g6: 56.3 };
  const D = window.AUDIO || {}, B = window.BOCAS || {};
  const planos = [E.e2, 13.4, E.e3, E.e4, E.e5, E.e6, E.e6b, E.e7];
  const audios = Object.keys(VOZ).filter((id) => D[id]).map((id) => ({ t: VOZ[id], dur: D[id], src: 'audio/' + id + '.mp3?v=5' }));
  audios.push({ t: 0, dur: FIN, src: 'audio/fondo.mp3?v=4' });   // música y efectos ya mezclados (mezcla.json); el MP4 usa la misma mezcla
  const fin = (id) => VOZ[id] + (D[id] || 4) + 0.25;
  const parte = (id, fr) => VOZ[id] + (D[id] || 4) * fr;

  const escenas = [
    { t: E.e1, nombre: 'Sofía en el aula' }, { t: E.e2, nombre: 'La sala de profesores' }, { t: E.e3, nombre: 'Nadie contesta' },
    { t: E.e4, nombre: 'La beca' }, { t: E.e5, nombre: 'En la puerta' }, { t: E.e6, nombre: 'Sofía se aleja' }, { t: E.e6b, nombre: 'La pregunta' }, { t: E.e7, nombre: 'Créditos' },
  ];
  const subtitulos = [
    { a: VOZ.g1, b: parte('g1', 0.5), texto: 'Sofía tiene trece años, llegó de Nicaragua con su madre' },
    { a: parte('g1', 0.5), b: fin('g1'), texto: 'y es la mejor de su clase en matemáticas.' },
    { a: VOZ.d1, b: fin('d1'), texto: '«La güila de Nicaragua ilegal volvió a sacar la mejor nota, ¿no?»' },
    { a: VOZ.g2, b: fin('g2'), texto: 'Es una frase que se oye tanto que ya no se oye.' },
    { a: VOZ.g3, b: fin('g3'), texto: 'En noviembre, la docente guía piensa en Sofía para una beca por necesidad económica.' },
    { a: VOZ.g4, b: fin('g4'), texto: 'Pero recuerda el comentario y da por hecho que no hay nada que hacer.' },
    { a: VOZ.dg1, b: fin('dg1'), texto: '«Sin documentos no se puede.»' },
    { a: VOZ.m1, b: fin('m1'), texto: '«Entonces mejor no solicitarla. No quiero llamar la atención.»' },
    { a: VOZ.g5, b: parte('g5', 0.5), texto: 'Nadie les explicó que existe un camino para que Sofía tenga un documento de identidad,' },
    { a: parte('g5', 0.5), b: fin('g5'), texto: 'y que ese camino puede empezar en su propio colegio.' },
    { a: VOZ.g6, b: fin('g6'), texto: 'Hay una Sofía en casi todos los centros educativos: ¿qué habría dicho usted?' },
  ];

  function construir(tl) {
    gsap.set(['#e2', '#e3', '#e4', '#e5', '#e6', '#e6b', '#e7', '#negro'], { autoAlpha: 0 });
    gsap.set(['#e2-habla', '#e2-miran-mujer', '#e2-miran-barba', '#e3-suelta', '#e4-duda', '#e5-baja'], { opacity: 0 });
    const corte = (de, a, t) => { tl.set(a, { autoAlpha: 1 }, t); tl.set(de, { autoAlpha: 0 }, t); };
    const pasa = (de, a, t, dur = 0.8) => { tl.to(a, { autoAlpha: 1, duration: dur, ease: 'power1.inOut' }, t); tl.set(de, { autoAlpha: 0 }, t + dur); };
    const parpadea = (sel, t, lento) => tl.to(sel, { opacity: 1, duration: lento ? 0.16 : 0.07, ease: 'none' }, t).to(sel, { opacity: 0, duration: lento ? 0.2 : 0.09, ease: 'none' }, t + (lento ? 0.45 : 0.17));
    const cambia = (sel, t, v, dur = 0.32) => tl.to(sel, { opacity: v, duration: dur, ease: 'sine.inOut' }, t);
    /* Boca al ritmo de la voz: curva de apertura medida en el audio, un valor por cuadro (30 por segundo) */
    const habla = (sel, id) => { let ant = 0; (B[id] || []).concat([0]).forEach((v, i) => { if (v !== ant) { tl.to(sel, { opacity: v, duration: 0.05, ease: 'none' }, VOZ[id] + i / 30); ant = v; } }); };
    /* Plantas y follaje que se mecen mientras su escena está en pantalla */
    const mece = (esc, t0, dur) => document.querySelectorAll(esc + ' .mece').forEach((el) => { const g = +el.dataset.g, seg = +el.dataset.s;
      tl.fromTo(el, { rotation: -g * 0.7, skewX: -g * 0.4 }, { rotation: g, skewX: g * 0.5, duration: seg, ease: 'sine.inOut', repeat: Math.ceil(dur / seg), yoyo: true }, t0); });

    /* 1 · Aula: Sofía resuelve en la pizarra, se vuelve con una sonrisa; su docente la mira y parpadea */
    tl.fromTo('#e1 .plano', { scale: 1.16, xPercent: 4, yPercent: 4 }, { scale: 1.03, xPercent: 0, yPercent: 0, duration: E.e2, ease: 'sine.inOut' }, 0);
    gsap.set('#e1-pizarra', { opacity: 1 }); cambia('#e1-pizarra', 2.5, 0, 0.36);
    parpadea('#e1-ojos-doc', 1.6); parpadea('#e1-ojos-sofia', 4.1); parpadea('#e1-ojos-doc', 5.6); parpadea('#e1-ojos-sofia', 6.9);
    mece('#e1', 0, E.e2);

    /* 2 · Sala de profesores: corte seco. Los dos sentados miran a quien habla y bajan los ojos al oír la palabra */
    corte('#e1', '#e2', E.e2);
    tl.fromTo('#e2 .plano', { scale: 1.04, xPercent: 1 }, { scale: 1.09, xPercent: 2, duration: 5.4, ease: 'sine.inOut' }, E.e2);
    /* El docente de espaldas gira la cabeza, dice la frase con su voz y vuelve a su posición */
    cambia('#e2-habla', VOZ.d1 - 0.35, 1, 0.17); habla('#e2-boca-docente', 'd1'); cambia('#e2-habla', fin('d1') + 0.15, 0, 0.2);
    cambia('#e2-miran-mujer', E.e2 + 0.7, 1); cambia('#e2-miran-barba', E.e2 + 0.95, 1);
    cambia('#e2-miran-barba', VOZ.d1 + 1.9, 0, 0.4); cambia('#e2-miran-mujer', VOZ.d1 + 2.2, 0, 0.4);
    parpadea('#e2-ojos-guia', E.e2 + 0.6); parpadea('#e2-ojos-mujer', VOZ.d1 + 3.6); parpadea('#e2-ojos-barba', VOZ.d1 + 4.4);
    document.querySelectorAll('.vapor').forEach((v, i) => { gsap.set(v, { left: [652, 600][i], top: [560, 700][i] });
      tl.fromTo(v, { y: 14, opacity: 0, scaleX: 0.9 }, { y: -26, opacity: 1, scaleX: 1.1, duration: 2.1, ease: 'sine.inOut', repeat: 4, yoyo: true }, E.e2 + i * 0.6); });
    mece('#e2', E.e2, E.e3 - E.e2);
    /* La palabra aparece 1,3 s después de empezar la frase y se tacha a los 3 s (guía) */
    gsap.set('#palabra', { autoAlpha: 0, scale: 0.7, transformOrigin: '50% 60%' }); gsap.set('#palabra .c-raya', { scaleX: 0 });
    tl.to('#palabra', { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.8)' }, VOZ.d1 + 1.3);
    tl.to('#palabra .c-raya', { scaleX: 1, duration: 0.32, ease: 'power2.in' }, VOZ.d1 + 3.0);
    tl.to('#palabra', { x: 5, duration: 0.05, repeat: 3, yoyo: true }, VOZ.d1 + 3.32);
    tl.to('#palabra', { autoAlpha: 0, duration: 0.5 }, 13.2);
    /* Silencio: la cámara se acerca a la docente guía, que se quedó en la puerta y parpadea despacio */
    tl.to('#e2 .plano', { scale: 1.62, xPercent: -30, yPercent: 26, duration: 2.6, ease: 'power2.inOut' }, 13.4);
    parpadea('#e2-ojos-guia', 15.0, true); parpadea('#e2-ojos-guia', 16.2, true);

    /* 3 · Nadie contesta: mira el cuaderno, parpadea; después suelta el lápiz y bajan los hombros */
    corte('#e2', '#e3', E.e3);
    tl.fromTo('#e3 .plano', { scale: 1.03 }, { scale: 1.12, xPercent: -2, yPercent: 1, duration: E.e4 - E.e3 + 0.6, ease: 'sine.inOut' }, E.e3);
    tl.fromTo('#luz', { xPercent: -30, opacity: 0.5 }, { xPercent: 70, opacity: 1, duration: E.e4 - E.e3 + 0.6, ease: 'none' }, E.e3);
    parpadea('#e3-ojos', E.e3 + 1.2); parpadea('#e3-ojos', E.e3 + 3.6, true);
    cambia('#e3-suelta', fin('g2') + 0.3, 1, 0.5);
    mece('#e3', E.e3, E.e4 - E.e3 + 1);

    /* 4 · La beca: fundido corto. Ilusión primero; al recordar el comentario, la duda */
    pasa('#e3', '#e4', E.e4, 0.5);
    tl.fromTo('#e4 .plano', { scale: 1.02 }, { scale: 1.08, xPercent: -1.5, duration: E.e5 - E.e4, ease: 'sine.inOut' }, E.e4);
    tl.from('#cartel', { autoAlpha: 0, scale: 0.8, duration: 0.5, ease: 'back.out(1.6)' }, E.e4 + 0.8);
    parpadea('#e4-ojos', E.e4 + 2.0); parpadea('#e4-ojos', E.e4 + 5.0);
    cambia('#e4-duda', VOZ.g4 - 0.3, 1, 0.5);
    gsap.set('#mental', { autoAlpha: 0, scale: 0.7, transformOrigin: '10% 100%' }); gsap.set('#mental .c-raya', { scaleX: 0 });
    tl.to('#mental', { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(1.5)' }, VOZ.g4 + 0.8);
    tl.to('#mental .c-raya', { scaleX: 1, duration: 0.35, ease: 'power2.in' }, VOZ.g4 + 2.2);
    tl.to('#cartel', { opacity: 0.35, duration: 0.6 }, VOZ.g4 + 2.4);
    mece('#e4', E.e4, E.e5 - E.e4);

    /* 5 · En la puerta: cada una habla con su voz; la docente baja la mirada cuando responde la madre */
    pasa('#e4', '#e5', E.e5, 0.4);
    tl.fromTo('#e5 .plano', { scale: 1.2, xPercent: 6, yPercent: 8 }, { scale: 1.3, xPercent: 4, yPercent: 10, duration: E.e6 - E.e5, ease: 'sine.inOut' }, E.e5);
    habla('#e5-boca-doc', 'dg1'); habla('#e5-boca-madre', 'm1');
    parpadea('#e5-ojos-doc', E.e5 + 0.7); parpadea('#e5-ojos-madre', fin('dg1') + 0.3); parpadea('#e5-ojos-doc', fin('dg1') + 0.6);
    cambia('#e5-baja', VOZ.m1 + 0.5, 1, 0.4);
    parpadea('#e5-ojos-madre', fin('m1') + 0.2, true);
    mece('#e5', E.e5, E.e6 - E.e5);

    /* 6 · Sofía se aleja: cuatro momentos de la misma ilustración, cada vez más lejos sobre la acera, que se funden
       uno en otro (un paso por fundido) hasta que la acera queda vacía */
    corte('#e5', '#e6', E.e6);
    tl.fromTo('#e6 .plano', { scale: 1.1, xPercent: -4 }, { scale: 1.02, xPercent: 0, duration: E.e6b - E.e6 + 1.5, ease: 'sine.out' }, E.e6);
    if (window.Caminata && Caminata.activa) { gsap.set('.paso', { autoAlpha: 0 }); Caminata.monta(tl, E.e6); } else {
      gsap.set(['#e6-paso1', '#e6-paso2', '#e6-paso3'], { opacity: 0 });
      [[1, 1.5], [2, 3.7], [3, 5.9]].forEach(([n, t]) => { tl.to('#e6-paso' + n, { opacity: 1, duration: 0.9, ease: 'sine.inOut' }, E.e6 + t); tl.set('#e6-paso' + (n - 1), { opacity: 0 }, E.e6 + t + 0.9); });
      tl.to('#e6-paso3', { opacity: 0, duration: 1.3, ease: 'sine.inOut' }, E.e6 + 8.0);
    }
    /* Las nubes pasan despacio por detrás del techo y del árbol */
    tl.fromTo('#e6-nubes', { xPercent: -1.2 }, { xPercent: 2.2, duration: E.e6b - E.e6 + 1.5, ease: 'none' }, E.e6);
    mece('#e6', E.e6, E.e6b - E.e6 + 1.5);

    /* 6b · Fundido a la silla vacía de la sala de profesores; la pregunta entra 2,2 s después de empezar la última frase y se queda */
    pasa('#e6', '#e6b', E.e6b, 1.5);
    tl.fromTo('#e6b .plano', { scale: 1.12, xPercent: -2 }, { scale: 1.04, xPercent: 0, duration: E.e7 - E.e6b, ease: 'sine.out' }, E.e6b);
    gsap.set('#pregunta', { autoAlpha: 0 });
    tl.set('#pregunta', { autoAlpha: 1 }, VOZ.g6 + 2.2);
    tl.from('#pregunta .pal', { y: 50, autoAlpha: 0, duration: 0.6, stagger: 0.18, ease: 'back.out(1.5)' }, VOZ.g6 + 2.2);
    tl.to('#negro', { autoAlpha: 1, duration: 1.0, ease: 'power1.inOut' }, E.e7 - 1.0);

    /* 7 · Créditos */
    tl.set('#e7', { autoAlpha: 1 }, E.e7); tl.set('#e6b', { autoAlpha: 0 }, E.e7);
    tl.to('#negro', { autoAlpha: 0, duration: 0.7 }, E.e7);
    tl.from(['#l-mep', '#e7 .logos i', '#l-unicef'], { y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.18 }, E.e7 + 0.4);
    tl.from('#curso', { y: 24, autoAlpha: 0, duration: 0.8 }, E.e7 + 1.1);
  }

  Motor.iniciar({ duracion: FIN, escenas, subtitulos, audios, planos, construir });
})();
