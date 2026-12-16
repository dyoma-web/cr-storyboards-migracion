/* Video 2 · «Tres ventanillas». Sigue la guía de animación (seis escenas) con la misma técnica del Video 1. */
(function () {
  const E = { e1: 0, e2: 8.4, e3: 15.7, e4: 29.0, e5: 36.4, e6: 48.2, e7: 63.4 }, FIN = 68.4;
  const VOZ = { g1: 0.9, g2: 4.9, f1: 9.6, f2: 16.5, g3: 21.3, d1: 30.2, ma1: 32.9, g4: 37.5, g5: 40.4, g6: 49.2 };
  const D = window.AUDIO || {}, B = window.BOCAS || {};
  const planos = [E.e2, E.e3, E.e4, E.e5, E.e6, 57.2, E.e7];
  const audios = Object.keys(VOZ).filter((id) => D[id]).map((id) => ({ t: VOZ[id], dur: D[id], src: 'audio/' + id + '.mp3' }));
  audios.push({ t: 0, dur: FIN, src: 'audio/fondo.mp3?v=3' });
  const fin = (id) => VOZ[id] + (D[id] || 4) + 0.25;

  const escenas = [
    { t: E.e1, nombre: 'Doña Marta llega' }, { t: E.e2, nombre: 'Ventanilla 1' }, { t: E.e3, nombre: 'Ventanilla 2' }, { t: E.e4, nombre: 'Cuatro meses después' },
    { t: E.e5, nombre: 'Tres respuestas' }, { t: E.e6, nombre: 'Una fecha en el bolsillo' }, { t: E.e7, nombre: 'Créditos' },
  ];
  const s = (id, a, b, texto) => ({ a: VOZ[id] + a, b: b ? VOZ[id] + b : fin(id), texto });
  const subtitulos = [
    s('g1', 0, 0, 'Doña Marta trabaja de seis a dos. Hoy pidió permiso.'),
    s('g2', 0, 0, 'Preguntó a tres vecinas antes de atreverse a venir.'),
    s('f1', 0, 3.08, '«Sin un documento de Migración no podemos matricularlo.'),
    s('f1', 3.08, 0, 'Vuelva cuando tenga algo.»'),
    s('f2', 0, 0, '«¡Claro que sí! Lo matriculamos y no se preocupe por lo demás.»'),
    s('g3', 0, 1.95, 'Kevin empieza las clases.'),
    s('g3', 1.95, 4.75, 'Nadie registra su condición en SABER.'),
    s('g3', 4.75, 0, 'Nadie avisa a su docente.'),
    s('d1', 0, 0, '«¿Y ya empezó algún trámite para Kevin?»'),
    s('ma1', 0, 0, '«¿Qué trámite?»'),
    s('g4', 0, 0, 'Tres personas, tres respuestas.'),
    s('g5', 0, 1.75, 'La primera negó un derecho.'),
    s('g5', 1.75, 4.45, 'La segunda matriculó y se detuvo ahí.'),
    s('g5', 4.45, 0, 'La tercera llegó cuatro meses tarde.'),
    s('g6', 0, 4.12, 'Las pautas existen para que las tres hubieran dicho lo mismo el primer día,'),
    s('g6', 4.12, 0, 'y para que doña Marta saliera con una fecha en el bolsillo.'),
  ];

  function construir(tl) {
    gsap.set(['#e2', '#e3', '#e4', '#e5', '#e6', '#e7', '#negro', '#blanco'], { autoAlpha: 0 });
    const corte = (de, a, t) => { tl.set(a, { autoAlpha: 1 }, t); tl.set(de, { autoAlpha: 0 }, t); };
    const parpadea = (sel, t, lento) => tl.to(sel, { opacity: 1, duration: lento ? 0.16 : 0.07, ease: 'none' }, t).to(sel, { opacity: 0, duration: lento ? 0.2 : 0.09, ease: 'none' }, t + (lento ? 0.45 : 0.17));
    const cambia = (sel, t, v, dur = 0.3) => tl.to(sel, { opacity: v, duration: dur, ease: 'sine.inOut' }, t);
    /* Boca al ritmo de la voz. Con «cerrada», el parche es la boca cerrada sobre una ilustración que la tiene abierta */
    const habla = (sel, id, cerrada) => { let ant = 0; (B[id] || []).concat([0]).forEach((v, i) => { if (v !== ant) { tl.to(sel, { opacity: cerrada ? 1 - v : v, duration: 0.05, ease: 'none' }, VOZ[id] + i / 30); ant = v; } }); };
    const mece = (esc, t0, dur) => document.querySelectorAll(esc + ' .mece').forEach((el) => { const g = +el.dataset.g, seg = +el.dataset.s;
      tl.fromTo(el, { rotation: -g * 0.7, skewX: -g * 0.4 }, { rotation: g, skewX: g * 0.5, duration: seg, ease: 'sine.inOut', repeat: Math.ceil(dur / seg), yoyo: true }, t0); });
    const chip = (sel, t) => tl.from(sel, { y: -60, autoAlpha: 0, duration: 0.45, ease: 'back.out(1.6)' }, t);

    /* 1 · Amanecer: la cámara se acerca a doña Marta y Kevin; él levanta la mirada hacia ella y ella se la devuelve */
    tl.fromTo('#e1 .plano', { scale: 1.02, xPercent: 0, yPercent: 0 }, { scale: 1.2, xPercent: 8, yPercent: 2, duration: E.e2, ease: 'sine.inOut' }, 0);
    tl.fromTo('#e1-cielo', { xPercent: -0.4, scale: 1.02 }, { xPercent: 0.9, scale: 1.02, duration: E.e2, ease: 'none' }, 0);
    tl.from('#reloj', { scale: 0.6, autoAlpha: 0, duration: 0.5, ease: 'back.out(1.6)' }, 1.4);
    /* Las manecillas avanzan de 6:30 a 6:40 mientras el reloj está en pantalla (comentario #23) */
    tl.fromTo('#aguja-m', { attr: { transform: 'rotate(180 50 50)' } }, { attr: { transform: 'rotate(240 50 50)' }, duration: 2.6, ease: 'sine.inOut' }, 1.6);
    tl.fromTo('#aguja-h', { attr: { transform: 'rotate(195 50 50)' } }, { attr: { transform: 'rotate(200 50 50)' }, duration: 2.6, ease: 'sine.inOut' }, 1.6);
    tl.to('#reloj', { autoAlpha: 0, duration: 0.4 }, 4.6);
    gsap.set(['#e1-mira-marta', '#e1-mira-kevin'], { opacity: 0 });
    parpadea('#e1-ojos-marta', 1.7); parpadea('#e1-ojos-kevin', 2.6); parpadea('#e1-ojos-marta', 4.3);
    cambia('#e1-mira-kevin', 5.0, 1, 0.22); cambia('#e1-mira-marta', 5.8, 1, 0.22);
    mece('#e1', 0, E.e2);

    /* 2 · Ventanilla 1: ordena papeles, levanta la vista y dice que no con la mano. Marta baja la mirada y corte seco */
    corte('#e1', '#e2', E.e2); chip('#chip2', E.e2 + 0.25); chip('#rol2', E.e2 + 0.5);
    tl.fromTo('#e2 .plano', { scale: 1.03, xPercent: 0 }, { scale: 1.1, xPercent: -2.5, duration: E.e3 - E.e2, ease: 'sine.inOut' }, E.e2);
    gsap.set('#e2-baja-func', { opacity: 1 }); gsap.set('#e2-baja-marta', { opacity: 0 }); cambia('#e2-baja-func', E.e2 + 0.85, 0, 0.16);
    habla('#e2-boca', 'f1');
    parpadea('#e2-ojos-marta', E.e2 + 1.5); parpadea('#e2-ojos-func', VOZ.f1 + 1.3); parpadea('#e2-ojos-marta', VOZ.f1 + 2.4); parpadea('#e2-ojos-func', VOZ.f1 + 3.1);
    cambia('#e2-baja-marta', VOZ.f1 + 3.7, 1, 0.3);
    mece('#e2', E.e2, E.e3 - E.e2);

    /* 3 · Ventanilla 2: todo son sonrisas; la puerta del aula se cierra, la carpeta queda en la gaveta y el campo del sistema, vacío */
    corte('#e2', '#e3', E.e3); chip('#chip3', E.e3 + 0.25); chip('#rol3', E.e3 + 0.5); tl.to(['#chip3', '#rol3'], { autoAlpha: 0, duration: 0.4 }, 23.2);
    tl.fromTo('#e3 .plano', { scale: 1.03 }, { scale: 1.06, duration: 7.2, ease: 'sine.inOut' }, E.e3);
    gsap.set(['#e3-puerta', '#e3-guardada'], { opacity: 0 }); gsap.set('#e3-cerrada', { opacity: 1 }); gsap.set('#e3-hoja', { scaleX: 0.29, autoAlpha: 0 });
    habla('#e3-cerrada', 'f2', true);
    parpadea('#e3-ojos-marta', E.e3 + 0.9); parpadea('#e3-ojos-func', VOZ.f2 + 1.0); parpadea('#e3-ojos-marta', VOZ.f2 + 2.6); parpadea('#e3-ojos-func', VOZ.f2 + 3.5);
    tl.set('#e3-hoja', { autoAlpha: 1 }, 22.1); tl.to('#e3-hoja', { scaleX: 1, duration: 0.65, ease: 'power2.in' }, 22.1);
    tl.set('#e3-puerta', { opacity: 1 }, 22.75); tl.set('#e3-hoja', { autoAlpha: 0 }, 22.8);
    cambia('#e3-guardada', 23.5, 1, 0.22); parpadea('#e3-ojos-marta', 23.1);
    tl.to('#e3 .plano', { scale: 2.75, xPercent: -1.4, yPercent: 4.4, duration: 3.4, ease: 'sine.inOut' }, 23.8);
    /* El campo «Condición migratoria» sigue vacío, con el cursor parpadeando (comentario #27) */
    tl.fromTo('#cursor', { opacity: 1 }, { opacity: 0, duration: 0.01, repeat: 25, repeatDelay: 0.5, yoyo: true }, E.e3);
    tl.to('#blanco', { autoAlpha: 1, duration: 0.4, ease: 'power1.in' }, E.e4 - 0.4); tl.to('#blanco', { autoAlpha: 0, duration: 0.5, ease: 'power1.out' }, E.e4);
    mece('#e3', E.e3, 9);

    /* 4 · Pasillo: llueve afuera. La docente pregunta; «¿Qué trámite?», y un segundo de silencio sobre la cara de doña Marta */
    corte('#e3', '#e4', E.e4); chip('#chip4', E.e4 + 0.4); chip('#rol4', E.e4 + 0.65);
    tl.fromTo('#e4 .plano', { scale: 1.02 }, { scale: 1.05, duration: 3.7, ease: 'sine.inOut' }, E.e4);
    tl.to('#e4 .plano', { scale: 1.75, xPercent: 18, yPercent: 24, duration: 3.0, ease: 'sine.inOut' }, VOZ.ma1 - 0.2); tl.to(['#chip4', '#rol4'], { autoAlpha: 0, duration: 0.4 }, VOZ.ma1);
    gsap.set(['#e4-cerrada-doc', '#e4-cerrada-marta'], { opacity: 1 }); gsap.set('#e4-preocupada', { opacity: 0 });
    habla('#e4-cerrada-doc', 'd1', true); habla('#e4-cerrada-marta', 'ma1', true);
    parpadea('#e4-ojos-kevin', E.e4 + 0.9); parpadea('#e4-ojos-doc', VOZ.d1 + 1.0); parpadea('#e4-ojos-marta', VOZ.d1 + 1.7); parpadea('#e4-ojos-kevin', VOZ.ma1 + 0.5);
    cambia('#e4-preocupada', fin('ma1') + 0.1, 1, 0.22); cambia('#e4-seria-doc', fin('ma1') + 0.2, 1, 0.22);
    mece('#e4', E.e4, E.e5 - E.e4);
    const g = document.querySelector('#lluvia').getContext('2d');
    const gotas = Array.from({ length: 90 }, (_, i) => { const r = (k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return v - Math.floor(v); }; return { x: 1510 + r(1) * 300, f: r(2), v: 1.5 + r(3) * 0.9, l: 26 + r(4) * 30, a: 0.25 + r(5) * 0.35 }; });
    const lluvia = { v: 0, get t() { return this.v; }, set t(n) { this.v = n; g.clearRect(0, 0, 1920, 1080); g.lineWidth = 2.2; g.lineCap = 'round';
      gotas.forEach((o) => { const p = (o.f + n * o.v) % 1, y = 40 + p * 640; g.strokeStyle = `rgba(255,255,255,${o.a})`; g.beginPath(); g.moveTo(o.x - p * 30, y); g.lineTo(o.x - p * 30 - o.l * 0.08, y + o.l); g.stroke(); }); } };
    tl.fromTo(lluvia, { t: 0 }, { t: E.e5 - E.e4, duration: E.e5 - E.e4, ease: 'none' }, E.e4);

    /* 5 · Tres paneles: entran de izquierda a derecha y se destacan uno a uno; al final se juntan */
    corte('#e4', '#e5', E.e5);
    [1, 2, 3].forEach((n) => { tl.from('#p' + n, { y: 120, autoAlpha: 0, duration: 0.5, ease: 'back.out(1.3)' }, E.e5 + 0.15 + (n - 1) * 0.45); });
    const enfoca = (n, t) => [1, 2, 3].forEach((k) => { tl.to('#p' + k, { scale: k === n ? 1.05 : 0.96, duration: 0.3, ease: 'power2.out' }, t); tl.to('#p' + k + ' .opaco', { opacity: k === n ? 0 : 0.62, duration: 0.3, ease: 'power1.out' }, t); });
    enfoca(1, VOZ.g5 - 0.05); enfoca(2, VOZ.g5 + 1.8); enfoca(3, VOZ.g5 + 4.55);
    parpadea('#p2-ojos', E.e5 + 2.3); parpadea('#p1-ojos', VOZ.g5 + 0.9); parpadea('#p2-ojos', VOZ.g5 + 3.2); parpadea('#p3-ojos', VOZ.g5 + 5.6); parpadea('#p3-ojos-b', VOZ.g5 + 5.9);
    tl.to('#e5 .opaco', { opacity: 0, duration: 0.3 }, fin('g5') - 0.15); tl.to('#e5 .panel', { scale: 1, duration: 0.3 }, fin('g5') - 0.15);
    tl.to('#p1', { x: 590, duration: 0.45, ease: 'power2.in' }, E.e6 - 0.5); tl.to('#p3', { x: -590, duration: 0.45, ease: 'power2.in' }, E.e6 - 0.5);

    /* 6 · Doña Marta sale caminando, mira el papel y lo guarda */
    corte('#e5', '#e6', E.e6); const M = window.Marta, w0 = E.e6; M.monta(document.querySelector('#e6 .plano'));
    tl.fromTo('#e6 .plano', { scale: 1.14, xPercent: -5, yPercent: -5.5 }, { scale: 1.02, xPercent: -0.8, yPercent: -0.8, duration: 9, ease: 'sine.inOut' }, E.e6);
    tl.fromTo('#e6-cielo', { xPercent: -0.6, scale: 1.03 }, { xPercent: 1.1, scale: 1.03, duration: E.e7 - E.e6, ease: 'none' }, E.e6);
    tl.fromTo(M.reloj, { c: 0 }, { c: M.N - 1, duration: (M.N - 1) / M.FPS, ease: 'none' }, w0);      // un cuadro dibujado por cada cuadro del video
    mece('#e6', E.e6, E.e7 - E.e6);
    /* Al terminar la voz, velo oscuro y la pregunta; el fondo se va a negro con la pregunta todavía en pantalla */
    gsap.set('#cierre', { autoAlpha: 0 }); tl.set('#cierre', { autoAlpha: 1 }, 57.2); tl.to('#velo', { opacity: 0.72, duration: 0.6, ease: 'power1.inOut' }, 57.0);
    tl.from('#pregunta .pal', { y: 50, autoAlpha: 0, duration: 0.5, stagger: 0.1, ease: 'back.out(1.5)' }, 57.3);
    tl.to('#negro', { autoAlpha: 1, duration: 1.4, ease: 'power1.inOut' }, 60.4); tl.to('#pregunta', { autoAlpha: 0, duration: 0.6, ease: 'power1.in' }, E.e7 - 0.7);

    /* 7 · Créditos */
    tl.set('#e7', { autoAlpha: 1 }, E.e7); tl.set('#e6', { autoAlpha: 0 }, E.e7);
    tl.to('#negro', { autoAlpha: 0, duration: 0.7 }, E.e7);
    tl.from(['#l-mep', '#e7 .logos i', '#l-unicef'], { y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.18 }, E.e7 + 0.4);
    tl.from('#curso', { y: 24, autoAlpha: 0, duration: 0.8 }, E.e7 + 1.1);
  }
  /* Con window.VIDEO_MP4 (reproductor.html, la página que se publica) se reproduce el MP4; sin él (index.html) se dibuja en vivo, para editar y exportar */
  const mp4 = window.VIDEO_MP4;
  Motor.iniciar(mp4 ? { duracion: FIN, escenas, subtitulos, planos, video: mp4, portada: window.VIDEO_PORTADA } : { duracion: FIN, escenas, subtitulos, audios, planos, construir });
})();
