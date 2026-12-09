'use strict';
/* ============ CONFIGURACIÓN: edita solo este bloque ============ */
const CONFIG = {
  eventDate: "2026-12-11T00:00", // Formato "2026-12-11T20:00". Cuando tengas la hora exacta, cámbiala aquí
  eventDateLabel: "Viernes 11 de diciembre de 2026",
  eventTimeLabel: "9:00 p. m.",     // Ej. "8:00 p. m."
  venue: "La Martina · Bar Restaurante",
  address: "Centro Histórico, junto al Parque de los Novios, Santa Marta",
  dressCode: "Negro con plateado",
  notes: "",              // Indicaciones adicionales
  whatsappNumber: "573242717659", // Con código de país, sin + ni espacios. Ej: "573001234567"
  musicSrc: "assets/musica.mp3",
  musicVolume: 0.3
};
/* ================================================================ */
const $ = (s) => document.querySelector(s);
const ICONS = {
  date:'<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>',
  time:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  place:'<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  address:'<path d="M3 11l9-7 9 7v9H3zM9 20v-6h6v6"/>',
  dress:'<path d="M9 3l3 3 3-3 5 4-3 4-2-1v11H9V10l-2 1-3-4z"/>',
  notes:'<path d="M5 4h14v16H5zM9 9h6M9 13h6M9 17h3"/>'
};
const esc = (t) => t.replace(/[&<>"]/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function renderCards() {
  const items = [
    ['date','FECHA',CONFIG.eventDateLabel,'Fecha por confirmar'],
    ['time','HORA DE INICIO',CONFIG.eventTimeLabel,'Hora por confirmar'],
    ['place','LUGAR',CONFIG.venue,'Lugar por confirmar'],
    ['address','DIRECCIÓN',CONFIG.address,'Dirección por confirmar'],
    ['dress','VESTIMENTA',CONFIG.dressCode,''],
    ['notes','INDICACIONES',CONFIG.notes,'']
  ];
  $('#cards').innerHTML = items.filter(i => i[2] || i[3]).map(([ic,t,v,ph]) =>
    `<div class="card reveal"><svg viewBox="0 0 24 24">${ICONS[ic]}</svg><h4>${t}</h4><p class="${v?'':'tbd'}">${esc(v||ph)}</p></div>`).join('');
}

function startCountdown() {
  const box = $('#countdown');
  const target = CONFIG.eventDate ? new Date(CONFIG.eventDate).getTime() : NaN;
  if (isNaN(target)) { box.innerHTML = '<p class="cd-msg">La cuenta regresiva comenzará muy pronto...</p>'; return; }
  const units = [['Días',30],['Horas',24],['Minutos',60],['Segundos',60]], C = 2 * Math.PI * 46;
  box.innerHTML = '<p class="cd-title">FALTAN</p><div class="cd-row">' + units.map(([l]) =>
    `<div class="unit"><svg viewBox="0 0 100 100"><circle class="trk" cx="50" cy="50" r="46"/><circle class="arc" cx="50" cy="50" r="46" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg><div class="val"><b>00</b><span>${l}</span></div></div>`).join('') + '</div>';
  const els = [...box.querySelectorAll('.unit')];
  let id;
  const tick = () => {
    const d = target - Date.now();
    if (d <= 0) { box.innerHTML = '<p class="cd-msg">La noche ya llegó. Gracias por brillar conmigo ✦</p>'; clearInterval(id); return; }
    const v = [Math.floor(d/864e5), Math.floor(d/36e5)%24, Math.floor(d/6e4)%60, Math.floor(d/1e3)%60];
    v.forEach((n, i) => {
      const b = els[i].querySelector('b'), s = String(n).padStart(2,'0');
      if (b.textContent !== s) { b.textContent = s; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
      els[i].querySelector('.arc').style.strokeDashoffset = C * (1 - Math.min(n / units[i][1], 1));
    });
  };
  id = setInterval(tick, 1000); tick();
}

/* Partículas */
const cv = $('#particles'), cx = cv.getContext('2d');
let W, H, dots = [];
function resize() { const r = devicePixelRatio || 1; W = cv.width = innerWidth * r; H = cv.height = innerHeight * r; }
function mk(fast) {
  const lilac = Math.random() < .08, r = devicePixelRatio || 1;
  return {x:Math.random()*W, y:Math.random()*H, r:(Math.random()*1.8+.4)*r, vx:(Math.random()-.5)*.25*r,
    vy:-(Math.random()*.35+.08)*r*(fast?8:1), a:Math.random()*.7+.2, t:Math.random()*6, c:lilac?'185,160,217':'229,229,229'};
}
function initDots() { dots = Array.from({length: innerWidth < 700 ? 55 : 110}, () => mk()); }
function frame() {
  cx.clearRect(0,0,W,H);
  for (const p of dots) {
    p.x += p.vx; p.y += p.vy; p.t += .02;
    if (p.y < -10) { p.y = H + 10; p.x = Math.random()*W; p.vy = -(Math.random()*.35+.08)*(devicePixelRatio||1); }
    cx.fillStyle = `rgba(${p.c},${p.a*(.6+.4*Math.sin(p.t))})`;
    cx.shadowColor = `rgba(${p.c},.8)`; cx.shadowBlur = 6;
    cx.beginPath(); cx.arc(p.x,p.y,p.r,0,6.283); cx.fill();
  }
  requestAnimationFrame(frame);
}
resize(); initDots(); frame();
addEventListener('resize', () => { resize(); initDots(); });

/* Música */
const audio = $('#audio'), mbtn = $('#music');
audio.src = CONFIG.musicSrc; audio.volume = CONFIG.musicVolume;
audio.addEventListener('error', () => { mbtn.hidden = true; });
audio.addEventListener('play', () => mbtn.classList.add('on'));
audio.addEventListener('pause', () => mbtn.classList.remove('on'));
mbtn.addEventListener('click', () => audio.paused ? audio.play().catch(()=>{}) : audio.pause());

/* Entrada */
$('#enter').addEventListener('click', () => {
  $('#flash').classList.add('go');
  dots.push(...Array.from({length:120}, () => mk(true)));
  mbtn.hidden = false; audio.load(); audio.play().catch(() => {});
  $('#intro').classList.add('out');
  setTimeout(() => {
    $('#intro').hidden = true; $('#main').hidden = false;
    document.body.classList.remove('locked'); scrollTo(0,0); observe();
  }, 1100);
});

function observe() {
  const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.15});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* Fotos faltantes: marco con nombre de archivo */
document.querySelectorAll('.frame img').forEach(img => {
  const mark = () => img.parentElement.classList.add('missing');
  img.addEventListener('error', mark);
  if (img.complete && img.naturalWidth === 0) mark();
});

/* RSVP por WhatsApp */
/* RSVP por WhatsApp (con aviso de regalo) */
const gm = $('#giftModal');
let waUrl = '';
$('#confirm').addEventListener('click', () => {
  const name = $('#guest').value.trim(), plus = Math.max(0, parseInt($('#plus').value, 10) || 0), msg = $('#msg');
  if (!name) { msg.textContent = 'Por favor escribe tu nombre para confirmar.'; $('#guest').focus(); return; }
  if (!CONFIG.whatsappNumber) { msg.textContent = 'El número de WhatsApp aún no está configurado.'; return; }
  const text = `¡Hola María Camila! Soy ${name} y confirmo mi asistencia a tu cumpleaños número 23 ✨` +
    (plus ? ` Iré con ${plus} acompañante${plus>1?'s':''}.` : ' Asistiré solo/a.') + ' ¡Y sí, ya estoy pensando en tu regalo! 🎁';
  waUrl = `https://wa.me/${CONFIG.whatsappNumber.replace(/\D/g,'')}?text=${encodeURIComponent(text)}`;
  msg.textContent = '';
  gm.hidden = false; document.body.classList.add('locked');
});
$('#giftOk').addEventListener('click', () => {
  gm.hidden = true; document.body.classList.remove('locked');
  $('#msg').textContent = `Gracias, ${$('#guest').value.trim()} ♡ Se abrirá WhatsApp para enviar tu confirmación; queda confirmada al enviar el mensaje.`;
  window.open(waUrl, '_blank', 'noopener');
});

renderCards(); startCountdown();
/* Dress code */
const dm = $('#dressModal');
const closeDress = () => { dm.hidden = true; document.body.classList.remove('locked'); };
$('#dressBtn').addEventListener('click', () => { dm.hidden = false; document.body.classList.add('locked'); });
$('#dressClose').addEventListener('click', closeDress);
dm.addEventListener('click', (e) => { if (e.target === dm) closeDress(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !dm.hidden) closeDress(); });
