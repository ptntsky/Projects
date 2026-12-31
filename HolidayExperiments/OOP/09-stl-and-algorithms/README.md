# Lab 09: STL and algorithms

## Goal
Use standard containers and algorithms to organize and summarize farm readings. Keep data processing separate from the devices that produce or consume the data.

## Theory in plain words
- Containers store groups of values with useful access patterns.
- `std::vector` is a common choice for a sequence of readings.
- Iterators connect containers to standard algorithms.
- Algorithms express work such as searching, counting, and sorting.
- Prefer standard tools over handwritten loops when they clarify intent.

## Practical task
Collect sequences of `TemperatureSensor`, `HumiditySensor`, and `LightSensor` readings. Use STL containers and algorithms to find out-of-range values and summarize them; have `FarmController` use the results to decide whether `WaterPump` or `Heater` needs attention.

## Self-check
1. Why might `std::vector` fit a sequence of readings?
2. What do iterators let an algorithm do?
3. Which algorithm can find readings outside a target range?

## Where this is used in my farm project
STL containers and algorithms support logs, summaries, and checks across sensor samples.
