const STORE_CONFIG = {
  name: "KING TOP",
  whatsapp: "84995359108",
};

const CATALOG = [
  {
    categoryTitle: "الأقسام الفرعية",
    items: [
      {
        id: "ff",
        name: "فري فاير",
        image: "https://play-lh.googleusercontent.com/6llpraZnMn27535y8r33p9-pM2e2T5_gQ16d8R1L98q3y7M25w=s180",
        inputPlaceholder: "أدخل ID حساب فري فاير",
        packages: [
          { title: "100 جوهرة", price: "1.2$" },
          { title: "310 جوهرة", price: "3.5$" },
          { title: "520 جوهرة", price: "5.5$" },
          { title: "1060 جوهرة", price: "10.5$" },
        ],
      },
      {
        id: "pubg",
        name: "بوبجي عالمي",
        image: "https://play-lh.googleusercontent.com/JRd05pyBH41qjgsJuWduRJpDeZG0Hnb0yjf2nWqO7VaGKL10-G5UIygxED-WNOc3pg=s180",
        inputPlaceholder: "أدخل ID حساب بوبجي",
        packages: [
          { title: "60 UC", price: "1$" },
          { title: "325 UC", price: "5$" },
          { title: "660 UC", price: "10$" },
          { title: "1800 UC", price: "25$" },
        ],
      },
      {
        id: "pubg-lite",
        name: "بوبجي لايت",
        image: "https://play-lh.googleusercontent.com/4_X9kS4X-4M3l3c7hF5v9fR-tF5W0V5aV6qQ0_p5B7p9bW3V8g=s180",
        inputPlaceholder: "أدخل ID بوبجي لايت",
        packages: [
          { title: "100 BC", price: "1.5$" },
          { title: "300 BC", price: "4$" },
        ],
      },
      {
        id: "pubg-tr",
        name: "بوبجي تركي 🇹🇷",
        image: "https://play-lh.googleusercontent.com/JRd05pyBH41qjgsJuWduRJpDeZG0Hnb0yjf2nWqO7VaGKL10-G5UIygxED-WNOc3pg=s180",
        inputPlaceholder: "أدخل ID حساب بوبجي",
        packages: [
          { title: "60 UC تركي", price: "1$" },
          { title: "325 UC تركي", price: "4.8$" },
        ],
      },
      {
        id: "coc",
        name: "كلاش أوف كلانس",
        image: "https://play-lh.googleusercontent.com/LByrur1mTmPeNr0ljI-uAUcct1rzmTve5Esau1SwoAzjBXQUby6uHIfHbF9TAT51mgHm=s180",
        inputPlaceholder: "أدخل Tag القرية (#)",
        packages: [
          { title: "تذكرة ذهبية", price: "7$" },
          { title: "80 جوهرة", price: "1.2$" },
        ],
      },
      {
        id: "cr",
        name: "كلاش رويال",
        image: "https://play-lh.googleusercontent.com/rIvZQ_H3hfmexC8vdy5t058325f8_1d0qL2g9f2=s180",
        inputPlaceholder: "أدخل Tag الحساب (#)",
        packages: [
          { title: "باس رويال", price: "7$" },
          { title: "باس الماسي", price: "12$" },
        ],
      },
      {
        id: "hayday",
        name: "Hay Day",
        image: "https://play-lh.googleusercontent.com/6a063h9b2V5v8gQ4p1_5-1W9v0Q2_3p9g=s180",
        inputPlaceholder: "أدخل Tag المزرعة (#)",
        packages: [
          { title: "فارم باس", price: "5.5$" },
          { title: "130 ماسة", price: "5$" },
        ],
      },
      {
        id: "jawaker",
        name: "جواكر 🃏",
        image: "https://play-lh.googleusercontent.com/7904h_9Z6q_rQ5k2s5Y8_0w6W9u0H4P_8m6l1T2N=s180",
        inputPlaceholder: "أدخل رقم اللاعب في جواكر",
        packages: [
          { title: "10,000 توكنز", price: "1.5$" },
          { title: "50,000 توكنز", price: "7$" },
        ],
      },
      {
        id: "cod",
        name: "CALL OF DUTY",
        image: "https://play-lh.googleusercontent.com/u6093h_2Z7w_rQ4k1s5Y8_0w6W9u0H4P_8m6l1T2N=s180",
        inputPlaceholder: "أدخل UID الخاص بك",
        packages: [
          { title: "80 CP", price: "1.2$" },
          { title: "420 CP", price: "5.5$" },
        ],
      },
      {
        id: "mlbb",
        name: "Mobile Legends",
        image: "https://play-lh.googleusercontent.com/e5490h_3Z8x_rQ6k2s5Y8_0w6W9u0H4P_8m6l1T2N=s180",
        inputPlaceholder: "أدخل User ID و (Zone ID)",
        packages: [
          { title: "86 ماسة", price: "1.8$" },
          { title: "257 ماسة", price: "5$" },
        ],
      },
      {
        id: "farlight",
        name: "FARLIGHT 84",
        image: "https://play-lh.googleusercontent.com/f1234h_4Z9y_rQ7k3s5Y8_0w6W9u0H4P_8m6l1T2N=s180",
        inputPlaceholder: "أدخل ID اللاعب",
        packages: [
          { title: "100 ماسة", price: "1.5$" },
          { title: "500 ماسة", price: "6.5$" },
        ],
      },
      {
        id: "genshin",
        name: "GENSHIN IMPACT",
        image: "https://play-lh.googleusercontent.com/g5678h_5Z0z_rQ8k4s5Y8_0w6W9u0H4P_8m6l1T2N=s180",
        inputPlaceholder: "أدخل UID والسيرفر",
        packages: [
          { title: "باركة القمر", price: "5.5$" },
          { title: "300 كريستال", price: "5.5$" },
        ],
      },
      {
        id: "bloodstrike",
        name: "BLOOD STRIKE",
        image: "https://play-lh.googleusercontent.com/b9012h_6Z1a_rQ9k5s5Y8_0w6W9u0H4P_8m6l1T2N=s180",
        inputPlaceholder: "أدخل ID اللاعب",
        packages: [
          { title: "100 ذهب", price: "1.2$" },
          { title: "520 ذهب", price: "5.5$" },
        ],
      },
      {
        id: "hok",
        name: "HONOR OF KINGS",
        image: "https://play-lh.googleusercontent.com/h3456h_7Z2b_rQ0k6s5Y8_0w6W9u0H4P_8m6l1T2N=s180",
        inputPlaceholder: "أدخل UID اللاعب",
        packages: [
          { title: "80 توكن", price: "1.2$" },
          { title: "400 توكن", price: "5.5$" },
        ],
      },
      {
        id: "arena",
        name: "ARENA BREAKOUT",
        image: "https://play-lh.googleusercontent.com/a7890h_8Z3c_rQ1k7s5Y8_0w6W9u0H4P_8m6l1T2N=s180",
        inputPlaceholder: "أدخل Player ID",
        packages: [
          { title: "60 Bonds", price: "1.2$" },
          { title: "310 Bonds", price: "5.5$" },
        ],
      },
      {
        id: "sos",
        name: "STATE OF SURVIVAL",
        image: "https://play-lh.googleusercontent.com/s1122h_9Z4d_rQ2k8s5Y8_0w6W9u0H4P_8m6l1T2N=s180",
        inputPlaceholder: "أدخل Chief ID",
        packages: [{ title: "500 Biocaps", price: "5$" }],
      },
      {
        id: "lifeafter",
        name: "LIFEAFTER",
        image: "https://play-lh.googleusercontent.com/l3344h_0Z5e_rQ3k9s5Y8_0w6W9u0H4P_8m6l1T2N=s180",
        inputPlaceholder: "أدخل Account ID والسيرفر",
        packages: [{ title: "330 Credits", price: "5.5$" }],
      },
      {
        id: "8ball",
        name: "Ball pool 8",
        image: "https://play-lh.googleusercontent.com/8b556h_1Z6f_rQ4k0s5Y8_0w6W9u0H4P_8m6l1T2N=s180",
        inputPlaceholder: "أدخل Unique ID",
        packages: [
          { title: "50 Cash", price: "2$" },
          { title: "200 Cash", price: "6.5$" },
        ],
      },
    ],
  },
  {
    categoryTitle: "الرصيد والاتصالات",
    items: [
      {
        id: "mtn",
        name: "رصيد MTN",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/New-mtn-logo.jpg/240px-New-mtn-logo.jpg",
        inputPlaceholder: "أدخل رقم MTN (09xxxxxxxx)",
        packages: [
          { title: "رصيد 5000", price: "5$" },
          { title: "باقة 5GB", price: "8$" },
        ],
      },
      {
        id: "syriatel",
        name: "رصيد Syriatel",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Syriatel_logo.png/240px-Syriatel_logo.png",
        inputPlaceholder: "أدخل رقم سيرياتيل (09xxxxxxxx)",
        packages: [
          { title: "رصيد 10000", price: "10$" },
          { title: "باقة إنترنت", price: "8$" },
        ],
      },
      {
        id: "zain",
        name: "رصيد زين العراق",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Zain_logo.svg/240px-Zain_logo.svg.png",
        inputPlaceholder: "أدخل رقم زين أو اكتب (كارت)",
        packages: [{ title: "كارت زين 5000", price: "5$" }],
      },
      {
        id: "tt",
        name: "ترك تيليكوم",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/T%C3%BCrk_Telekom_logo.svg/240px-T%C3%BCrk_Telekom_logo.svg.png",
        inputPlaceholder: "أدخل الرقم التركي (05xxxxxxxxx)",
        packages: [{ title: "رصيد / باقة", price: "5$" }],
      },
      {
        id: "turkcell",
        name: "تروكسيل",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Turkcell_logo.svg/240px-Turkcell_logo.svg.png",
        inputPlaceholder: "أدخل الرقم التركي (05xxxxxxxxx)",
        packages: [{ title: "رصيد / باقة", price: "5$" }],
      },
      {
        id: "asiacell",
        name: "آسيا سيل",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Asiacell_Logo.svg/240px-Asiacell_Logo.svg.png",
        inputPlaceholder: "أدخل رقم آسيا سيل",
        packages: [{ title: "كارت آسيا 5000", price: "5$" }],
      },
    ],
  },
];

// عناصر DOM
const appContainer = document.getElementById("app");
const searchInput = document.getElementById("searchInput");
const homeLogo = document.getElementById("homeLogo");
const themeToggle = document.getElementById("themeToggle");

// عناصر نافذة الطلب
const orderModal = document.getElementById("orderModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const playerInput = document.getElementById("playerInput");
const confirmOrderBtn = document.getElementById("confirmOrderBtn");
const cancelOrderBtn = document.getElementById("cancelOrderBtn");

// عناصر نافذة الحساب
const authModal = document.getElementById("authModal");
const authTitle = document.getElementById("authTitle");
const openLoginBtn = document.getElementById("openLoginBtn");
const openRegisterBtn = document.getElementById("openRegisterBtn");
const closeAuthBtn = document.getElementById("closeAuthBtn");
const submitAuthBtn = document.getElementById("submitAuthBtn");

let selectedItem = null;
let currentOrder = null;

// عرض الصفحة الرئيسية (الأقسام)
export function renderCategories(filterText = "") {
  selectedItem = null;
  appContainer.innerHTML = "";
  const query = filterText.trim().toLowerCase();

  CATALOG.forEach((section) => {
    const filteredItems = section.items.filter((item) =>
      item.name.toLowerCase().includes(query)
    );
    if (filteredItems.length === 0) return;

    const header = document.createElement("div");
    header.className = "section-header";
    header.innerHTML = `<div class="section-title">${section.categoryTitle}</div>`;
    appContainer.appendChild(header);

    const grid = document.createElement("div");
    grid.className = "grid";

    filteredItems.forEach((item) => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <div class="card-visual">
          <div class="card-brand">👑 ${STORE_CONFIG.name}</div>
          <div class="icon-stage">
            <div class="icon-box">
              <img src="${item.image}" alt="${item.name}">
            </div>
          </div>
          <div class="pedestal"></div>
        </div>
        <div class="card-title">${item.name}</div>
      `;
      card.addEventListener("click", () => renderPackagesPage(item));
      grid.appendChild(card);
    });

    appContainer.appendChild(grid);
  });
}

// عرض صفحة الباقات للعبة المختارة
function renderPackagesPage(item) {
  selectedItem = item;
  searchInput.value = "";
  window.scrollTo({ top: 0, behavior: "smooth" });

  appContainer.innerHTML = `
    <div class="section-header">
      <div class="section-title" style="display:flex; align-items:center; gap:8px;">
        <img src="${item.image}" alt="${item.name}" style="width:28px; height:28px; border-radius:8px; object-fit:cover;">
        <span>${item.name}</span>
      </div>
      <button class="back-btn" id="backToCategories">الأقسام ➔</button>
    </div>
    <div class="packages-grid" id="pkgGrid"></div>
  `;

  document.getElementById("backToCategories").addEventListener("click", () => {
    renderCategories();
  });

  const pkgGrid = document.getElementById("pkgGrid");
  item.packages.forEach((pkg) => {
    const pkgCard = document.createElement("div");
    pkgCard.className = "pkg-card";
    pkgCard.innerHTML = `
      <div>
        <b>${pkg.title}</b>
        <div class="pkg-price">${pkg.price}</div>
      </div>
    `;
    const btn = document.createElement("button");
    btn.className = "pkg-btn";
    btn.textContent = "شراء الآن";
    btn.addEventListener("click", () => openOrderModal(item, pkg));
    pkgCard.appendChild(btn);
    pkgGrid.appendChild(pkgCard);
  });
}

// تحديث رابط واتساب مباشرة
function updateWhatsappLink() {
  if (!currentOrder) return;
  const userAccount = playerInput.value.trim() || "غير محدد";
  const message = `مرحباً ${STORE_CONFIG.name} 👑
أريد طلب الباقة التالية:
• القسم: ${currentOrder.item
