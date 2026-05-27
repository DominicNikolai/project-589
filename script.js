const sin = v => -Math.sin((v / 180) * Math.PI);
const cos = v => Math.cos((v / 180) * Math.PI);

let degree = 0;
let lastTime = null;

const root = document.getElementById('app');

// crear SVG raíz (esto faltaba)
const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
svg.setAttribute('width', '1020');
svg.setAttribute('height', '240');
svg.setAttribute('viewBox', '0 -120 1020 240');
root.appendChild(svg);

// helper
const el = name => document.createElementNS('http://www.w3.org/2000/svg', name);

// textos fijos
const t1 = el('text');
t1.setAttribute('x', '100');
t1.setAttribute('y', '0');
t1.textContent = 'sin(';

const t2 = el('text');
t2.setAttribute('x', '470');
t2.setAttribute('y', '0');
t2.textContent = ') =';

svg.appendChild(t1);
svg.appendChild(t2);

// grupo círculo
const gCircle = el('g');
gCircle.setAttribute('transform', 'translate(310 0)');

const circle = el('circle');
circle.setAttribute('r', '100');
circle.setAttribute('class', 'thin');

const line = el('line');
line.setAttribute('class', 'thin');

const angleText = el('text');

const arc = el('path');

gCircle.appendChild(circle);
gCircle.appendChild(line);
gCircle.appendChild(arc);
gCircle.appendChild(angleText);

svg.appendChild(gCircle);

// grupo onda
const gWave = el('g');
gWave.setAttribute('transform', 'translate(560 0)');

const baseLine = el('line');
baseLine.setAttribute('x1', '0');
baseLine.setAttribute('y1', '0');
baseLine.setAttribute('x2', '360');
baseLine.setAttribute('y2', '0');
baseLine.setAttribute('class', 'thin');

const waveBg = el('polyline');
const wave = el('polyline');
const valueText = el('text');

gWave.appendChild(baseLine);
gWave.appendChild(waveBg);
gWave.appendChild(wave);
gWave.appendChild(valueText);

svg.appendChild(gWave);

// animación
function animate(time) {
  if (lastTime != null) {
    const delta = (time - lastTime) * 0.03;
    degree = (degree + delta) % 360;
  }
  lastTime = time;

  const x = cos(degree) * 100;
  const y = sin(degree) * 100;

  line.setAttribute('x1', 0);
  line.setAttribute('y1', 0);
  line.setAttribute('x2', x);
  line.setAttribute('y2', y);

  arc.setAttribute(
    'd',
    `
    M 30 0
    A 30 30 0 ${degree > 180 ? 1 : 0} 0 ${cos(degree) * 30} ${sin(degree) * 30}
  `
  );

  angleText.setAttribute('x', x + 10);
  angleText.setAttribute('y', y);
  angleText.textContent = Math.round(degree) + '°';

  waveBg.setAttribute(
    'points',
    Array.from({ length: 360 }, (_, d) => `${d} ${sin(d) * 100}`).join(' ')
  );

  wave.setAttribute(
    'points',
    Array.from(
      { length: Math.floor(degree) },
      (_, d) => `${d} ${sin(d) * 100}`
    ).join(' ')
  );

  valueText.setAttribute('x', degree + 10);
  valueText.setAttribute('y', sin(degree) * 100);
  valueText.textContent = Math.sin((degree * Math.PI) / 180).toFixed(4);

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
