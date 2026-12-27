const sections = document.querySelectorAll("section");
const links = document.querySelectorAll("nav a");

function showTask() {
  const id = [...sections].some(s => `#${s.id}` === location.hash) ? location.hash : "#quadratic";
  sections.forEach(s => s.classList.toggle("active", `#${s.id}` === id));
  links.forEach(a => a.classList.toggle("active", a.hash === id));
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", showTask);
showTask();

function readNumber(form, name, { min = -1e9, max = 1e9, integer = false } = {}) {
  const input = form.elements[name];
  const label = input.parentElement.textContent.trim();
  const text = input.value.trim().replace(",", ".");
  const value = Number(text);
  const ok = /^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(text) &&
    value >= min && value <= max && (!integer || Number.isInteger(value));
  input.setAttribute("aria-invalid", !ok);
  if (!ok) {
    input.focus();
    throw new Error(`Поле «${label}»: введіть ${integer ? "ціле " : ""}число від ${min} до ${max}.`);
  }
  return value;
}

const fmt = x => String(Number(x.toPrecision(6)));

function setupTask(id, solve) {
  const form = document.querySelector(`#${id} form`);
  const out = document.querySelector(`#${id} output`);
  form.addEventListener("submit", event => {
    event.preventDefault();
    form.querySelectorAll("input").forEach(i => i.removeAttribute("aria-invalid"));
    try {
      out.textContent = solve(form);
      out.className = "";
    } catch (error) {
      out.textContent = error.message;
      out.className = "error";
    }
  });
  form.addEventListener("input", () => { out.textContent = ""; });
}
