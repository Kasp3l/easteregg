const modal = document.getElementById("egg-modal");
const modalTitle = document.getElementById("egg-title");
const modalBody = document.getElementById("egg-body");
const closeBtn = document.getElementById("egg-close");
const heroArt = document.getElementById("hero-art");
const logo = document.getElementById("logo");
const ideaForm = document.getElementById("idea-form");
const ideaInput = document.getElementById("idea-input");
const ideaList = document.getElementById("idea-list");
const ideaCount = document.getElementById("idea-count");
const ideaLast = document.getElementById("idea-last");
const ideaRandom = document.getElementById("idea-random");
let portalOverlay;

const messages = [
  "Zapisane między gwiazdami: Twoje pomysły smakują jak świeżo mielona odwaga.",
  "Wszechświat mruga: jeszcze jeden łyk i rezonans zostanie na dłużej.",
  "Kubek drży, bo wie, że to Ty trzymasz stery tej historii.",
  "Przewróć kostkę rzeczywistości – wylosowałeś uśmiech.",
  "Kiedy nikt nie patrzy, piksele tańczą na krawędzi espresso.",
  "To nie przypadek: w tym momencie kawiarnia na Wenus mówi 'hej'.",
  "Sekret: najlepsze idee przychodzą w trakcie dolewania wody do fantazji.",
  "Sygnał odebrany. Dopisz własną notatkę w gwiezdnym dzienniku."
];

const inspirations = [
  "Czarny kubek z zieloną poświatą i hasłem 'sleep / code / sip'",
  "Typografia monospaced + minimalny pikselowy satelita",
  "Hasło: 'Kiedy kawa patrzy w gwiazdy, projekty się kończą'",
  "Gradient jak zorza + delikatny lineart rakiety",
  "Kubek z matowym wykończeniem i mikro-ikoną serwerka",
  "Napis: 'Więcej eksperymentów, mniej wymówek'",
  "Złoty stempel 'build > ship > learn'",
  "Minimalistyczna mapa nieba z zaznaczoną ulubioną godziną kawy",
];

const konamiSequence = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
  "Enter",
];

let keyBuffer = [];
let tapCount = 0;
let tapTimer;
const storageKey = "aml-ideas";
let ideas = [];

const sparkPool = [
  "Iskra: dodaj liniowy szkic kubka w negatywie",
  "Iskra: krótki manifest 'mniej szumu, więcej kawy'",
  "Iskra: ikona stacku technologicznego jako konstelacja",
  "Iskra: wzór fal z monitora EKG + słowo 'deploy'",
  "Iskra: 3-punktowa checklist 'idea → prototyp → kawa'",
  "Iskra: naklejka 'offline first, coffee always'",
  "Iskra: motyw 8-bit z jednym pikselem świecącym mocniej",
  "Iskra: ramka z liniami horyzontu i cieniem rakiety",
];

function openEgg() {
  const message = messages[Math.floor(Math.random() * messages.length)];
  modalTitle.textContent = "Tryb rezonansu";
  modalBody.textContent = message;
  modal.classList.add("is-visible");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("egg-active");
  activatePortalOverlay();
  spawnParticles();
  injectSparkIdea();
}

function closeEgg() {
  modal.classList.remove("is-visible");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("egg-active");
}

function handleKey(event) {
  keyBuffer.push(event.key);
  if (keyBuffer.length > konamiSequence.length) {
    keyBuffer.shift();
  }
  const matches = konamiSequence.every((code, idx) => keyBuffer[idx] === code);
  if (matches) {
    openEgg();
    keyBuffer = [];
  }
  if (event.key === "Escape") {
    closeEgg();
  }
}

function registerTap() {
  tapCount += 1;
  clearTimeout(tapTimer);
  tapTimer = setTimeout(() => (tapCount = 0), 3500);
  if (tapCount >= 7) {
    tapCount = 0;
    openEgg();
  }
}

function ensurePortalOverlay() {
  if (portalOverlay) return portalOverlay;
  const overlay = document.createElement("div");
  overlay.className = "portal-overlay";
  overlay.setAttribute("aria-hidden", "true");
  document.body.appendChild(overlay);
  portalOverlay = overlay;
  return overlay;
}

function activatePortalOverlay() {
  const overlay = ensurePortalOverlay();
  overlay.classList.add("is-on");
  setTimeout(() => overlay.classList.remove("is-on"), 1800);
}

function spawnParticles() {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2.4;
  const colors = ["#6cf0c2", "#8bc0ff", "#ffffff"];
  for (let i = 0; i < 18; i += 1) {
    const p = document.createElement("span");
    p.className = "particle";
    p.style.left = `${centerX}px`;
    p.style.top = `${centerY}px`;
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.setProperty("--dx", `${(Math.random() - 0.5) * 280}px`);
    p.style.setProperty("--dy", `${(Math.random() - 0.5) * 240}px`);
    document.body.appendChild(p);
    p.addEventListener("animationend", () => p.remove());
  }
}

function injectSparkIdea() {
  const pick = sparkPool[Math.floor(Math.random() * sparkPool.length)];
  const exists = ideas.some((idea) => idea.text === pick);
  if (exists) return;
  ideas.push({ text: pick, createdAt: Date.now() });
  saveIdeas();
  renderIdeas();
}

function loadIdeas() {
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveIdeas() {
  localStorage.setItem(storageKey, JSON.stringify(ideas));
}

function updateStats() {
  if (ideaCount) {
    ideaCount.textContent = ideas.length;
  }
  if (ideaLast) {
    if (ideas.length === 0) {
      ideaLast.textContent = "Ostatnia: —";
    } else {
      const last = ideas[ideas.length - 1];
      const time = new Date(last.createdAt).toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" });
      ideaLast.textContent = `Ostatnia: ${time}`;
    }
  }
}

function renderIdeas() {
  if (!ideaList) return;
  ideaList.innerHTML = "";
  if (ideas.length === 0) {
    const empty = document.createElement("li");
    empty.className = "idea-empty";
    empty.textContent = "Brak zapisów. Dodaj pierwszy pomysł.";
    ideaList.appendChild(empty);
    updateStats();
    return;
  }

  ideas.forEach((idea, index) => {
    const li = document.createElement("li");
    li.className = "idea-item";

    const textWrap = document.createElement("div");
    const text = document.createElement("p");
    text.className = "idea-text";
    text.textContent = idea.text;

    const meta = document.createElement("div");
    meta.className = "idea-meta";
    const time = new Date(idea.createdAt).toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" });
    meta.textContent = `Dodano ${time}`;

    textWrap.appendChild(text);
    textWrap.appendChild(meta);

    const remove = document.createElement("button");
    remove.className = "idea-remove";
    remove.setAttribute("type", "button");
    remove.setAttribute("data-remove", index.toString());
    remove.textContent = "×";

    li.appendChild(textWrap);
    li.appendChild(remove);
    ideaList.appendChild(li);
  });

  updateStats();
}

function addIdea(text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  ideas.push({ text: trimmed, createdAt: Date.now() });
  saveIdeas();
  renderIdeas();
}

function removeIdea(index) {
  ideas.splice(index, 1);
  saveIdeas();
  renderIdeas();
}

function useRandomIdea() {
  if (!ideaInput) return;
  const pick = inspirations[Math.floor(Math.random() * inspirations.length)];
  ideaInput.value = pick;
  ideaInput.focus();
}

document.addEventListener("keydown", handleKey);
modal.addEventListener("click", (event) => {
  if (event.target.classList.contains("egg-modal__backdrop")) {
    closeEgg();
  }
});
closeBtn?.addEventListener("click", closeEgg);
heroArt?.addEventListener("click", registerTap);
logo?.addEventListener("click", registerTap);

document.querySelectorAll("[data-egg-trigger]").forEach((btn) => {
  btn.addEventListener("click", openEgg);
});

ideas = loadIdeas();
renderIdeas();

ideaForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!ideaInput) return;
  addIdea(ideaInput.value);
  ideaInput.value = "";
});

ideaList?.addEventListener("click", (event) => {
  const target = event.target;
  if (target instanceof HTMLElement && target.dataset.remove) {
    removeIdea(Number(target.dataset.remove));
  }
});

ideaRandom?.addEventListener("click", useRandomIdea);

