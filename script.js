// ── SMOOTH SCROLL ──
function scrollTo(selector) {
  document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
}

// ── PLANS DATA ──
const plans = [
  {
    id: 1,
    name: "Weekly High Protein",
    category: "protein",
    price: "₹120",
    kcal: "2200",
    meals: "3 Meals/Day",
    badge: "BEST SELLER",
    badgeClass: "",
    img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80",
    cals: "1,800 – 2,200",
    prot: "160g+",
    features: [
      "High-quality whey and whole-food proteins",
      "Lean cuts of chicken, fish, and eggs",
      "Complex carbs for sustained energy",
      "Zero artificial additives",
    ],
  },
  {
    id: 2,
    name: "Budget Student Plan",
    category: "budget",
    price: "₹75",
    kcal: "1800",
    meals: "2 Meals/Day",
    badge: "BUDGET FRIENDLY",
    badgeClass: "budget",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
    cals: "1,600 – 1,800",
    prot: "90g+",
    features: [
      "Affordable without compromising nutrition",
      "Seasonal vegetables and legumes",
      "High-fiber options to keep you full",
      "Balanced macros for daily energy",
    ],
  },
  {
    id: 3,
    name: "Keto Pro Plan",
    category: "keto",
    price: "₹180",
    kcal: "1900",
    meals: "3 Meals/Day",
    badge: "POPULAR CHOICE",
    badgeClass: "",
    img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80",
    cals: "1,800 – 2,100",
    prot: "140g+",
    features: [
      "Ultra-low carbohydrate (< 20g net carbs)",
      "Rich in Omega-3 and healthy fats",
      "100% Organic, antibiotic-free meats",
      "No added sugars or artificial sweeteners",
    ],
  },
  {
    id: 4,
    name: "Fat Burn Express",
    category: "weight",
    price: "₹110",
    kcal: "1400",
    meals: "2 Meals/Day",
    badge: "NEW",
    badgeClass: "",
    img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80",
    cals: "1,200 – 1,500",
    prot: "110g+",
    features: [
      "Caloric deficit tailored for fat loss",
      "Thermogenic spice blends included",
      "High fiber to reduce hunger",
      "Portion-controlled containers",
    ],
  },
  {
    id: 5,
    name: "Lean Muscle Plan",
    category: "protein",
    price: "₹150",
    kcal: "2400",
    meals: "4 Meals/Day",
    badge: "TRENDING",
    badgeClass: "",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
    cals: "2,200 – 2,600",
    prot: "180g+",
    features: [
      "Post-workout recovery meals",
      "Slow-digesting proteins for overnight gains",
      "Creatine-rich whole foods",
      "Ideal for gym-goers & athletes",
    ],
  },
  {
    id: 6,
    name: "Balanced Lifestyle",
    category: "weight",
    price: "₹95",
    kcal: "2000",
    meals: "3 Meals/Day",
    badge: "STAFF PICK",
    badgeClass: "",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
    cals: "1,800 – 2,100",
    prot: "100g+",
    features: [
      "Balanced macros across all meals",
      "Rainbow vegetables and whole grains",
      "Mediterranean-inspired recipes",
      "Sustainably sourced ingredients",
    ],
  },
];

let activeFilter = "all";

function renderPlans(filter) {
  const grid = document.getElementById("plans-grid");
  const filtered =
    filter === "all" ? plans : plans.filter((p) => p.category === filter);
  grid.innerHTML = filtered
    .map(
      (p) => `
      <div class="plan-card" data-cat="${p.category}">
        <div class="plan-img">
          <img src="${p.img}" alt="${p.name}">
          <div class="plan-badge ${p.badgeClass}">${p.badge}</div>
        </div>
        <div class="plan-body">
          <div class="plan-top">
            <div class="plan-name">${p.name}</div>
            <div class="plan-price">From ${p.price}</div>
          </div>
          <div class="plan-meta">
            <span><i class="fa-solid fa-fire"></i> ${p.kcal} kcal</span>
            <span>${p.meals}</span>
          </div>
          <button class="plan-cta primary" onclick="openModal(${p.id})">View Plan Details →</button>
        </div>
      </div>
    `,
    )
    .join("");
}

function filterPlans(cat, btn) {
  activeFilter = cat;
  document
    .querySelectorAll(".tab-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderPlans(cat);
}

renderPlans("all");

// ── MODAL ──
let currentPrice = 299;

function openModal(id) {
  const p = plans.find((x) => x.id === id);
  document.getElementById("modal-img").src = p.img;
  document.getElementById("modal-title").textContent = p.name;
  document.getElementById("modal-badge").textContent = p.badge;
  document.getElementById("modal-cals").textContent = p.cals;
  document.getElementById("modal-prot").textContent = p.prot;
  document.getElementById("modal-features").innerHTML = p.features
    .map((f) => `<li>${f}</li>`)
    .join("");
  currentPrice = 299;
  document.getElementById("modal-total-price").textContent = "₹299.00";
  document
    .querySelectorAll(".dur-pill")
    .forEach((d, i) => d.classList.toggle("active", i === 0));
  document.getElementById("modal-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal(e) {
  if (e.target === document.getElementById("modal-overlay")) closeModalDirect();
}

function closeModalDirect() {
  document.getElementById("modal-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

function selectDur(el, price) {
  document
    .querySelectorAll(".dur-pill")
    .forEach((d) => d.classList.remove("active"));
  el.classList.add("active");
  currentPrice = price;
  document.getElementById("modal-total-price").textContent = `₹${price}.00`;
}

function subscribe() {
  closeModalDirect();
  showToast("🎉 Subscribed! Redirecting to checkout…");
  setTimeout(() => scrollTo("#checkout"), 1000);
}

// ── QUIZ ──
let quizSelections = {};

function selectOption(el, group, val) {
  el.closest(".option-list")
    .querySelectorAll(".option-item")
    .forEach((i) => i.classList.remove("selected"));
  el.classList.add("selected");
  quizSelections[group] = val;
}

function selectGender(btn, val) {
  document
    .querySelectorAll(".toggle-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  quizSelections.gender = val;
}

function nextStep(n) {
  document
    .querySelectorAll(".quiz-step")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById(`qs${n}`).classList.add("active");
  for (let i = 1; i <= 3; i++) {
    document.getElementById(`pb${i}`).classList.toggle("active", i <= n);
  }
  document
    .getElementById("goals")
    .scrollIntoView({ behavior: "smooth", block: "start" });
}

function finishQuiz() {
  showToast("✅ Plan matched! Check out our recommendations below.");
  setTimeout(() => scrollTo("#plans"), 800);
}

// ── CHECKOUT ──
function selectSlot(el) {
  document
    .querySelectorAll(".time-slot")
    .forEach((s) => s.classList.remove("active"));
  el.classList.add("active");
}

function selectPay(el) {
  document
    .querySelectorAll(".pay-option")
    .forEach((p) => p.classList.remove("active"));
  el.classList.add("active");
}

function placeOrder() {
  showToast("🔒 Payment processing… Order confirmed!");
  setTimeout(() => scrollTo("#track"), 1200);
}

// ── LOGIN ──
function togglePw() {
  const input = document.getElementById("pw-input");
  input.type = input.type === "password" ? "text" : "password";
}

function login() {
  const email = document.getElementById("email-input").value;
  if (!email) {
    showToast("⚠️ Please enter your email");
    return;
  }
  showToast("👋 Welcome back! Logging you in…");
}

// ── TOAST ──
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 3000);
}

// ── MOBILE MENU ──
function toggleMobileMenu() {
  showToast("Use the links below to navigate ↓");
}

// ── BOTTOM NAV ──
document.querySelectorAll(".bn-item").forEach((item) => {
  item.addEventListener("click", () => {
    document
      .querySelectorAll(".bn-item")
      .forEach((i) => i.classList.remove("active"));
    item.classList.add("active");
  });
});
