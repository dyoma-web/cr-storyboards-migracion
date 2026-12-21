/* Video 4 · «Un año después» (cierre). Sigue la guía de animación (seis escenas) con la técnica de los videos 0 a 2. */
(function () {
  const E = { e1: 0, e1b: 5.0, e2: 11.5, e3: 23.2, e4: 29.4, e5: 36.6, e6: 50.0, e7: 61.2 }, FIN = 66.2;
  const VOZ = { g1: 0.9, g2: 5.5, g3: 12.9, g4: 14.9, g5: 24.2, g6: 30.4, g7: 38.0, g8: 41.8, g9: 51.6 };
  const D = window.AUDIO || {};
  const planos = [E.e1b, E.e2, 14.8, E.e3, E.e4, E.e5, E.e6, 55, E.e7];
  const audios = Object.keys(VOZ).filter((id) => D[id]).map((id) => ({ t: VOZ[id], dur: D[id], src: 'audio/' + id + '.mp3' }));
  audios.push({ t: 0, dur: FIN, src: 'audio/fondo.mp3' });
  const fin = (id) => VOZ[id] + (D[id] || 4) + 0.25;
  const escenas = [
    { t: E.e1, nombre: 'Sofía, un año después' }, { t: E.e2, nombre: 'Kevin y la fecha en la agenda' }, { t: E.e3, nombre: 'Don Jorge vuelve a Migración' }, { t: E.e4, nombre: 'Daniela tiene quien la represente' },
    { t: E.e5, nombre: 'Cuatro historias, cuatro fases' }, { t: E.e6, nombre: 'La pregunta' }, { t: E.e7, nombre: 'Créditos' },
  ];
  const s = (id, a, b, texto) => ({ a: VOZ[id] + a, b: b ? VOZ[id] + b : fin(id), texto });
  const subtitulos = [
    s('g1', 0, 0, 'Sofía está en octavo. Este año sí pidió la beca.'),
    s('g2', 0, 2.75, 'En la sala de profesores, cuando alguien dijo la palabra,'), s('g2', 2.75, 0, 'la docente de matemáticas contestó.'),
    s('g3', 0, 0, 'Kevin tiene su DIMEX.'),
    s('g4', 0, 2.5, 'En la agenda de su docente hay una fecha:'), s('g4', 2.5, 0, 'la del aviso de renovación a la familia, dos meses antes de que venza.'),
    s('g5', 0, 0, 'Don Jorge volvió a Migración. Esta vez sabía a qué iba.'),
    s('g6', 0, 2.1, 'Daniela tiene quien la represente.'), s('g6', 2.1, 0, 'Alguien en su colegio supo a quién referir su caso.'),
    s('g7', 0, 0, 'Ninguna de estas vidas está resuelta del todo.'),
    s('g8', 0, 3.3, 'Cada una tiene un documento de identidad o un camino,'), s('g8', 3.3, 0, 'y una persona en su centro educativo que tomó una decisión a tiempo.'),
    s('g9', 0, 0, 'Esa persona, desde hoy, puede ser usted.'),
  ];

  function construir(tl) {
    gsap.set(['#e1b', '#e2', '#e3', '#e4', '#e5', '#e6', '#e7', '#negro'], { autoAlpha: 0 });
    const corte = (de, a, t) => { tl.set(a, { autoAlpha: 1 }, t); tl.set(de, { autoAlpha: 0 }, t); };
    const parpadea = (sel, t, lento) => tl.to(sel, { opacity: 1, duration: lento ? 0.16 : 0.07, ease: 'none' }, t).to(sel, { opacity: 0, duration: lento ? 0.2 : 0.09, ease: 'none' }, t + (lento ? 0.45 : 0.17));
    const cambia = (sel, t, v, dur = 0.24) => tl.to(sel, { opacity: v, duration: dur, ease: 'sine.inOut' }, t);
    const mece = (esc, t0, dur) => document.querySelectorAll(esc + ' .mece').forEach((el) => { const g = +el.dataset.g, seg = +el.dataset.s;
      tl.fromTo(el, { rotation: -g * 0.7, skewX: -g * 0.4 }, { rotation: g, skewX: g * 0.5, duration: seg, ease: 'sine.inOut', repeat: Math.ceil(dur / seg), yoyo: true }, t0); });
    const traza = (sel, t, dur, ease = 'sine.inOut') => { gsap.set(sel, { attr: { 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, opacity: 0 }); tl.set(sel, { opacity: 1 }, t); tl.to(sel, { attr: { 'stroke-dashoffset': 0 }, duration: dur, ease }, t); };

    /* 1A · Sofía escribe en la pizarra y se gira hacia la clase, segura y sonriente */
    tl.fromTo('#e1 .plano', { scale: 1.03, xPercent: 0, yPercent: 0 }, { scale: 1.22, xPercent: 7, yPercent: 5, duration: E.e1b, ease: 'sine.inOut' }, 0);
    gsap.set('#a-pizarra', { opacity: 1 }); cambia('#a-pizarra', 1.9, 0, 0.3); parpadea('#a-ojos-doc', 1.3); parpadea('#a-ojos-sofia', 3.1); parpadea('#a-ojos-doc', 4.2); mece('#e1', 0, 5);

    /* 1B · La docente de matemáticas contesta: habla, cambia el gesto de las manos y un colega asiente */
    corte('#e1', '#e1b', E.e1b); tl.fromTo('#e1b .plano', { scale: 1.03, xPercent: 0, yPercent: 0 }, { scale: 1.2, xPercent: -6, yPercent: 5, duration: E.e2 - E.e1b, ease: 'sine.inOut' }, E.e1b);
    gsap.set(['#s-manos', '#s-asiente'], { opacity: 0 }); cambia('#s-manos', 7.9, 1); cambia('#s-manos', 10.3, 0);
    for (let t = E.e1b + 0.5, i = 0; t < 11.1; i++) { const r = Math.abs(Math.sin(i * 12.9898) * 43758.5) % 1, c = 0.09 + r * 0.1; tl.to('#s-boca', { opacity: 1, duration: 0.05, ease: 'none' }, t).to('#s-boca', { opacity: 0, duration: 0.05, ease: 'none' }, t + c); t += c + 0.13 + ((r * 7) % 1) * 0.16; }
    cambia('#s-asiente', 8.7, 1, 0.22); cambia('#s-asiente', 9.15, 0, 0.22); cambia('#s-asiente', 9.55, 1, 0.22); cambia('#s-asiente', 10.0, 0, 0.22);
    parpadea('#s-ojos-mujer', 6.1); parpadea('#s-ojos-doc', 6.9); parpadea('#s-ojos-hombre', 7.6); parpadea('#s-ojos-doc', 9.6); parpadea('#s-ojos-mujer', 10.4);
    gsap.utils.toArray('#e1b .vapor').forEach((v) => tl.fromTo(v, { y: 14, opacity: 0 }, { y: -26, opacity: 0.75, duration: 1.6, ease: 'sine.inOut', repeat: 4, yoyo: true }, E.e1b)); mece('#e1b', E.e1b, 6.5);

    /* 2 · Kevin levanta su DIMEX; la docente encierra en rojo la fecha y la cámara baja a la agenda */
    corte('#e1b', '#e2', E.e2); tl.fromTo('#e2 .plano', { scale: 1.1, xPercent: 5, yPercent: 0 }, { scale: 1.06, xPercent: 1, yPercent: 0, duration: 3.6, ease: 'sine.inOut' }, E.e2);
    gsap.set(['#k-baja', '#k-mano'], { opacity: 1 }); cambia('#k-baja', 12.5, 0, 0.2); parpadea('#k-ojos-kevin', 13.5); parpadea('#k-ojos-doc', 14.0);
    cambia('#k-mano', 15.9, 0, 0.24); traza('#circulo', 16.45, 0.75); cambia('#k-mano', 17.5, 1, 0.24);
    tl.to('#e2 .plano', { scale: 2.1, xPercent: -38, yPercent: -55, duration: 3.6, ease: 'sine.inOut' }, 15.2);
    tl.to('#e2 .plano', { scale: 2.2, xPercent: -40, yPercent: -60, duration: E.e3 - 18.8, ease: 'none' }, 18.8);
    tl.from('#tel', { scale: 0.4, autoAlpha: 0, duration: 0.4, ease: 'back.out(1.8)' }, 18.6);
    [18.9, 20.9].forEach((t) => tl.fromTo('#tel svg', { rotation: -13 }, { rotation: 13, duration: 0.07, repeat: 13, yoyo: true, ease: 'sine.inOut' }, t).to('#tel svg', { rotation: 0, duration: 0.1 }, t + 1.0));
    [18.9, 20.9].forEach((t) => tl.fromTo('#tel', { boxShadow: '0 0 0 0px rgba(0,169,157,.5)' }, { boxShadow: '0 0 0 60px rgba(0,169,157,0)', duration: 1.1, ease: 'power1.out' }, t));

    /* 3 · Don Jorge repasa la hoja, señala el paso siete de nueve y mira al frente; al fondo avanza el turnero */
    corte('#e2', '#e3', E.e3); tl.fromTo('#e3 .plano', { scale: 1.02, xPercent: 0, yPercent: 0 }, { scale: 1.26, xPercent: 6, yPercent: 9.5, duration: E.e4 - E.e3, ease: 'sine.inOut' }, E.e3);
    gsap.set(['#j-antes', '#j-func'], { opacity: 1 }); gsap.set('#t13', { opacity: 0 }); gsap.set('#brillo-k', { opacity: 0.55 });
    tl.set('#t12', { opacity: 0 }, 24.0).set('#t13', { opacity: 1 }, 24.0).fromTo('#brillo-k', { opacity: 1 }, { opacity: 0.55, duration: 0.7, immediateRender: false }, 24.0);
    cambia('#j-antes', 25.5, 0, 0.22); traza('#paso7', 26.4, 0.7); cambia('#j-func', 27.3, 0, 0.24); parpadea('#j-ojos-jorge', 27.5); parpadea('#j-ojos-func', 28.4);

    /* 4 · Daniela acomoda el balón; la vecina firma acompañada y la funcionaria asiente */
    corte('#e3', '#e4', E.e4); tl.fromTo('#e4 .plano', { scale: 1.12, xPercent: 5, yPercent: 4 }, { scale: 1.12, xPercent: 4.4, yPercent: 4, duration: 2.6, ease: 'none' }, E.e4);
    tl.to('#e4 .plano', { scale: 1.38, xPercent: -14, yPercent: 8, duration: 3.6, ease: 'sine.inOut' }, 32.0);
    gsap.set('#d-gesto', { opacity: 1 }); cambia('#d-gesto', 30.3, 0, 0.2); parpadea('#d-ojos-daniela', 31.2); parpadea('#d-ojos-vecina', 32.6); parpadea('#d-ojos-func', 33.1);
    traza('#firma4', 33.4, 1.3, 'none'); cambia('#d-asiente', 34.6, 1, 0.2); cambia('#d-asiente', 35.2, 0, 0.2); parpadea('#d-ojos-vecina', 35.5); mece('#e4', E.e4, 7.2);

    /* 5 · Cuatro historias y, con la segunda frase, las cuatro fases */
    corte('#e4', '#e5', E.e5); gsap.set('.fase i', { autoAlpha: 0, scale: 0.86 });
    [1, 2, 3, 4].forEach((n) => { tl.from('#p' + n, { y: 90, scale: 0.9, autoAlpha: 0, duration: 0.5, ease: 'back.out(1.3)' }, E.e5 + 0.1 + (n - 1) * 0.4); tl.fromTo('#p' + n + ' .lienzo', { scale: 1 }, { scale: 1.06, duration: 13, ease: 'none' }, E.e5); });
    tl.from('.fase', { y: 60, autoAlpha: 0, duration: 0.45, stagger: 0.1 }, E.e5 + 1.7);
    gsap.utils.toArray('.fase i').forEach((f, i) => { tl.to(f, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' }, 42.3 + i * 1.45); tl.fromTo('#p' + (i + 1), { y: 0 }, { y: -10, duration: 0.22, repeat: 1, yoyo: true, ease: 'sine.inOut', immediateRender: false }, 42.3 + i * 1.45); });
    tl.to('.fase i', { scale: 1.05, duration: 0.3, repeat: 1, yoyo: true, ease: 'sine.inOut' }, 48.4);
    parpadea('#p2-ojos', 39.4); parpadea('#p3-ojos', 40.6); parpadea('#p4-ojos', 41.7); parpadea('#p2-ojos-b', 44.2); parpadea('#p2-ojos', 45.8); parpadea('#p3-ojos', 47.2); parpadea('#p4-ojos', 48.0);

    /* 6 · La docente designada mira a cámara, respira y sonríe apenas; las historias se desvanecen y queda la pregunta */
    tl.to('#e6', { autoAlpha: 1, duration: 0.7, ease: 'power1.inOut' }, E.e6 - 0.35); tl.set('#e5', { autoAlpha: 0 }, E.e6 + 0.4);
    tl.fromTo('#e6 .plano', { scale: 1, transformOrigin: '78% 45%' }, { scale: 1.07, duration: E.e7 - E.e6, ease: 'sine.inOut' }, E.e6 - 0.35);
    tl.fromTo('#e6 .plano', { yPercent: 0 }, { yPercent: -0.45, duration: 1.5, ease: 'sine.inOut', repeat: 6, yoyo: true }, E.e6);
    tl.to('#e6 .mini', { autoAlpha: 0, duration: 1.0, stagger: 0.35, ease: 'power1.inOut' }, E.e6 + 0.9);
    parpadea('#t-ojos', 50.9, true); cambia('#t-sonrisa', 52.9, 1, 0.5); parpadea('#t-ojos', 54.5); parpadea('#t-ojos', 57.6);
    tl.from('#pregunta .pal', { y: 50, autoAlpha: 0, duration: 0.5, stagger: 0.1, ease: 'back.out(1.5)' }, 54.95);
    tl.to('#negro', { autoAlpha: 1, duration: 1.4, ease: 'power1.inOut' }, 59.0); tl.to('#pregunta', { autoAlpha: 0, duration: 0.6, ease: 'power1.in' }, E.e7 - 0.7);

    /* 7 · Créditos */
    tl.set('#e7', { autoAlpha: 1 }, E.e7); tl.set('#e6', { autoAlpha: 0 }, E.e7); tl.to('#negro', { autoAlpha: 0, duration: 0.7 }, E.e7);
    tl.from(['#l-mep', '#e7 .logos i', '#l-unicef'], { y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.18 }, E.e7 + 0.4); tl.from('#curso', { y: 24, autoAlpha: 0, duration: 0.8 }, E.e7 + 1.1);
  }
  const mp4 = window.VIDEO_MP4;
  Motor.iniciar(mp4 ? { duracion: FIN, escenas, subtitulos, planos, video: mp4, portada: window.VIDEO_PORTADA } : { duracion: FIN, escenas, subtitulos, audios, planos, construir });
})();
