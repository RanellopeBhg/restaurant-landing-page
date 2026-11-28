
// À PERSONNALISER
const WHATSAPP_NUMBER = "213555000000";

const menuItems = [
  {
    id: 1,
    category: "entrees",
    name: "Bruschetta du chef",
    description: "Pain grillé, tomates fraîches, basilic et huile d’olive.",
    price: 900,
    image: "https://images.unsplash.com/photo-1572699140244-7b7b1b7c8f1b?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 2,
    category: "entrees",
    name: "Salade méditerranéenne",
    description: "Légumes croquants, feta, olives et vinaigrette maison.",
    price: 1200,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 3,
    category: "plats",
    name: "Saumon grillé",
    description: "Saumon rôti, légumes de saison et sauce citronnée.",
    price: 2800,
    image: "https://images.unsplash.com/photo-1468013431117-eb1465fa5752?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 4,
    category: "plats",
    name: "Pâtes crémeuses",
    description: "Pâtes fraîches, parmesan, champignons et herbes.",
    price: 1900,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 5,
    category: "plats",
    name: "Burger Maison",
    description: "Steak haché, cheddar, salade et sauce signature.",
    price: 2200,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 6,
    category: "desserts",
    name: "Fondant au chocolat",
    description: "Cœur coulant au chocolat, servi tiède.",
    price: 1000,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 7,
    category: "desserts",
    name: "Cheesecake maison",
    description: "Crème onctueuse, biscuit croustillant et fruits rouges.",
    price: 1100,
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 8,
    category: "boissons",
    name: "Citronnade fraîche",
    description: "Citron pressé, menthe fraîche et juste ce qu’il faut de douceur.",
    price: 500,
    image: "https://images.unsplash.com/photo-1513558161293-cadae7c0c0c0?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 9,
    category: "boissons",
    name: "Jus de saison",
    description: "Un jus frais préparé à la demande.",
    price: 600,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=85"
  }
];

// FORMATAGE DES PRIX
const money = value => `${value.toLocaleString("fr-FR")} DA`;

// CRÉATION DU LIEN WHATSAPP
const waUrl = message =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// AFFICHAGE DU MENU
function renderMenu(category = "all") {

  const grid = document.getElementById("menuGrid");

  const items = menuItems.filter(item =>
    category === "all" || item.category === category
  );

  grid.innerHTML = items.map(item => `
    <article class="menu-card">

      <img
        src="${item.image}"
        alt="${item.name}"
        loading="lazy"
        onerror="this.src='https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80'"
      >

      <div class="menu-card-body">

        <div class="menu-card-top">
          <h3>${item.name}</h3>
          <span class="menu-price">${money(item.price)}</span>
        </div>

        <p>${item.description}</p>

        <a
          class="menu-order"
          href="${waUrl(`Bonjour, je souhaite commander : ${item.name}.`)}"
          target="_blank"
          rel="noopener"
        >
          <i class="ri-whatsapp-line"></i>
          Commander ce plat
        </a>

      </div>
    </article>
  `).join("");
}

// FILTRAGE DES CATÉGORIES
document.querySelectorAll(".filter-btn").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll(".filter-btn").forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    renderMenu(button.dataset.category);

  });

});

// FORMULAIRE DE RÉSERVATION
document.getElementById("reservationForm").addEventListener("submit", event => {

  event.preventDefault();

  const data = new FormData(event.currentTarget);

  const message = [
    "Bonjour Maison Haba, je souhaite réserver une table.",
    `Nom : ${data.get("name")}`,
    `Téléphone : ${data.get("phone")}`,
    `Nombre de personnes : ${data.get("guests")}`,
    `Date : ${data.get("date")}`,
    `Heure : ${data.get("time")}`,
    data.get("notes") ? `Demande : ${data.get("notes")}` : ""
  ].filter(Boolean).join("\n");

  window.open(waUrl(message), "_blank", "noopener");

});

// LIENS WHATSAPP
document.querySelectorAll("[data-whatsapp]").forEach(link => {

  link.href = waUrl(
    "Bonjour, je souhaite avoir des informations sur votre restaurant / passer une commande."
  );

  link.target = "_blank";
  link.rel = "noopener";

});

// MENU RESPONSIVE
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("open");

  navToggle.setAttribute("aria-expanded", String(isOpen));

  navToggle.innerHTML = isOpen
    ? '<i class="ri-close-line"></i>'
    : '<i class="ri-menu-3-line"></i>';

});

// FERMER LE MENU APRÈS UN CLIC
navLinks.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");

    navToggle.setAttribute("aria-expanded", "false");

    navToggle.innerHTML = '<i class="ri-menu-3-line"></i>';

  });

});

// ANNÉE AUTOMATIQUE DANS LE FOOTER
document.getElementById("year").textContent =
  new Date().getFullYear();

// EMPÊCHER LES RÉSERVATIONS À UNE DATE PASSÉE
const dateInput = document.querySelector('input[name="date"]');

const today = new Date();

dateInput.min = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().slice(0, 10);

// AFFICHER LE MENU AU CHARGEMENT
renderMenu();
