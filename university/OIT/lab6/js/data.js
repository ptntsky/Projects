const TYPES = { all: "Усі", greens: "Мікрозелень", farm: "Автоферми", smart: "Розумний дім" };

const PRODUCTS = [
  { name: "Мікрозелень гороху, 100 г", type: "greens", price: 90, img: "img/pea.svg", text: "Солодкуваті паростки для салатів." },
  { name: "Мікрозелень редиски, 100 г", type: "greens", price: 110, img: "img/radish.svg", text: "Гостренький смак, свіжий зріз.", sale: 10 },
  { name: "Мікрозелень соняшнику, 100 г", type: "greens", price: 100, img: "img/sunflower.svg", text: "Хрусткі паростки з горіховим смаком." },
  { name: "Автоферма Mini, 4 лотки", type: "farm", price: 6500, img: "img/mini.svg", text: "Автополив і LED-світло на кухню." },
  { name: "Автоферма Pro, 8 лотків", type: "farm", price: 12000, img: "img/pro.svg", text: "Для кафе: датчики вологості та таймер.", sale: 15 },
  { name: "Розумні жалюзі", type: "smart", price: 2800, img: "img/blinds.svg", text: "ESP32, керування з телефону, розклад." },
  { name: "Кастомний контролер", type: "smart", price: 1500, img: "img/controller.svg", text: "Прилад під вашу задачу: реле й датчики." },
  { name: "Датчик клімату", type: "smart", price: 900, img: "img/sensor.svg", text: "Температура та вологість по Wi-Fi." }
];

const CROPS = [
  { name: "Горох", days: 10, grams: 250, seeds: 30 },
  { name: "Редиска", days: 8, grams: 150, seeds: 25 },
  { name: "Соняшник", days: 10, grams: 220, seeds: 28 }
];

const NEWS = [
  { date: "2026-12-05", status: "normal", title: "Нова культура: соняшник", text: "Уже в каталозі." },
  { date: "2026-12-20", status: "urgent", title: "Графік доставки на свята", text: "Замовляйте зелень за два дні." },
  { date: "2026-12-14", status: "important", title: "Передзамовлення на Pro", text: "Відкрили чергу на 8-лоткову ферму." }
];
