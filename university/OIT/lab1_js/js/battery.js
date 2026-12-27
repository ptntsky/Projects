function hoursToText(hours) {
  const total = Math.round(hours * 60);
  return `${Math.floor(total / 60)} год ${total % 60} хв`;
}

setupTask("battery", form => {
  const cap = readNumber(form, "cap", { min: 50, max: 100000 });
  const health = readNumber(form, "health", { min: 1, max: 100 });
  const load = readNumber(form, "load", { min: 1, max: 20000 });
  const charge = readNumber(form, "charge", { min: 10, max: 20000 });
  const real = cap * health / 100;
  const warning = charge > real ? "\nУвага: струм заряджання вищий за 1C, перевірте datasheet." : "";
  return `Реальна ємність: ${fmt(real)} мА·год
Час роботи: ${hoursToText(real * 0.85 / load)}
Час заряджання: ${hoursToText(real * 1.2 / charge)}${warning}`;
});
