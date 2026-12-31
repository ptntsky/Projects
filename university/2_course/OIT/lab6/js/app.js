const $ = s => document.querySelector(s);
const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
const price = p => Math.round(p.price * (100 - (p.sale || 0)) / 100);

let type = "all", limit = 4;
let cart = load("cart", {});

function renderCards() {
  const query = $("#search").value.trim().toLowerCase();
  const min = Number($("#min").value) || 0;
  const max = $("#max").value === "" ? Infinity : Number($("#max").value);
  const list = PRODUCTS.filter(p =>
    (type === "all" || p.type === type) &&
    `${p.name} ${p.text} ${TYPES[p.type]}`.toLowerCase().includes(query) &&
    price(p) >= min && price(p) <= max);
  const sort = $("#sort").value;
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name, "uk"));
  if (sort === "asc") list.sort((a, b) => price(a) - price(b));
  if (sort === "desc") list.sort((a, b) => price(b) - price(a));
  $("#cards").innerHTML = list.slice(0, limit).map(p => `
    <article class="card">
      <div class="pic"><img src="${p.img}" alt="${p.name}">${p.sale ? `<span class="sale">-${p.sale}%</span>` : ""}</div>
      <h3>${p.name}</h3>
      <details><summary>Опис</summary>${p.text}</details>
      <p><b>${price(p)} грн</b></p>
      <button data-add="${PRODUCTS.indexOf(p)}">У кошик</button>
    </article>`).join("") || "<p>Нічого не знайдено.</p>";
  $("#more").hidden = list.length <= limit;
}

function renderCart() {
  const items = Object.entries(cart).filter(([i]) => PRODUCTS[i]);
  const total = items.reduce((sum, [i, q]) => sum + price(PRODUCTS[i]) * q, 0);
  $("#count").textContent = items.reduce((sum, [, q]) => sum + q, 0);
  $("#cartList").innerHTML = items.length
    ? items.map(([i, q]) => `<div class="row"><span>${PRODUCTS[i].name} × ${q}</span><button data-remove="${i}">−</button></div>`).join("") + `<p><b>Разом: ${total} грн</b></p>`
    : "<p>Порожньо.</p>";
  $("#order").hidden = !items.length;
  if (items.length) $("#orderDone").textContent = "";
  save("cart", cart);
}

$("#filters").innerHTML = Object.entries(TYPES).map(([key, label]) => `<button data-type="${key}">${label}</button>`).join("");
function setType(value) {
  type = value;
  limit = 4;
  document.querySelectorAll("[data-type]").forEach(b => b.classList.toggle("active", b.dataset.type === type));
  renderCards();
}

document.addEventListener("click", ({ target }) => {
  const { type: filter, add, remove } = target.dataset;
  if (filter) setType(filter);
  if (add) { cart[add] = (cart[add] || 0) + 1; renderCart(); }
  if (remove) { if (--cart[remove] < 1) delete cart[remove]; renderCart(); }
  if (target.matches(".close")) target.closest("dialog").close();
});
["#min", "#max", "#sort"].forEach(s => $(s).addEventListener("input", renderCards));
$("#search").addEventListener("input", () => { renderCards(); $("#catalog").scrollIntoView(); });
$("#more").addEventListener("click", () => { limit += 4; renderCards(); });

const hot = PRODUCTS.filter(p => p.type !== "smart");
let current = 0;
function showSlide(step) {
  current = (current + step + hot.length) % hot.length;
  const p = hot[current];
  $("#slide").innerHTML = `<img class="big" src="${p.img}" alt="${p.name}"><br><b>Гаряча пропозиція: ${p.name}</b><br>${price(p)} грн`;
}
document.querySelectorAll("[data-step]").forEach(b => b.addEventListener("click", () => showSlide(Number(b.dataset.step))));
setInterval(() => showSlide(1), 5000);

$("#newsList").innerHTML = [...NEWS].sort((a, b) => b.date.localeCompare(a.date)).map(n => `
  <details class="news ${n.status}">
    <summary>${new Date(n.date).toLocaleDateString("uk")} · ${n.title}</summary><p>${n.text}</p>
  </details>`).join("");

$("#farm").elements.crop.innerHTML = CROPS.map((c, i) => `<option value="${i}">${c.name}</option>`).join("");
$("#farm").addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries([...new FormData(event.target)].map(([k, v]) => [k, Number(v)]));
  const crop = CROPS[data.crop];
  if (!Number.isInteger(data.trays)) return $("#result").textContent = "Кількість лотків має бути цілою.";
  const cycles = 30 / crop.days;
  const grams = data.trays * crop.grams * cycles;
  const income = grams / 100 * data.price;
  const power = data.watt * data.hours * 30 / 1000 * data.tariff;
  const seeds = data.trays * crop.seeds * cycles;
  const profit = income - power - seeds;
  $("#result").textContent = `Урожай за місяць: ${(grams / 1000).toFixed(1)} кг
Виторг: ${income.toFixed(0)} грн
Світло: ${power.toFixed(0)} грн, насіння: ${seeds.toFixed(0)} грн
Прибуток: ${profit.toFixed(0)} грн/міс
${profit > 0 ? `Окупність: ${(data.cost / profit).toFixed(1)} міс` : "Ферма не окупиться."}`;
});

setType("all");
renderCart();
showSlide(0);

$("#order").addEventListener("submit", event => {
  event.preventDefault();
  const name = event.target.elements.client.value.trim();
  cart = {};
  event.target.reset();
  renderCart();
  $("#orderDone").textContent = `Дякуємо, ${name}! Замовлення прийнято (демо, нікуди не надсилається).`;
});
