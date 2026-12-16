/* Doña Marta sale de la escuela caminando, se detiene, mira el papel y lo guarda en el bolsillo.
   Son cuadros dibujados (img/marta), uno por cada 1/30 de segundo: los prepara caminata/coloca.py a partir de dos videos sobre fondo verde. */
window.Marta = (function () {
  const CAJAS = window.MARTA_CUADROS, N = CAJAS.length, FPS = 30, s = { c: 0 }; let cv, puesto = -1;
  const im = CAJAS.map((_, i) => { const g = new Image(); g.src = 'img/marta/' + String(i).padStart(3, '0') + '.webp'; return g; });
  function pinta() {
    const i = Math.max(0, Math.min(N - 1, Math.round(s.c))); if (!cv || i === puesto || !im[i].complete || !im[i].naturalWidth) return;
    const g = cv.getContext('2d'); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(im[i], CAJAS[i][0], CAJAS[i][1]); puesto = i;
    for (let k = 1; k <= 4; k++) if (im[i + k]) im[i + k].decode().catch(() => {});      // deja listos los siguientes
  }
  const reloj = {}; Object.defineProperty(reloj, 'c', { enumerable: true, get: () => s.c, set: (v) => { s.c = v; pinta(); } });
  const lista = Promise.all(im.map((i) => new Promise((r) => { if (i.complete) r(); else { i.onload = () => { pinta(); r(); }; i.onerror = r; } })));
  return { N, FPS, reloj, lista, monta(dentro) { cv = document.createElement('canvas'); cv.id = 'marta'; cv.width = 2400; cv.height = 1350; Object.assign(cv.style, { left: 0, top: 0, width: '100%', height: '100%' }); dentro.append(cv); pinta(); } };
})();
