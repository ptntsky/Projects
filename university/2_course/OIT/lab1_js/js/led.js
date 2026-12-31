const E24 = [10,11,12,13,15,16,18,20,22,24,27,30,33,36,39,43,47,51,56,62,68,75,82,91];

function nextE24(r) {
  for (let k = -2; ; k++) {
    const found = E24.map(v => v * 10 ** k).find(v => v >= r - 1e-9);
    if (found) return found;
  }
}

setupTask("led", form => {
  const u = readNumber(form, "u", { min: 1, max: 60 });
  const vf = readNumber(form, "vf", { min: 1, max: 5 });
  const i = readNumber(form, "i", { min: 1, max: 1000 }) / 1000;
  const n = readNumber(form, "n", { min: 1, max: 50, integer: true });
  const rest = u - n * vf;
  if (rest <= 1e-9) throw new Error(`Замало напруги: потрібно більше ${fmt(n * vf)} В.`);
  const r = rest / i;
  const std = nextE24(r);
  const power = rest ** 2 / std;
  return `Розрахунковий опір: ${fmt(r)} Ом
Номінал E24: ${fmt(std)} Ом
Реальний струм: ${fmt(rest / std * 1000)} мА
Потужність на резисторі: ${fmt(power)} Вт (брати не менше ${fmt(power * 2)} Вт)`;
});
