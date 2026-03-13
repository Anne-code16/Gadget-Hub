const affiliateTag = "yourtag-20";

const translations = {
  en: {
    search_label: "Search by chipset, camera, battery, and form factor",
    search_placeholder: "Search by chipset, camera, battery, and form factor",
    search_btn: "Analyze",
    best_deals: "Live Deals",
    language_label: "Language",
    all_categories: "All Categories",
    top_offers: "Benchmark Offers",
    best_sellers: "Top Rated Gear",
    affiliate_setup: "Affiliate Model",
    hero_kicker: "Performance-Curated Gadget Store",
    hero_title:
      "Shop high-performance devices with transparent specs, ratings, and upgrade logic.",
    hero_desc:
      "Every listing is tuned for practical buying decisions: silicon class, display quality, camera pipeline, thermal behavior, and battery profile.",
    hero_cta: "Explore Catalog",
    community_score: "4.8/5",
    community_rating: "Community technical rating",
    deal_1_tag: "Chipset Focus",
    deal_1_title:
      "Flagship phones with top-tier NPU/CPU performance and sustained thermal control",
    deal_2_tag: "Camera Stack",
    deal_2_title:
      "Computational photography leaders with stronger low-light and stabilization pipelines",
    deal_3_tag: "Power Efficiency",
    deal_3_title:
      "Optimized battery + fast-charge bundles for all-day performance workflows",
    filter_placeholder: "Filter by specs, usage, or product name",
    filter_aria: "Filter by specs, usage, or product name",
    filter_category_aria: "Filter by category",
    your_cart: "Engineering Cart",
    items_suffix: "item(s)",
    subtotal: "Subtotal",
    proceed_purchase: "Proceed to Purchase",
    clear_cart: "Reset Cart",
    affiliate_title: "Affiliate-ready technical commerce model",
    affiliate_note_html:
      "GadgetHub is a technical discovery storefront that maps user needs to Amazon listings. After you set your Amazon Associates ID in <code>app.js</code>, outbound product links can generate commission from qualifying purchases. Keep links specific and updated to preserve trust, compliance, and conversion quality.",
    footer_note_html:
      "GadgetHub performance storefront. Configure <code>products</code>, <code>affiliateTag</code>, and language copy in <code>app.js</code>.",
    footer_tagline:
      "Engineered storefront language for people who buy with specs, not hype.",
    social_follow: "Follow our tech channels",
    no_products: "No products match your technical filter.",
    rating_label: "Rating",
    color_label: "Color",
    add_to_cart: "Add to Cart",
    view_amazon: "View on Amazon",
    cart_empty: "Your cart is empty.",
    remove: "Remove",
    qty: "Qty",
    payment_title: "Secure Payment",
    payment_note: "Enter your checkout details to complete your gadget order.",
    pay_name: "Full Name",
    pay_email: "Email",
    pay_card: "Card Number",
    pay_expiry: "Expiry (MM/YY)",
    pay_cvv: "CVV",
    total_due: "Total Due",
    pay_now: "Pay Now",
    payment_empty_cart: "Add at least one product to cart before payment.",
    payment_invalid: "Please enter valid payment details.",
    payment_success: "Payment successful. Order confirmed.",
  },
  es: {
    search_label: "Buscar por chip, camara, bateria y formato",
    search_placeholder: "Buscar por chip, camara, bateria y formato",
    search_btn: "Analizar",
    best_deals: "Ofertas en Vivo",
    language_label: "Idioma",
    all_categories: "Todas las categorias",
    top_offers: "Ofertas Benchmark",
    best_sellers: "Mejor Valorados",
    affiliate_setup: "Modelo de Afiliado",
    hero_kicker: "Tienda de Gadgets de Alto Rendimiento",
    hero_title:
      "Compra dispositivos de alto rendimiento con especificaciones y valoraciones claras.",
    hero_desc:
      "Cada listado esta optimizado para decisiones reales: chip, pantalla, camara, termica y bateria.",
    hero_cta: "Explorar Catalogo",
    community_score: "4.8/5",
    community_rating: "Calificacion tecnica de la comunidad",
    deal_1_tag: "Foco en Chipset",
    deal_1_title:
      "Telefonos flagship con rendimiento superior y control termico estable",
    deal_2_tag: "Pila de Camara",
    deal_2_title:
      "Lideres en fotografia computacional con mejor baja luz y estabilizacion",
    deal_3_tag: "Eficiencia Energetica",
    deal_3_title:
      "Bundles optimizados de bateria y carga rapida para uso intensivo",
    filter_placeholder: "Filtrar por especificaciones, uso o producto",
    filter_aria: "Filtrar por especificaciones, uso o producto",
    filter_category_aria: "Filtrar por categoria",
    your_cart: "Carrito Tecnico",
    items_suffix: "articulo(s)",
    subtotal: "Subtotal",
    proceed_purchase: "Proceder a la Compra",
    clear_cart: "Reiniciar Carrito",
    affiliate_title: "Modelo tecnico listo para afiliados",
    affiliate_note_html:
      "GadgetHub es un escaparate tecnico que conecta necesidades reales con listados de Amazon. Cuando agregas tu ID de Amazon Associates en <code>app.js</code>, los enlaces pueden generar comision en compras validas. Mantener enlaces exactos mejora confianza, cumplimiento y conversion.",
    footer_note_html:
      "GadgetHub de alto rendimiento. Configura <code>products</code>, <code>affiliateTag</code> y textos en <code>app.js</code>.",
    footer_tagline:
      "Lenguaje de tienda para compradores que priorizan especificaciones.",
    social_follow: "Sigue nuestros canales tech",
    no_products: "No hay productos para ese filtro tecnico.",
    rating_label: "Valoracion",
    color_label: "Color",
    add_to_cart: "Agregar al Carrito",
    view_amazon: "Ver en Amazon",
    cart_empty: "Tu carrito esta vacio.",
    remove: "Quitar",
    qty: "Cant",
    payment_title: "Pago Seguro",
    payment_note:
      "Ingresa los datos de pago para completar tu pedido de gadgets.",
    pay_name: "Nombre Completo",
    pay_email: "Correo",
    pay_card: "Numero de Tarjeta",
    pay_expiry: "Vencimiento (MM/AA)",
    pay_cvv: "CVV",
    total_due: "Total a Pagar",
    pay_now: "Pagar Ahora",
    payment_empty_cart:
      "Agrega al menos un producto al carrito antes de pagar.",
    payment_invalid: "Ingresa datos de pago validos.",
    payment_success: "Pago exitoso. Pedido confirmado.",
  },
  fr: {
    search_label: "Rechercher par chipset, camera, batterie et format",
    search_placeholder: "Rechercher par chipset, camera, batterie et format",
    search_btn: "Analyser",
    best_deals: "Offres Live",
    language_label: "Langue",
    all_categories: "Toutes les categories",
    top_offers: "Offres Benchmark",
    best_sellers: "Top Notes",
    affiliate_setup: "Modele d'Affiliation",
    hero_kicker: "Boutique Gadgets Haute Performance",
    hero_title:
      "Achetez des appareils performants avec specs et notes transparentes.",
    hero_desc:
      "Chaque fiche aide la decision: puce, ecran, camera, thermique et batterie.",
    hero_cta: "Explorer le Catalogue",
    community_score: "4.8/5",
    community_rating: "Note technique de la communaute",
    deal_1_tag: "Focus Chipset",
    deal_1_title:
      "Smartphones premium avec performance CPU/NPU elevee et thermique stable",
    deal_2_tag: "Pile Camera",
    deal_2_title:
      "Leaders photo computationnelle avec meilleure basse lumiere et stabilisation",
    deal_3_tag: "Efficacite Energie",
    deal_3_title:
      "Bundles batterie + charge rapide pour usage intensif toute la journee",
    filter_placeholder: "Filtrer par specs, usage ou produit",
    filter_aria: "Filtrer par specs, usage ou produit",
    filter_category_aria: "Filtrer par categorie",
    your_cart: "Panier Technique",
    items_suffix: "article(s)",
    subtotal: "Sous-total",
    proceed_purchase: "Passer a l'Achat",
    clear_cart: "Reinitialiser",
    affiliate_title: "Modele technique pret pour affiliation",
    affiliate_note_html:
      "GadgetHub est une vitrine technique reliant besoins utilisateurs et produits Amazon. En ajoutant votre ID Amazon Associates dans <code>app.js</code>, les liens sortants peuvent generer une commission sur achats eligibles. Des liens precis renforcent confiance, conformite et conversion.",
    footer_note_html:
      "GadgetHub haute performance. Configurez <code>products</code>, <code>affiliateTag</code> et les textes dans <code>app.js</code>.",
    footer_tagline:
      "Un langage de vitrine pour acheteurs guides par les specifications.",
    social_follow: "Suivez nos canaux tech",
    no_products: "Aucun produit ne correspond a ce filtre technique.",
    rating_label: "Note",
    color_label: "Couleur",
    add_to_cart: "Ajouter au Panier",
    view_amazon: "Voir sur Amazon",
    cart_empty: "Votre panier est vide.",
    remove: "Supprimer",
    qty: "Qte",
    payment_title: "Paiement Securise",
    payment_note:
      "Entrez vos informations de paiement pour finaliser votre commande.",
    pay_name: "Nom Complet",
    pay_email: "Email",
    pay_card: "Numero de Carte",
    pay_expiry: "Expiration (MM/AA)",
    pay_cvv: "CVV",
    total_due: "Total a Payer",
    pay_now: "Payer Maintenant",
    payment_empty_cart: "Ajoutez au moins un produit au panier avant de payer.",
    payment_invalid: "Veuillez saisir des informations de paiement valides.",
    payment_success: "Paiement reussi. Commande confirmee.",
  },
};

let currentLanguage = "en";

let products = [];

const cart = [];

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const mainSearch = document.getElementById("mainSearch");
const mainSearchBtn = document.getElementById("mainSearchBtn");
const languageSelect = document.getElementById("languageSelect");
const categoryFilter = document.getElementById("categoryFilter");
const menuToggle = document.getElementById("menuToggle");
const megaMenu = document.getElementById("megaMenu");
const cartItemsEl = document.getElementById("cartItems");
const cartMetaEl = document.getElementById("cartMeta");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const clearCartBtn = document.getElementById("clearCartBtn");
const affiliateNoteEl = document.getElementById("affiliateNote");
const footerNoteEl = document.getElementById("footerNote");
const logoutBtn = document.getElementById("logoutBtn");

const AUTH_STATUS_KEY = "authStatus";
const AUTH_USER_KEY = "authUserEmail";
const CART_STORAGE_KEY = "gadgethub_cart";

function t(key) {
  return translations[currentLanguage]?.[key] ?? translations.en[key] ?? key;
}

function applyLanguage(lang) {
  currentLanguage = translations[lang] ? lang : "en";
  document.documentElement.lang = currentLanguage;
  languageSelect.value = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => {
    node.setAttribute("aria-label", t(node.dataset.i18nAriaLabel));
  });

  affiliateNoteEl.innerHTML = t("affiliate_note_html");
  footerNoteEl.innerHTML = t("footer_note_html");

  applyFilters();
  renderCart();
}

function parsePrice(priceText) {
  return Number(priceText.replace(/[$,]/g, ""));
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function loadCart() {
  const saved = localStorage.getItem(CART_STORAGE_KEY);
  if (!saved) return;

  try {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return;

    parsed.forEach((item) => {
      if (!item || typeof item !== "object") return;
      if (
        typeof item.name !== "string" ||
        typeof item.price !== "string" ||
        typeof item.color !== "string"
      )
        return;
      const quantity = Number(item.quantity);
      if (!Number.isFinite(quantity) || quantity < 1) return;
      cart.push({
        productIndex: Number(item.productIndex) || -1,
        color: item.color,
        name: item.name,
        price: item.price,
        quantity: Math.floor(quantity),
      });
    });
  } catch {
    localStorage.removeItem(CART_STORAGE_KEY);
  }
}

function getCartSubtotalValue() {
  return cart.reduce(
    (sum, item) => sum + parsePrice(item.price) * item.quantity,
    0,
  );
}

function withTag(url) {
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}tag=${affiliateTag}`;
}

function buildStars(ratingText) {
  const ratingValue = Number.parseFloat(ratingText.split("/")[0]);
  if (Number.isNaN(ratingValue)) return "";
  return "\u2605".repeat(Math.round(ratingValue));
}

// function populateCategories() {
//   const categories = [...new Set(products.map((p) => p.category))];
//   categories.forEach((category) => {
//     const option = document.createElement("option");
//     option.value = category;
//     categoryFilter.appendChild(option);
//   });
// }
async function fetchProducts() {
  try {
    const response = await fetch("http://localhost:5000/api/products");

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await response.json();

    // Map backend data to frontend structure
    products = data.map((product) => ({
      id: product.id,
      name: product.name,
      category: product.category,
      rating: product.rating,
      specs: product.description,
      price: `$${product.price}`,
      colors: product.color ? product.color.split(",") : ["Default"],
      image: product.image_url,
      amazonUrl: "https://www.amazon.com",
    }));

    populateCategories();
    applyFilters();
  } catch (error) {
    console.error("Error loading products:", error);
  }
}
function populateCategories() {
  categoryFilter.innerHTML = `<option value="all">${t("all_categories")}</option>`;

  const categories = [...new Set(products.map((p) => p.category))];

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

function revealCards() {
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("visible");
    }, 70 * index);
  });
}

// function render(items) {
//   if (!items.length) {
//     grid.innerHTML = `<p>${t("no_products")}</p>`;
//     return;
//   }

//   grid.innerHTML = items
//     .map((item) => {
//       const productIndex = products.indexOf(item);
//       const colorOptions = item.colors
//         .map((color) => `<option value="${color}">${color}</option>`)
//         .join("");

//       return `
//       <article class="card">
//         <img src="${item.image}" alt="${item.name}" loading="lazy" />
//         <div class="card-body">
//           <span class="tag">${item.category}</span>
//           <h4>${item.name}</h4>
//           <p class="spec">${item.specs}</p>
//           <p class="rating"><span class="stars">${buildStars(item.rating)}</span>${t("rating_label")}: ${item.rating}</p>
//           <p class="price">${item.price}</p>
//           <div class="color-row">
//             <label for="color-${productIndex}">${t("color_label")}</label>
//             <select id="color-${productIndex}" class="color-select">${colorOptions}</select>
//           </div>
//           <div class="product-actions">
//             <button class="add-cart" type="button" data-index="${productIndex}">${t("add_to_cart")}</button>
//             <a class="buy" target="_blank" rel="noopener noreferrer" href="${withTag(item.amazonUrl)}">${t("view_amazon")}</a>
//           </div>
//         </div>
//       </article>
//     `;
//     })
//     .join("");

//   revealCards();
// }
function render(items) {
  if (!items.length) {
    grid.innerHTML = `<p>${t("no_products")}</p>`;
    return;
  }

  grid.innerHTML = items
    .map((item) => {
      const productIndex = products.indexOf(item);
      const colorOptions = item.colors
        .map((color) => `<option value="${color}">${color}</option>`)
        .join("");

      return `
      <article class="card">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <div class="card-body">
          <span class="tag">${item.category}</span>
          <h4>${item.name}</h4>
          <p class="spec">${item.specs}</p>
          <p class="rating"><span class="stars">${buildStars(item.rating)}</span>${t("rating_label")}: ${item.rating}</p>
          <p class="price">${item.price}</p>
          <div class="color-row">
            <label for="color-${productIndex}">${t("color_label")}</label>
            <select id="color-${productIndex}" class="color-select">${colorOptions}</select>
          </div>
          <div class="product-actions">
            <button class="add-cart" type="button" data-index="${productIndex}">${t("add_to_cart")}</button>
          </div>
        </div>
      </article>
    `;
    })
    .join("");

  revealCards();
}

function renderCart() {
  if (!cart.length) {
    cartItemsEl.innerHTML = `<li>${t("cart_empty")}</li>`;
    cartMetaEl.textContent = `0 ${t("items_suffix")}`;
    cartSubtotalEl.textContent = "$0.00";
    saveCart();
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <li>
        <div class="cart-item-top">
          <p>${item.name}</p>
          <button class="remove-item" type="button" data-index="${item.productIndex}" data-color="${item.color}">${t("remove")}</button>
        </div>
        <div class="cart-item-meta">
          <span>${t("color_label")}: ${item.color}</span>
          <span>${t("qty")}: ${item.quantity}</span>
          <span>${item.price}</span>
        </div>
      </li>
    `,
    )
    .join("");

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = getCartSubtotalValue();

  cartMetaEl.textContent = `${totalItems} ${t("items_suffix")}`;
  const formattedSubtotal = formatCurrency(subtotal);
  cartSubtotalEl.textContent = formattedSubtotal;
  saveCart();
}

function addToCart(productIndex, selectedColor) {
  const product = products[productIndex];
  if (!product) return;

  const existing = cart.find(
    (item) =>
      item.productIndex === productIndex && item.color === selectedColor,
  );

  if (existing) existing.quantity += 1;
  else
    cart.push({
      productIndex,
      color: selectedColor,
      name: product.name,
      price: product.price,
      quantity: 1,
    });

  renderCart();
}

function removeFromCart(productIndex, selectedColor) {
  const itemIndex = cart.findIndex(
    (item) =>
      item.productIndex === productIndex && item.color === selectedColor,
  );
  if (itemIndex === -1) return;

  if (cart[itemIndex].quantity > 1) cart[itemIndex].quantity -= 1;
  else cart.splice(itemIndex, 1);

  renderCart();
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;

  const filtered = products.filter((product) => {
    const searchSpace = `${product.name} ${product.specs}`.toLowerCase();
    const matchesQuery = searchSpace.includes(query);
    const matchesCategory = category === "all" || product.category === category;
    return matchesQuery && matchesCategory;
  });

  render(filtered);
}

function applyHeaderSearch() {
  searchInput.value = mainSearch.value;
  applyFilters();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

function toggleMenu() {
  const isOpen = !megaMenu.hidden;
  megaMenu.hidden = isOpen;
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
}

function setupSectionReveal() {
  const sections = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 },
  );

  sections.forEach((section) => observer.observe(section));
}

function setupAuthActions() {
  if (!logoutBtn) return;

  logoutBtn.addEventListener("click", () => {
    const currentUserEmail = localStorage.getItem(AUTH_USER_KEY);
    if (!currentUserEmail) {
      localStorage.removeItem(AUTH_STATUS_KEY);
      window.location.replace("auth.html");
      return;
    }

    const emailInput = window.prompt(
      "Enter your account email to verify logout:",
    );
    if (
      !emailInput ||
      emailInput.trim().toLowerCase() !== currentUserEmail.toLowerCase()
    ) {
      window.alert("Email verification failed. Logout canceled.");
      return;
    }

    const logoutCode = String(Math.floor(100000 + Math.random() * 900000));
    window.alert(
      `Logout verification code sent to ${currentUserEmail} (demo): ${logoutCode}`,
    );
    const enteredCode = window.prompt(
      "Enter the 6-digit verification code to logout:",
    );
    if (enteredCode !== logoutCode) {
      window.alert("Verification code mismatch. Logout canceled.");
      return;
    }

    localStorage.removeItem(AUTH_STATUS_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
    window.location.replace("auth.html");
  });
}

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
mainSearchBtn.addEventListener("click", applyHeaderSearch);
mainSearch.addEventListener("keydown", (event) => {
  if (event.key === "Enter") applyHeaderSearch();
});
languageSelect.addEventListener("change", (event) => {
  applyLanguage(event.target.value);
});
menuToggle.addEventListener("click", toggleMenu);

grid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-cart");
  if (!button) return;

  const productIndex = Number(button.dataset.index);
  const card = button.closest(".card");
  const colorSelect = card?.querySelector(".color-select");
  const selectedColor = colorSelect ? colorSelect.value : "Default";

  addToCart(productIndex, selectedColor);
});

cartItemsEl.addEventListener("click", (event) => {
  const button = event.target.closest(".remove-item");
  if (!button) return;

  const productIndex = Number(button.dataset.index);
  const selectedColor = button.dataset.color || "Default";
  removeFromCart(productIndex, selectedColor);
});

clearCartBtn.addEventListener("click", () => {
  cart.length = 0;
  renderCart();
});

megaMenu.querySelectorAll("a[data-category]").forEach((link) => {
  link.addEventListener("click", () => {
    const category = link.dataset.category;
    categoryFilter.value = category;
    applyFilters();
    megaMenu.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

setupSectionReveal();
loadCart();
applyLanguage("en");
setupAuthActions();
fetchProducts();
