/* Sofía camina de espaldas por la acera (comentario #21). Con ?fundidos=1 se ve la versión anterior, de cuatro momentos.
   Cada pie queda clavado en un punto de la acera mientras apoya y avanza dos pasos cuando va en el aire; el tamaño y la altura
   en el cuadro salen de la perspectiva de la ilustración: suelo en y = 400 + 127 / distancia, con distancia 1 donde está dibujada. */
window.Caminata = (function () {
  const PASO = 0.5, AVANCE = 0.062, N = 18, HORIZ = 400, K = 127, KS = 4, CX = 182, SUELO = 868;   // segundos por paso, distancia por paso, pasos
  const X = [[1, 1412], [0.67, 1418], [0.41, 1423], [0.3, 1418]];
  const CAJA = { x: 1330, y: 290, w: 170, h: 270, r: 5 };
  const im = {}; ['cuerpo', 'pierna_i', 'pierna_d', 'brazo_i', 'brazo_d'].forEach((n) => { im[n] = new Image(); im[n].src = 'img/sofia_' + n + '.png'; });
  const ejeX = (s) => { for (let i = 1; i < X.length; i++) if (s >= X[i][0] || i === X.length - 1) { const [a, b] = [X[i - 1], X[i]]; return a[1] + (b[1] - a[1]) * (a[0] - s) / (a[0] - b[0]); } };
  const suave = (u) => u * u * (3 - 2 * u);
  /* Pie: apoya un paso y vuela el siguiente; fase 0 = momento del contacto */
  function pie(t, desfase) {
    const c = (t / PASO + desfase) / 2, n = Math.floor(c), f = c - n;                       // ciclo de dos pasos
    const contacto = 1 + (2 * n - desfase + 0.5) * AVANCE;                                  // dónde apoyó (medio paso por delante del cuerpo)
    if (f < 0.56) return { d: contacto, alto: 0 };
    const u = (f - 0.56) / 0.44;
    return { d: contacto + 2 * AVANCE * suave(u), alto: Math.sin(Math.PI * Math.pow(u, 0.75)) };
  }
  function pinta(cv, t) {
    const g = cv.getContext('2d'), r = CAJA.r; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
    if (!im.cuerpo.complete || t < 0) return;
    g.imageSmoothingQuality = 'high';
    const d = 1 + AVANCE * t / PASO, s = 1 / d, x = ejeX(s), y = HORIZ + K * s, fase = t / PASO * Math.PI;
    const lado = Math.sin(fase), sube = -Math.cos(2 * fase) ;                               // hacia el pie que apoya; más alta a mitad del apoyo
    g.setTransform(r, 0, 0, r, (x - CAJA.x) * r, (y - CAJA.y) * r);
    const PD = pie(t, 0), PI = pie(t, 1), e = s / KS, dy = (p) => K * (1 / p.d - 1 / d);
    /* Sombra: mancha suave bajo cada pie y otra larga hacia la izquierda, como las demás sombras de la calle */
    const mancha = (cx, cy, rx, ry, a) => { g.save(); g.translate(cx, cy); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(70,38,40,${a})`); q.addColorStop(0.5, `rgba(70,38,40,${a * 0.6})`); q.addColorStop(1, 'rgba(70,38,40,0)'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); };
    g.save(); g.transform(1, 0, 0, 1, 0, 0); g.rotate(-0.16); mancha(-26 * s, 1.5 * s, 34 * s, 5 * s, 0.34); g.restore();
    mancha(-4 * s, dy(PI), 9 * s, 2.6 * s, 0.5 - 0.3 * PI.alto); mancha(5 * s, dy(PD), 9 * s, 2.6 * s, 0.5 - 0.3 * PD.alto);
    g.scale(e, e); g.translate(-CX, -SUELO);
    const bob = -sube * 5, vaiven = lado * 5;                                               // en píxeles de la figura (4 por píxel de la ilustración)
    const tramo = (img, y0, y1, Y0, Y1, dx) => g.drawImage(img, 0, y0, img.width, y1 - y0, dx, Y0, img.width, Y1 - Y0 + 0.8);
    const pierna = (img, p, lej) => {
      const fin = SUELO + dy(p) / e - p.alto * 44, cad = 606 + bob, rod = 662 + bob * 0.6 - p.alto * 5, tob = fin - (SUELO - 792) * (1 - 0.10 * p.alto), dx = vaiven * 0.5;
      tramo(img, 540, 606, cad - 66, cad, dx); tramo(img, 606, 662, cad, rod, dx); tramo(img, 662, 792, rod, tob, dx); tramo(img, 792, 900, tob, tob + 108 * (1 - 0.10 * p.alto), dx);
    };
    /* La pierna más lejana se dibuja primero */
    (PD.d > PI.d ? [['pierna_d', PD], ['pierna_i', PI]] : [['pierna_i', PI], ['pierna_d', PD]]).forEach(([n, p]) => pierna(im[n], p));
    g.translate(CX + vaiven, 600 + bob); g.rotate(lado * 0.013); g.translate(-CX, -600);
    g.drawImage(im.cuerpo, 0, 0);
    const brazo = (img, v) => { g.save(); g.translate(0, 316); g.scale(1, 1 + v * 0.07); g.translate(0, -316); g.drawImage(img, 0, 0); g.restore(); };
    brazo(im.brazo_i, Math.cos(fase)); brazo(im.brazo_d, -Math.cos(fase));
  }
  return {
    activa: !new URLSearchParams(location.search).has('fundidos'), PASO, N,
    monta(tl, t0) {
      const cv = document.createElement('canvas'); cv.id = 'caminata'; cv.width = CAJA.w * CAJA.r; cv.height = CAJA.h * CAJA.r;
      Object.assign(cv.style, { position: 'absolute', left: CAJA.x / 15.36 + '%', top: CAJA.y / 8.64 + '%', width: CAJA.w / 15.36 + '%', height: CAJA.h / 8.64 + '%' });
      document.querySelector('#e6 .plano').append(cv);
      let v = 0; const reloj = { get t() { return v; }, set t(n) { v = n; pinta(cv, v); } };
      Object.values(im).forEach((i) => i.addEventListener('load', () => pinta(cv, v)));
      tl.fromTo(reloj, { t: 0 }, { t: N * PASO, duration: N * PASO, ease: 'none' }, t0);
      tl.to(cv, { opacity: 0, duration: 1.3, ease: 'sine.inOut' }, t0 + N * PASO - 1.4);
    },
  };
})();
