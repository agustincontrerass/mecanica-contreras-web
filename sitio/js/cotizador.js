// Cotizador y armado del turno por WhatsApp. Usa los datos de datos.js.
// No hace falta tocar este archivo para cambiar precios.
{
  const $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icono = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M30 8a9 9 0 0 0-8 12L8 34a4 4 0 0 0 6 6l14-14a9 9 0 0 0 12-8l-6 2-4-4 2-6a9 9 0 0 0-2 0z"/></svg>';
  const pesos = n => (Math.round(n / 100) * 100).toLocaleString('es-AR', {style:'currency', currency:'ARS', maximumFractionDigits:0});

  $('servicio').innerHTML = SERVICIOS.map(s => `<option value="${s.id}">${esc(s.nombre)}</option>`).join('');
  $('tipos').innerHTML = TIPOS.map((t,i) => `<label><input type="radio" name="tipo" id="tipo-${t.id}" value="${t.id}"${i?'':' checked'}><span>${esc(t.nombre)}</span></label>`).join('');
  $('servGrid').innerHTML = SERVICIOS.map(s => `<a href="#precio" data-s="${s.id}">${icono}<div><h3>${esc(s.nombre)}</h3><p>${esc(s.corto)}</p><em>${s.precio ? 'Desde ' + pesos(s.precio) : 'Ver precio y turno'}</em></div></a>`).join('');
  $('footServ').innerHTML = SERVICIOS.map(s => `<li><a href="#precio" data-s="${s.id}">${esc(s.nombre)}</a></li>`).join('');

  const tipoSel = () => TIPOS.find(t => t.id === (document.querySelector('input[name=tipo]:checked')?.value)) || TIPOS[0];
  const servSel = () => SERVICIOS.find(s => s.id === $('servicio').value) || SERVICIOS[0];

  function calc() {
    const s = servSel(), t = tipoSel();
    $('vPrecio').textContent = s.precio ? 'Desde ' + (Math.round(s.precio * t.ajuste / 100) * 100).toLocaleString('es-AR', {style:'currency', currency:'ARS', maximumFractionDigits:0}) : 'A consultar';
    $('vTiempo').textContent = s.tiempo;
  }
  calc();
  $('form').addEventListener('change', calc);

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-s]');
    if (a) { $('servicio').value = a.dataset.s; calc(); }
  });

  // fecha mínima: hoy (fecha local)
  const d = new Date(), z = n => String(n).padStart(2,'0');
  $('dia').min = `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`;

  $('form').addEventListener('submit', e => {
    e.preventDefault();
    const s = servSel(), t = tipoSel();
    const veh = [$('marca').value, $('modelo').value, $('anio').value].map(x => x.trim()).filter(Boolean).join(' ') || '-';
    const modo = document.querySelector('input[name=modo]:checked').value;
    const dia = $('dia').value ? $('dia').value.split('-').reverse().join('/') : 'a coordinar';
    const txt = `Hola, soy ${$('nombre').value.trim()}. Quiero pedir turno.\nServicio: ${s.nombre}\nVehículo: ${t.nombre} · ${veh}\n${modo}\nDía: ${dia} (${$('hora').value})\nLo que noto: ${$('detalle').value.trim() || '-'}`;
    const out = $('salida');
    out.style.display = 'block';
    out.textContent = 'Tu mensaje:\n\n' + txt + '\n\n';
    const a = document.createElement('a');
    a.className = 'btn wa';
    a.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(txt);
    a.textContent = 'Abrir WhatsApp y enviar';
    out.append(a);
  });
}
