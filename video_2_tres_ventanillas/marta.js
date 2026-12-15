/* Doña Marta sale de la escuela caminando hacia la cámara y se detiene en el punto exacto de la ilustración.
   Cada pie queda clavado en la acera mientras apoya; tamaño y altura salen de la perspectiva de la ilustración:
   suelo en y = 541 + 274.6 / distancia, con distancia 1 donde está dibujada. Las partes las recorta preparar.py. */
window.Marta = (function () {
  const PASO = 0.5, N = 10, AVANCE = 0.109, HORIZ = 541, K = 274.6, X0 = 820, Y0 = 60, KS = 2, CX = 1068, SUELO = 815.6;
  const im = {}; ['cuerpo', 'cuerpo_ojos', 'cuerpo_papel', 'cuerpo_guarda', 'brazo', 'pierna_i', 'pierna_d'].forEach((n) => { im[n] = new Image(); im[n].src = 'img/marta_' + n + '.png'; });
  const s = { u: 0, ojos: 0, papel: 0, guarda: 0 };          // u = pasos dados (0 a N); lo demás, mezcla de caras y manos
  const suave = (v) => v * v * (3 - 2 * v);
  let cv;
  /* Distancia de cada pie: el izquierdo del dibujo apoya delante en el último paso, como en la ilustración */
  function pie(u, par) {
    const c = (u - N + (par ? 1 : 0)) / 2, n = Math.floor(c + 1e-6), f = Math.max(0, c - n);   // ciclo de dos pasos; f = 0 al apoyar
    const base = 1 + (-(2 * n - (par ? 1 : 0))) * AVANCE - AVANCE / 2 + (0);
    if (f < 0.54) return { d: base, alto: 0 };
    const w = (f - 0.54) / 0.46; return { d: base - 2 * AVANCE * suave(w), alto: Math.sin(Math.PI * Math.pow(w, 0.8)) };
  }
  function pinta() {
    if (!cv || !im.cuerpo.complete) return;
    const g = cv.getContext('2d'), R = cv.width / 1536; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
    const u = Math.min(s.u, N), d = 1 + (N - u) * AVANCE, e = 1 / d, anda = Math.min(1, (N - u) / 0.6), fase = (u - N) * Math.PI;
    const x = CX + (1 - e) * 4, y = HORIZ + K * e; g.imageSmoothingQuality = 'high';
    const PI_ = pie(u, 0), PD = pie(u, 1), dy = (p) => K * (1 / p.d - 1 / d);
    g.setTransform(R, 0, 0, R, x * R, y * R);
    const mancha = (cx, cy, rx, ry, a) => { g.save(); g.translate(cx, cy); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(70,50,62,${a})`); q.addColorStop(0.55, `rgba(70,50,62,${a * 0.6})`); q.addColorStop(1, 'rgba(70,50,62,0)'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); };
    mancha(-20 * e, 2 * e, 66 * e, 11 * e, 0.34);                  // general; y una ceñida a la suela que apoya, que se aclara cuando el pie va en el aire
    mancha(-11 * e, dy(PI_) - 1 * e, 37 * e, 7 * e, 0.75 - 0.5 * PI_.alto); mancha((1088 - CX) * e, dy(PD) - 1 * e, 35 * e, 7 * e, 0.75 - 0.5 * PD.alto);
    g.scale(e, e); g.translate(-CX, -SUELO);                  // desde aquí, coordenadas de la ilustración
    const bob = (1 - Math.cos(2 * fase)) * -3.2, lado = Math.sin(fase) * anda;   // más alta a mitad del apoyo; se carga hacia el pie que apoya
    const tira = (i, y0, y1, a, b, dx) => g.drawImage(i, 0, (y0 - Y0) * KS, i.width, (y1 - y0) * KS, X0 + dx, a, i.width / KS, b - a + 0.6);
    const pierna = (i, p, suela, dib) => {                    // suela: dónde está dibujada; se estira entre cadera, rodilla y tobillo
      const fin = suela + (dy(p) / e - dib) - p.alto * 20, cad = 470 + bob, tob0 = suela - 78, rod0 = 625, dx = lado * 3;
      const tob = fin - 78 * (1 - 0.12 * p.alto), rod = rod0 + (tob - tob0) * 0.35 + bob * 0.5 - p.alto * 4;
      tira(i, 470, rod0, cad, rod, dx); tira(i, rod0, tob0, rod, tob, dx * 0.5); tira(i, tob0, suela + 8, tob, tob + (86) * (1 - 0.12 * p.alto), dx * 0.3);
    };
    const DI = K * (1 / (1 - AVANCE / 2) - 1), DD = K * (1 / (1 + AVANCE / 2) - 1);   // posición de cada pie en la pose final
    const orden = [['pierna_i', PI_, 831, DI], ['pierna_d', PD, 801, DD]]; if (PI_.d < PD.d) orden.reverse();
    orden.forEach((a) => pierna(im[a[0]], a[1], a[2], a[3]));
    const brazo = () => { const v = -Math.cos(fase) * anda; g.save(); g.translate(X0 + 160 + lado * 4, 330 + bob); g.rotate(v * 0.035); g.scale(1, 1 + v * 0.05 ); g.translate(-160, -330); g.drawImage(im.brazo, 0, Y0, im.brazo.width / KS, im.brazo.height / KS); g.restore(); };
    brazo();
    g.save(); g.translate(CX + lado * 4, 490 + bob); g.rotate(lado * 0.010); g.translate(-CX, -490);
    const cuerpo = (n, a) => { if (a <= 0) return; g.globalAlpha = a; g.drawImage(im[n], X0, Y0, im[n].width / KS, im[n].height / KS); g.globalAlpha = 1; };
    if (s.guarda < 1) { if (s.papel < 1) cuerpo('cuerpo', 1); cuerpo('cuerpo_ojos', s.ojos * (1 - s.papel)); cuerpo('cuerpo_papel', s.papel); } cuerpo('cuerpo_guarda', s.guarda);
    g.restore();
  }
  const reloj = {}; Object.keys(s).forEach((k) => Object.defineProperty(reloj, k, { enumerable: true, get: () => s[k], set: (v) => { s[k] = v; pinta(); } }));
  return { PASO, N, reloj, monta(dentro) { cv = document.createElement('canvas'); cv.id = 'marta'; cv.width = 3072; cv.height = 1728; Object.assign(cv.style, { left: 0, top: 0, width: '100%', height: '100%' });
    dentro.append(cv); Object.values(im).forEach((i) => i.addEventListener('load', pinta)); pinta(); } };
})();
