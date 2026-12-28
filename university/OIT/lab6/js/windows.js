$("#cartBtn").addEventListener("click", () => $("#cart").open ? $("#cart").close() : $("#cart").show());

let register = false;
$("#authBtn").addEventListener("click", () => $("#auth").showModal());
$("#toggle").addEventListener("click", () => {
  register = !register;
  $("#authTitle").textContent = register ? "Реєстрація" : "Вхід";
  $("#toggle").textContent = register ? "Вже маю акаунт" : "Реєстрація";
});
$("#auth form").addEventListener("submit", event => {
  event.preventDefault();
  $("#authBtn").textContent = event.target.elements.email.value.split("@")[0];
  event.target.reset();
  $("#auth").close();
});

window.addEventListener("load", () => {
  if (!load("subscribed", false)) setTimeout(() => $("#subscribe").hidden = false, 4000);
});
$("#no").addEventListener("click", () => $("#subscribe").hidden = true);
$("#yes").addEventListener("click", () => {
  save("subscribed", true);
  $("#subscribe").textContent = "Дякуємо за підписку!";
  setTimeout(() => $("#subscribe").hidden = true, 2000);
});

function showAd() {
  if ($("#auth").open) return setTimeout(showAd, 5000);
  const button = $("#ad .close");
  let left = 5;
  button.disabled = true;
  button.textContent = `Закрити через ${left}`;
  $("#ad").showModal();
  const timer = setInterval(() => {
    button.textContent = `Закрити через ${--left}`;
    if (left === 0) {
      clearInterval(timer);
      button.disabled = false;
      button.textContent = "Закрити";
    }
  }, 1000);
}
setTimeout(showAd, 20000);
$("#ad").addEventListener("keydown", e => { if (e.key === "Escape" && $("#ad .close").disabled) e.preventDefault(); });
$("#ad").addEventListener("cancel", e => { if ($("#ad .close").disabled) e.preventDefault(); });

window.addEventListener("scroll", () => $("#up").hidden = scrollY < innerHeight * 2 / 3);
$("#up").addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

window.addEventListener("scroll", () => {
  if (!$("#promo")) return;
  const start = $("#catalog").offsetTop;
  $("#promo").classList.toggle("shown", scrollY > start);
  $("#promo").classList.toggle("docked", scrollY > start + 300);
});
$("#promo button").addEventListener("click", () => $("#promo").remove());
