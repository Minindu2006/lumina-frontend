

const sidebar = document.getElementById("filtersSidebar");
const toggleBtn = document.getElementById("filterToggle");
const closeBtn = document.getElementById("closeFilters");
const overlay = document.getElementById("filterOverlay");
const container = document.getElementById("plpContainer");
const prodGrid = document.getElementById("productGrid");

let filteredProd = [...prodcuts]
const isDesktop = () => window.innerWidth > 900;

load_products();

function openFilters() {
  if (isDesktop()) {
    container.classList.remove("sidebar-collapsed");
  } else {
    sidebar.classList.add("is-open");
    overlay.classList.add("is-visible");
    document.body.style.overflow = "hidden";
  }
}

function closeFilters() {
  if (isDesktop()) {
    container.classList.add("sidebar-collapsed");
  } else {
    sidebar.classList.remove("is-open");
    overlay.classList.remove("is-visible");
    document.body.style.overflow = "";
  }
}

let filtersVisible = false;

toggleBtn.addEventListener("click", () => {
  filtersVisible = !filtersVisible;
  filtersVisible ? openFilters() : closeFilters();
});

closeBtn.addEventListener("click", () => {
  filtersVisible = false;
  closeFilters();
});

overlay.addEventListener("click", () => {
  filtersVisible = false;
  closeFilters();
});

window.addEventListener("resize", () => {
  if (isDesktop()) {
    sidebar.classList.remove("is-open");
    overlay.classList.remove("is-visible");
    document.body.style.overflow = "";
  } else {
    container.classList.remove("sidebar-collapsed");
  }
});

document.querySelectorAll(".color-dot").forEach((dot) => {
  dot.addEventListener("click", () => {
    document
      .querySelectorAll(".color-dot")
      .forEach((d) => d.classList.remove("active"));
    dot.classList.add("active");
  });
});

document.querySelectorAll(".size-chip").forEach((chip) => {
  chip.addEventListener("click", () => chip.classList.toggle("active"));
});

const priceSlider = document.getElementById("priceSlider");
const priceMaxLabel = document.getElementById("priceMax");
priceSlider.addEventListener("input", (e) => {
  priceMaxLabel.textContent = `$${e.target.value}`;
});

const sortBtn = document.getElementById("sortBtn");
const sortMenu = document.getElementById("sortMenu");

sortBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  sortMenu.classList.toggle("is-open");
});

document.querySelectorAll(".sort-menu li").forEach((item) => {
  item.addEventListener("click", () => {
    sortBtn.querySelector("strong").textContent = item.textContent;
    sortMenu.classList.remove("is-open");
  });
});

document.addEventListener("click", () => sortMenu.classList.remove("is-open"));

document.querySelectorAll(".view-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".view-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document
      .getElementById("productGrid")
      .classList.toggle("list-view", btn.dataset.view === "list");
  });
});

document.querySelectorAll(".page-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.classList.contains("nav-btn")) return;
    document
      .querySelectorAll(".page-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

function createProductCard(product) {
  const prodCard = document.createElement("article");
  prodCard.classList.add("product-card");
  prodCard.innerHTML = 
   `
      <div class="card-img">
        <img
          src=${product.image}
          alt="testing"
        />
      </div>
      <span class="category">${product.category}</span>
      <h3>${product.name}</h3>
      <p class="price">$${product.price}.00</p>
  `;
  return prodCard;
}
function load_products(products = filteredProd) {
  prodcuts.forEach((product) => {
    prodGrid.appendChild(createProductCard(product));
  });
}
