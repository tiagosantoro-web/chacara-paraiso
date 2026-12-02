/* =========================================================
   CHÁCARA PARAÍSO EVENTOS — script
   1. Configuração (edite aqui)  2. WhatsApp  3. Links de mapa,
   Instagram e avaliação  4. Cabeçalho e menu  5. Galeria e
   lightbox  6. Formulário  7. Animações  8. Botão flutuante
   ========================================================= */

/* ---------- 1. Configuração ---------- */
const cpConfig = {
  // WhatsApp: DDI 55 + DDD + número, só dígitos.
  whatsappNumber: "5511973455122",

  // Mensagens que já abrem escritas. {evento} é trocado pelo tipo de evento do cartão.
  messages: {
    geral: "Olá! Conheci a Chácara Paraíso Eventos pelo site e gostaria de mais informações.",
    disponibilidade: "Olá! Conheci a Chácara Paraíso Eventos pelo site e gostaria de consultar disponibilidade e valores para uma locação.",
    visita: "Olá! Conheci a Chácara Paraíso Eventos pelo site e gostaria de agendar uma visita para conhecer o espaço.",
    condicoes: "Olá! Conheci a Chácara Paraíso Eventos pelo site. Gostaria de saber a capacidade, os itens inclusos, os horários e as condições de locação.",
    evento: "Olá! Conheci a Chácara Paraíso Eventos pelo site e gostaria de consultar disponibilidade e valores para {evento}.",
  },

  // Ficha oficial no Google Maps (conferida em 02/12/2026: nota 4,4).
  mapsUrl: "https://www.google.com/maps/place/Ch%C3%A1cara+Para%C3%ADso+Eventos/@-23.48249,-46.967023,17z/data=!3m1!4b1!4m6!3m5!1s0x94cf05584bb3a4c5:0x4946cd86ec4a5ff8!8m2!3d-23.48249!4d-46.967023!16s%2Fg%2F11txrhnhhz?hl=pt-BR",
  latitude: -23.48249,
  longitude: -46.967023,

  // Nota do Google. "total" = quantidade de avaliações (null esconde). Atualize de vez em quando.
  // PENDENTE: confirmar a quantidade de avaliações (o briefing cita 48) antes de exibir.
  googleRating: { nota: "4,4", total: null },

  // PENDENTE: Instagram oficial. Ex.: "chacaraparaisoeventos" (sem @). Vazio = item oculto.
  instagram: "",

  // Depoimentos reais, somente com autorização do cliente. Ex.:
  // { texto: "Lugar lindo, tudo muito bem cuidado.", autor: "Nome S.", evento: "Aniversário" }
  depoimentos: [],
};

/* ---------- 2. WhatsApp ---------- */
function cpWhatsappUrl(texto) {
  return `https://api.whatsapp.com/send?phone=${cpConfig.whatsappNumber}&text=${encodeURIComponent(texto)}`;
}

document.querySelectorAll("[data-wa]").forEach((link) => {
  const chave = link.dataset.wa;
  let texto = cpConfig.messages[chave] || cpConfig.messages.geral;
  if (link.dataset.evento) texto = texto.replace("{evento}", link.dataset.evento);
  link.href = cpWhatsappUrl(texto);
  link.target = "_blank";
  link.rel = "noopener";
});

/* ---------- 3. Mapa, Waze, Instagram e avaliação ---------- */
document.querySelectorAll("[data-maps-link]").forEach((a) => (a.href = cpConfig.mapsUrl));
document.querySelectorAll("[data-waze-link]").forEach((a) => {
  a.href = `https://waze.com/ul?ll=${cpConfig.latitude},${cpConfig.longitude}&navigate=yes`;
});

const cpMapa = document.querySelector("[data-map-src]");
if (cpMapa) cpMapa.src = `https://maps.google.com/maps?q=${cpConfig.latitude},${cpConfig.longitude}&z=15&output=embed`;

if (cpConfig.instagram) {
  document.querySelectorAll("[data-instagram-item]").forEach((li) => (li.hidden = false));
  document.querySelectorAll("[data-instagram-link]").forEach((a) => (a.href = `https://www.instagram.com/${cpConfig.instagram}/`));
  document.querySelectorAll("[data-instagram-handle]").forEach((s) => (s.textContent = `@${cpConfig.instagram}`));
}

if (cpConfig.googleRating) {
  document.querySelectorAll("[data-rating-value]").forEach((el) => (el.textContent = cpConfig.googleRating.nota));
  if (cpConfig.googleRating.total) {
    document.querySelectorAll("[data-rating-total]").forEach((el) => (el.textContent = ` · ${cpConfig.googleRating.total} avaliações`));
  }
} else {
  document.querySelectorAll("[data-google-rating]").forEach((el) => (el.hidden = true));
}

if (cpConfig.depoimentos.length) {
  const caixa = document.querySelector("[data-testimonials]");
  cpConfig.depoimentos.forEach((d) => {
    const fig = document.createElement("figure");
    fig.className = "cp-testimonial";
    const q = document.createElement("blockquote");
    q.textContent = `“${d.texto}”`;
    const cap = document.createElement("figcaption");
    cap.textContent = d.evento ? `${d.autor} · ${d.evento}` : d.autor;
    fig.append(q, cap);
    caixa.append(fig);
  });
  caixa.hidden = false;
  document.querySelector("[data-testimonials-empty]").hidden = true;
}

document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

/* ---------- 4. Cabeçalho e menu ---------- */
const cpHeader = document.querySelector("[data-header]");
const cpMenu = document.querySelector("[data-menu]");
const cpToggle = document.querySelector("[data-menu-toggle]");

function cpSetMenu(aberto) {
  cpMenu.classList.toggle("is-open", aberto);
  cpToggle.setAttribute("aria-expanded", String(aberto));
  cpToggle.querySelector(".cp-sr").textContent = aberto ? "Fechar menu" : "Abrir menu";
  document.body.classList.toggle("cp-menu-open", aberto);
}

cpToggle.addEventListener("click", () => cpSetMenu(!cpMenu.classList.contains("is-open")));
cpMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => cpSetMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && cpMenu.classList.contains("is-open")) {
    cpSetMenu(false);
    cpToggle.focus();
  }
});
window.matchMedia("(min-width: 1061px)").addEventListener("change", (e) => e.matches && cpSetMenu(false));

function cpOnScroll() {
  cpHeader.classList.toggle("is-scrolled", window.scrollY > 40);
}
cpOnScroll();
window.addEventListener("scroll", cpOnScroll, { passive: true });

// Destaca no menu a seção visível.
const cpNavLinks = [...cpMenu.querySelectorAll('a[href^="#"]:not(.cp-btn)')];
const cpSecoes = cpNavLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((en) => {
        if (!en.isIntersecting) return;
        cpNavLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${en.target.id}`));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  cpSecoes.forEach((s) => obs.observe(s));
}

/* ---------- 5. Galeria e lightbox ---------- */
const cpItens = [...document.querySelectorAll(".cp-gallery__item")];
const cpFiltros = [...document.querySelectorAll("[data-filter]")];

cpFiltros.forEach((botao) => {
  botao.addEventListener("click", () => {
    const filtro = botao.dataset.filter;
    cpFiltros.forEach((b) => b.setAttribute("aria-pressed", String(b === botao)));
    cpItens.forEach((item) => {
      item.hidden = filtro !== "todos" && item.dataset.cat !== filtro;
    });
  });
});

const cpLightbox = document.querySelector("[data-lightbox]");
const cpLbImg = cpLightbox.querySelector("[data-lightbox-img]");
const cpLbCap = cpLightbox.querySelector("[data-lightbox-cap]");
const cpLbCount = cpLightbox.querySelector("[data-lightbox-count]");
let cpVisiveis = [];
let cpAtual = 0;

function cpMostrar(i) {
  cpAtual = (i + cpVisiveis.length) % cpVisiveis.length;
  const botao = cpVisiveis[cpAtual].querySelector("button");
  const img = botao.querySelector("img");
  cpLbImg.src = botao.dataset.full;
  cpLbImg.alt = img.alt;
  cpLbCap.textContent = `${botao.querySelector(".cp-gallery__cap").textContent} · imagem ilustrativa`;
  cpLbCount.textContent = `${cpAtual + 1} / ${cpVisiveis.length}`;
}

cpItens.forEach((item) => {
  item.querySelector("button").addEventListener("click", () => {
    cpVisiveis = cpItens.filter((it) => !it.hidden);
    cpMostrar(cpVisiveis.indexOf(item));
    if (typeof cpLightbox.showModal === "function") cpLightbox.showModal();
    else cpLightbox.setAttribute("open", "");
    document.body.style.overflow = "hidden";
  });
});

function cpFechar() {
  if (cpLightbox.open) cpLightbox.close();
}
cpLightbox.addEventListener("close", () => (document.body.style.overflow = ""));
cpLightbox.querySelector("[data-lightbox-close]").addEventListener("click", cpFechar);
cpLightbox.querySelector("[data-lightbox-prev]").addEventListener("click", () => cpMostrar(cpAtual - 1));
cpLightbox.querySelector("[data-lightbox-next]").addEventListener("click", () => cpMostrar(cpAtual + 1));
cpLightbox.addEventListener("click", (e) => {
  if (e.target === cpLightbox || e.target.classList.contains("cp-lightbox__figure")) cpFechar();
});
cpLightbox.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") cpMostrar(cpAtual - 1);
  if (e.key === "ArrowRight") cpMostrar(cpAtual + 1);
});

// Deslizar o dedo para trocar de foto.
let cpToqueX = null;
cpLightbox.addEventListener("touchstart", (e) => (cpToqueX = e.touches[0].clientX), { passive: true });
cpLightbox.addEventListener("touchend", (e) => {
  if (cpToqueX === null) return;
  const dx = e.changedTouches[0].clientX - cpToqueX;
  if (Math.abs(dx) > 50) cpMostrar(cpAtual + (dx < 0 ? 1 : -1));
  cpToqueX = null;
});

/* ---------- 6. Formulário de orçamento (monta a mensagem do WhatsApp) ---------- */
const cpForm = document.querySelector("[data-quote-form]");
const cpData = cpForm.querySelector("#cp-data");
cpData.min = new Date().toISOString().slice(0, 10);

cpForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = cpForm.nome.value.trim();
  const erro = cpForm.querySelector("#cp-nome-erro");
  if (!nome) {
    cpForm.nome.setAttribute("aria-invalid", "true");
    cpForm.nome.setAttribute("aria-describedby", "cp-nome-erro");
    erro.hidden = false;
    cpForm.nome.focus();
    return;
  }
  cpForm.nome.removeAttribute("aria-invalid");
  erro.hidden = true;

  const linhas = [`Olá! Meu nome é ${nome}. Conheci a Chácara Paraíso Eventos pelo site e gostaria de consultar disponibilidade e valores para uma locação.`];
  if (cpForm.tipo.value) linhas.push(`Tipo de evento: ${cpForm.tipo.value}`);
  if (cpData.value) {
    const [a, m, d] = cpData.value.split("-");
    linhas.push(`Data desejada: ${d}/${m}/${a}`);
  }
  if (cpForm.convidados.value) linhas.push(`Convidados (aprox.): ${cpForm.convidados.value}`);
  if (cpForm.obs.value.trim()) linhas.push(`Observações: ${cpForm.obs.value.trim()}`);

  window.open(cpWhatsappUrl(linhas.join("\n")), "_blank", "noopener");
});

cpForm.nome.addEventListener("input", () => {
  if (cpForm.nome.value.trim()) {
    cpForm.nome.removeAttribute("aria-invalid");
    cpForm.querySelector("#cp-nome-erro").hidden = true;
  }
});

/* ---------- 7. Animações de entrada ---------- */
const cpReveals = document.querySelectorAll(".cp-reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const obs = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          obs.unobserve(en.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  cpReveals.forEach((el) => obs.observe(el));
} else {
  cpReveals.forEach((el) => el.classList.add("is-in"));
}

/* ---------- 8. Botão flutuante (aparece depois do topo) ---------- */
const cpFloat = document.querySelector(".cp-float");
function cpFloatScroll() {
  cpFloat.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.6);
}
cpFloatScroll();
window.addEventListener("scroll", cpFloatScroll, { passive: true });
