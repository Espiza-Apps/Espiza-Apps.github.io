/* ===== Configuración: cambia estos datos ===== */
const CONFIG = {
  nombre: 'Espiza Aplicaciones',
  whatsapp: '51943173903',                    // código de país + número, sin + ni espacios
  facebook: 'https://www.facebook.com/',      // reemplaza con tu página
  instagram: ' https://www.instagram.com/vidriopro.app?cnvx=MXJpdjk5cDhoaHd0cg==&utm_source=ig_contact_invite',    // reemplaza con tu perfil
  tiktok: 'https://www.tiktok.com/@vidriopro.app?_r=1&_t=ZS-9CEqiNXPYbR',          // reemplaza con tu perfil
  youtube: 'https://youtube.com/@vidriopro?si=b1MHLN6-jW8YewW_'         // reemplaza con tu canal
};

const ICON = {
  fb:'<svg viewBox="0 0 24 24"><path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.8S15.6 3.6 14.3 3.6c-2.7 0-4.4 1.6-4.4 4.5v2.4H7v3.3h2.9V22z"/></svg>',
  ig:'<svg viewBox="0 0 24 24"><defs><linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#feda75"/><stop offset="30%" stop-color="#fa7e1e"/><stop offset="55%" stop-color="#d62976"/><stop offset="80%" stop-color="#962fbf"/><stop offset="100%" stop-color="#4f5bd5"/></linearGradient></defs><path fill="url(#ig-grad)" d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm0 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm5 2.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.3 5.8a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg>',
  tt:'<svg viewBox="0 0 24 24"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.2a7.4 7.4 0 0 0 4.3 1.4V7.5a4.3 4.3 0 0 1-3.2-1.7z"/></svg>',
  yt:'<svg viewBox="0 0 24 24"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8zM10 15V9l5.2 3z"/></svg>',
  wa:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.100 14.900l-.4-.2-2.600.7.7-2.500-.3-.4A8 8 0 0 1 12 4zM8.800 7.500c-.2 0-.5.100-.7.400-.5.500-.8 1.200-.7 2 .2 1.200.9 2.300 1.800 3.300 1.200 1.300 2.700 2.200 4.400 2.600.8.200 1.600-.2 2-.8.2-.4.200-.7.100-.8l-1.600-.8c-.2-.1-.4 0-.5.200l-.6.700c-.1.100-.3.200-.5.100-1.200-.5-2.200-1.400-2.800-2.600-.1-.2 0-.3.100-.5l.4-.5c.1-.2.100-.3 0-.5l-.7-1.600c-.1-.2-.3-.3-.5-.3z"/></svg>'
};

const PAGES = [
  ['index.html','Inicio'],
  ['descargar.html','Descargar'],
  ['nosotros.html','Nosotros'],
  ['contacto.html','Contacto']
];

const current = location.pathname.split('/').pop() || 'index.html';
const act = f => (f === current ? ' class="active"' : '');

function socialLinks(){
  return `<div class="social">
    <a href="${CONFIG.facebook}" target="_blank" rel="noopener">${ICON.fb} Facebook</a>
    <a href="${CONFIG.instagram}" target="_blank" rel="noopener">${ICON.ig} Instagram</a>
    <a href="${CONFIG.tiktok}" target="_blank" rel="noopener">${ICON.tt} TikTok</a>
    <a href="${CONFIG.youtube}" target="_blank" rel="noopener">${ICON.yt} YouTube</a>
  </div>`;
}

function buildHeader(){
  const el = document.getElementById('site-header');
  if(!el) return;
  el.innerHTML = `
  <div class="topbar"><div class="wrap">
    <p>Bienvenido a ${CONFIG.nombre}. Apps para talleres de ventanas, puertas, vidrio y melamina.</p>
    ${socialLinks()}
  </div></div>
  <header class="header"><div class="wrap">
    <a class="brand" href="index.html"><img src="img/logo.png" alt="" onerror="this.remove()">Espiza <span>Aplicaciones</span></a>
    <button class="burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav"><i></i><i></i><i></i></button>
    <nav class="nav" id="nav"><ul>
      ${PAGES.map(([f,t]) => `<li><a href="${f}"${act(f)}>${t}</a></li>`).join('')}
    </ul></nav>
  </div></header>`;

  const burger = el.querySelector('.burger'), nav = el.querySelector('.nav');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
}

function buildFooter(){
  const el = document.getElementById('site-footer');
  if(!el) return;
  el.innerHTML = `
  <footer class="footer">
    <div class="wrap footer-grid">
      <div>
        <h4>${CONFIG.nombre}</h4>
        <p>Aplicaciones útiles y simples para talleres de ventanas, puertas, vidrio y melamina.</p>
        ${socialLinks()}
      </div>
      <div><h4>Nosotros</h4><ul>
        <li><a href="nosotros.html">Quiénes somos</a></li>
        <li><a href="privacidad.html">Política de privacidad</a></li>
        <li><a href="terminos.html">Términos y condiciones</a></li>
      </ul></div>
      <div><h4>Aplicaciones</h4><ul>
        <li><a href="index.html">Inicio</a></li>
        <li><a href="descargar.html">Descargar</a></li>
      </ul></div>
      <div><h4>Contacto</h4><ul>
        <li><a href="contacto.html">✉️ Formulario de contacto</a></li>
        <li><a class="wa-link" href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">${ICON.wa} WhatsApp</a></li>
      </ul></div>
    </div>
    <div class="copy">${CONFIG.nombre} ${new Date().getFullYear()} – Todos los derechos reservados.</div>
  </footer>
  <a class="wa" href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">${ICON.wa}</a>`;
}

function setupForm(){
  const f = document.getElementById('contact-form');
  if(!f) return;
  f.addEventListener('submit', e => {
    e.preventDefault();
    const v = n => f.elements[n].value.trim();
    const err = document.getElementById('form-error');
    if(!v('nombre') || !v('correo') || !v('mensaje')){
      err.textContent = 'Completa nombre, correo y mensaje para continuar.';
      return;
    }
    if(!/^\S+@\S+\.\S+$/.test(v('correo'))){
      err.textContent = 'Escribe un correo válido, por ejemplo tu@correo.com.';
      return;
    }
    err.textContent = '';
    const texto = `Hola, soy ${v('nombre')}.\nCorreo: ${v('correo')}\n` +
      (v('telefono') ? `Teléfono: ${v('telefono')}\n` : '') + `\n${v('mensaje')}`;
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  });
}

buildHeader(); buildFooter(); setupForm();