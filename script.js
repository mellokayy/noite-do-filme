/* =========================================================
   NOITE DO FILME • 1 MÊS DE NAMORO
   =========================================================
   ✏️ EDITE AQUI: todas as informações personalizáveis
   ficam neste bloco de configuração.
   ========================================================= */

/**
 * Número do WhatsApp que vai receber o ingresso.
 * Formato: código do país + DDD + número, só dígitos.
 * Exemplo: "5551999998888"
 * Deixe vazio ("") para o WhatsApp abrir e deixar você escolher o contato.
 */
const WHATSAPP_NUMBER = "";

const CONFIG = {
  evento: "1 Mês de Namoro",
  assento: "Sofá VIP",
  data: "06/12/2026",            // data completa (ingresso e WhatsApp)
  dataCurta: "06/12",            // data grande do topo da página
  horario: "21h30",              // horário de chegada
  local: "Sofá lá de casa",      // local da sessão
  subtitulo: "Filme, cobertor e você do meu lado: a melhor estreia do mês.",

  // Dedicatória do ingresso digital (pode quebrar linha com \n)
  dedicatoria:
    "Um mês ao seu lado e já parece o meu filme favorito.\nObrigado por cada risada, cada susto e cada abraço. Essa sessão é toda sua.",

  // Recadinho curto que vai no final da mensagem do WhatsApp
  recado: "Feliz 1 mês (oficial), meu amor! 🩵",

  // Horários da programação (formato 24h "HH:MM")
  aberturaHora: "21:30",         // Abertura & Jantar
  primeiraSessaoHora: "22:00",   // início da Sessão 1
  intervaloMin: 20               // duração do intervalo entre filmes (minutos)
};

/* =========================================================
   DADOS: FILMES
   ========================================================= */
const CATEGORIES = ["Todos", "Terror & Tensão", "Ação & Aventura", "Sobrenatural & Fantasia", "Paródias"];

/**
 * Campos de cada filme:
 * - poster: link (URL) de uma imagem para usar como pôster, ex.: "https://site.com/poster.jpg"
 *           ou um arquivo do próprio projeto, ex.: "posters/a-freira.jpg".
 *           Deixe "" para usar a ilustração automática.
 *           Se a imagem não carregar, a ilustração aparece no lugar.
 * - colors: cores da ilustração automática (usada quando não há poster).
 */
const MOVIES = [
  {
    id: "a-freira",
    title: "A Freira",
    year: 2018,
    duration: 96,
    category: "Terror & Tensão",
    synopsis: "Um padre e uma noviça são enviados a um convento isolado na Romênia para investigar a morte de uma freira e acabam enfrentando uma presença demoníaca.",
    poster: "https://br.web.img2.acsta.net/r_1920_1080/img/7d/bc/7dbc486f40aa2bc139e63ec32fa45cf0.jpg",
    colors: ["#2a2f4a", "#07080f"]
  },
  {
    id: "evil-dead-ascensao",
    title: "A Morte do Demônio: A Ascensão",
    year: 2023,
    duration: 96,
    category: "Terror & Tensão",
    synopsis: "Duas irmãs afastadas se reencontram num prédio antigo em Los Angeles quando um livro misterioso desperta demônios que possuem quem estiver por perto.",
    poster: "https://br.web.img3.acsta.net/r_1920_1080/pictures/23/04/14/21/50/1023913.jpg",
    colors: ["#5a1414", "#120707"]
  },
  {
    id: "telefone-preto",
    title: "O Telefone Preto",
    year: 2021,
    duration: 103,
    category: "Terror & Tensão",
    synopsis: "Sequestrado por um assassino mascarado, o jovem Finney começa a receber ligações das vítimas anteriores por um telefone desconectado no porão.",
    poster: "https://br.web.img3.acsta.net/r_1920_1080/pictures/22/06/23/21/10/1998178.jpg",
    colors: ["#3a3a3a", "#0d0d0d"]
  },
  {
    id: "guardioes-galaxia",
    title: "Guardiões da Galáxia",
    year: 2014,
    duration: 121,
    category: "Ação & Aventura",
    synopsis: "O aventureiro espacial Peter Quill rouba um orbe poderoso e precisa se unir a um grupo de desajustados para impedir que ele caia nas mãos erradas.",
    poster: "https://br.web.img3.acsta.net/r_1920_1080/img/e1/0d/e10db614ebb842373d8e3db6168fe3a1.jpg",
    colors: ["#6b2fa3", "#140b3a"]
  },
  {
    id: "maze-runner-prova-de-fogo",
    title: "Maze Runner: Prova de Fogo",
    year: 2015,
    duration: 131,
    category: "Ação & Aventura",
    synopsis: "Depois de escapar do labirinto, Thomas e os Clareanos enfrentam a organização CRUEL e atravessam um deserto devastado cheio de perigos.",
    poster: "https://br.web.img3.acsta.net/r_1920_1080/pictures/18/05/18/04/15/1558704.jpg",
    colors: ["#c97a2b", "#5a2a0c"]
  },
  {
    id: "cara-de-barro",
    title: "Cara-de-Barro",
    year: 2025,
    duration: 110,
    category: "Sobrenatural & Fantasia",
    synopsis: "Uma história de fantasia e tensão marcada por aparências enganosas, reviravoltas e segredos que mudam tudo.",
    poster: "https://br.web.img3.acsta.net/r_1920_1080/img/fd/5e/fd5e5ae279ca29e388c1b9138d8667bf.png",
    colors: ["#2c3e50", "#090d16"]
  },
  {
    id: "apocalipse-z-o-principio-do-fim",
    title: "Apocalipse Z: O Princípio do Fim",
    year: 2024,
    duration: 112,
    category: "Sobrenatural & Fantasia",
    synopsis: "Quando uma doença mortal transforma pessoas em criaturas agressivas e o mundo entra em colapso, um homem tenta sobreviver ao lado do seu gato.",
    poster: "https://br.web.img2.acsta.net/r_1920_1080/img/b9/d3/b9d3b744fe7ee2e0ca6abebee485c24a.jfif",
    colors: ["#1f3a4d", "#070d12"]
  },
  {
    id: "jogos-vorazes-parodia",
    title: "Jogos Famintos",
    year: 2013,
    duration: 83,
    category: "Paródias",
    synopsis: "Kantmiss Evershot se oferece para competir nos Jogos Famintos no lugar da irmã e encara uma arena repleta de piadas e referências absurdas.",
    poster: "https://br.web.img3.acsta.net/r_1920_1080/pictures/210/477/21047794_20131009110820968.jpg",
    colors: ["#b34a1a", "#3b1206"]
  },
  {
    id: "vampiros-que-se-mordam",
    title: "Os Vampiros que se Mordam",
    year: 2010,
    duration: 82,
    category: "Paródias",
    synopsis: "Becca se muda para uma cidadezinha e se apaixona pelo misterioso Edward Sullen, numa sátira escrachada das sagas de romance vampiresco.",
    poster: "https://br.web.img2.acsta.net/r_1920_1080/medias/nmedia/18/87/33/23/19874404.jpg",
    colors: ["#7a1a3d", "#1f0712"]
  },
  {
    id: "todo-mundo-panico-3",
    title: "Todo Mundo em Pânico 3",
    year: 2003,
    duration: 84,
    category: "Paródias",
    synopsis: "A repórter Cindy investiga uma fita amaldiçoada e misteriosos círculos nas plantações, parodiando os grandes terrores da época.",
    poster: "https://br.web.img3.acsta.net/r_1920_1080/medias/nmedia/18/35/16/19/18366783.jpg",
    colors: ["#2d5f8a", "#0b1a2b"]
  }
];

/* =========================================================
   DADOS: CARDÁPIO DA NOITE (fixo, só exibição)
   featured: true deixa o item em destaque (card maior)
   ========================================================= */
const MENU = [
  { name: "Sushi", emoji: "🍣", desc: "O jantar da noite, pedido especialmente pra gente.", tag: "Prato principal", featured: true },
  { name: "Chocolate especial", emoji: "🍫", desc: "Um chocolate caprichado pra gente dividir.", tag: "Surpresa" },
  { name: "Refrigerantes", emoji: "🥤", desc: "Bem gelados, pra acompanhar o sushi e os filmes." },
  { name: "Energético", emoji: "⚡", desc: "Pra aguentar a maratona até os créditos finais." },
  { name: "Docinhos", emoji: "🍬", desc: "Pra adoçar a noite." }
];

/* =========================================================
   PÔSTERES EM SVG (sem imagens externas)
   ========================================================= */
const SPARK = "M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z";

function sparkle(x, y, s, fill) {
  return `<path d="${SPARK}" transform="translate(${x} ${y}) scale(${s})" fill="${fill || "#FFF5DF"}"/>`;
}

const MOTIFS = {
  "a-freira": `
    <path d="M60 210 V110 a40 40 0 0 1 80 0 V210 Z" fill="#05060c" stroke="#F4C95D" stroke-width="2"/>
    <path d="M70 210 V112 a30 30 0 0 1 60 0 V210 Z" fill="#c9b98f" opacity=".18"/>
    <path d="M100 82 V210 M70 130 H130" stroke="#F4C95D" stroke-width="1.5" opacity=".5"/>
    <path d="M100 118 c-22 0 -30 22 -30 44 c0 22 -8 40 -14 48 h88 c-6 -8 -14 -26 -14 -48 c0 -22 -8 -44 -30 -44Z" fill="#05060c"/>
    <path d="M86 150 q14 -18 28 0 q2 16 -14 22 q-16 -6 -14 -22Z" fill="#e9e2cf"/>
    <circle cx="94" cy="154" r="2.6" fill="#c0262d"/><circle cx="106" cy="154" r="2.6" fill="#c0262d"/>
    <path d="M100 182 v18 M93 188 h14" stroke="#F4C95D" stroke-width="3" stroke-linecap="round"/>
    <circle cx="150" cy="52" r="16" fill="#FFF5DF" opacity=".9"/>`,
  "evil-dead-ascensao": `
    <rect x="52" y="78" width="96" height="124" rx="8" fill="#2a0a0a" stroke="#F4C95D" stroke-width="3"/>
    <rect x="60" y="86" width="80" height="108" rx="4" fill="none" stroke="#F4C95D" stroke-width="1.5" stroke-dasharray="4 4"/>
    <path d="M78 122 q8 -10 16 0 q-8 6 -16 0Z M106 122 q8 -10 16 0 q-8 6 -16 0Z" fill="#F4C95D"/>
    <path d="M76 160 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8" stroke="#F4C95D" stroke-width="3" fill="none" stroke-linejoin="round"/>
    <path d="M70 202 v18 a4 4 0 0 0 8 0 v-18 M112 202 v28 a4 4 0 0 0 8 0 v-28" fill="#c0262d"/>`,
  "telefone-preto": `
    <path d="M62 120 q38 -34 76 0 l-8 14 q-30 -20 -60 0 Z" fill="#050505" stroke="#FFF5DF" stroke-width="2"/>
    <path d="M70 140 L130 140 L150 200 L50 200 Z" fill="#050505" stroke="#FFF5DF" stroke-width="2"/>
    <circle cx="100" cy="170" r="22" fill="#1d1d1d" stroke="#FFF5DF" stroke-width="2"/>
    <g fill="#FFF5DF">
      <circle cx="100" cy="155" r="3.5"/><circle cx="112" cy="159" r="3.5"/><circle cx="116" cy="171" r="3.5"/>
      <circle cx="110" cy="182" r="3.5"/><circle cx="90" cy="182" r="3.5"/><circle cx="84" cy="171" r="3.5"/><circle cx="88" cy="159" r="3.5"/>
    </g>
    <path d="M150 200 q20 10 10 30 q-8 14 6 24" stroke="#FFF5DF" stroke-width="2" fill="none"/>`,
  "guardioes-galaxia": `
    <circle cx="140" cy="76" r="30" fill="#F4C95D"/>
    <ellipse cx="140" cy="76" rx="50" ry="10" fill="none" stroke="#FFF5DF" stroke-width="3" transform="rotate(-18 140 76)"/>
    <rect x="44" y="138" width="112" height="70" rx="8" fill="#FFF5DF"/>
    <rect x="56" y="148" width="88" height="30" rx="4" fill="#ff7b54"/>
    <circle cx="78" cy="163" r="10" fill="#140b3a"/><circle cx="122" cy="163" r="10" fill="#140b3a"/>
    <circle cx="78" cy="163" r="4" fill="#FFF5DF"/><circle cx="122" cy="163" r="4" fill="#FFF5DF"/>
    <path d="M68 208 l8 -18 h48 l8 18" fill="#d8ccb2"/>`,
  "maze-runner-prova-de-fogo": `
    <circle cx="100" cy="70" r="30" fill="#FFE29A"/>
    <path d="M0 150 q50 -30 100 -6 q50 22 100 -10 V280 H0Z" fill="#8a4316"/>
    <g fill="none" stroke="#FFF5DF" stroke-width="5" stroke-linecap="square">
      <rect x="50" y="128" width="100" height="100"/>
      <path d="M50 153 h50 M125 128 v50 M75 153 v50 h50 M100 178 v25 M150 203 h-25 M75 228 v-25"/>
    </g>`,
  "anjos-da-noite": `
    <circle cx="100" cy="96" r="52" fill="#d8e3f5"/>
    <path d="M100 120 q-14 -16 -40 -8 q8 -10 0 -22 q-14 2 -30 14 q16 -30 50 -26 q14 4 20 16 q6 -12 20 -16 q34 -4 50 26 q-16 -12 -30 -14 q-8 12 0 22 q-26 -8 -40 8Z" fill="#05070f"/>
    <g stroke="#9fb3d6" stroke-width="1.5" opacity=".6">
      <path d="M20 160 l-8 30 M50 170 l-8 30 M80 160 l-8 30 M110 175 l-8 30 M140 160 l-8 30 M170 170 l-8 30 M190 150 l-8 30"/>
    </g>`,
  "van-helsing": `
    <circle cx="52" cy="66" r="24" fill="#FFF5DF"/>
    <path d="M30 220 V150 h14 v-14 h10 v14 h20 V112 l12 -16 l12 16 v38 h20 v-14 h10 v14 h14 v-28 l10 -12 l10 12 v98Z" fill="#16070c" stroke="#F4C95D" stroke-width="1.5"/>
    <rect x="80" y="130" width="6" height="10" fill="#F4C95D"/><rect x="146" y="150" width="6" height="10" fill="#F4C95D"/>
    <path d="M118 52 h40 M138 34 v52" stroke="#F4C95D" stroke-width="7" stroke-linecap="round"/>`,
  "jogos-vorazes-parodia": `
    <circle cx="100" cy="140" r="58" fill="#FFF5DF"/>
    <circle cx="100" cy="140" r="42" fill="#c0262d"/>
    <circle cx="100" cy="140" r="26" fill="#FFF5DF"/>
    <circle cx="100" cy="140" r="11" fill="#c0262d"/>
    <path d="M100 140 L176 64" stroke="#3b1206" stroke-width="4"/>
    <path d="M168 60 l14 -4 l-4 14 Z M172 72 l10 0 M160 64 l0 -10" stroke="#3b1206" stroke-width="3" fill="#3b1206"/>
    <text x="38" y="80" font-family="Luckiest Guy, Arial Black, sans-serif" font-size="26" fill="#F4C95D" transform="rotate(-14 38 80)">HA HA</text>`,
  "vampiros-que-se-mordam": `
    <path d="M100 196 C40 150 40 92 76 88 C90 86 100 98 100 108 C100 98 110 86 124 88 C160 92 160 150 100 196Z" fill="#FFF5DF"/>
    <path d="M62 120 q38 26 76 0 q-38 50 -76 0Z" fill="#7a1a3d"/>
    <path d="M78 128 l6 18 l6 -16 Z M110 130 l6 16 l6 -18 Z" fill="#FFF5DF"/>
    <circle cx="96" cy="168" r="3" fill="#c0262d"/><circle cx="104" cy="178" r="2" fill="#c0262d"/>`,
  "todo-mundo-panico-3": `
    <rect x="44" y="96" width="112" height="92" rx="12" fill="#1c1c1c" stroke="#FFF5DF" stroke-width="3"/>
    <rect x="56" y="108" width="72" height="68" rx="6" fill="#cfd8e3"/>
    <g fill="#8796a8"><rect x="60" y="114" width="20" height="3"/><rect x="88" y="124" width="30" height="3"/><rect x="62" y="160" width="26" height="3"/><rect x="96" y="166" width="22" height="3"/></g>
    <ellipse cx="92" cy="142" rx="12" ry="18" fill="#1c1c1c"/>
    <circle cx="86" cy="134" r="3" fill="#cfd8e3"/><circle cx="98" cy="134" r="3" fill="#cfd8e3"/>
    <circle cx="142" cy="122" r="5" fill="#F4C95D"/><circle cx="142" cy="140" r="5" fill="#FFF5DF"/>
    <path d="M80 96 L64 70 M120 96 L136 70" stroke="#FFF5DF" stroke-width="3" stroke-linecap="round"/>
    <path d="M70 210 q30 -10 60 0" stroke="#F4C95D" stroke-width="4" fill="none" stroke-linecap="round"/>`
};

function posterHTML(movie) {
  if (!movie.poster) return posterSVG(movie);
  return `<img class="poster-img" src="${esc(movie.poster)}" alt="Pôster de ${esc(movie.title)}" data-movie="${movie.id}" loading="lazy" referrerpolicy="no-referrer" />`;
}

function posterSVG(movie) {
  const gid = `g-${movie.id}`;
  const [c1, c2] = movie.colors;
  return `
  <svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Pôster ilustrado de ${esc(movie.title)}">
    <defs>
      <linearGradient id="${gid}" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stop-color="${c1}"/>
        <stop offset="1" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="200" height="240" fill="url(#${gid})"/>
    <path d="M200 0 L200 70 L110 240 L60 240 Z" fill="#FFF5DF" opacity=".06"/>
    ${sparkle(20, 30, .7)}${sparkle(176, 150, .5)}${sparkle(30, 200, .4, "#F4C95D")}${sparkle(90, 18, .35)}
    ${MOTIFS[movie.id] || ""}
    <rect x="0" y="218" width="200" height="22" fill="#000" opacity=".28"/>
    <text x="100" y="234" text-anchor="middle" font-family="Poppins, sans-serif" font-size="11" font-weight="600" letter-spacing="3" fill="#FFF5DF">CINE NÓS DOIS • ${movie.year}</text>
  </svg>`;
}

/* =========================================================
   UTILITÁRIOS
   ========================================================= */
const STORAGE = { films: "noiteDoFilme.filmes", food: "noiteDoFilme.sugestaoComida" };

function esc(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function normalize(str) {
  return String(str).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

function formatDuration(min) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h}h ${String(m).padStart(2, "0")}min`;
}

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function formatTime(totalMin) {
  const t = ((totalMin % 1440) + 1440) % 1440;
  return `${String(Math.floor(t / 60)).padStart(2, "0")}h${String(t % 60).padStart(2, "0")}`;
}

function roundUp(min, step) {
  return Math.ceil(min / step) * step;
}

function load(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch (e) {
    return [];
  }
}

function loadText(key) {
  try {
    return localStorage.getItem(key) || "";
  } catch (e) {
    return "";
  }
}

function saveText(key, value) {
  try {
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
  } catch (e) {
    /* localStorage indisponível: segue sem salvar */
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    /* localStorage indisponível (modo privado): segue sem salvar */
  }
}

/* =========================================================
   ESTADO
   ========================================================= */
const state = {
  category: "Todos",
  query: "",
  films: load(STORAGE.films).filter((id) => MOVIES.some((m) => m.id === id)),
  food: loadText(STORAGE.food)
};

const movieById = (id) => MOVIES.find((m) => m.id === id);

/* =========================================================
   ELEMENTOS
   ========================================================= */
const $ = (sel) => document.querySelector(sel);
const els = {
  filters: $("#filters"),
  search: $("#searchInput"),
  grid: $("#moviesGrid"),
  empty: $("#emptyState"),
  menu: $("#menuGrid"),
  timeline: $("#timeline"),
  preview: $("#ticketPreview"),
  whatsapp: $("#whatsappBtn"),
  copy: $("#copyBtn"),
  reset: $("#resetBtn"),
  floating: $("#floatingCounter"),
  floatingLabel: $("#floatingLabel"),
  toast: $("#toast"),
  topbar: $("#topbar"),
  menuToggle: $("#menuToggle"),
  nav: $("#mainNav")
};

/* =========================================================
   CONFIGURAÇÃO NA PÁGINA
   ========================================================= */
function applyConfig() {
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.dataset.config;
    if (CONFIG[key] !== undefined) el.textContent = CONFIG[key];
  });
}

/* =========================================================
   CATÁLOGO
   ========================================================= */
function renderFilters() {
  els.filters.innerHTML = CATEGORIES.map((cat) => `
    <button type="button" class="chip ${cat === state.category ? "is-active" : ""}" data-category="${esc(cat)}" aria-pressed="${cat === state.category}">
      ${esc(cat)}
    </button>`).join("");
}

function renderMovies() {
  const q = normalize(state.query);
  const list = MOVIES.filter((m) =>
    (state.category === "Todos" || m.category === state.category) &&
    (!q || normalize(m.title).includes(q))
  );

  els.empty.hidden = list.length > 0;
  els.grid.innerHTML = list.map((m, i) => {
    const selected = state.films.includes(m.id);
    return `
    <article class="movie-card ${selected ? "is-selected" : ""}" data-id="${m.id}" style="animation-delay:${i * 40}ms">
      <div class="poster">
        ${posterHTML(m)}
        <span class="poster-tag">${esc(m.category)}</span>
        <span class="poster-check" aria-hidden="true">✓</span>
      </div>
      <div class="movie-body">
        <h3 class="movie-title">${esc(m.title)}</h3>
        <div class="movie-meta">
          <span>📅 ${m.year}</span>
          <span>⏱️ ${formatDuration(m.duration)}</span>
          <span>🎞️ ${esc(m.category)}</span>
        </div>
        <p class="movie-synopsis">${esc(m.synopsis)}</p>
        <button type="button" class="select-btn" data-select="${m.id}" aria-pressed="${selected}">
          ${selected ? "✓ Escolhido para a noite" : "🎟️ Escolher para a noite"}
        </button>
      </div>
    </article>`;
  }).join("");
}

function toggleFilm(id) {
  const movie = movieById(id);
  if (!movie) return;
  if (state.films.includes(id)) {
    state.films = state.films.filter((f) => f !== id);
    showToast(`${movie.title} saiu da programação`);
  } else {
    state.films.push(id);
    showToast(`🍿 ${movie.title} entrou na programação!`);
  }
  save(STORAGE.films, state.films);
  updateFilmViews();
}

function updateFilmViews() {
  renderMovies();
  renderTimeline();
  updateCounters();
  renderPreview();
}

function updateCounters() {
  const n = state.films.length;
  document.querySelectorAll("[data-film-count]").forEach((el) => { el.textContent = n; });
  els.floatingLabel.textContent = n === 1 ? "filme" : "filmes";
  els.floating.classList.toggle("is-visible", n > 0);
  els.floating.classList.remove("bump");
  void els.floating.offsetWidth;
  els.floating.classList.add("bump");
}

/* =========================================================
   CARDÁPIO DA NOITE
   ========================================================= */
const FOOD_SUGGESTION_HTML = `
    <div class="menu-alt">
      <label class="menu-alt-label" for="foodSuggestion">🤔 Não tá a fim de sushi? Me sugere outra comida:</label>
      <input type="text" id="foodSuggestion" maxlength="80" autocomplete="off" placeholder="Ex.: pizza, hambúrguer, massa..." />
      <p class="menu-alt-hint">Fica salvo aqui e vai junto no ingresso do WhatsApp.</p>
    </div>`;

function renderMenu() {
  els.menu.innerHTML = MENU.map((item) => `
    <article class="menu-card ${item.featured ? "is-featured" : ""}">
      ${item.tag ? `<span class="menu-tag">${esc(item.tag)}</span>` : ""}
      <span class="menu-emoji" aria-hidden="true">${item.emoji}</span>
      <div class="menu-text">
        <h3 class="menu-name">${esc(item.name)}</h3>
        <p class="menu-desc">${esc(item.desc)}</p>
      </div>
    </article>${item.featured ? FOOD_SUGGESTION_HTML : ""}`).join("");

  els.food = $("#foodSuggestion");
  els.food.value = state.food;
  els.food.addEventListener("input", () => {
    state.food = els.food.value.trim();
    saveText(STORAGE.food, state.food);
    renderTimeline();
    renderPreview();
  });
}

/* =========================================================
   PROGRAMAÇÃO
   ========================================================= */
function buildSchedule() {
  const items = [];
  items.push({
    type: "opening",
    time: toMinutes(CONFIG.aberturaHora),
    label: "Abertura",
    title: "Abertura & Jantar",
    desc: state.food
      ? `Jantar a combinar: sushi ou ${state.food}, com refri gelado e cobertor a postos.`
      : "Sushi pra começar a noite, com refri gelado e cobertor a postos."
  });

  let t = toMinutes(CONFIG.primeiraSessaoHora);

  if (state.films.length === 0) {
    items.push({ type: "empty", time: t, label: "Sessão 1", title: "Filme a escolher", desc: "Escolha um filme no catálogo." });
    items.push({ type: "break", time: t + 120, label: "Intervalo", title: "Intervalo & Lanches", desc: "Hora de pegar mais refri e atacar os docinhos." });
    items.push({ type: "empty", time: t + 120 + CONFIG.intervaloMin, label: "Sessão 2", title: "Filme a escolher", desc: "Escolha mais um filme no catálogo." });
    return items;
  }

  state.films.forEach((id, index) => {
    const movie = movieById(id);
    items.push({ type: "session", time: t, label: `Sessão ${index + 1}`, movie, index });
    t = roundUp(t + movie.duration, 5);
    if (index < state.films.length - 1) {
      items.push({ type: "break", time: t, label: "Intervalo", title: "Intervalo & Lanches", desc: "Pausa pra esticar as pernas, pegar mais refri, atacar o chocolate e roubar um beijo." });
      t += CONFIG.intervaloMin;
    }
  });

  items.push({ type: "end", time: t, label: "Encerramento", title: "Créditos & Cafuné", desc: "Fim da sessão, mas não do date. 🩵" });
  return items;
}

function renderTimeline() {
  const items = buildSchedule();
  const total = state.films.length;

  els.timeline.innerHTML = items.map((item) => {
    if (item.type === "session") {
      const m = item.movie;
      return `
      <li class="tl-item is-session">
        <span class="tl-time">${formatTime(item.time)}</span>
        <div class="tl-card tl-session">
          <div class="tl-thumb" aria-hidden="true">${posterHTML(m)}</div>
          <div class="tl-info">
            <span class="tl-label">${item.label}</span>
            <p class="tl-title">${esc(m.title)}</p>
            <p class="tl-desc">${m.year} • ${formatDuration(m.duration)} • termina por volta das ${formatTime(item.time + m.duration)}</p>
          </div>
          <div class="tl-controls">
            <button type="button" class="tl-btn" data-move="up" data-id="${m.id}" aria-label="Mover ${esc(m.title)} para antes" ${item.index === 0 ? "disabled" : ""}>▲</button>
            <button type="button" class="tl-btn" data-move="down" data-id="${m.id}" aria-label="Mover ${esc(m.title)} para depois" ${item.index === total - 1 ? "disabled" : ""}>▼</button>
            <button type="button" class="tl-btn remove" data-remove="${m.id}" aria-label="Remover ${esc(m.title)}">✕</button>
          </div>
        </div>
      </li>`;
    }
    const desc = item.type === "empty"
      ? `<a href="#catalogo">${esc(item.desc)}</a>`
      : esc(item.desc);
    return `
      <li class="tl-item ${item.type === "empty" ? "is-empty" : ""}">
        <span class="tl-time">${formatTime(item.time)}</span>
        <div class="tl-card">
          <span class="tl-label">${item.label}</span>
          <p class="tl-title">${esc(item.title)}</p>
          <p class="tl-desc">${desc}</p>
        </div>
      </li>`;
  }).join("");
}

function moveFilm(id, direction) {
  const i = state.films.indexOf(id);
  const j = direction === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= state.films.length) return;
  [state.films[i], state.films[j]] = [state.films[j], state.films[i]];
  save(STORAGE.films, state.films);
  updateFilmViews();
}

/* =========================================================
   INGRESSO PARA WHATSAPP
   ========================================================= */
/* Emoji da comida sugerida: procura palavras-chave no texto (sem acento, minúsculo).
   A primeira regra que bater vence; se nenhuma bater, usa 🍽️. */
const FOOD_EMOJIS = [
  [["pizza"], "🍕"],
  [["hamburguer", "hamburger", "burger", "burguer", "x-", "xis", "lanche", "mcdonald", "mequi"], "🍔"],
  [["cachorro", "hot dog", "hotdog", "dogao"], "🌭"],
  [["batata", "fritas", "fritinha"], "🍟"],
  [["sanduiche", "misto", "wrap"], "🥪"],
  [["lamen", "ramen", "miojo", "noodle"], "🍜"],
  [["yakisoba", "chines", "chinesa", "frango xadrez"], "🥡"],
  [["temaki", "japones", "japonesa", "poke", "hot roll", "bento"], "🍱"],
  [["massa", "macarrao", "espaguete", "lasanha", "nhoque", "talharim", "parmegiana", "parmigiana"], "🍝"],
  [["taco", "burrito", "nacho", "mexican", "quesadilla"], "🌮"],
  [["churrasco", "carne", "picanha", "bife", "costela", "steak"], "🥩"],
  [["frango", "galinha", "asinha", "nugget", "coxinha de frango"], "🍗"],
  [["pastel", "coxinha", "salgado", "esfiha", "esfirra", "empada", "dumpling", "gyoza"], "🥟"],
  [["sopa", "caldo", "fondue", "risoto", "strogonoff", "estrogonofe"], "🍲"],
  [["salada", "fit", "leve"], "🥗"],
  [["panqueca", "crepe", "waffle", "tapioca"], "🥞"],
  [["acai", "sorvete", "milk", "doce"], "🍨"],
  [["arabe", "kebab", "shawarma", "kibe", "quibe"], "🥙"],
  [["peixe", "camarao", "frutos do mar", "file de peixe"], "🍤"],
  [["pao", "torrada", "padaria"], "🥖"]
];

function foodEmoji(text) {
  const t = normalize(text);
  const match = FOOD_EMOJIS.find(([words]) => words.some((w) => t.includes(w)));
  return match ? match[1] : "🍽️";
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function buildTicketMessage() {
  const line = "━━━━━━━━━━━━━━━";
  const lines = [];

  lines.push("🎬 *INGRESSO VIP — NOITE DO FILME*");
  lines.push(`🩵 _${CONFIG.evento} • Sessão Especial_`);
  lines.push(line);
  lines.push(`📅 *Data:* ${CONFIG.data}`);
  lines.push(`⏰ *Chegada:* ${CONFIG.horario}`);
  lines.push(`📍 *Local:* ${CONFIG.local}`);
  lines.push(`🛋️ *Assento:* ${CONFIG.assento}`);
  lines.push(line);

  lines.push("🎞️ *FILMES ESCOLHIDOS*");
  if (state.films.length) {
    state.films.forEach((id, i) => {
      const m = movieById(id);
      lines.push(`${i + 1}. *${m.title}* (${m.year} • ${formatDuration(m.duration)})`);
    });
  } else {
    lines.push("🤫 Surpresa! Os filmes serão revelados na hora.");
  }
  lines.push("");

  lines.push("🍽️ *CARDÁPIO DA NOITE*");
  MENU.forEach((item) => {
    // se ela sugeriu outra comida, ela entra no lugar do prato principal (sushi)
    if (item.featured && state.food) {
      lines.push(`${foodEmoji(state.food)} ${capitalize(state.food)} _(no lugar do sushi)_`);
    } else {
      lines.push(`${item.emoji} ${item.name}`);
    }
  });
  lines.push("");

  lines.push("🕰️ *PROGRAMAÇÃO DA NOITE*");
  buildSchedule().forEach((item) => {
    const title = item.type === "session" ? `${item.label}: ${item.movie.title}` : item.type === "empty" ? `${item.label}: filme surpresa` : item.title;
    lines.push(`▸ *${formatTime(item.time)}* — ${title}`);
  });
  lines.push(line);

  lines.push(`💌 *Recadinho:* ${CONFIG.recado}`);
  lines.push("");
  lines.push("✨ _Apresente este ingresso na entrada. Pagamento aceito em beijos._ ✨");

  return lines.join("\n");
}

function renderPreview() {
  els.preview.textContent = buildTicketMessage();
}

function openWhatsApp() {
  const text = encodeURIComponent(buildTicketMessage());
  const number = WHATSAPP_NUMBER.replace(/\D/g, "");
  // Usa api.whatsapp.com direto: o redirecionamento do wa.me corrompe os emojis em alguns aparelhos.
  const phone = number ? `phone=${number}&` : "";
  const url = `https://api.whatsapp.com/send?${phone}text=${text}`;
  window.open(url, "_blank", "noopener");
}

async function copyTicket() {
  const text = buildTicketMessage();
  let ok = false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      ok = true;
    }
  } catch (e) {
    ok = false;
  }
  if (!ok) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
  }

  const original = "📋 Copiar ingresso";
  if (ok) {
    els.copy.textContent = "✅ Ingresso copiado!";
    els.copy.classList.add("is-success");
    showToast("Ingresso copiado! É só colar onde quiser 🩵");
  } else {
    els.copy.textContent = "⚠️ Não foi possível copiar";
    showToast("Não deu para copiar automaticamente. Selecione o texto da prévia.");
  }
  clearTimeout(copyTicket.timer);
  copyTicket.timer = setTimeout(() => {
    els.copy.textContent = original;
    els.copy.classList.remove("is-success");
  }, 2200);
}

function resetChoices() {
  if (!confirm("Limpar os filmes escolhidos e a sugestão de comida?")) return;
  state.films = [];
  state.food = "";
  save(STORAGE.films, state.films);
  saveText(STORAGE.food, "");
  els.food.value = "";
  updateFilmViews();
  showToast("Escolhas limpas. Bora recomeçar! 🎬");
}

/* =========================================================
   FEEDBACK / NAVEGAÇÃO
   ========================================================= */
function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("is-visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => els.toast.classList.remove("is-visible"), 2200);
}

function setupNav() {
  const onScroll = () => els.topbar.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  els.menuToggle.addEventListener("click", () => {
    const open = els.nav.classList.toggle("is-open");
    els.menuToggle.setAttribute("aria-expanded", String(open));
    els.menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });
  els.nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      els.nav.classList.remove("is-open");
      els.menuToggle.setAttribute("aria-expanded", "false");
      els.menuToggle.setAttribute("aria-label", "Abrir menu");
    }
  });
}

/* =========================================================
   EVENTOS
   ========================================================= */
function bindEvents() {
  els.filters.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    renderFilters();
    renderMovies();
  });

  els.search.addEventListener("input", (e) => {
    state.query = e.target.value;
    renderMovies();
  });

  els.grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-select]");
    if (btn) toggleFilm(btn.dataset.select);
  });

  els.timeline.addEventListener("click", (e) => {
    const move = e.target.closest("[data-move]");
    if (move) return moveFilm(move.dataset.id, move.dataset.move);
    const remove = e.target.closest("[data-remove]");
    if (remove) toggleFilm(remove.dataset.remove);
  });

  els.whatsapp.addEventListener("click", openWhatsApp);
  els.copy.addEventListener("click", copyTicket);
  els.reset.addEventListener("click", resetChoices);
}

/* =========================================================
   INICIALIZAÇÃO
   ========================================================= */
function setupPosterFallback() {
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.classList.contains("poster-img")) return;
    const movie = movieById(img.dataset.movie);
    if (movie) img.outerHTML = posterSVG(movie);
  }, true);
}

function init() {
  setupPosterFallback();
  applyConfig();
  setupNav();
  renderFilters();
  renderMenu();
  updateFilmViews();
  bindEvents();
}

document.addEventListener("DOMContentLoaded", init);
