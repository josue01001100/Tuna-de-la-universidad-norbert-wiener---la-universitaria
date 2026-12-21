// js/main.js (LÍNEA 1)
import { diagramasAcordesSVG } from './acordes.js';
// Datos Generales
const datosFundacion = {
  fecha: "15 de marzo del 2015",
  universidad: "Universidad Privada Norbert Wiener",
  ubicacion: "Lima - Perú",
  lema: "La tuna que ronda hasta que la noche termine"
};

// Lista completa ROA (Real Orden de Ascenso)
const roaData = [
  { num: 1, nombre: "Celestino Roberto Hernández Molina", mote: "Centella", profesion: "Ingeniería Industrial", anio: "2015", padrino: "Hueso", testigo: "Yuyín", fecha: "15 de marzo", hora: "12:03 - 12:05", lugar: "plaza de armas de surco, Lima, Peru", foto: "./assets/centella.jpg" },
  { num: 2, nombre: "Juan Carlos Alcalde Terreros", mote: "Químico", profesion: "Tecnología Médica en Laboratorio Clínico", anio: "2015", padrino: "Hueso", testigo: "Rafiki", fecha: "15 de marzo", hora: "12:03 - 12:05", lugar: "plaza de armas de surco, Lima, Peru", foto: "./assets/quimico.jpg" },
  { num: 3, nombre: "Herald Carlos Fiestas Piscoya", mote: "Rex", profesion: "Administración de Hotelería y Turismo", anio: "2015", padrino: "Hueso", testigo: "Rafiki", fecha: "15 de marzo", hora: "12:03 - 12:05", lugar: "plaza de armas de surco, Lima, Peru", foto: "./assets/rex.jpg" },
  { num: 4, nombre: "Miguel Angel Acosta Guerra", mote: "Phineas", profesion: "Farmacia y Bioquímica", anio: "2015", padrino: "Cavernícola", testigo: "Rafiki", fecha: "15 de marzo", hora: "12:03 - 12:05", lugar: "plaza de armas de surco, Lima, Peru", foto: "./assets/phineas.jpg" },
  { num: 5, nombre: "Gary Neil Diaz Torres", mote: "Gato de Iglesia", profesion: "Administración y Negocios Internacionales", anio: "2015", padrino: "Rafiki", testigo: "Yuyín", fecha: "-", hora: "-", lugar: "-", foto: "./assets/gato de iglesia.jpg" },
  { num: 6, nombre: "Angel de Jesús Valdivieso Araujo", mote: "Lo Tumbo", profesion: "Tecnología Médica en Terapia Física y Rehabilitación", anio: "2015", padrino: "Centella", testigo: "Químico", fecha: "18 de julio", hora: "-", lugar: "Parque Jorge Washington, lima, Perú", foto: "./assets/lotumbo.jpg" },
  { num: 7, nombre: "Flavio César Mendoza Gaona", mote: "Palito", profesion: "Psicología", anio: "2015", padrino: "Centella", testigo: "Phineas", fecha: "-", hora: "-", lugar: "-", foto: "./assets/palito.jpg" },
  { num: 8, nombre: "Carlos Zenitchimaru Franco Chávez", mote: "Yufra", profesion: "Odontología", anio: "2015", padrino: "-", testigo: "Gato de Iglesia", fecha: "-", hora: "-", lugar: "-", foto: "./assets/yufra.jpg" },
  { num: 9, nombre: "Wyatt Dempsey Caqui Rivera", mote: "Ruiseñor", profesion: "Administración y negocios internacionales ", anio: "2016", padrino: "-", testigo: "-", fecha: "-", hora: "-", lugar: "-", foto: "./assets/ruiseñor.jpg" },
  { num: 10, nombre: "Diego Alonso Peña Villafana", mote: "Cucho", profesion: "Ingeniería Electrónica", anio: "2016", padrino: "Arena", testigo: "Jujuy", fecha: "-", hora: "-", lugar: "-", foto: "./assets/cucho.jpg" },
  { num: 11, nombre: "Juan Francisco Quiquia Valenzuela", mote: "Matagato", profesion: "Derecho", anio: "2016", padrino: "Colón", testigo: "Cavernícola", fecha: "-", hora: "-", lugar: "-" },
  { num: 12, nombre: "Jhon David Torres Rueda", mote: "Lord Farquad", profesion: "Tecnología Médica en Terapia Física y Rehabilitación", anio: "2017", padrino: "Rex", testigo: "Quimico", fecha: "-", hora: "-", lugar: "-", foto: "./assets/lord.jpg" },
  { num: 13, nombre: "Marco Antonio Lucas Apari", mote: "Frankenstein", profesion: "Psicología", anio: "2017", padrino: "Químico", testigo: "Rex", fecha: "-", hora: "-", lugar: "-", foto: "./assets/frankenstein.jpg" },
  { num: 14, nombre: "Carlos Alberto Uchuya Medina", mote: "Nobita", profesion: "Psicología", anio: "2018", padrino: "Palito", testigo: "Quimico", fecha: "-", hora: "-", lugar: "-", foto: "./assets/nobita.jpg" },
  { num: 15, nombre: "Freddy Junior Escurra García", mote: "Garfield", profesion: "Medicina Humana", anio: "2018", padrino: "Rex", testigo: "Centella", fecha: "-", hora: "-", lugar: "-", foto: "./assets/garfield.jpg" },
  { num: 16, nombre: "Orlando de Jesús Bedoya Morro", mote: "Camarada", profesion: "Medicina Humana", anio: "2019", padrino: "Cucho", testigo: "Lopez", fecha: "-", hora: "-", lugar: "-", foto: "./assets/camarada.jpg" },
  { num: 17, nombre: "Miguel Angel Corsino Cana", mote: "Olaf", profesion: "Derecho y Ciencias Políticas", anio: "2022", padrino: "Nobita", testigo: "Quimico", fecha: "-", hora: "-", lugar: "-", foto: "./assets/olaf.jpg" },
  { num: 18, nombre: "Albaro Gerardo Yupa Ortega", mote: "Baljeet", profesion: "Medicina Humana", anio: "2022", padrino: "Nobita", testigo: "Centella", fecha: "-", hora: "-", lugar: "-", foto: "./assets/baljeet.jpg" },
  { num: 19, nombre: "Gustavo Franco Rubina Medina", mote: "Largo Adams", profesion: "Psicología", anio: "2023", padrino: "Nobita", testigo: "Centella", fecha: "10 de diciembre", hora: "02:00 am", lugar: "Pueblito Boyacense, Duitama, Colombia", foto: "./assets/Largo.jpg"},
  { num: 20, nombre: "Jaime Arturo Pacheco Retamozo", mote: "Charlie Brown", profesion: "Contabilidad y Auditoría", anio: "2024", padrino: "Largo", testigo: "Cucho", fecha: "29 de junio", hora: "-", lugar: "Parque militar Francisco Bolognesi, Pueblo Libre, Perú", foto: "./assets/charlie-brown.jpg"},
  { num: 21, nombre: "Jose Andres Quispe Abanto", mote: "Flan", profesion: "Enfermería", anio: "2024", padrino: "Quimico", testigo: "Cucho", fecha: "29 de junio", hora: "-", lugar: "Plaza Bolívar, Pueblo Libre, Perú", foto: "./assets/flan.jpg"},
  { num: 22, nombre: "Carlos Antonio Loayza Prado", mote: "Kbooms", profesion: "Medicina Humana", anio: "2024", padrino: "Olaf", testigo: "Nobita", fecha: "29 de junio", hora: "-", lugar: "Plaza Bolívar, Pueblo Libre, Perú", foto: "./assets/kbooms.jpg"},
  { num: 23, nombre: "Joseph Elí Victor Carmen Rodriguez", mote: "jackie chan", profesion: "Medicina Humana", anio: "2026", padrino: "nobita", testigo: "rex", fecha: "11 de septiembre de 2026", hora: "7:30 pm", lugar: "Plaza de San Blas, Cusco, Perú", foto: "./assets/jackie-chu.jpg" },
  { num: 24, nombre: "Josué Luis Sánchez Hurtado", mote: "Messi", profesion: "Medicina Humana", anio: "2026", padrino: "Químico", testigo: "Jackie Chan", fecha: "12 de Diciembre de 2026", hora: "11:15 pm", lugar: "Parque José Del Carmen Marín Arista, la molina", foto: "./assets/" },
  { num: 25, nombre: "Jesus Adrian Durand Huamaní", mote: "Hormiga", profesion: "Ingenieria Industrial", anio: "2026", padrino: "nobita", testigo: "rex", fecha: "12 de Diciembre de 2026", hora: "11:30 pm", lugar: "Parque José Del Carmen Marín Arista, la molina", foto: "./assets/" },
  { num: 26, nombre: "Christopher Josías Benly Cruz López", mote: "Oso noble", profesion: "Medicina Humana", anio: "2026", padrino: "nobita", testigo: "rex", fecha: "12 de Diciembre de 2026", hora: "11:45 pm", lugar: "Parque José Del Carmen Marín Arista, la molina", foto: "./assets/" }
];

// Decálogo del Pardillo
const decalogoData = {
  dedicatoria: "Para ese atolondrado ser, que siendo alguien no es nada, así como a todos los demás proyectos mutantes de pardillo va esta arenga de la que es menester guardar escrupuloso cumplimiento.",
  puntos: [
    { num: 1, regla: "El pardillo es el último mono.", detalle: "Aquel ser de inocencia láctea que primerizamente ingresa a la tuna de la Universidad Privada Norbert Wiener no será considerado ni siquiera como pardillo, llegará a tal grado tras diversas andanzas y desventuras." },
    { num: 2, regla: "El pardillo no opina, asume la opinión de los veteranos.", detalle: "" },
    { num: 3, regla: "El pardillo es un ser sonriente y servicial para con la veteranía.", detalle: "El pardillo da todo de sí para la tuna, nunca espera nada de ella. Cuan lejos ha de estar un pardillo de albergar la protesta o el gesto agrio." },
    { num: 4, regla: "Es menester la demostración, por el pardo, de sus buenas artes musicales hacia las que ha de tener primordial interés.", detalle: "" },
    { num: 5, regla: "Los ensayos son sagrados para el pardillo, su desinterés e inasistencia encolerizará a la veteranía.", detalle: "" },
    { num: 6, regla: "El vino es indispensable en todo buen ensayo.", detalle: "Cuantos puntos gana un pardillo cumpliendo con el puntual abastecimiento de la bodega veteranal y cuantos pierde aquel ser dejado de si para tales menesteres." },
    { num: 7, regla: "Es competencia de la tuna conocer que el pardo es un buen bebedor.", detalle: "Deberá tener prestancia en sus demostraciones, así como en los banquetes." },
    { num: 8, regla: "Las demostraciones del pardillo en el arte de la conquista de feminas deberán ser: convincentes, elegantes, corteses, varoniles y sobre todo de buen gusto ... ¡Nunca altaneros!", detalle: "" },
    { num: 9, regla: "El pardillo llamado a ser tuna ha de albergar dentro de sí a un ser de monstruosa alegría e ingenio mental.", detalle: "Ser pardillo implica ser asiduo en rondas y trasiegos peregrinos del buen tumar. En otras palabras, estar dispuesto a todo lo honesto que nos rodea en este mundo." },
    { num: 10, regla: "Las rondas son el pan de la tuna, el pardillo debe honrar este precepto, siendo cumplido y holgado en la organización de las mismas.", detalle: "" }
  ],
  neofito: "Si el pardillo demuestra buen hacer en todas estas primeras artes, podrá pasar a ser considerado neófito, que es aquel ser que tras pacientes tiempos de pardo existencia parece al fin preparado por comenzar a aprender el significado de nuestra sagrada cofradía, respetando el mensaje de nuestros fundadores."
};

// Navegación por pestañas
function switchTab(tabId) {
    const allTabs = document.querySelectorAll('.tab-content');
    allTabs.forEach(tab => tab.classList.remove('active'));
    
    const allButtons = document.querySelectorAll('.nav-btn');
    allButtons.forEach(btn => btn.classList.remove('active'));

    const selectedTab = document.getElementById(tabId);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    const navBtnToActivate =
      document.querySelector(`.nav-btn[data-tab="${tabId}"]`) ||
      document.querySelector(`.nav-btn[onclick*="${tabId}"]`);
    if (navBtnToActivate) {
        navBtnToActivate.classList.add('active');
    }

    if (typeof renderROACards === 'function') {
        renderROACards();
    }

    if (tabId === 'galeria' && galeriaItems.length === 0) {
        cargarGaleriaPublica();
    }
    
    if (tabId === 'admin') {
        inicializarCreadorAcordes();
        requestAnimationFrame(() => ajustarEscalaCancionMovil());
    }

    if (tabId === 'cancionero') {
        requestAnimationFrame(() => ajustarEscalaCancionMovil());
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Filtro inteligente para el Cancionero (Busca por título, género o compás)
function filterSongs() {
  const input = document.getElementById('songSearch');
  if (!input) return;
  const filter = input.value.toLowerCase().trim();
  
  const botonesCanciones = document.querySelectorAll('#contenedor-cancionero .song-index-btn');
  
  if (botonesCanciones.length > 0) {
    botonesCanciones.forEach(btn => {
      const datosBusqueda = btn.getAttribute('data-search') || '';
      btn.style.display = datosBusqueda.includes(filter) ? 'flex' : 'none';
    });
  } else {
    const songs = document.querySelectorAll('.song-accordion');
    songs.forEach(song => {
      const title = song.querySelector('.song-title').textContent.toLowerCase();
      song.style.display = title.includes(filter) ? 'block' : 'none';
    });
  }
}

// 1. Cargar la lista desde el indice.json incluyendo género y compás
async function cargarIndiceCanciones() {
  const container = document.getElementById('contenedor-cancionero');
  if (!container) return;

  try {
    const respuesta = await fetch('canciones/indice.json');
    if (!respuesta.ok) throw new Error("No se pudo cargar el índice de canciones.");
    
    const listaCanciones = await respuesta.json();
    
    let htmlLista = '<div style="display: flex; flex-direction: column; gap: 12px; margin-top: 15px;">';
    
    listaCanciones.forEach(song => {
      const textoBusqueda = `${song.titulo} ${song.tipo || ''} ${song.compas || ''}`.toLowerCase();
      
      htmlLista += `
        <button onclick="cargarCancion('${song.archivo}')" class="song-index-btn" data-search="${textoBusqueda}" style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          text-align: left; 
          padding: 14px 20px; 
          font-size: 1.05rem; 
          font-family: 'Cinzel', serif, Georgia; 
          background: linear-gradient(135deg, rgba(20, 15, 25, 0.95), rgba(35, 25, 45, 0.9)); 
          border: 1px solid rgba(212, 175, 55, 0.4); 
          border-left: 3px solid #d4af37;
          color: #e5c158; 
          border-radius: 4px; 
          cursor: pointer; 
          box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.6), 0 2px 5px rgba(0,0,0,0.4);
          transition: all 0.3s ease;
        " onmouseover="this.style.background='linear-gradient(135deg, rgba(45, 30, 55, 0.95), rgba(60, 40, 75, 0.9))'; this.style.borderColor='#d4af37'; this.style.color='#fff';" 
           onmouseout="this.style.background='linear-gradient(135deg, rgba(20, 15, 25, 0.95), rgba(35, 25, 45, 0.9))'; this.style.borderColor='rgba(212, 175, 55, 0.4)'; this.style.color='#e5c158';">
          
          <span> ${song.titulo}</span>
          ${song.tipo ? `<span style="font-size: 0.8rem; opacity: 0.8; background: rgba(212, 175, 55, 0.15); padding: 3px 8px; border-radius: 10px; border: 1px solid rgba(212,175,55,0.3);">${song.tipo} ${song.compas ? '(' + song.compas + ')' : ''}</span>` : ''}
        </button>`;
    });
    
    htmlLista += '</div>';
    container.innerHTML = htmlLista;

  } catch (error) {
    console.error("Error:", error);
    container.innerHTML = '<p style="color: #ff6b6b; text-align: center; font-family: Cinzel, serif;">Error al cargar las canciones del cancionero.</p>';
  }
}

function parseFontSizeToPx(valor, fallbackPx = 14) {
  if (!valor) return fallbackPx;
  const str = String(valor).trim();
  const num = parseFloat(str);
  if (Number.isNaN(num)) return fallbackPx;
  if (str.endsWith('px')) return num;
  if (str.endsWith('rem')) {
    const rootPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    return num * rootPx;
  }
  return num;
}

// Escala proporcionalmente CUALQUIER canción (dinámica, estática o vista previa) en PC y móvil
function ajustarEscalaCancionMovil() {
  const pages = document.querySelectorAll(
    '#contenedor-cancionero .song-page, #cancionero .song-page, #livePreviewContainer .song-page'
  );
  if (!pages.length) return;

  const esMovil = window.innerWidth <= 768;
  const esLandscapeMovil = window.innerWidth <= 960 && window.matchMedia('(orientation: landscape)').matches;
  const containerCols = (page) => {
    const match = page.closest('.song-chords-container')?.className.match(/cols-(\d)/);
    return match ? parseInt(match[1], 10) : 1;
  };

  pages.forEach((page) => {
    if (!page.dataset.desktopFontSize) {
      page.dataset.desktopFontSize = page.style.fontSize || '0.88rem';
    }

    const baseDesktopPx = parseFontSizeToPx(page.dataset.desktopFontSize, 14);
    const cols = containerCols(page);
    const lines = Array.from(page.querySelectorAll('.song-line'));

    const computedStyle = getComputedStyle(page);
    const padX = (parseFloat(computedStyle.paddingLeft) || 0) + (parseFloat(computedStyle.paddingRight) || 0);
    const baseWidth = page.clientWidth || page.parentElement?.clientWidth || window.innerWidth;
    const availableWidth = baseWidth - padX - 6;

    page.style.setProperty('--base-font', `${baseDesktopPx}px`);

    if (!esMovil && !esLandscapeMovil) {
      let desktopPx = baseDesktopPx;
      if (window.innerWidth >= 992 && cols >= 4 && lines.length > 12) {
        desktopPx = Math.min(desktopPx, 12.5);
      }
      page.style.fontSize = `${desktopPx}px`;

      if (availableWidth > 0 && lines.length) {
        let maxRatio = 1;
        lines.forEach((line) => {
          const prevWhiteSpace = line.style.whiteSpace;
          line.style.whiteSpace = 'nowrap';
          const lineWidth = line.scrollWidth;
          line.style.whiteSpace = prevWhiteSpace;
          if (lineWidth > availableWidth) {
            maxRatio = Math.max(maxRatio, lineWidth / availableWidth);
          }
        });
        if (maxRatio > 1) {
          page.style.fontSize = `${Math.max(9.5, +(desktopPx / maxRatio * 0.98).toFixed(2))}px`;
        }
      }
      return;
    }

    const factorInicial = esLandscapeMovil ? 0.65 : 0.92;
    let candidatePx = Math.max(9.5, baseDesktopPx * factorInicial);
    page.style.fontSize = `${candidatePx}px`;

    if (availableWidth > 0 && lines.length) {
      let minRatio = 1;
      lines.forEach((line) => {
        const prevWhiteSpace = line.style.whiteSpace;
        line.style.whiteSpace = 'nowrap';
        const lineWidth = line.scrollWidth;
        line.style.whiteSpace = prevWhiteSpace;
        if (lineWidth > availableWidth) {
          const ratio = availableWidth / lineWidth;
          if (ratio < minRatio) minRatio = ratio;
        }
      });

      candidatePx = candidatePx * minRatio * 0.94;
      const minFloor = esLandscapeMovil ? 7.5 : 8.5;
      const maxCeiling = esLandscapeMovil ? 14 : 17;
      const finalPx = Math.max(minFloor, Math.min(maxCeiling, +candidatePx.toFixed(2)));
      page.style.fontSize = `${finalPx}px`;
    }
  });
}

// 2. Cargar una canción individual y agregar un botón para volver atrás
async function cargarCancion(nombreArchivo) {
  const container = document.getElementById('contenedor-cancionero');
  if (!container) return;

  try {
    const respuesta = await fetch(`canciones/${nombreArchivo}`);
    if (!respuesta.ok) throw new Error("No se pudo cargar el archivo de la canción.");
    
    const contenidoHtml = await respuesta.text();
    
    container.innerHTML = `
      <button onclick="cargarIndiceCanciones()" style="margin-bottom: 15px; padding: 8px 15px; background: #c0392b; color: #fff; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">
        ⬅ Volver a la lista de canciones
      </button>
      ${contenidoHtml}
    `;
    
    window.scrollTo({ top: 0, behavior: 'smooth' });

    requestAnimationFrame(() => {
      ajustarEscalaCancionMovil();
    });

  } catch(error) {
    console.error("Error al cargar la canción:", error);
  }
}

// Renderizar Tarjetas ROA
function renderROACards() {
  const container = document.getElementById('roaCardsContainer');
  if (!container) return;
  container.innerHTML = "";
  roaData.forEach(tuno => {
    const card = document.createElement('div');
    card.className = 'roa-card';
    card.setAttribute('data-roa', tuno.num);
    
    if (tuno.foto) {
      card.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.85)), url('${tuno.foto}')`;
      card.style.backgroundSize = 'cover';
      card.style.backgroundPosition = 'center';
    }

    card.innerHTML = `
      <div class="roa-card-header">
        <span class="roa-card-badge">ROA N° ${tuno.num}</span>
        <span class="roa-card-year">${tuno.anio}</span>
      </div>
      <div class="roa-card-body">
        <h3 class="roa-card-mote">"${tuno.mote}"</h3>
        <h4 class="roa-card-name">${tuno.nombre}</h4>
        <p class="roa-card-profession"><strong>Carrera:</strong> ${tuno.profesion || 'No especificada'}</p>
      </div>
      <div class="roa-card-footer">
        <div class="roa-card-meta">
          <span><strong>Padrino:</strong> ${tuno.padrino || '-'}</span>
          <span><strong>Testigo:</strong> ${tuno.testigo || '-'}</span>
          <span><strong>Fecha de Ascenso:</strong> ${tuno.fecha || '-'}</span>
          <span><strong>Hora:</strong> ${tuno.hora || '-'}</span>
          <span><strong>Lugar:</strong> ${tuno.lugar || '-'}</span>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// Filtro rápido ROA
function filterROACards() {
  const input = document.getElementById('roaSearch');
  if (!input) return;
  const filter = input.value.toLowerCase();
  const cards = document.querySelectorAll('.roa-card');
  cards.forEach(card => {
    const textContent = card.textContent.toLowerCase();
    card.style.display = textContent.includes(filter) ? 'flex' : 'none';
  });
}

// ==========================================
// GALERÍA PÚBLICA · LÍNEA DE TIEMPO Y DESCARGA (SIN FILTROS)
// ==========================================
let galeriaItems = [];
let filtroGaleriaActivo = 'todos';
let lightboxIndex = -1;
const cachePrecarga = new Map();

function escaparHtml(valor) {
  return String(valor ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizarRutaRelativa(ruta) {
  const limpia = String(ruta || '').trim().replace(/\\/g, '/');
  if (!limpia) return '';
  if (/^(https?:)?\/\//i.test(limpia)) return limpia;
  return limpia.startsWith('./') ? limpia : `./${limpia.replace(/^\/+/, '')}`;
}

function obtenerThumbGaleria(item) {
  if (item && typeof item.thumb === 'string' && item.thumb.trim()) {
    return normalizarRutaRelativa(item.thumb);
  }
  const src = normalizarRutaRelativa(item?.src);
  const match = src.match(/^\.\/galeria\/fotos\/(.+)$/i);
  if (!match) return src;
  const nombre = match[1];
  const sinExt = nombre.replace(/\.[^./]+$/, '');
  return `./galeria/thumbs/${sinExt}.jpg`;
}

function parsearSegundosHora(item) {
  const raw = String(item?.hora || item?.horaInicio || '').trim();
  if (!raw) return Number.MAX_SAFE_INTEGER;
  const partes = raw.split(':').map(n => Number(n));
  if (partes.some(Number.isNaN)) return Number.MAX_SAFE_INTEGER;
  const [h = 0, m = 0, s = 0] = partes;
  return h * 3600 + m * 60 + s;
}

function compararItemsGaleria(a, b) {
  const cmpFecha = String(b?.fecha || '').localeCompare(String(a?.fecha || ''));
  if (cmpFecha !== 0) return cmpFecha;

  const horaA = parsearSegundosHora(a);
  const horaB = parsearSegundosHora(b);
  if (horaA !== horaB) return horaA - horaB;

  const ordenA = Number.isFinite(Number(a?.orden)) ? Number(a.orden) : Number.MAX_SAFE_INTEGER;
  const ordenB = Number.isFinite(Number(b?.orden)) ? Number(b.orden) : Number.MAX_SAFE_INTEGER;
  if (ordenA !== ordenB) return ordenA - ordenB;

  return String(a?.id || '').localeCompare(String(b?.id || ''));
}

function manejarErrorThumb(imgEl) {
  const fullSrc = imgEl?.dataset?.full;
  if (fullSrc && imgEl.dataset.fallbackTried !== '1') {
    imgEl.dataset.fallbackTried = '1';
    imgEl.src = fullSrc;
    return;
  }
  const card = imgEl?.closest('.timeline-photo-card');
  if (card) {
    card.style.display = 'none';
    const grupo = card.closest('.timeline-group');
    if (grupo) {
      const visibles = Array.from(grupo.querySelectorAll('.timeline-photo-card'))
        .filter(el => el.style.display !== 'none');
      if (visibles.length === 0) grupo.style.display = 'none';
    }
  }
}

async function cargarGaleriaPublica() {
  const timeline = document.getElementById('galeriaTimeline');
  if (!timeline) return;

  try {
    const resp = await fetch('./galeria/galeria-publica.json', { cache: 'no-cache' });
    if (!resp.ok) throw new Error('No se pudo cargar galeria-publica.json');
    const data = await resp.json();

    const vistos = new Set();
    galeriaItems = (Array.isArray(data) ? data : [])
      .filter(item => item && item.src && String(item.src).trim() !== '')
      .filter(item => item.epoca !== 'ascensos' && item.tipo !== 'ascenso')
      .map(item => ({ ...item, src: normalizarRutaRelativa(item.src) }))
      .filter(item => {
        const clave = item.src.toLowerCase();
        if (vistos.has(clave)) return false;
        vistos.add(clave);
        return true;
      })
      .sort(compararItemsGaleria);

    renderizarFiltrosGaleria();
    renderizarTimelineGaleria();
  } catch (err) {
    console.error('Error al cargar la galería pública:', err);
    timeline.innerHTML = '<p style="color:#ff6b6b;">No se pudo cargar la galería pública.</p>';
  }
}

function renderizarFiltrosGaleria() {
  const cont = document.getElementById('galeriaFiltros');
  if (!cont) return;

  const anios = ['todos', ...new Set(galeriaItems.map(i => i.anio).filter(Boolean))];
  cont.innerHTML = anios.map(anio => `
    <button type="button" class="galeria-filter-btn ${filtroGaleriaActivo === anio ? 'active' : ''}" onclick="filtrarGaleria('${escaparHtml(anio)}')">
      ${anio === 'todos' ? 'Todo' : escaparHtml(anio)}
    </button>
  `).join('');
}

function filtrarGaleria(anio) {
  filtroGaleriaActivo = anio;
  renderizarFiltrosGaleria();
  renderizarTimelineGaleria();
}

function renderizarTimelineGaleria() {
  const timeline = document.getElementById('galeriaTimeline');
  if (!timeline) return;

  const visibles = filtroGaleriaActivo === 'todos'
    ? galeriaItems
    : galeriaItems.filter(i => i.anio === filtroGaleriaActivo);

  if (!visibles.length) {
    timeline.innerHTML = '<p>No hay fotos para este filtro.</p>';
    return;
  }

  const grupos = new Map();
  visibles.forEach(item => {
    const clave = item.etiquetaFecha || item.fecha || 'Sin fecha';
    if (!grupos.has(clave)) grupos.set(clave, []);
    grupos.get(clave).push(item);
  });

  let html = '';
  grupos.forEach((items, fechaLabel) => {
    html += `<div class="timeline-group"><div class="timeline-date-node">${escaparHtml(fechaLabel)}</div><div class="timeline-cards-grid">`;
    items.forEach(item => {
      const idxReal = galeriaItems.findIndex(x => x.id === item.id);
      const thumbSrc = obtenerThumbGaleria(item);
      html += `
        <article class="timeline-photo-card">
          <img
            src="${escaparHtml(thumbSrc)}"
            data-full="${escaparHtml(item.src)}"
            alt="${escaparHtml(item.titulo)}"
            loading="lazy"
            decoding="async"
            onclick="abrirLightboxGaleria(${idxReal})"
            onerror="manejarErrorThumb(this)"
          >
          <div class="timeline-photo-footer">
            <div>
              <strong>${escaparHtml(item.titulo)}</strong><br>
              <small>${escaparHtml(item.lugar || '')}</small>
            </div>
            <button type="button" class="btn-descargar-foto" onclick="descargarFotoGaleriaPorId('${escaparHtml(item.id)}')">Descargar</button>
          </div>
        </article>`;
    });
    html += '</div></div>';
  });

  timeline.innerHTML = html;
}

function precargarOriginal(src) {
  if (!src) return Promise.resolve();
  if (cachePrecarga.has(src)) return cachePrecarga.get(src);

  const promesa = (async () => {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    if (typeof img.decode === 'function') {
      await img.decode();
    } else {
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });
    }
    return img;
  })().catch(() => null);

  cachePrecarga.set(src, promesa);
  return promesa;
}

function precargarVecinasLightbox(index) {
  if (galeriaItems.length < 2) return;
  const prevIdx = (index - 1 + galeriaItems.length) % galeriaItems.length;
  const nextIdx = (index + 1) % galeriaItems.length;
  precargarOriginal(galeriaItems[prevIdx]?.src);
  precargarOriginal(galeriaItems[nextIdx]?.src);
}

async function descargarFotoGaleria(item) {
  if (!item) return;
  const nombreArchivo = item.archivoDescarga || `${item.fecha || 'tuna'}-${item.id || 'foto'}.jpg`;
  try {
    const resp = await fetch(item.src);
    if (!resp.ok) throw new Error('Error al obtener imagen');
    const blob = await resp.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nombreArchivo;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  } catch (_) {
    window.open(item.src, '_blank', 'noopener,noreferrer');
  }
}

function descargarFotoGaleriaPorId(id) {
  const item = galeriaItems.find(x => x.id === id);
  descargarFotoGaleria(item);
}

async function abrirLightboxGaleria(index) {
  if (index < 0 || index >= galeriaItems.length) return;
  lightboxIndex = index;
  const item = galeriaItems[index];
  const modal = document.getElementById('galeriaLightbox');
  const imgEl = document.getElementById('lightboxImg');
  if (!modal || !imgEl) return;

  const tituloEl = document.getElementById('lightboxTitulo');
  const detalleEl = document.getElementById('lightboxDetalle');
  const btnDescarga = document.getElementById('lightboxDescargarBtn');

  if (tituloEl) tituloEl.textContent = item.titulo || '';
  if (detalleEl) {
    detalleEl.textContent = `${item.etiquetaFecha || item.fecha || ''} · ${item.lugar || ''} (cargando original...)`;
  }
  if (btnDescarga) btnDescarga.onclick = () => descargarFotoGaleria(item);

  const thumbSrc = obtenerThumbGaleria(item);
  imgEl.onerror = () => {
    imgEl.onerror = null;
    imgEl.src = item.src;
  };
  imgEl.src = thumbSrc;
  imgEl.alt = item.titulo || '';
  modal.style.display = 'flex';

  await precargarOriginal(item.src);

  if (lightboxIndex === index) {
    imgEl.src = item.src;
    if (detalleEl) {
      detalleEl.textContent = `${item.etiquetaFecha || item.fecha || ''} · ${item.lugar || ''}`;
    }
  }

  precargarVecinasLightbox(index);
}

function cerrarLightboxGaleria(event) {
  if (event && event.target !== event.currentTarget) return;
  const modal = document.getElementById('galeriaLightbox');
  if (modal) modal.style.display = 'none';
  lightboxIndex = -1;
}

function navegarLightboxGaleria(delta) {
  if (!galeriaItems.length) return;
  const next = (lightboxIndex + delta + galeriaItems.length) % galeriaItems.length;
  abrirLightboxGaleria(next);
}

document.addEventListener('keydown', (event) => {
  const modal = document.getElementById('galeriaLightbox');
  if (!modal || modal.style.display !== 'flex') return;
  if (event.key === 'Escape') cerrarLightboxGaleria();
  if (event.key === 'ArrowLeft') navegarLightboxGaleria(-1);
  if (event.key === 'ArrowRight') navegarLightboxGaleria(1);
});

// Sistema de Trivia
let questions = [];
let currentQ = 0;

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function getWrongOptions(correctVal, keyType) {
  let pool = [];
  if (keyType === 'mote' || keyType === 'padrino' || keyType === 'testigo') {
    pool = [...new Set(roaData.map(t => t.mote))];
  } else if (keyType === 'nombre') {
    pool = roaData.map(t => t.nombre);
  } else if (keyType === 'profesion') {
    pool = [...new Set(roaData.map(t => t.profesion))];
  } else if (keyType === 'anio') {
    pool = ["2015", "2016", "2017", "2018", "2019", "2022", "2023", "2024"];
  }
  pool = pool.filter(v => v !== correctVal && v !== "-" && v !== "" && v !== undefined);
  shuffleArray(pool);
  const choices = [correctVal, pool[0], pool[1], pool[2]];
  shuffleArray(choices);
  return {
    opts: choices,
    correctIdx: choices.indexOf(correctVal)
  };
}

// Generador total de preguntas cruzadas
function generateQuestions() {
  questions = [];
  
  questions.push({
    question: `¿En qué fecha exacta se formó la Tuna de la ${datosFundacion.universidad}?`,
    options: ["15 de marzo del 2015", "1 de abril del 2015", "15 de mayo del 2016", "20 de enero del 2014"],
    correct: 0
  });

  questions.push({
    question: "¿A quién va dirigida la arenga del Decálogo del Pardillo?",
    options: [
      "A los tunos veteranos de la universidad",
      "Para ese atolondrado ser, que siendo alguien no es nada...",
      "Exclusivamente a los neófitos preparados",
      "A los padrinos y testigos del ascenso"
    ],
    correct: 1
  });

  decalogoData.puntos.forEach(p => {
    let distractoresPunto = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].filter(n => n !== p.num.toString());
    shuffleArray(distractoresPunto);
    let optsPunto = [
      `Punto ${p.num}`,
      `Punto ${distractoresPunto[0]}`,
      `Punto ${distractoresPunto[1]}`,
      `Punto ${distractoresPunto[2]}`
    ];
    shuffleArray(optsPunto);
    questions.push({
      question: `¿A qué número de punto del Decálogo corresponde: "${p.regla}"?`,
      options: optsPunto,
      correct: optsPunto.indexOf(`Punto ${p.num}`)
    });

    if (p.detalle !== "") {
      questions.push({
        question: `Según el Decálogo (${p.regla}), completa: "${p.detalle.substring(0, 45)}..."`,
        options: [
          p.detalle,
          "No importa el abastecimiento si el pardillo canta bien.",
          "El pardillo puede elevar su protesta si es justa.",
          "El veterano debe solicitar opinión al pardillo."
        ],
        correct: 0
      });
    }
  });

  questions.push({
    question: "¿Qué es un Neófito según la conclusión del Decálogo?",
    options: [
      decalogoData.neofito,
      "Aquel pardillo que ha pagado la ronda de vino.",
      "Aquel que ha cumplido un año sin faltar a los ensayos.",
      "Un tuno de beca completo con derecho a voto."
    ],
    correct: 0
  });

  roaData.forEach(tuno => {
    let qMote = getWrongOptions(tuno.mote, 'mote');
    questions.push({
      question: `¿Cuál es el Mote/Apodo de ${tuno.nombre}?`,
      options: qMote.opts,
      correct: qMote.correctIdx
    });

    let qNom = getWrongOptions(tuno.nombre, 'nombre');
    questions.push({
      question: `¿Quién es el Tuno conocido como "${tuno.mote}"?`,
      options: qNom.opts,
      correct: qNom.correctIdx
    });

    if (tuno.profesion !== "-") {
      let qProf = getWrongOptions(tuno.profesion, 'profesion');
      questions.push({
        question: `¿Qué profesión/carrera tiene ${tuno.mote} (${tuno.nombre})?`,
        options: qProf.opts,
        correct: qProf.correctIdx
      });
    }

    let qAnio = getWrongOptions(tuno.anio, 'anio');
    questions.push({
      question: `¿En qué año fue el ascenso de ${tuno.mote}?`,
      options: qAnio.opts,
      correct: qAnio.correctIdx
    });

    if (tuno.padrino !== "-") {
      let qPad = getWrongOptions(tuno.padrino, 'padrino');
      questions.push({
        question: `¿Quién fue el Padrino de ${tuno.mote}?`,
        options: qPad.opts,
        correct: qPad.correctIdx
      });
    }

    if (tuno.testigo !== "-") {
      let qTest = getWrongOptions(tuno.testigo, 'testigo');
      questions.push({
        question: `¿Quién fue el Testigo de ascenso de ${tuno.mote}?`,
        options: qTest.opts,
        correct: qTest.correctIdx
      });
    }

    let optsROA = [
      `ROA N°${tuno.num}`,
      `ROA N°${(tuno.num % 22) + 1}`,
      `ROA N°${((tuno.num + 3) % 22) + 1}`,
      `ROA N°${((tuno.num + 7) % 22) + 1}`
    ];
    shuffleArray(optsROA);
    questions.push({
      question: `¿Qué número de orden ROA ocupa ${tuno.mote} (${tuno.nombre})?`,
      options: optsROA,
      correct: optsROA.indexOf(`ROA N°${tuno.num}`)
    });
  });

  shuffleArray(questions);
}

function loadQuiz() {
  const quizQuestion = document.getElementById('quizQuestion');
  const optionsDiv = document.getElementById('quizOptions');
  if (!quizQuestion || !optionsDiv) return;
  
  if (questions.length === 0) {
    generateQuestions();
  }

  const q = questions[currentQ];
  quizQuestion.innerHTML = `<small style="color:#888;">Pregunta ${currentQ + 1} de ${questions.length}</small><br>${q.question}`;
  
  optionsDiv.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.textContent = opt;
    btn.disabled = false;
    btn.onclick = () => checkAnswer(idx);
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(selectedIdx) {
  const resultDiv = document.getElementById('quizResult');
  const optionsDiv = document.getElementById('quizOptions');
  if (!resultDiv) return;

  if (optionsDiv) {
    const buttons = optionsDiv.querySelectorAll('button');
    buttons.forEach(btn => btn.disabled = true);
  }

  if (selectedIdx === questions[currentQ].correct) {
    resultDiv.innerHTML = '<p class="result-msg correct">¡Correcto! Aúpa Wiener</p>';
  } else {
    const correctaText = questions[currentQ].options[questions[currentQ].correct];
    resultDiv.innerHTML = `<p class="result-msg incorrect">Incorrecto. La respuesta correcta era: "${correctaText}"</p>`;
  }

  setTimeout(() => {
    currentQ = (currentQ + 1) % questions.length;
    resultDiv.innerHTML = "";
    loadQuiz();
  }, 2200);
}

const ADMIN_PASS = "messi180411pm";
let esAdminAutenticado = false;

function solicitarAccesoAdmin() {
  if (esAdminAutenticado) {
    poblarSelectorCanciones();
    switchTab('admin');
    actualizarVistaPrevia();
    return;
  }
  
  const password = prompt("Ingresa la contraseña de administrador:");
  if (password === ADMIN_PASS) {
    esAdminAutenticado = true;
    poblarSelectorCanciones();
    switchTab('admin');
    actualizarVistaPrevia();
  } else if (password !== null) {
    alert("Contraseña incorrecta.");
  }
}

function parsearTextoACancioneroHTML(texto, fontSize) {
  if (!texto) texto = '';
  
  const bloquesColumnas = texto.split('[SALTO]');
  let htmlPaginas = '';
  const tamañoAplicado = fontSize && fontSize.trim() !== '' ? fontSize.trim() : '0.88rem';
  const colsSelect = document.getElementById('adminColumns');
  const numCols = colsSelect ? parseInt(colsSelect.value, 10) : Math.min(Math.max(bloquesColumnas.length, 1), 4);
  const colsClass = `cols-${Math.min(Math.max(numCols || bloquesColumnas.length || 1, 1), 5)}`;

  bloquesColumnas.forEach((bloque) => {
    const lineas = bloque.split('\n');
    let htmlPaginaActual = `<div class="song-page" style="font-size: ${tamañoAplicado};" data-desktop-font-size="${tamañoAplicado}">`;

    lineas.forEach(linea => {
      const lineaLimpia = linea.trim();
      if (!lineaLimpia) return;

      let lineaHTML = '<div class="song-line">';
      const regex = /\[(.*?)\]([^\s\[]*)/g;
      let lastIndex = 0;
      let match;

      while ((match = regex.exec(lineaLimpia)) !== null) {
        lineaHTML += lineaLimpia.substring(lastIndex, match.index);
        const acorde = match[1];
        let silabaCompleta = match[2];

        if (silabaCompleta.length > 0) {
          const primeraSilaba = silabaCompleta.substring(0, 3); 
          const restoPalabra = silabaCompleta.substring(3);
          lineaHTML += `<span class="syl"><span class="c" onclick="mostrarAcordeModal('${acorde}')">${acorde}</span>${primeraSilaba}</span>${restoPalabra}`;
        } else {
          lineaHTML += `<span class="syl"><span class="c" onclick="mostrarAcordeModal('${acorde}')">${acorde}</span>&nbsp;</span>`;
        }
        lastIndex = regex.lastIndex;
      }

      lineaHTML += lineaLimpia.substring(lastIndex);
      lineaHTML += '</div>';
      htmlPaginaActual += lineaHTML;
    });

    htmlPaginaActual += '</div>';
    htmlPaginas += htmlPaginaActual;
  });

  return `<div class="song-chords-container multi-page ${colsClass}">${htmlPaginas}</div>`;
}

function desparsearHTMLaTexto(cancionContainer) {
  let textoFinal = '';
  const paginas = cancionContainer.querySelectorAll('.song-page, .song-column');

  if (paginas.length > 0) {
    let bloquesTextos = [];
    paginas.forEach(pag => {
      let textoPagina = '';
      const lineas = pag.querySelectorAll('.song-line');
      lineas.forEach(linea => {
        let lineaTexto = '';
        linea.childNodes.forEach(node => {
          if (node.nodeType === Node.TEXT_NODE) {
            lineaTexto += node.textContent;
          } else if (node.nodeType === Node.ELEMENT_NODE && node.classList.contains('syl')) {
            const acordeEl = node.querySelector('.c');
            const acorde = acordeEl ? acordeEl.textContent.trim() : '';
            
            let silaba = node.textContent;
            if (acordeEl) {
              silaba = silaba.replace(acordeEl.textContent, '');
            }
            if (silaba === '\u00a0') silaba = '';

            lineaTexto += `[${acorde}]${silaba}`;
          }
        });
        textoPagina += lineaTexto.trim() + '\n';
      });
      bloquesTextos.push(textoPagina.trim());
    });
    textoFinal = bloquesTextos.join('\n[SALTO]\n');
  } else {
    const lineas = cancionContainer.querySelectorAll('.song-line');
    lineas.forEach(linea => {
      let lineaTexto = '';
      linea.childNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) {
          lineaTexto += node.textContent;
        } else if (node.nodeType === Node.ELEMENT_NODE && node.classList.contains('syl')) {
          const acordeEl = node.querySelector('.c');
          const acorde = acordeEl ? acordeEl.textContent.trim() : '';
          
          let silaba = node.textContent;
          if (acordeEl) {
            silaba = silaba.replace(acordeEl.textContent, '');
          }
          if (silaba === '\u00a0') silaba = '';

          lineaTexto += `[${acorde}]${silaba}`;
        }
      });
      textoFinal += lineaTexto.trim() + '\n';
    });
    textoFinal = textoFinal.trim();
  }

  return textoFinal;
}

function poblarSelectorCanciones() {
  const selector = document.getElementById('adminSongSelector');
  if (!selector) return;

  selector.innerHTML = '<option value="nueva">-- Crear una canción nueva --</option>';

  const cancionesEstaticas = document.querySelectorAll('.song-list > details.song-accordion');
  cancionesEstaticas.forEach((acc, index) => {
    const titulo = acc.querySelector('.song-title span').textContent;
    const id = acc.dataset.id || `estatica_${index}`;
    acc.dataset.id = id;

    const opt = document.createElement('option');
    opt.value = id;
    opt.textContent = `[Canción] ${titulo}`;
    selector.appendChild(opt);
  });
}

function cargarCancionParaEditar() {
  const selector = document.getElementById('adminSongSelector');
  const selectedId = selector.value;

  if (selectedId === 'nueva') {
    document.getElementById('adminSongForm').reset();
    document.getElementById('adminSongId').value = '';
    actualizarVistaPrevia();
    return;
  }

  const cancionAcc = document.querySelector(`details.song-accordion[data-id="${selectedId}"]`);
  if (cancionAcc) {
    document.getElementById('adminSongId').value = selectedId;
    document.getElementById('adminTitle').value = cancionAcc.querySelector('.song-title span').textContent;
    
    const badgeEl = cancionAcc.querySelector('.badge');
    document.getElementById('adminBadge').value = badgeEl ? badgeEl.textContent : '';

    const introEl = cancionAcc.querySelector('.intro-text');
    document.getElementById('adminIntro').value = introEl ? introEl.textContent.trim() : '';

    const chordsContainer = cancionAcc.querySelector('.song-chords-container');
    const primeraPag = chordsContainer ? chordsContainer.querySelector('.song-page, .song-column') : null;
    if (primeraPag) {
      const sizeVal = primeraPag.dataset.desktopFontSize || primeraPag.style.fontSize;
      if (sizeVal) document.getElementById('adminFontSize').value = sizeVal;
    }

    if (chordsContainer) {
      document.getElementById('adminLyrics').value = desparsearHTMLaTexto(chordsContainer);
    }

    const historyEl = cancionAcc.querySelector('.history-text');
    if (historyEl) {
      const ps = Array.from(historyEl.querySelectorAll('p')).map(p => p.textContent).join('\n\n');
      document.getElementById('adminHistory').value = ps;
      const imgEl = historyEl.querySelector('img');
      document.getElementById('adminHistoryImg').value = imgEl ? imgEl.getAttribute('src') : '';
    } else {
      if (document.getElementById('adminHistory')) document.getElementById('adminHistory').value = '';
      if (document.getElementById('adminHistoryImg')) document.getElementById('adminHistoryImg').value = '';
    }

    actualizarVistaPrevia();
  }
}

function insertarAcordeEnCursor() {
  const textarea = document.getElementById('adminLyrics');
  if (!textarea) return;

  const acordeNombre = prompt("Ingresa el acorde (ejemplo: Am, E7, Sol):", "Am");
  if (!acordeNombre) return;

  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const textoPrevio = textarea.value;

  const textoInyectado = `[${acordeNombre.trim()}]`;
  textarea.value = textoPrevio.substring(0, start) + textoInyectado + textoPrevio.substring(end);

  textarea.selectionStart = textarea.selectionEnd = start + textoInyectado.length;
  textarea.focus();

  actualizarVistaPrevia();
}

function insertarSaltoColumna() {
  const textarea = document.getElementById('adminLyrics');
  if (!textarea) return;

  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const textoPrevio = textarea.value;

  const textoInyectado = `\n[SALTO]\n`;
  textarea.value = textoPrevio.substring(0, start) + textoInyectado + textoPrevio.substring(end);

  textarea.selectionStart = textarea.selectionEnd = start + textoInyectado.length;
  textarea.focus();

  actualizarVistaPrevia();
}

function actualizarVistaPrevia() {
  const container = document.getElementById('livePreviewContainer');
  if (!container) return;

  const titulo = document.getElementById('adminTitle').value || 'Título de la Canción';
  const badge = document.getElementById('adminBadge').value || 'Ritmo';
  const intro = document.getElementById('adminIntro').value;
  const letraMarcada = document.getElementById('adminLyrics').value;
  const historyText = document.getElementById('adminHistory') ? document.getElementById('adminHistory').value : '';
  const historyImg = document.getElementById('adminHistoryImg') ? document.getElementById('adminHistoryImg').value : '';

  const fontSize = document.getElementById('adminFontSize') ? document.getElementById('adminFontSize').value : '0.88rem';

  const contenidoCancionHTML = parsearTextoACancioneroHTML(letraMarcada, fontSize);

  let htmlReseña = '';
  if (historyText.trim() || historyImg.trim()) {
    const parrafos = historyText.split('\n').filter(p => p.trim() !== '').map(p => `<p>${p}</p>`).join('\n      ');
    htmlReseña = `
    <div class="history-text">
      ${parrafos}${historyImg.trim() ? `
      <div class="history-img-container">
        <img src="${historyImg}" alt="Reseña Histórica ${titulo}">
      </div>` : ''}
    </div>`;
  }

  container.innerHTML = `
    <div style="padding: 5px;">
      <div style="display: flex; justify-content: space-between; align-items: center; color: var(--gold-accent); font-family: 'Cinzel', serif; font-size: 1.2rem; margin-bottom: 10px; border-bottom: 1px solid rgba(212,175,55,0.2); padding-bottom: 8px;">
        <span>${titulo}</span>
        <span class="badge" style="background-color: var(--gold-accent); color: #000; padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.85rem; font-weight: bold;">${badge}</span>
      </div>
      ${intro ? `<div class="intro-text">${intro}</div>` : ''}
      <div class="page-indicator-info"> Desliza para pasar página </div>
      ${contenidoCancionHTML}
      ${htmlReseña}
    </div>
  `;

  requestAnimationFrame(() => {
    ajustarEscalaCancionMovil();
  });
}

function guardarNuevaCancion(event) {
  event.preventDefault();

  const titulo = document.getElementById('adminTitle').value.trim();
  const badge = document.getElementById('adminBadge').value.trim() || 'Tuna';
  const intro = document.getElementById('adminIntro').value.trim();
  const letraMarcada = document.getElementById('adminLyrics').value;
  const historyText = document.getElementById('adminHistory') ? document.getElementById('adminHistory').value.trim() : '';
  const historyImg = document.getElementById('adminHistoryImg') ? document.getElementById('adminHistoryImg').value.trim() : '';

  const fontSize = document.getElementById('adminFontSize') ? document.getElementById('adminFontSize').value : '0.88rem';

  const contenidoCancionHTML = parsearTextoACancioneroHTML(letraMarcada, fontSize);

  let htmlReseña = '';
  if (historyText || historyImg) {
    const parrafos = historyText.split('\n').filter(p => p.trim() !== '').map(p => `<p>${p}</p>`).join('\n      ');
    htmlReseña = `\n\n    <!-- RESEÑA HISTÓRICA -->\n    <div class="history-text">\n      ${parrafos}${historyImg ? `\n\n      <div class="history-img-container">\n        <img src="${historyImg}" alt="Reseña Histórica ${titulo}">\n      </div>` : ''}\n    </div>`;
  }

  const codigoHTML = `<!-- CANCIÓN: ${titulo.toUpperCase()} -->
<details class="song-accordion">
  <summary class="song-title">
    <span>${titulo}</span>
    <span class="badge">${badge}</span>
  </summary>
  <div class="song-body">
    ${intro ? `<!-- INTRO -->\n    <div class="intro-text">\n      ${intro}\n    </div>\n\n    ` : ''}<!-- Mensaje guía para móviles -->
    <div class="page-indicator-info"> Desliza para pasar página </div>

    <!-- Contenedor exclusivo para las columnas de estrofas -->
    ${contenidoCancionHTML}${htmlReseña}
  </div>
</details>\n\n`;

  const blob = new Blob([codigoHTML], { type: 'text/html;charset=utf-8' });
  const enlace = document.createElement('a');
  enlace.href = URL.createObjectURL(blob);
  enlace.download = `${titulo.toLowerCase().replace(/\s+/g, '-')}-codigo.html`;
  document.body.appendChild(enlace);
  enlace.click();
  document.body.removeChild(enlace);

  alert('¡Código HTML estructurado y descargado con éxito!');
}

function renderizarOActualizarCancion(cancion) {
  const songListContainer = document.querySelector('.song-list');
  if (!songListContainer) return;

  let acc = document.querySelector(`details.song-accordion[data-id="${cancion.id}"]`);
  if (!acc) {
    acc = document.createElement('details');
    acc.className = 'song-accordion';
    acc.dataset.id = cancion.id;
    songListContainer.prepend(acc);
  }

  const contenidoCancionHTML = parsearTextoACancioneroHTML(cancion.letra, cancion.fontSize);

  let htmlReseña = '';
  if (cancion.historyText || cancion.historyImg) {
    const parrafos = cancion.historyText.split('\n').filter(p => p.trim() !== '').map(p => `<p>${p}</p>`).join('\n      ');
    htmlReseña = `\n    <!-- RESEÑA HISTÓRICA -->\n    <div class="history-text">\n      ${parrafos}${cancion.historyImg ? `\n      <div class="history-img-container">\n        <img src="${cancion.historyImg}" alt="Reseña Histórica ${cancion.titulo}">\n      </div>` : ''}\n    </div>`;
  }

  acc.innerHTML = `
    <summary class="song-title">
      <span>${cancion.titulo}</span>
      <span class="badge">${cancion.badge}</span>
    </summary>
    <div class="song-body">
      ${cancion.intro ? `<div class="intro-text">${cancion.intro}</div>` : ''}
      <div class="page-indicator-info"> Desliza para pasar página </div>
      ${contenidoCancionHTML}
      ${htmlReseña}
    </div>
  `;
}

function cargarCancionesAlIniciar() {
  poblarSelectorCanciones();

  const ocultas = JSON.parse(localStorage.getItem('canciones_ocultas') || '[]');
  ocultas.forEach(id => {
    const acc = document.querySelector(`details.song-accordion[data-id="${id}"]`);
    if (acc) acc.remove();
  });

  const cancionesGuardadas = JSON.parse(localStorage.getItem('canciones_custom_v2') || '{}');
  Object.values(cancionesGuardadas).forEach(cancion => {
    renderizarOActualizarCancion(cancion);
  });
}

// ==========================================
// CREADOR MASIVO DE BIBLIOTECA DE ACORDES SVG
// ==========================================
let bibliotecaAcordesAdmin = {};
let puntosActualesBuilder = [];
let trasteSeleccionadoGlobal = 1;

function inicializarCreadorAcordes() {
  const container = document.getElementById('interactiveFretboard');
  if (container && container.innerHTML.trim() === "") {
    dibujarDiapasonInteractivo(trasteSeleccionadoGlobal);
  }
}

function actualizarTrasteInicial() {
  const input = document.getElementById('builderStartFret');
  if (!input) return;
  let val = parseInt(input.value) || 1;
  if (val < 1) val = 1;
  trasteSeleccionadoGlobal = val;
  const label = document.getElementById('labelStartFret');
  if (label) label.textContent = val;
  dibujarDiapasonInteractivo(val);
}

function dibujarDiapasonInteractivo(startFret) {
  const container = document.getElementById('interactiveFretboard');
  if (!container) return;

  let svgHTML = `<svg viewBox="0 0 140 160" style="width: 140px; height: 160px; display: block; margin: 0 auto;" class="fretboard-svg">`;
  
  if (startFret > 1) {
    svgHTML += `<text x="12" y="45" font-size="10" fill="#d4af37" font-weight="bold">${startFret}fr</text>`;
  } else {
    svgHTML += `<line x1="30" y1="30" x2="110" y2="30" stroke="#d4af37" stroke-width="5"/>`;
  }

  for (let i = 0; i <= 4; i++) {
    let y = 30 + (i * 25);
    svgHTML += `<line x1="30" y1="${y}" x2="110" y2="${y}" stroke="#888" stroke-width="1.5"/>`;
  }

  const xCuerdas = [110, 94, 78, 62, 46, 30];
  xCuerdas.forEach((x, index) => {
    let numCuerda = index + 1; 
    let grosorCuerda = 0.6 + (index * 0.32);
    
    svgHTML += `<line x1="${x}" y1="30" x2="${x}" y2="130" stroke="#ccc" stroke-width="${grosorCuerda}"/>`;
    
    for (let f = 1; f <= 4; f++) {
      let yCentro = 30 + ((f - 1) * 25) + 12.5;
      let puntoExistente = puntosActualesBuilder.find(p => p.string === numCuerda && p.fret === f);
      
      if (puntoExistente) {
        svgHTML += `<circle cx="${x}" cy="${yCentro}" r="7" fill="#d4af37" data-string="${numCuerda}" data-fret="${f}" onclick="manejarClicPunto(${numCuerda}, ${f})" style="cursor: pointer;" />`;
        svgHTML += `<text x="${x}" y="${yCentro + 3}" font-size="8" text-anchor="middle" fill="#000" font-weight="bold" pointer-events="none">${puntoExistente.finger}</text>`;
      } else {
        svgHTML += `<circle cx="${x}" cy="${yCentro}" r="6" fill="rgba(255,255,255,0.08)" data-string="${numCuerda}" data-fret="${f}" onclick="manejarClicPunto(${numCuerda}, ${f})" style="cursor: pointer;" />`;
      }
    }
  });

  svgHTML += `</svg>`;
  container.innerHTML = svgHTML;
}

function manejarClicPunto(cuerda, traste) {
  let index = puntosActualesBuilder.findIndex(p => p.string === cuerda && p.fret === traste);
  
  if (index !== -1) {
    puntosActualesBuilder.splice(index, 1);
  } else {
    let dedo = prompt("¿Qué dedo usas en esta posición? (1: Índice, 2: Medio, 3: Anular, 4: Meñique):", "1");
    if (dedo && ['1','2','3','4'].includes(dedo.trim())) {
      puntosActualesBuilder.push({
        string: cuerda,
        fret: traste,
        finger: dedo.trim()
      });
    }
  }
  dibujarDiapasonInteractivo(trasteSeleccionadoGlobal);
}

function limpiarDiapasonBuilder() {
  puntosActualesBuilder = [];
  dibujarDiapasonInteractivo(trasteSeleccionadoGlobal);
}

function agregarAcordeALaLista() {
  const nombreInput = document.getElementById('builderChordName');
  const descInput = document.getElementById('builderDescription');
  const startFretInput = document.getElementById('builderStartFret');

  if (!nombreInput) return;

  const nombre = nombreInput.value.trim();
  const desc = descInput ? descInput.value.trim() : '';
  const startFret = parseInt(startFretInput.value) || 1;

  if (!nombre) {
    alert("Por favor, ingresa un nombre para el acorde (ej. Am, C, F#m).");
    return;
  }

  let svgGenerado = generarSVGPersonalizado(startFret, puntosActualesBuilder);

  bibliotecaAcordesAdmin[nombre] = {
    nombre: `${nombre}`,
    startFret: startFret,
    svg: svgGenerado,
    desc: desc || `Posición para ${nombre}`
  };

  actualizarListaVisualAcordes();
  alert(`¡Acorde "${nombre}" guardado con éxito en la biblioteca!`);
  
  nombreInput.value = '';
  if (descInput) descInput.value = '';
  limpiarDiapasonBuilder();
}

function actualizarListaVisualAcordes() {
  const listaContainer = document.getElementById('listaAcordesCreados');
  const counter = document.getElementById('counterAcordes');
  if (!listaContainer || !counter) return;
  
  const keys = Object.keys(bibliotecaAcordesAdmin);
  counter.textContent = keys.length;

  if (keys.length === 0) {
    listaContainer.innerHTML = `<span style="color: #777; font-size: 0.85rem; font-style: italic;">Aún no has guardado ningún acorde.</span>`;
    return;
  }

  let html = '';
  keys.forEach(k => {
    html += `<span class="chord-chip" style="background: rgba(212, 175, 55, 0.2); border: 1px solid #d4af37; color: #d4af37; padding: 4px 10px; border-radius: 20px; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 6px;">🎵 ${k} <button onclick="eliminarAcordeDeBiblioteca('${k}')" style="background:none; border:none; color:#ff6b6b; cursor:pointer; font-weight:bold;" title="Eliminar">&times;</button></span>`;
  });
  listaContainer.innerHTML = html;
}

function eliminarAcordeDeBiblioteca(nombre) {
  delete bibliotecaAcordesAdmin[nombre];
  actualizarListaVisualAcordes();
}

function generarSVGPersonalizado(startFret, puntos) {
  let svg = `<svg viewBox="0 0 140 160" style="width: 120px; height: 135px; display: block; margin: 0 auto;" class="w-32 h-36">`;

  if (startFret > 1) {
    svg += `<text x="12" y="45" font-size="10" fill="#d4af37" font-weight="bold">${startFret}fr</text>`;
    svg += `<line x1="30" y1="30" x2="110" y2="30" stroke="#888" stroke-width="1.5"/>`;
  } else {
    svg += `<line x1="30" y1="30" x2="110" y2="30" stroke="#d4af37" stroke-width="5"/>`;
  }

  for (let i = 0; i <= 4; i++) {
    let y = 30 + (i * 25);
    svg += `<line x1="30" y1="${y}" x2="110" y2="${y}" stroke="#888" stroke-width="1.5"/>`;
  }

  const xCuerdas = [110, 94, 78, 62, 46, 30];
  xCuerdas.forEach((x, index) => {
    let grosorCuerda = 0.6 + (index * 0.32);
    svg += `<line x1="${x}" y1="30" x2="${x}" y2="130" stroke="#ccc" stroke-width="${grosorCuerda}"/>`;
  });

  const mapX = { 1: 110, 2: 94, 3: 78, 4: 62, 5: 46, 6: 30 };

  puntos.forEach(p => {
    let cx = mapX[p.string];
    let cy = 30 + ((p.fret - 1) * 25) + 12.5;
    if (cx !== undefined && !isNaN(cy)) {
      svg += `<circle cx="${cx}" cy="${cy}" r="7" fill="#d4af37" /><text x="${cx}" y="${cy + 3}" font-size="8" text-anchor="middle" fill="#000" font-weight="bold">${p.finger}</text>`;
    }
  });

  svg += `</svg>`;
  return svg;
}

function exportarBibliotecaCompletaJS() {
  const keys = Object.keys(bibliotecaAcordesAdmin);
  if (keys.length === 0) {
    alert("Primero debes crear y guardar al menos un acorde.");
    return;
  }

  let contenidoArchivo = `// DICCIONARIO COMPLETO DE ACORDES - TUNA UNIVERSITARIA\n`;
  contenidoArchivo += `const diagramasAcordesSVG = ${JSON.stringify(bibliotecaAcordesAdmin, null, 2)};\n`;

  const blob = new Blob([contenidoArchivo], { type: 'text/javascript;charset=utf-8' });
  const enlace = document.createElement('a');
  enlace.href = URL.createObjectURL(blob);
  enlace.download = `diagramasAcordesSVG.js`;
  document.body.appendChild(enlace);
  enlace.click();
  document.body.removeChild(enlace);

  alert('¡Biblioteca de acordes empaquetada y descargada con éxito!');
}

// ==========================================
// MODAL INTERACTIVO PARA MOSTRAR ACORDES AL HACER CLIC
// ==========================================
function mostrarAcordeModal(nombreAcorde) {
  const modal = document.getElementById('chordModal');
  const title = document.getElementById('modalChordTitle');
  const content = document.getElementById('modalChordContent');
  const desc = document.getElementById('modalChordDesc');

  if (!modal) return;

  title.textContent = `Acorde: ${nombreAcorde}`;
  
  if (diagramasAcordesSVG && diagramasAcordesSVG[nombreAcorde]) {
    const acordeData = diagramasAcordesSVG[nombreAcorde];
    content.innerHTML = acordeData.svg || '<p style="color:#ff6b6b;">Diagrama no disponible</p>';
    desc.textContent = acordeData.desc || `Posición para ${nombreAcorde}`;
  } else {
    content.innerHTML = `<p style="color:#e5c158; font-size:1.1rem; padding:20px;">🎵 ${nombreAcorde}</p>`;
    desc.textContent = "Aún no has registrado el gráfico SVG de este acorde en tu diccionario acordes.js.";
  }

  modal.style.display = 'flex';
}

function cerrarModalAcorde() {
  const modal = document.getElementById('chordModal');
  if (modal) modal.style.display = 'none';
}

document.addEventListener('click', function(event) {
  const acordeSpan = event.target.closest('.c');
  if (acordeSpan) {
    const nombreAcorde = acordeSpan.textContent.trim();
    if (nombreAcorde) {
      mostrarAcordeModal(nombreAcorde);
    }
  }
});

// Inicialización centralizada de la aplicación
document.addEventListener('DOMContentLoaded', () => {
  if (typeof renderROACards === 'function') {
    renderROACards();
  }
  cargarCancionesAlIniciar();
  cargarIndiceCanciones();
  cargarGaleriaPublica();
  if (typeof loadQuiz === 'function') {
    loadQuiz();
  }
  if (document.getElementById('interactiveFretboard')) {
    dibujarDiapasonInteractivo(1);
  }
  requestAnimationFrame(() => ajustarEscalaCancionMovil());
});

// Exponer funciones globales para los eventos onclick del HTML y módulos
window.switchTab = switchTab;
window.filterSongs = filterSongs;
window.cargarCancion = cargarCancion;
window.cargarIndiceCanciones = cargarIndiceCanciones;
window.ajustarEscalaCancionMovil = ajustarEscalaCancionMovil;
window.solicitarAccesoAdmin = solicitarAccesoAdmin;
window.cargarCancionParaEditar = cargarCancionParaEditar;
window.actualizarVistaPrevia = actualizarVistaPrevia;
window.insertarAcordeEnCursor = insertarAcordeEnCursor;
window.insertarSaltoColumna = insertarSaltoColumna;
window.guardarNuevaCancion = guardarNuevaCancion;
window.filterROACards = filterROACards;
window.cargarGaleriaPublica = cargarGaleriaPublica;
window.filtrarGaleria = filtrarGaleria;
window.manejarErrorThumb = manejarErrorThumb;
window.descargarFotoGaleria = descargarFotoGaleria;
window.descargarFotoGaleriaPorId = descargarFotoGaleriaPorId;
window.abrirLightboxGaleria = abrirLightboxGaleria;
window.cerrarLightboxGaleria = cerrarLightboxGaleria;
window.navegarLightboxGaleria = navegarLightboxGaleria;
window.actualizarTrasteInicial = actualizarTrasteInicial;
window.manejarClicPunto = manejarClicPunto;
window.limpiarDiapasonBuilder = limpiarDiapasonBuilder;
window.agregarAcordeALaLista = agregarAcordeALaLista;
window.eliminarAcordeDeBiblioteca = eliminarAcordeDeBiblioteca;
window.exportarBibliotecaCompletaJS = exportarBibliotecaCompletaJS;
window.mostrarAcordeModal = mostrarAcordeModal;
window.cerrarModalAcorde = cerrarModalAcorde;

window.addEventListener('resize', ajustarEscalaCancionMovil);
window.addEventListener('orientationchange', () => {
  setTimeout(ajustarEscalaCancionMovil, 150);
});
