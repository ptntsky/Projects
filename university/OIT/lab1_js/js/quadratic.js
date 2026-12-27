setupTask("quadratic", form => {
  const [a, b, c] = ["a", "b", "c"].map(n => readNumber(form, n));
  if (a === 0) {
    if (b === 0) return c === 0 ? "x — будь-яке число." : "Коренів немає.";
    return `Лінійне рівняння: x = ${fmt(-c / b)}`;
  }
  let d = b * b - 4 * a * c;
  if (Math.abs(d) <= 1e-12 * Math.max(b * b, Math.abs(4 * a * c))) d = 0;
  if (d < 0) return `D = ${fmt(d)} < 0. Дійсних коренів немає.`;
  if (d === 0) return `D = 0\nx = ${fmt(-b / (2 * a))}`;
  const x1 = (-b + Math.sqrt(d)) / (2 * a);
  const x2 = (-b - Math.sqrt(d)) / (2 * a);
  return `D = ${fmt(d)}\nx₁ = ${fmt(x1)}\nx₂ = ${fmt(x2)}`;
});
