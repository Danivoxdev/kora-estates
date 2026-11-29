/* =========================================================
   KORA ESTATES — script.js
   1) Fill in COMPANY below (WhatsApp number is REQUIRED for inquiries to work).
   2) Drop your photos into /images (see the folder map at the bottom of this file).
   3) Replace the sample PROPERTIES with your real listings when you have them.
   ========================================================= */

const COMPANY = {
  name: "Kora Estates",
  whatsappNumber: "2347052087418",          // International format, digits only. e.g. "2348012345678"
  phoneDisplay: "",            // e.g. "+234 801 234 5678"
  phoneLink: "",               // e.g. "+2348012345678"
  emailAddress: "",            // e.g. "hello@koraestates.ng"
  hours: "",                   // e.g. "Mon–Sat, 9am–6pm WAT"
  officeAddress: "",           // e.g. "12 Example Close, Wuse 2, Abuja"
  socials: { Instagram: "", Facebook: "", TikTok: "", X: "" }
};

/* ---------------------------------------------------------
   LISTINGS
   Prices are INDICATIVE naira asking-price levels informed by published
   2026 market reports (Ownkey, Nigeria Property Centre, Nigeria Housing Market).
   Rent in Nigeria is normally quoted and paid ANNUALLY, so rent prices are per year.
   Land is priced per plot (usually 500 sqm unless stated).
   photos = how many images exist: images/properties/<id>-1.jpg, -2.jpg, -3.jpg
   --------------------------------------------------------- */
const PROPERTIES = [
  {
    id: "ikate-lekki-duplex", ref: "KE-001",
    title: "4-bedroom semi-detached duplex",
    description: "A contemporary family duplex in the Lekki corridor with a boys' quarters, fitted kitchen and gated compound. Confirm title, service charge and estate levies before inspection.",
    price: 175000000, location: "Ikate, Lekki, Lagos", city: "Lagos",
    propertyType: "Duplex", purpose: "sale", bedrooms: 4, bathrooms: 5, parking: 3,
    landSize: "Not specified", photos: 3,
    features: ["En-suite bedrooms", "Boys' quarters", "Fitted kitchen", "Gated estate", "Ask about C of O / Governor's Consent", "Confirm estate dues"],
    status: "For sale", featured: true
  },
  {
    id: "ikoyi-apartment", ref: "KE-002",
    title: "3-bedroom serviced apartment",
    description: "A high-end serviced apartment on Lagos Island with generator, lift and 24-hour security. Ask for the building's service charge, sinking fund and title documents.",
    price: 380000000, location: "Ikoyi, Lagos", city: "Lagos",
    propertyType: "Apartment", purpose: "sale", bedrooms: 3, bathrooms: 4, parking: 2,
    landSize: "Not applicable", photos: 3,
    features: ["Serviced building", "Lift and backup power", "24-hour security", "Fitted kitchen", "Ask about service charge", "Confirm title and sub-lease"],
    status: "For sale", featured: true
  },
  {
    id: "lugbe-residential-land", ref: "KE-003",
    title: "Residential land, 500 sqm",
    description: "A plot in an estate corridor near the Airport Road. Land details vary widely: verify the survey plan, title, ownership and layout approval with a qualified lawyer and surveyor before any payment.",
    price: 16000000, location: "Lugbe, Abuja", city: "Abuja",
    propertyType: "Land", purpose: "land", bedrooms: 0, bathrooms: 0, parking: 0,
    landSize: "500 sqm (1 plot)", photos: 2,
    features: ["Residential use", "Ask for survey plan", "Confirm title and ownership", "Check layout approval", "Ask about estate infrastructure"],
    status: "Land", featured: true
  },
  {
    id: "gwarinpa-detached-duplex", ref: "KE-004",
    title: "4-bedroom detached duplex",
    description: "A family home in Gwarinpa, Abuja's largest planned estate, with a spacious living area, boys' quarters and compound parking. Confirm the title, current asking price and what's included.",
    price: 240000000, location: "Gwarinpa, Abuja", city: "Abuja",
    propertyType: "House", purpose: "sale", bedrooms: 4, bathrooms: 5, parking: 4,
    landSize: "Confirm with advisor", photos: 1,
    features: ["Detached with compound", "Boys' quarters", "Family living area", "Ask about power and water", "Confirm Right of Occupancy / title"],
    status: "For sale", featured: true
  },
  {
    id: "lekki-phase-1-rental", ref: "KE-005",
    title: "2-bedroom apartment to rent",
    description: "A well-proportioned flat in Lekki Phase 1. Rent is quoted per year. Ask about agency and legal fees, caution deposit and any service or power charges.",
    price: 9500000, location: "Lekki Phase 1, Lagos", city: "Lagos",
    propertyType: "Apartment", purpose: "rent", bedrooms: 2, bathrooms: 3, parking: 1,
    landSize: "Not applicable", photos: 1,
    features: ["Two-bedroom layout", "Fitted kitchen", "Parking space", "Ask about service charge", "Confirm tenancy terms"],
    status: "For rent", featured: true
  },
  {
    id: "gwarinpa-apartment-rental", ref: "KE-006",
    title: "3-bedroom apartment to rent",
    description: "A mid-market 3-bedroom flat in Gwarinpa. Rent is quoted per year; in Abuja also ask about service-charge or power deposits, agency and legal fees.",
    price: 7000000, location: "Gwarinpa, Abuja", city: "Abuja",
    propertyType: "Apartment", purpose: "rent", bedrooms: 3, bathrooms: 3, parking: 2,
    landSize: "Not applicable", photos: 1,
    features: ["Three-bedroom layout", "Parking space", "Ask about power and water", "Confirm service-charge deposit", "Confirm tenancy terms"],
    status: "For rent", featured: false
  },
  {
    id: "lugbe-two-bed-flat", ref: "KE-007",
    title: "2-bedroom flat for sale",
    description: "An entry-level 2-bedroom flat close to the airport road, suited to first-time buyers. Verify the title, developer track record and completion status.",
    price: 22000000, location: "Lugbe, Abuja", city: "Abuja",
    propertyType: "Apartment", purpose: "sale", bedrooms: 2, bathrooms: 2, parking: 1,
    landSize: "Not applicable", photos: 1,
    features: ["Two-bedroom layout", "Gated compound", "Ask about completion status", "Confirm title and developer", "Ask about water supply"],
    status: "For sale", featured: false
  },
  {
    id: "port-harcourt-townhouse", ref: "KE-008",
    title: "3-bedroom terraced townhouse",
    description: "A modern terraced home in Port Harcourt with a flexible layout and secure parking. Ask for full particulars, then inspect to confirm every detail.",
    price: 95000000, location: "Peter Odili Road, Port Harcourt", city: "Port Harcourt",
    propertyType: "Duplex", purpose: "sale", bedrooms: 3, bathrooms: 4, parking: 2,
    landSize: "Confirm with advisor", photos: 1,
    features: ["Three-bedroom layout", "Gated street", "Parking space", "Ask about utilities", "Confirm documentation"],
    status: "For sale", featured: false
  },
  {
    id: "ibadan-bungalow", ref: "KE-009",
    title: "3-bedroom detached bungalow",
    description: "A comfortable detached bungalow in Ibadan with a private compound. Ibadan offers far more space per naira than Lagos; confirm title, survey and approvals.",
    price: 45000000, location: "Oluyole, Ibadan", city: "Ibadan",
    propertyType: "House", purpose: "sale", bedrooms: 3, bathrooms: 3, parking: 3,
    landSize: "Confirm with advisor", photos: 1,
    features: ["Detached bungalow", "Private compound", "Ask about water supply", "Confirm survey and title", "Check building approval"],
    status: "For sale", featured: false
  },
  {
    id: "ibadan-family-rental", ref: "KE-010",
    title: "3-bedroom family house to rent",
    description: "A family home to rent in Ibadan. Rent is quoted per year; confirm availability, required fees and tenancy terms before making arrangements.",
    price: 2500000, location: "Oluyole, Ibadan", city: "Ibadan",
    propertyType: "House", purpose: "rent", bedrooms: 3, bathrooms: 3, parking: 2,
    landSize: "Not specified", photos: 1,
    features: ["Three-bedroom layout", "Family living area", "Parking space", "Ask about water supply", "Confirm rental terms"],
    status: "For rent", featured: false
  },
  {
    id: "ibeju-lekki-land", ref: "KE-011",
    title: "Land in a growth corridor, 500 sqm",
    description: "A plot in the Ibeju-Lekki corridor, an area of fast-moving prices near major infrastructure. Rapid price growth also attracts fraud: verify title, survey and the seller's authority independently.",
    price: 30000000, location: "Ibeju-Lekki, Lagos", city: "Lagos",
    propertyType: "Land", purpose: "land", bedrooms: 0, bathrooms: 0, parking: 0,
    landSize: "500 sqm (1 plot)", photos: 1,
    features: ["Growth corridor", "Ask for survey plan", "Verify title at the Land Registry", "Confirm no government acquisition", "Check access road"],
    status: "Land", featured: false
  },
  {
    id: "benin-city-land", ref: "KE-012",
    title: "Residential land, 600 sqm",
    description: "A residential plot in Benin City. Obtain independent legal and survey advice to verify ownership, title, access and boundaries before making any commitment.",
    price: 14000000, location: "Benin City, Edo", city: "Benin City",
    propertyType: "Land", purpose: "land", bedrooms: 0, bathrooms: 0, parking: 0,
    landSize: "600 sqm", photos: 1,
    features: ["Residential use", "Ask for survey plan", "Independently check title", "Confirm access and boundaries"],
    status: "Land", featured: false
  }
];

/* ---------- helpers ---------- */
const currency = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const grid = $("#property-grid");
const summary = $("#result-count");
const searchForm = $("#property-search");
const dialog = $("#property-dialog");
const detailContent = $("#detail-content");
const toast = $("#toast");
const sortSelect = $("#sort-select");
const savedToggle = $("#saved-toggle");

const EMPTY_FILTERS = { location: "", purpose: "", type: "", minPrice: "", maxPrice: "", beds: "", baths: "" };
let activeFilters = { ...EMPTY_FILTERS };
let sortMode = "featured";
let savedOnly = false;
let toastTimer;

const DEFAULT_PAGE_TITLE = "Kora Estates | Property for Sale and Rent in Nigeria";
const DEFAULT_DESCRIPTION = "Explore considered property opportunities across Nigeria with Kora Estates. Browse homes, apartments and land, compare details and speak with an advisor.";

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function propertyImages(property) {
  return Array.from({ length: property.photos || 1 }, (_, i) => `images/properties/${property.id}-${i + 1}.jpg`);
}

function propertyPrice(property) {
  const unit = property.purpose === "rent" ? ' <span class="price-unit">/ year</span>' : property.purpose === "land" ? ' <span class="price-unit">/ plot</span>' : "";
  return `${currency.format(property.price)}${unit}`;
}

/* ---------- saved properties (remembered on this device) ---------- */
const SAVED_KEY = "kora-saved-properties";
function loadSaved() {
  try { return new Set(JSON.parse(localStorage.getItem(SAVED_KEY) || "[]")); } catch (error) { return new Set(); }
}
const saved = loadSaved();
function persistSaved() {
  try { localStorage.setItem(SAVED_KEY, JSON.stringify([...saved])); } catch (error) { /* storage unavailable */ }
}

/* ---------- images: graceful fallback until real photos are added ---------- */
function placeholderFor(label) {
  const text = String(label || "Kora Estates").replace(/[<>&"']/g, "").slice(0, 46);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9ecdf"/><stop offset="1" stop-color="#cdd8c6"/></linearGradient></defs><rect width="800" height="560" fill="url(#g)"/><g fill="none" stroke="#5b6f5f" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity=".55"><path d="M290 340 400 245 510 340"/><path d="M315 322V405H485V322"/><path d="M375 405V355H425V405"/></g><text x="400" y="458" text-anchor="middle" font-family="Georgia,serif" font-size="26" fill="#44594a">${text}</text><text x="400" y="492" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" fill="#6a7b6e">Photo coming soon</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function handleBrokenImage(image) {
  if (image.dataset.fallbackApplied) return;
  if (image.hasAttribute("data-optional")) { image.remove(); return; }
  image.dataset.fallbackApplied = "true";
  image.src = placeholderFor(image.dataset.label || image.alt);
}

function armImages(root = document) {
  $$("img", root).forEach((image) => {
    if (image.dataset.armed) return;
    image.dataset.armed = "true";
    image.addEventListener("error", () => handleBrokenImage(image));
    if (image.complete && image.naturalWidth === 0 && image.getAttribute("src")) handleBrokenImage(image);
  });
}

/* ---------- rendering ---------- */
function propertyCard(property) {
  const isSaved = saved.has(property.id);
  const label = `${property.title} · ${property.city}`;
  const specs = property.purpose === "land"
    ? `<span>${escapeHTML(property.landSize)}</span><span>Land</span>`
    : `<span>${property.bedrooms} bed</span><span>${property.bathrooms} bath</span><span>${property.parking} parking</span>`;

  return `<article class="property-card">
    <div class="property-photo">
      <img src="${escapeHTML(propertyImages(property)[0])}" data-label="${escapeHTML(label)}" alt="${escapeHTML(property.title)} in ${escapeHTML(property.location)}" width="800" height="560" loading="lazy">
      <span class="property-badge">${escapeHTML(property.status)}</span>
      <button class="property-heart" type="button" aria-label="${isSaved ? "Remove" : "Save"} ${escapeHTML(property.title)}" aria-pressed="${isSaved}" data-save-property="${escapeHTML(property.id)}">${isSaved ? "♥" : "♡"}</button>
    </div>
    <div class="property-body">
      <div class="property-meta"><span>${escapeHTML(property.propertyType)}</span><span class="ref-tag">Ref ${escapeHTML(property.ref)}</span></div>
      <h3>${escapeHTML(property.title)}</h3>
      <div class="location-line">${escapeHTML(property.location)}</div>
      <p class="property-price">${propertyPrice(property)}</p>
      <div class="property-specs">${specs}</div>
      <div class="property-foot">
        <button class="text-link" type="button" data-open-property="${escapeHTML(property.id)}">View details <span class="arrow" aria-hidden="true">↗</span></button>
        <button class="property-wa" type="button" data-property-whatsapp="${escapeHTML(property.id)}">Ask on WhatsApp</button>
      </div>
    </div>
  </article>`;
}

function filteredProperties() {
  const q = activeFilters.location.trim().toLowerCase();
  const list = PROPERTIES.filter((p) => {
    const matchLocation = !q || p.location.toLowerCase().includes(q) || p.city.toLowerCase().includes(q);
    const matchPurpose = !activeFilters.purpose || p.purpose === activeFilters.purpose;
    const matchType = !activeFilters.type || p.propertyType.toLowerCase() === activeFilters.type.toLowerCase();
    const matchMin = !activeFilters.minPrice || p.price >= Number(activeFilters.minPrice);
    const matchMax = !activeFilters.maxPrice || p.price <= Number(activeFilters.maxPrice);
    const matchBeds = !activeFilters.beds || p.bedrooms >= Number(activeFilters.beds);
    const matchBaths = !activeFilters.baths || p.bathrooms >= Number(activeFilters.baths);
    const matchSaved = !savedOnly || saved.has(p.id);
    return matchLocation && matchPurpose && matchType && matchMin && matchMax && matchBeds && matchBaths && matchSaved;
  });

  if (sortMode === "featured") return list;
  /* Sale and rent prices are not comparable, so group them, then sort by price. */
  const group = { sale: 0, land: 1, rent: 2 };
  return [...list].sort((a, b) => (group[a.purpose] - group[b.purpose]) || (sortMode === "price-asc" ? a.price - b.price : b.price - a.price));
}

function renderProperties() {
  const results = filteredProperties();
  summary.textContent = `${results.length} ${results.length === 1 ? "property" : "properties"} to explore`;
  grid.setAttribute("aria-busy", "false");

  if (!results.length) {
    const message = savedOnly ? "You haven't saved any properties yet." : "No exact matches yet.";
    grid.innerHTML = `<div class="empty-state"><h3>${message}</h3><p>${savedOnly ? "Tap the heart on a property to keep it here." : "Try widening your search or tell us what you're looking for."}</p><button class="button button-primary" type="button" data-clear-search>Clear filters</button> <a class="button button-outline" href="#lead-form">Ask us to help</a></div>`;
    return;
  }

  grid.innerHTML = results.map(propertyCard).join("");
  armImages(grid);
}

function setToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 4200);
}

/* ---------- filters ---------- */
function readFiltersFromForm() {
  activeFilters = {
    location: $("#search-location").value,
    purpose: $("#search-purpose").value,
    type: $("#search-type").value,
    minPrice: $("#filter-min").value,
    maxPrice: $("#filter-max").value || $("#search-budget").value,
    beds: $("#filter-beds").value,
    baths: $("#filter-baths").value
  };
}

function clearFilters() {
  activeFilters = { ...EMPTY_FILTERS };
  savedOnly = false;
  sortMode = "featured";
  searchForm.reset();
  if (sortSelect) sortSelect.value = "featured";
  if (savedToggle) savedToggle.setAttribute("aria-pressed", "false");
  renderProperties();
}

function scrollToProperties() {
  $("#properties").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- property detail dialog ---------- */
function propertyById(id) {
  return PROPERTIES.find((property) => property.id === id);
}

function resetPageMetadata() {
  document.title = DEFAULT_PAGE_TITLE;
  $('meta[property="og:title"]').content = "Kora Estates | Find your place in Nigeria";
  $('meta[name="description"]').content = DEFAULT_DESCRIPTION;
  $('meta[property="og:description"]').content = "Browse homes, apartments and land with clear property details and practical local guidance.";
}

function openProperty(id, updateHistory = true) {
  const property = propertyById(id);
  if (!property) { setToast("That property detail is not available."); return; }

  const label = `${property.title} · ${property.city}`;
  const images = propertyImages(property).map((src, index) =>
    `<img src="${escapeHTML(src)}" data-label="${escapeHTML(label)}" ${index > 0 ? "data-optional" : ""} alt="${escapeHTML(property.title)} — view ${index + 1}" width="1100" height="700" ${index > 0 ? 'loading="lazy"' : 'fetchpriority="high"'}>`
  ).join("");

  const specs = property.purpose === "land"
    ? `<span>${escapeHTML(property.landSize)}</span><span>Land</span>`
    : `<span>${property.bedrooms} bedrooms</span><span>${property.bathrooms} bathrooms</span><span>${property.parking} parking</span>`;

  const priceNote = property.purpose === "rent"
    ? "Rent in Nigeria is usually quoted and paid annually. Ask about agency fee, legal fee and caution deposit."
    : property.purpose === "land"
      ? "Land is priced per plot. Ask for the exact plot size, survey plan and title documents."
      : "Asking price only. Budget for legal fees, stamp duty, registration/consent fees and agency fees on top.";

  detailContent.innerHTML = `<div class="detail-gallery">${images}</div>
  <div class="detail-info">
    <p class="eyebrow">${escapeHTML(property.status)} · ${escapeHTML(property.propertyType)} · Ref ${escapeHTML(property.ref)}</p>
    <h2 id="detail-title">${escapeHTML(property.title)}</h2>
    <p class="location-line">${escapeHTML(property.location)}</p>
    <p class="detail-price">${propertyPrice(property)}</p>
    <p class="price-note">${escapeHTML(priceNote)}</p>
    <div class="detail-specs">${specs}</div>
    <p class="detail-description">${escapeHTML(property.description)}</p>
    <h3>Property details to ask about</h3>
    <ul class="detail-features">${property.features.map((f) => `<li>${escapeHTML(f)}</li>`).join("")}</ul>
    <p class="detail-note">Illustrative sample listing with an indicative price. Confirm current availability, price, location, title and every detail independently before making a decision.</p>
    <div class="detail-actions">
      <button class="button button-primary" type="button" data-detail-whatsapp="${escapeHTML(property.id)}" data-action="inspection">Arrange an inspection</button>
      <button class="button button-outline" type="button" data-detail-whatsapp="${escapeHTML(property.id)}">Ask about this property</button>
      <button class="button button-outline" type="button" data-share-property="${escapeHTML(property.id)}">Share property</button>
    </div>
  </div>`;
  armImages(detailContent);

  document.title = `${property.title}, ${property.location} | Kora Estates`;
  $('meta[property="og:title"]').content = `${property.title} | Kora Estates`;
  $('meta[name="description"]').content = `${property.title} in ${property.location}. Ask Kora Estates to confirm the price, availability and property details.`;
  $('meta[property="og:description"]').content = `${property.title} in ${property.location}. Confirm details and arrange an inspection with Kora Estates.`;

  if (!dialog.open) dialog.showModal();

  if (updateHistory) {
    const url = new URL(window.location.href);
    url.searchParams.set("property", property.id);
    window.history.pushState({ property: property.id }, "", url);
  }
  $(".detail-close").focus();
}

function closeProperty() {
  if (window.history.state && window.history.state.property) window.history.back();
  else if (dialog.open) dialog.close();
}

/* ---------- WhatsApp ---------- */
function messageForProperty(property, action = "inquiry") {
  const where = `${property.title} (Ref ${property.ref}) in ${property.location}, listed at ${currency.format(property.price)}${property.purpose === "rent" ? " per year" : ""}`;
  const request = action === "inspection"
    ? `I would like to arrange an inspection for ${where}.`
    : `I'm interested in ${where}. Please share more information.`;
  return `Hello ${COMPANY.name}, ${request} Please confirm the current price, availability and property details.`;
}

function openWhatsApp(message) {
  const number = COMPANY.whatsappNumber.replace(/\D/g, "");
  if (!number || number.length < 10 || /^(\d)\1+$/.test(number)) {
    setToast("WhatsApp isn't set up yet. Add the business number to COMPANY.whatsappNumber in script.js.");
    return;
  }
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  setToast("WhatsApp is ready. Review the message there and tap Send.");
}

function submitToWhatsApp(form) {
  if (!form.reportValidity()) return;
  const lines = [`Hello ${COMPANY.name}, I would like to ${form.dataset.formKind}.`];
  for (const [key, value] of new FormData(form).entries()) {
    const clean = String(value).trim();
    if (clean) lines.push(`${key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase())}: ${clean}`);
  }
  lines.push("Please let me know the next step.");
  openWhatsApp(lines.join("\n"));
}

/* ---------- company details ---------- */
function setCompanyDetails() {
  const placeholder = (text) => `<span class="muted-placeholder">${text}</span>`;

  $$(".company-email").forEach((node) => {
    node.innerHTML = COMPANY.emailAddress
      ? `<a href="mailto:${escapeHTML(COMPANY.emailAddress)}">${escapeHTML(COMPANY.emailAddress)}</a>`
      : placeholder("Email · add before launch");
  });
  $$(".company-phone").forEach((node) => {
    node.innerHTML = COMPANY.phoneLink
      ? `<a href="tel:${escapeHTML(COMPANY.phoneLink)}">${escapeHTML(COMPANY.phoneDisplay || COMPANY.phoneLink)}</a>`
      : placeholder("Office phone · add before launch");
  });
  $$(".company-hours").forEach((node) => { node.innerHTML = COMPANY.hours ? escapeHTML(COMPANY.hours) : placeholder("Business hours · add before launch"); });
  $$(".company-address").forEach((node) => { node.innerHTML = COMPANY.officeAddress ? escapeHTML(COMPANY.officeAddress) : placeholder("Office address · add before launch"); });

  const socials = Object.entries(COMPANY.socials).filter(([, url]) => url);
  if (socials.length) {
    $("#social-profiles").innerHTML = socials.map(([name, url]) => `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a>`).join("");
  }

  $$(".contact-phone").forEach((link) => {
    if (COMPANY.phoneLink) {
      link.href = `tel:${COMPANY.phoneLink}`;
      link.textContent = `Call ${COMPANY.phoneDisplay || COMPANY.phoneLink}`;
    } else {
      link.href = "#contact-form";
      link.textContent = "Send us a message";
    }
  });

  /* Keep search-engine data in step with the real details. */
  const ld = $('script[type="application/ld+json"]');
  if (ld) {
    try {
      const data = JSON.parse(ld.textContent);
      if (COMPANY.phoneLink) data.telephone = COMPANY.phoneLink;
      if (COMPANY.emailAddress) data.email = COMPANY.emailAddress;
      if (COMPANY.officeAddress) data.address = COMPANY.officeAddress;
      if (COMPANY.hours) data.openingHours = COMPANY.hours;
      ld.textContent = JSON.stringify(data);
    } catch (error) { /* ignore */ }
  }
}

/* ---------- page behaviours ---------- */
function setupMobileMenu() {
  const menuButton = $(".menu-toggle");
  const nav = $("#primary-navigation");

  function closeMenu() {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    nav.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    if (isOpen) nav.querySelector("a").focus();
  });

  nav.addEventListener("click", (event) => { if (event.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });
  window.addEventListener("resize", () => { if (window.innerWidth > 760) closeMenu(); });
}

function setupFAQ() {
  $$(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      button.closest(".faq-item").querySelector(".faq-answer").hidden = expanded;
    });
  });

  const search = $("#faq-search");
  const empty = $(".faq-empty");
  search.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    $$(".faq-item").forEach((item) => {
      const matches = !query || item.textContent.toLowerCase().includes(query);
      item.hidden = !matches;
      if (matches) visible += 1;
    });
    empty.hidden = visible !== 0;
  });
}

function setupReveal() {
  const elements = $$(".reveal");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, current) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); current.unobserve(entry.target); }
    });
  }, { threshold: 0.14 });
  elements.forEach((element) => observer.observe(element));
}

/* ---------- boot ---------- */
document.documentElement.classList.remove("no-js");
setCompanyDetails();
renderProperties();
setupMobileMenu();
setupFAQ();
setupReveal();
armImages(document);

/* Search: submit scrolls to results; changing a field updates results live. */
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  readFiltersFromForm();
  renderProperties();
  scrollToProperties();
});

$$("#property-search input, #property-search select").forEach((field) => {
  field.addEventListener(field.tagName === "SELECT" || field.type === "number" ? "change" : "input", () => {
    readFiltersFromForm();
    renderProperties();
  });
});

$("#clear-filters").addEventListener("click", clearFilters);

if (sortSelect) sortSelect.addEventListener("change", () => { sortMode = sortSelect.value; renderProperties(); });
if (savedToggle) {
  savedToggle.addEventListener("click", () => {
    savedOnly = !savedOnly;
    savedToggle.setAttribute("aria-pressed", String(savedOnly));
    renderProperties();
  });
}

$$(".location-card").forEach((button) => {
  button.addEventListener("click", () => {
    clearFilters();
    $("#search-location").value = button.dataset.location;
    activeFilters.location = button.dataset.location;
    renderProperties();
    scrollToProperties();
  });
});

const rentLink = $("[data-purpose='rent']");
if (rentLink) {
  rentLink.addEventListener("click", () => {
    clearFilters();
    $("#search-purpose").value = "rent";
    activeFilters.purpose = "rent";
    renderProperties();
  });
}

document.addEventListener("click", async (event) => {
  const opener = event.target.closest("[data-open-property]");
  if (opener) openProperty(opener.dataset.openProperty);

  const propertyWhatsApp = event.target.closest("[data-property-whatsapp], [data-detail-whatsapp]");
  if (propertyWhatsApp) {
    const property = propertyById(propertyWhatsApp.dataset.propertyWhatsapp || propertyWhatsApp.dataset.detailWhatsapp);
    if (property) openWhatsApp(messageForProperty(property, propertyWhatsApp.dataset.action));
  }

  const share = event.target.closest("[data-share-property]");
  if (share) {
    const property = propertyById(share.dataset.shareProperty);
    if (!property) return;
    const shareUrl = new URL(window.location.href);
    shareUrl.searchParams.set("property", property.id);
    try {
      if (navigator.share) {
        await navigator.share({ title: property.title, text: `${property.title} · ${property.location}`, url: shareUrl.href });
      } else {
        await navigator.clipboard.writeText(shareUrl.href);
        setToast("Property link copied.");
      }
    } catch (error) {
      if (error.name !== "AbortError") setToast("Copy this page's link to share the property.");
    }
  }

  const save = event.target.closest("[data-save-property]");
  if (save) {
    const id = save.dataset.saveProperty;
    const nowSaved = !saved.has(id);
    if (nowSaved) saved.add(id); else saved.delete(id);
    persistSaved();
    save.setAttribute("aria-pressed", String(nowSaved));
    save.textContent = nowSaved ? "♥" : "♡";
    setToast(nowSaved ? "Saved. We'll remember it on this device." : "Removed from saved properties.");
    if (savedOnly) renderProperties();
  }

  if (event.target.closest("[data-clear-search]")) clearFilters();
});

$$(".whatsapp-form").forEach((form) => {
  form.addEventListener("submit", (event) => { event.preventDefault(); submitToWhatsApp(form); });
});

$$(".whatsapp-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    openWhatsApp(`Hello ${COMPANY.name}, I'm interested in your real-estate services. I would like to make an inquiry.`);
  });
});

$(".detail-close").addEventListener("click", closeProperty);
dialog.addEventListener("click", (event) => { if (event.target === dialog) closeProperty(); });

dialog.addEventListener("close", () => {
  resetPageMetadata();
  const url = new URL(window.location.href);
  if (url.searchParams.has("property")) {
    url.searchParams.delete("property");
    window.history.replaceState({}, "", url);
  }
});

window.addEventListener("popstate", () => {
  const propertyId = new URL(window.location.href).searchParams.get("property");
  if (propertyId) openProperty(propertyId, false);
  else if (dialog.open) dialog.close();
});

const backTop = $(".back-top");
window.addEventListener("scroll", () => backTop.classList.toggle("visible", window.scrollY > 700), { passive: true });
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const initialProperty = new URL(window.location.href).searchParams.get("property");
if (initialProperty) openProperty(initialProperty, false);
const siteHeader = $(".site-header");
const syncHeader = () => siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();

/* =========================================================
   IMAGE FOLDER MAP (create these next to index.html)

   images/hero.jpg                      wide exterior, ~2000x1333
   images/og.jpg                        1200x630 share image
   images/about.jpg                     ~1100x780
   images/rental.jpg                    ~1200x800
   images/cities/lagos.jpg  abuja.jpg  port-harcourt.jpg  ibadan.jpg  benin-city.jpg
   images/gallery/1.jpg ... 5.jpg       interiors/architecture collage
   images/properties/<id>-1.jpg, -2.jpg, -3.jpg   (ids are in PROPERTIES above,
                                        e.g. ikate-lekki-duplex-1.jpg)

   Any missing image shows a neutral "Photo coming soon" placeholder, so the
   site never looks broken while you collect photos.
   ========================================================= */
