# 05_поліморфізм

Теми: Успадкування, virtual, override, абстрактний клас, unique_ptr

## Завдання

- [ ] ScreenRepair, BatteryRepair, WaterDamage по-різному рахують ціну
- [ ] Усі в одному vector<unique_ptr<Repair>>
- [ ] Пояснити, навіщо віртуальний деструктор

## Запуск

```
g++ -std=c++20 -Wall -Wextra -fsanitize=address,undefined *.cpp -o app && ./app
```

Готово: без попереджень і можеш пояснити кожен рядок.
