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
  { num: 19, nombre: "Gustavo Franco Rubina Medina", mote: "Largo Adams", profesion: "Psicología", anio: "2023", padrino: "Nobita", testigo: "Centella", fecha: "10 de diciembre", hora: "02:00 am", lugar: "Pueblito Boyacense, Duitama, Colombia", foto: "./assets/Largo.jpg" },
  { num: 20, nombre: "Jaime Arturo Pacheco Retamozo", mote: "Charlie Brown", profesion: "Contabilidad y Auditoría", anio: "2024", padrino: "Largo", testigo: "Cucho", fecha: "29 de junio", hora: "-", lugar: "Parque militar Francisco Bolognesi, Pueblo Libre, Perú", foto: "./assets/charlie-brown.jpg" },
  { num: 21, nombre: "Jose Andres Quispe Abanto", mote: "Flan", profesion: "Enfermería", anio: "2024", padrino: "Quimico", testigo: "Cucho", fecha: "29 de junio", hora: "-", lugar: "Plaza Bolívar, Pueblo Libre, Perú", foto: "./assets/flan.jpg" },
  { num: 22, nombre: "Carlos Antonio Loayza Prado", mote: "Kbooms", profesion: "Medicina Humana", anio: "2024", padrino: "Olaf", testigo: "Nobita", fecha: "29 de junio", hora: "-", lugar: "Plaza Bolívar, Pueblo Libre, Perú", foto: "./assets/kbooms.jpg" },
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

let indiceCancionesCache = [];

// 1. Cargar la lista desde el indice.json incluyendo género y compás
async function cargarIndiceCanciones(archivoObjetivo = null) {
  const container = document.getElementById('contenedor-cancionero');
  if (!container) return;

  try {
    const respuesta = await fetch('canciones/indice.json');
    if (!respuesta.ok) throw new Error("No se pudo cargar el índice de canciones.");

    const listaCanciones = await respuesta.json();
    indiceCancionesCache = Array.isArray(listaCanciones) ? listaCanciones : [];

    let htmlLista = '<div style="display: flex; flex-direction: column; gap: 12px; margin-top: 15px;">';

    indiceCancionesCache.forEach(song => {
      const textoBusqueda = `${song.titulo} ${song.tipo || ''} ${song.compas || ''}`.toLowerCase();

      htmlLista += `
        <button onclick="cargarCancion('${song.archivo}')" class="song-index-btn" data-search="${escaparHtml(textoBusqueda)}" style="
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
          
          <span> ${escaparHtml(song.titulo)}</span>
          ${song.tipo ? `<span style="font-size: 0.8rem; opacity: 0.8; background: rgba(212, 175, 55, 0.15); padding: 3px 8px; border-radius: 10px; border: 1px solid rgba(212,175,55,0.3);">${escaparHtml(song.tipo)} ${song.compas ? '(' + escaparHtml(song.compas) + ')' : ''}</span>` : ''}
        </button>`;
    });

    htmlLista += '</div>';
    container.innerHTML = htmlLista;

    if (archivoObjetivo) {
      await cargarCancion(archivoObjetivo);
    }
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

// Escala proporcionalmente CUALQUIER canción en PC y móvil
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
  } catch (error) {
    console.error("Error al cargar la canción:", error);
  }
}

function irACancioneroConArchivo(archivo) {
  cerrarLightboxGaleria();
  switchTab('cancionero');
  cargarIndiceCanciones(archivo);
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
      card.style.backgroundPosition = 'center 18%';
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

function irARoaDestacado(numRoa) {
  cerrarLightboxGaleria();
  switchTab('roa');
  const input = document.getElementById('roaSearch');
  if (input) input.value = '';
  filterROACards();

  requestAnimationFrame(() => {
    const target = document.querySelector(`.roa-card[data-roa="${numRoa}"]`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      target.classList.add('roa-highlight');
      setTimeout(() => target.classList.remove('roa-highlight'), 2800);
    }
  });
}

// ==========================================
// GALERÍA PÚBLICA · 20 MEJORAS + PERGAMINO
// ==========================================
let galeriaItems = [];
let galeriaRawItems = [];
let eventosMeta = {};
let filtroGaleriaActivo = 'todos';
let busquedaGaleriaTexto = '';
let chipGaleriaActivo = '';
let soloFavoritosGaleria = false;
let modoContactSheet = false;
let lightboxIndex = -1;
const cachePrecarga = new Map();
const seleccionGaleriaIds = new Set();
let favoritosGaleriaIds = new Set(JSON.parse(localStorage.getItem('tuna_galeria_favs') || '[]'));

// Estado de Ronda en vivo
let rondaVivoTimer = null;

// Estado de Zoom y Paneo en Lightbox
let zoomScale = 1;
let panX = 0;
let panY = 0;
let isDraggingPan = false;
let dragStartX = 0;
let dragStartY = 0;
let pinchStartDist = 0;
let pinchStartScale = 1;

// Estado del Pergamino lateral
let pergaminoAbierto = false;

// Observer de carga progresiva de grupos
let grupoObserver = null;

function escaparHtml(valor) {
  return String(valor ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const MESES_ES = {
  enero: '01', febrero: '02', marzo: '03', abril: '04', mayo: '05', junio: '06',
  julio: '07', agosto: '08', septiembre: '09', setiembre: '09',
  octubre: '10', noviembre: '11', diciembre: '12'
};

function formatearFechaScrubber(item, fechaLabel) {
  const fechaIso = String(item?.fecha || '').trim();
  const matchIso = fechaIso.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (matchIso) {
    return `${matchIso[1]}-${matchIso[2]}-${matchIso[3]}`;
  }

  const texto = `${item?.anio || ''} ${fechaLabel || ''}`.toLowerCase();
  const matchEs = texto.match(/(\d{1,2})\s+de\s+(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)(?:\s+(?:de\s+)?(\d{4}))?/);
  if (matchEs) {
    const dd = matchEs[1].padStart(2, '0');
    const mm = MESES_ES[matchEs[2]] || '00';
    const yyyy = matchEs[3] || String(item?.anio || '').match(/\d{4}/)?.[0] || '';
    return yyyy ? `${yyyy}-${mm}-${dd}` : `${mm}-${dd}`;
  }

  return fechaIso || fechaLabel || 'Sin fecha';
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

function obtenerMotesDeItem(item) {
  const ids = Array.isArray(item?.tunos) ? item.tunos : [];
  return ids
    .map(num => roaData.find(t => Number(t.num) === Number(num)))
    .filter(Boolean);
}

function buscarAscensoDualPorGrupo(itemsGrupo, fechaClave) {
  const fechasItems = itemsGrupo.map(i => String(i.fecha || '').toLowerCase());
  const aniosItems = new Set(itemsGrupo.map(i => String(i.anio || '')));

  for (const tuno of roaData) {
    const fRoa = String(tuno.fecha || '').toLowerCase();
    if (!fRoa || fRoa === '-') continue;
    const matchFecha = fechasItems.some(f => f && (f.includes(fRoa.slice(0, 8)) || fechaClave.toLowerCase().includes(fRoa.slice(0, 8))));
    if (matchFecha && aniosItems.has(String(tuno.anio || ''))) {
      return ``;
    }
  }
  return '';
}

async function cargarEventosMetaOpcional() {
  try {
    const resp = await fetch('./galeria/eventos.json', { cache: 'no-cache' });
    if (resp.ok) {
      eventosMeta = await resp.json();
    }
  } catch (_) {
    eventosMeta = {};
  }
}

async function cargarGaleriaPublica() {
  const timeline = document.getElementById('galeriaTimeline');
  if (!timeline) return;

  await cargarEventosMetaOpcional();

  try {
    const resp = await fetch('./galeria/galeria-publica.json', { cache: 'no-cache' });
    if (!resp.ok) throw new Error('No se pudo cargar galeria-publica.json');
    const data = await resp.json();
    galeriaRawItems = Array.isArray(data) ? data : [];

    const vistos = new Set();
    galeriaItems = galeriaRawItems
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

    actualizarContadorFavoritos();
    renderizarFiltrosGaleria();
    renderizarChipsGaleria();
    renderizarTimelineGaleria();
    poblarSelectoresComparador();
    evaluarDeepLinkGaleria();
  } catch (err) {
    console.error('Error al cargar la galería pública:', err);
    timeline.innerHTML = '<p style="color:#ff6b6b;">No se pudo cargar la galería pública.</p>';
  }
}

function renderizarFiltrosGaleria() {
  const cont = document.getElementById('galeriaFiltros');
  if (!cont) return;

  const anios = ['todos', ...new Set(galeriaItems.map(i => i.anio).filter(Boolean))];
  const botonesHtml = anios.map(anio => `
    <button type="button" class="galeria-filter-btn ${filtroGaleriaActivo === anio ? 'active' : ''}" onclick="filtrarGaleria('${escaparHtml(anio)}')">
      ${anio === 'todos' ? 'Todo' : escaparHtml(anio)}
    </button>
  `).join('');

  cont.innerHTML = `
    ${botonesHtml}
    <input
      type="search"
      id="galeriaBuscador"
      class="galeria-search-input"
      value="${escaparHtml(busquedaGaleriaTexto)}"
      placeholder="🔍 Buscar por título, lugar, toma o mote ROA..."
      oninput="buscarEnGaleria(this.value)"
    >
  `;
}

function renderizarChipsGaleria() {
  const cont = document.getElementById('galeriaChips');
  if (!cont) return;

  const etiquetas = new Set();
  galeriaItems.forEach(item => {
    if (Array.isArray(item.momentos)) {
      item.momentos.forEach(m => etiquetas.add(String(m)));
    }
    if (item.momento) etiquetas.add(String(item.momento));
    obtenerMotesDeItem(item).forEach(t => etiquetas.add(t.mote));
  });

  const chips = Array.from(etiquetas).slice(0, 14);
  if (!chips.length) {
    cont.innerHTML = '';
    return;
  }

  cont.innerHTML = chips.map(chip => `
    <button type="button" class="galeria-chip-btn ${chipGaleriaActivo === chip ? 'active' : ''}" onclick="toggleChipGaleria('${escaparHtml(chip)}')">
      ${escaparHtml(chip)}
    </button>
  `).join('');
}

function filtrarGaleria(anio) {
  filtroGaleriaActivo = anio;
  renderizarFiltrosGaleria();
  renderizarTimelineGaleria();
}

function buscarEnGaleria(texto) {
  busquedaGaleriaTexto = String(texto || '').trim().toLowerCase();
  renderizarTimelineGaleria();
}

function toggleChipGaleria(chip) {
  chipGaleriaActivo = chipGaleriaActivo === chip ? '' : chip;
  renderizarChipsGaleria();
  renderizarTimelineGaleria();
}

function obtenerItemsFiltradosGaleria() {
  return galeriaItems.filter(item => {
    if (filtroGaleriaActivo !== 'todos' && String(item.anio) !== String(filtroGaleriaActivo)) {
      return false;
    }
    if (soloFavoritosGaleria && !favoritosGaleriaIds.has(item.id)) {
      return false;
    }
    if (chipGaleriaActivo) {
      const momentos = Array.isArray(item.momentos) ? item.momentos : (item.momento ? [item.momento] : []);
      const motes = obtenerMotesDeItem(item).map(t => t.mote);
      const matchChip = momentos.includes(chipGaleriaActivo) || motes.includes(chipGaleriaActivo);
      if (!matchChip) return false;
    }
    if (busquedaGaleriaTexto) {
      const motesTexto = obtenerMotesDeItem(item).map(t => `${t.mote} ${t.nombre}`).join(' ');
      const bolsa = `${item.titulo || ''} ${item.lugar || ''} ${item.etiquetaFecha || ''} ${item.fecha || ''} ${item.orden || ''} ${item.id || ''} ${motesTexto}`.toLowerCase();
      if (!bolsa.includes(busquedaGaleriaTexto)) return false;
    }
    return true;
  });
}

function renderizarTarjetaFotoHtml(item) {
  const idxReal = galeriaItems.findIndex(x => x.id === item.id);
  const thumbSrc = obtenerThumbGaleria(item);
  const isChecked = seleccionGaleriaIds.has(item.id);
  const isFav = favoritosGaleriaIds.has(item.id);
  const lqipBg = item.colorDominante || item.lqip ? `background:${item.lqip ? `url('${item.lqip}') center/cover` : item.colorDominante};` : 'background:rgba(255,255,255,0.05);';

  return `
    <article class="timeline-photo-card" data-photo-id="${escaparHtml(item.id)}">
      <label class="photo-check-label" onclick="event.stopPropagation()">
        <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleSeleccionFoto('${escaparHtml(item.id)}', this.checked)">
        <span>ZIP</span>
      </label>
      <button type="button" class="photo-fav-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavoritoFoto('${escaparHtml(item.id)}')" title="Guardar en carpeta">★</button>
      <img
        src="${escaparHtml(thumbSrc)}"
        data-full="${escaparHtml(item.src)}"
        alt="${escaparHtml(item.titulo || 'Fotografía de Tuna')}"
        style="${lqipBg}"
        loading="lazy"
        decoding="async"
        onclick="abrirLightboxGaleria(${idxReal})"
        onerror="manejarErrorThumb(this)"
      >
      <div class="timeline-photo-overlay-actions">
        <span class="photo-overlay-meta">${escaparHtml(item.lugar || item.etiquetaFecha || '')}</span>
        <button type="button" class="btn-descargar-foto" onclick="event.stopPropagation(); descargarFotoGaleriaPorId('${escaparHtml(item.id)}')">Bajar</button>
      </div>
    </article>`;
}

function renderizarTimelineGaleria() {
  const timeline = document.getElementById('galeriaTimeline');
  const scrubber = document.getElementById('galeriaScrubber');
  const section = document.getElementById('galeria');
  if (!timeline) return;

  if (section) {
    section.classList.toggle('galeria-contact-sheet', modoContactSheet);
  }

  const visibles = obtenerItemsFiltradosGaleria();
  if (!visibles.length) {
    timeline.innerHTML = '<p>No hay fotos que coincidan con este filtro.</p>';
    if (scrubber) scrubber.innerHTML = '';
    return;
  }

  const grupos = new Map();
  visibles.forEach(item => {
    const clave = item.etiquetaFecha || item.fecha || 'Sin fecha';
    if (!grupos.has(clave)) grupos.set(clave, []);
    grupos.get(clave).push(item);
  });

  let html = '';
  let scrubberHtml = '';
  let gIdx = 0;

  grupos.forEach((items, fechaLabel) => {
    const groupId = `grupo-galeria-${gIdx}`;
    const fechaNum = formatearFechaScrubber(items[0], fechaLabel);
    scrubberHtml += `<button type="button" class="scrubber-node" data-target="${groupId}" title="${escaparHtml(fechaLabel)}" onclick="irAGrupoGaleria('${groupId}')">${escaparHtml(fechaNum)}</button>`;

    const metaEvento = eventosMeta[fechaLabel] || eventosMeta[items[0]?.fecha] || {};
    const cancionesEvento = Array.isArray(metaEvento.canciones) ? metaEvento.canciones : (Array.isArray(items[0]?.canciones) ? items[0].canciones : []);
    const cronicaTexto = metaEvento.cronica || items[0]?.cronica || '';
    const dualBadge = buscarAscensoDualPorGrupo(items, fechaLabel);

    // Agrupación inteligente por sub-momentos si existen etiquetas
    const subGrupos = new Map();
    let tieneSubMomentos = false;
    items.forEach(it => {
      const sub = it.submomento || it.momento || '';
      if (sub) tieneSubMomentos = true;
      const key = sub || '_general';
      if (!subGrupos.has(key)) subGrupos.set(key, []);
      subGrupos.get(key).push(it);
    });

    let gridsHtml = '';
    if (tieneSubMomentos && subGrupos.size > 1) {
      subGrupos.forEach((subItems, subKey) => {
        const labelSub = subKey === '_general' ? 'Otras tomas' : subKey;
        gridsHtml += `<h4 class="submomento-title">${escaparHtml(labelSub)}</h4><div class="timeline-cards-grid">${subItems.map(renderizarTarjetaFotoHtml).join('')}</div>`;
      });
    } else {
      gridsHtml = `<div class="timeline-cards-grid">${items.map(renderizarTarjetaFotoHtml).join('')}</div>`;
    }

    const primeraCancion = cancionesEvento[0] || '';
    const cronicaPanelId = `cronica-${gIdx}`;

    html += `
      <div id="${groupId}" class="timeline-group" data-group-index="${gIdx}">
        <div class="timeline-group-header">
          <div class="timeline-date-node">
            <span>${escaparHtml(fechaLabel)}</span>
            ${dualBadge ? `<span class="event-dual-badge">${escaparHtml(dualBadge)}</span>` : ''}
          </div>
          <div class="event-extras-bar">
            ${primeraCancion ? `<button type="button" class="event-extra-btn" onclick="irACancioneroConArchivo('${escaparHtml(primeraCancion)}')">🎵 Cancionero</button>` : ''}
            ${cronicaTexto ? `<button type="button" class="event-extra-btn" onclick="toggleCronicaGrupo('${cronicaPanelId}')">📜 Crónica</button>` : ''}
          </div>
        </div>
        ${cronicaTexto ? `<div id="${cronicaPanelId}" class="event-cronica-panel" style="display:none;">${escaparHtml(cronicaTexto)}</div>` : ''}
        ${gridsHtml}
      </div>`;

    gIdx += 1;
  });

  timeline.innerHTML = html;
  if (scrubber) scrubber.innerHTML = scrubberHtml;

  configurarObserverGrupos();
}

function irAGrupoGaleria(groupId) {
  const el = document.getElementById(groupId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function toggleCronicaGrupo(panelId) {
  const panel = document.getElementById(panelId);
  if (!panel) return;
  panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
}

function configurarObserverGrupos() {
  if (grupoObserver) grupoObserver.disconnect();
  const grupos = document.querySelectorAll('.timeline-group');
  if (!grupos.length || typeof IntersectionObserver === 'undefined') return;

  grupoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        document.querySelectorAll('.scrubber-node').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.target === id);
        });
      }
    });
  }, { rootMargin: '-20% 0px -65% 0px' });

  grupos.forEach(g => grupoObserver.observe(g));
}

function toggleModoContactSheet() {
  modoContactSheet = !modoContactSheet;
  const btn = document.getElementById('btnModoContactSheet');
  if (btn) btn.classList.toggle('active', modoContactSheet);
  renderizarTimelineGaleria();
}

// Favoritos / Carpeta de la noche
function actualizarContadorFavoritos() {
  const el = document.getElementById('galeriaFavCount');
  if (el) el.textContent = String(favoritosGaleriaIds.size);
}

function toggleFavoritoFoto(id) {
  if (!id) return;
  if (favoritosGaleriaIds.has(id)) {
    favoritosGaleriaIds.delete(id);
  } else {
    favoritosGaleriaIds.add(id);
  }
  localStorage.setItem('tuna_galeria_favs', JSON.stringify(Array.from(favoritosGaleriaIds)));
  actualizarContadorFavoritos();
  renderizarTimelineGaleria();
}

function toggleFiltroFavoritosGaleria() {
  soloFavoritosGaleria = !soloFavoritosGaleria;
  const btn = document.getElementById('btnFiltroFavoritos');
  if (btn) btn.classList.toggle('active', soloFavoritosGaleria);
  renderizarTimelineGaleria();
}

// Selección múltiple + ZIP
function toggleSeleccionFoto(id, checked) {
  if (!id) return;
  if (checked) seleccionGaleriaIds.add(id);
  else seleccionGaleriaIds.delete(id);
  actualizarBarraSeleccion();
}

function limpiarSeleccionGaleria() {
  seleccionGaleriaIds.clear();
  document.querySelectorAll('.photo-check-label input[type="checkbox"]').forEach(cb => {
    cb.checked = false;
  });
  actualizarBarraSeleccion();
}

function actualizarBarraSeleccion() {
  const bar = document.getElementById('galeriaSelectionBar');
  const count = document.getElementById('galeriaSelectedCount');
  if (!bar || !count) return;
  count.textContent = String(seleccionGaleriaIds.size);
  bar.style.display = seleccionGaleriaIds.size > 0 ? 'flex' : 'none';
}

function copiarSeleccionFavoritos() {
  const ids = seleccionGaleriaIds.size > 0 ? Array.from(seleccionGaleriaIds) : Array.from(favoritosGaleriaIds);
  if (!ids.length) return;
  const url = `${window.location.origin}${window.location.pathname}#galeria?fotos=${encodeURIComponent(ids.join(','))}`;
  navigator.clipboard?.writeText(url).then(() => {
    alert('Enlace de selección copiado al portapapeles.');
  }).catch(() => {
    prompt('Copia este enlace:', url);
  });
}

async function descargarSeleccionadasZIP() {
  if (!seleccionGaleriaIds.size) return;
  if (typeof window.JSZip === 'undefined') {
    alert('JSZip aún no cargó. Intenta descargar una por una o recarga la página.');
    return;
  }

  const zip = new window.JSZip();
  const items = galeriaItems.filter(i => seleccionGaleriaIds.has(i.id));
  let agregadas = 0;

  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    try {
      const resp = await fetch(item.src);
      if (!resp.ok) continue;
      const blob = await resp.blob();
      const nombre = item.archivoDescarga || `${String(i + 1).padStart(2, '0')}-${item.id || 'foto'}.jpg`;
      zip.file(nombre, blob);
      agregadas += 1;
    } catch (_) {
      // Continuar con el resto
    }
  }

  if (!agregadas) {
    alert('No se pudieron empaquetar las fotos seleccionadas.');
    return;
  }

  const contenido = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(contenido);
  const a = document.createElement('a');
  a.href = url;
  a.download = `tuna-wiener-seleccion-${Date.now()}.zip`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

// Comparador Antes y Después
function poblarSelectoresComparador() {
  const selA = document.getElementById('compFotoA');
  const selB = document.getElementById('compFotoB');
  if (!selA || !selB || !galeriaItems.length) return;

  const opts = galeriaItems.map((item, idx) => `<option value="${idx}">${escaparHtml(item.anio || '')} · ${escaparHtml(item.titulo || item.id)}</option>`).join('');
  selA.innerHTML = opts;
  selB.innerHTML = opts;
  selA.selectedIndex = 0;
  selB.selectedIndex = Math.min(1, galeriaItems.length - 1);
}

function abrirComparadorEpocas() {
  const modal = document.getElementById('comparadorModal');
  if (!modal) return;
  poblarSelectoresComparador();
  actualizarComparadorEpocas();
  modal.style.display = 'flex';
}

function cerrarComparadorEpocas(event) {
  if (event && event.target !== event.currentTarget) return;
  const modal = document.getElementById('comparadorModal');
  if (modal) modal.style.display = 'none';
}

function actualizarComparadorEpocas() {
  const idxA = Number(document.getElementById('compFotoA')?.value || 0);
  const idxB = Number(document.getElementById('compFotoB')?.value || 0);
  const itemA = galeriaItems[idxA];
  const itemB = galeriaItems[idxB];
  const imgA = document.getElementById('compImgA');
  const imgB = document.getElementById('compImgB');
  if (imgA && itemA) imgA.src = itemA.src;
  if (imgB && itemB) imgB.src = itemB.src;
}

function actualizarSliderComparador(valor) {
  const wrap = document.getElementById('compClipWrap');
  if (wrap) wrap.style.width = `${valor}%`;
}

// Descarga con selector de calidad en <canvas>
async function descargarFotoGaleria(item, calidad = 'original') {
  if (!item) return;
  const nombreBase = (item.archivoDescarga || `${item.fecha || 'tuna'}-${item.id || 'foto'}.jpg`).replace(/\.[^.]+$/, '');

  if (calidad === 'original') {
    try {
      const resp = await fetch(item.src);
      if (!resp.ok) throw new Error('Error al obtener imagen');
      const blob = await resp.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${nombreBase}.jpg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      return;
    } catch (_) {
      window.open(item.src, '_blank', 'noopener,noreferrer');
      return;
    }
  }

  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = item.src;
    });

    const maxW = calidad === 'web' ? 1280 : Math.min(img.naturalWidth || 1600, 1920);
    const scale = Math.min(1, maxW / (img.naturalWidth || maxW));
    const canvas = document.createElement('canvas');
    const pad = calidad === 'postal' ? 36 : 0;
    canvas.width = Math.round((img.naturalWidth || 800) * scale) + pad * 2;
    canvas.height = Math.round((img.naturalHeight || 600) * scale) + pad * 2 + (calidad === 'postal' ? 42 : 0);

    const ctx = canvas.getContext('2d');
    if (calidad === 'postal') {
      ctx.fillStyle = '#140b1d';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(img, pad, pad, canvas.width - pad * 2, canvas.height - pad * 2 - (calidad === 'postal' ? 42 : 0));

    if (calidad === 'postal') {
      ctx.fillStyle = '#d4af37';
      ctx.font = '600 18px Cinzel, Georgia, serif';
      ctx.fillText(`Tuna UNW · ${item.titulo || item.id || ''}`, pad, canvas.height - 16);
    }

    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${nombreBase}-${calidad}.jpg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    }, 'image/jpeg', 0.9);
  } catch (_) {
    window.open(item.src, '_blank', 'noopener,noreferrer');
  }
}

function descargarFotoGaleriaPorId(id) {
  const item = galeriaItems.find(x => x.id === id);
  descargarFotoGaleria(item, 'original');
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

// Pergamino lateral en Lightbox
function actualizarPergaminoLightbox(item) {
  const tituloEl = document.getElementById('pergaminoTitulo');
  const metaEl = document.getElementById('pergaminoMeta');
  const descEl = document.getElementById('pergaminoDesc');
  const tunosWrap = document.getElementById('pergaminoTunosWrap');
  const tunosCont = document.getElementById('pergaminoTunos');
  const cancionesWrap = document.getElementById('pergaminoCancionesWrap');
  const cancionesCont = document.getElementById('pergaminoCanciones');
  const notaWrap = document.getElementById('pergaminoNotaWrap');
  const notaEl = document.getElementById('pergaminoNota');

  if (tituloEl) tituloEl.textContent = item.titulo || 'Crónica de la toma';
  if (metaEl) metaEl.textContent = `${item.etiquetaFecha || item.fecha || 'Archivo'} · ${item.lugar || 'Lima, Perú'}`;
  if (descEl) descEl.textContent = item.descripcion || item.resena || 'Registro histórico de la Tuna de la Universidad Privada Norbert Wiener.';

  const tunos = obtenerMotesDeItem(item);
  if (tunosWrap && tunosCont) {
    if (tunos.length) {
      tunosWrap.style.display = 'block';
      tunosCont.innerHTML = tunos.map(t => `
        <button type="button" class="pergamino-chip" onclick="irARoaDestacado(${Number(t.num)})">ROA N° ${t.num} · ${escaparHtml(t.mote)}</button>
      `).join('');
    } else {
      tunosWrap.style.display = 'none';
    }
  }

  const fechaClave = item.etiquetaFecha || item.fecha || '';
  const metaEvento = eventosMeta[fechaClave] || eventosMeta[item.fecha] || {};
  const canciones = Array.isArray(item.canciones) && item.canciones.length ? item.canciones : (metaEvento.canciones || []);
  if (cancionesWrap && cancionesCont) {
    if (canciones.length) {
      cancionesWrap.style.display = 'block';
      cancionesCont.innerHTML = canciones.map(arch => `
        <button type="button" class="pergamino-chip" onclick="irACancioneroConArchivo('${escaparHtml(arch)}')">🎵 ${escaparHtml(arch.replace(/\.html$/i, ''))}</button>
      `).join('');
    } else {
      cancionesWrap.style.display = 'none';
    }
  }

  const nota = item.nota || metaEvento.cronica || '';
  if (notaWrap && notaEl) {
    if (nota) {
      notaWrap.style.display = 'block';
      notaEl.textContent = nota;
    } else {
      notaWrap.style.display = 'none';
    }
  }
}

function togglePergaminoLightbox(forzarEstado) {
  const box = document.getElementById('lightboxBox');
  const pergamino = document.getElementById('lightboxPergamino');
  const btn = document.getElementById('btnTogglePergamino');
  if (!box || !pergamino) return;

  pergaminoAbierto = typeof forzarEstado === 'boolean' ? forzarEstado : !pergaminoAbierto;
  box.classList.toggle('with-pergamino', pergaminoAbierto);
  pergamino.setAttribute('aria-hidden', String(!pergaminoAbierto));
  if (btn) btn.classList.toggle('active', pergaminoAbierto);
}

// Zoom y paneo en Lightbox
function aplicarTransformZoom() {
  const imgEl = document.getElementById('lightboxImg');
  if (!imgEl) return;
  imgEl.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomScale})`;
}

function resetZoomLightbox() {
  zoomScale = 1;
  panX = 0;
  panY = 0;
  aplicarTransformZoom();
}

function configurarZoomPaneoLightbox() {
  const media = document.getElementById('lightboxMedia');
  const imgEl = document.getElementById('lightboxImg');
  if (!media || !imgEl || media.dataset.zoomReady === '1') return;
  media.dataset.zoomReady = '1';

  media.addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    zoomScale = Math.max(1, Math.min(4, +(zoomScale + delta).toFixed(2)));
    if (zoomScale === 1) { panX = 0; panY = 0; }
    aplicarTransformZoom();
  }, { passive: false });

  imgEl.addEventListener('dblclick', () => {
    zoomScale = zoomScale > 1 ? 1 : 2.2;
    if (zoomScale === 1) { panX = 0; panY = 0; }
    aplicarTransformZoom();
  });

  media.addEventListener('pointerdown', (e) => {
    if (zoomScale <= 1) return;
    isDraggingPan = true;
    media.classList.add('dragging');
    dragStartX = e.clientX - panX;
    dragStartY = e.clientY - panY;
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDraggingPan) return;
    panX = e.clientX - dragStartX;
    panY = e.clientY - dragStartY;
    aplicarTransformZoom();
  });

  window.addEventListener('pointerup', () => {
    isDraggingPan = false;
    media.classList.remove('dragging');
  });

  media.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStartDist = Math.hypot(dx, dy);
      pinchStartScale = zoomScale;
    }
  }, { passive: true });

  media.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2 && pinchStartDist > 0) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      zoomScale = Math.max(1, Math.min(4, +(pinchStartScale * (dist / pinchStartDist)).toFixed(2)));
      if (zoomScale === 1) { panX = 0; panY = 0; }
      aplicarTransformZoom();
    }
  }, { passive: true });
}

// Ronda en vivo (presentación automática)
function detenerRondaEnVivo() {
  if (rondaVivoTimer) {
    clearInterval(rondaVivoTimer);
    rondaVivoTimer = null;
  }
  const box = document.getElementById('lightboxBox');
  const btn = document.getElementById('btnRondaVivo');
  if (box) box.classList.remove('ronda-activa');
  if (btn) btn.textContent = '▶ Ronda en vivo';
}

function toggleRondaEnVivo() {
  const box = document.getElementById('lightboxBox');
  const btn = document.getElementById('btnRondaVivo');
  if (rondaVivoTimer) {
    detenerRondaEnVivo();
    return;
  }
  if (box) box.classList.add('ronda-activa');
  if (btn) btn.textContent = '⏸ Pausar ronda';
  rondaVivoTimer = setInterval(() => {
    navegarLightboxGaleria(1);
  }, 4500);
}

function renderizarFilmstripLightbox(currentIdx) {
  const strip = document.getElementById('lightboxFilmstrip');
  if (!strip) return;
  const start = Math.max(0, currentIdx - 6);
  const end = Math.min(galeriaItems.length, currentIdx + 7);
  let html = '';
  for (let i = start; i < end; i += 1) {
    const it = galeriaItems[i];
    html += `<img src="${escaparHtml(obtenerThumbGaleria(it))}" alt="${escaparHtml(it.titulo || '')}" class="${i === currentIdx ? 'active' : ''}" onclick="abrirLightboxGaleria(${i})">`;
  }
  strip.innerHTML = html;
}

function copiarEnlaceFotoActual() {
  const item = galeriaItems[lightboxIndex];
  if (!item) return;
  const url = `${window.location.origin}${window.location.pathname}#galeria?foto=${encodeURIComponent(item.id)}`;
  navigator.clipboard?.writeText(url).then(() => {
    alert('Enlace directo copiado.');
  }).catch(() => {
    prompt('Copia este enlace:', url);
  });
}

function reportarEtiquetaFotoActual() {
  const item = galeriaItems[lightboxIndex];
  if (!item) return;
  const asunto = encodeURIComponent(`Etiquetar / corregir foto ${item.id}`);
  const cuerpo = encodeURIComponent(`ID: ${item.id}\nArchivo: ${item.src}\nTítulo actual: ${item.titulo || ''}\nSugerencia de nombres/fecha: `);
  window.open(`mailto:tuna.wiener@example.com?subject=${asunto}&body=${cuerpo}`, '_blank', 'noopener,noreferrer');
}

async function abrirLightboxGaleria(index) {
  if (index < 0 || index >= galeriaItems.length) return;
  lightboxIndex = index;
  const item = galeriaItems[index];
  const modal = document.getElementById('galeriaLightbox');
  const imgEl = document.getElementById('lightboxImg');
  if (!modal || !imgEl) return;

  resetZoomLightbox();
  configurarZoomPaneoLightbox();
  actualizarPergaminoLightbox(item);
  renderizarFilmstripLightbox(index);

  const tituloEl = document.getElementById('lightboxTitulo');
  const detalleEl = document.getElementById('lightboxDetalle');
  const btnDescarga = document.getElementById('lightboxDescargarBtn');
  const selCalidad = document.getElementById('lightboxCalidadDescarga');

  if (tituloEl) tituloEl.textContent = item.titulo || '';
  if (detalleEl) {
    detalleEl.textContent = `${item.etiquetaFecha || item.fecha || ''} · ${item.lugar || ''} (cargando original...)`;
  }
  if (btnDescarga) {
    btnDescarga.onclick = () => descargarFotoGaleria(item, selCalidad ? selCalidad.value : 'original');
  }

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
  detenerRondaEnVivo();
  resetZoomLightbox();
  const modal = document.getElementById('galeriaLightbox');
  if (modal) modal.style.display = 'none';
  lightboxIndex = -1;
}

function navegarLightboxGaleria(delta) {
  if (!galeriaItems.length) return;
  const next = (lightboxIndex + delta + galeriaItems.length) % galeriaItems.length;
  abrirLightboxGaleria(next);
}

function evaluarDeepLinkGaleria() {
  const hash = window.location.hash || '';
  const match = hash.match(/foto=([^&]+)/);
  if (!match) return;
  const fotoId = decodeURIComponent(match[1]);
  const idx = galeriaItems.findIndex(i => String(i.id) === fotoId);
  if (idx !== -1) {
    switchTab('galeria');
    abrirLightboxGaleria(idx);
  }
}

// Auditoría en #admin
async function auditarGaleriaAdmin() {
  const box = document.getElementById('adminGaleriaAuditResult');
  if (!box) return;
  box.innerHTML = '<span style="color:#e5c158;">Auditando galeria-publica.json...</span>';

  const items = galeriaRawItems.length ? galeriaRawItems : [];
  const vistos = new Map();
  const duplicados = [];
  const sinSrc = [];
  const sinThumb = [];

  items.forEach((it, idx) => {
    const src = String(it?.src || '').trim();
    if (!src) sinSrc.push(it?.id || `índice ${idx}`);
    else {
      const k = src.toLowerCase();
      if (vistos.has(k)) duplicados.push(src);
      else vistos.set(k, true);
    }
    if (!it?.thumb || !String(it.thumb).trim()) {
      sinThumb.push(it?.id || src || `índice ${idx}`);
    }
  });

  box.innerHTML = `
    <strong>Total analizados:</strong> ${items.length}<br>
    <strong>SRC duplicados:</strong> ${duplicados.length} ${duplicados.length ? `<ul>${duplicados.slice(0, 12).map(d => `<li>${escaparHtml(d)}</li>`).join('')}</ul>` : ''}<br>
    <strong>Sin SRC:</strong> ${sinSrc.length}<br>
    <strong>Sin thumb explícito:</strong> ${sinThumb.length}
  `;
}

// Archivo offline (Service Worker)
async function guardarGaleriaOffline() {
  if (!('serviceWorker' in navigator)) {
    alert('Tu navegador no soporta Service Worker.');
    return;
  }
  try {
    const reg = await navigator.serviceWorker.register('./sw.js');
    const urls = [
      './galeria/galeria-publica.json',
      ...galeriaItems.slice(0, 40).map(i => obtenerThumbGaleria(i))
    ];
    if (navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({ type: 'CACHE_GALERIA', urls });
    } else if (reg.active) {
      reg.active.postMessage({ type: 'CACHE_GALERIA', urls });
    }
    alert('Se solicitó guardar el índice y miniaturas de la galería sin conexión.');
  } catch (e) {
    alert('No se pudo registrar el modo offline (verifica que exista sw.js).');
  }
}

document.addEventListener('keydown', (event) => {
  const modal = document.getElementById('galeriaLightbox');
  if (!modal || modal.style.display !== 'flex') return;
  if (event.key === 'Escape') cerrarLightboxGaleria();
  if (event.key === 'ArrowLeft' && zoomScale === 1) navegarLightboxGaleria(-1);
  if (event.key === 'ArrowRight' && zoomScale === 1) navegarLightboxGaleria(1);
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
    if (dedo && ['1', '2', '3', '4'].includes(dedo.trim())) {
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

document.addEventListener('click', function (event) {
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
window.irACancioneroConArchivo = irACancioneroConArchivo;
window.ajustarEscalaCancionMovil = ajustarEscalaCancionMovil;
window.solicitarAccesoAdmin = solicitarAccesoAdmin;
window.cargarCancionParaEditar = cargarCancionParaEditar;
window.actualizarVistaPrevia = actualizarVistaPrevia;
window.insertarAcordeEnCursor = insertarAcordeEnCursor;
window.insertarSaltoColumna = insertarSaltoColumna;
window.guardarNuevaCancion = guardarNuevaCancion;
window.filterROACards = filterROACards;
window.irARoaDestacado = irARoaDestacado;
window.cargarGaleriaPublica = cargarGaleriaPublica;
window.filtrarGaleria = filtrarGaleria;
window.buscarEnGaleria = buscarEnGaleria;
window.toggleChipGaleria = toggleChipGaleria;
window.irAGrupoGaleria = irAGrupoGaleria;
window.toggleCronicaGrupo = toggleCronicaGrupo;
window.toggleModoContactSheet = toggleModoContactSheet;
window.toggleFavoritoFoto = toggleFavoritoFoto;
window.toggleFiltroFavoritosGaleria = toggleFiltroFavoritosGaleria;
window.toggleSeleccionFoto = toggleSeleccionFoto;
window.limpiarSeleccionGaleria = limpiarSeleccionGaleria;
window.copiarSeleccionFavoritos = copiarSeleccionFavoritos;
window.descargarSeleccionadasZIP = descargarSeleccionadasZIP;
window.abrirComparadorEpocas = abrirComparadorEpocas;
window.cerrarComparadorEpocas = cerrarComparadorEpocas;
window.actualizarComparadorEpocas = actualizarComparadorEpocas;
window.actualizarSliderComparador = actualizarSliderComparador;
window.manejarErrorThumb = manejarErrorThumb;
window.descargarFotoGaleria = descargarFotoGaleria;
window.descargarFotoGaleriaPorId = descargarFotoGaleriaPorId;
window.abrirLightboxGaleria = abrirLightboxGaleria;
window.cerrarLightboxGaleria = cerrarLightboxGaleria;
window.navegarLightboxGaleria = navegarLightboxGaleria;
window.togglePergaminoLightbox = togglePergaminoLightbox;
window.resetZoomLightbox = resetZoomLightbox;
window.toggleRondaEnVivo = toggleRondaEnVivo;
window.copiarEnlaceFotoActual = copiarEnlaceFotoActual;
window.reportarEtiquetaFotoActual = reportarEtiquetaFotoActual;
window.auditarGaleriaAdmin = auditarGaleriaAdmin;
window.guardarGaleriaOffline = guardarGaleriaOffline;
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
