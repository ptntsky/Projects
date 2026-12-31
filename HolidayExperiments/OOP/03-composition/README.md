# Lab 03: Composition

## Goal
Build a larger system by giving one object smaller objects to work with. Model `FarmController` as a team of farm components rather than a deep family tree.

## Theory in plain words
- Composition means an object owns or uses other objects.
- Each component can have one focused responsibility.
- The containing object coordinates its parts.
- Replacing a part should not require rewriting unrelated parts.

## Practical task
Design `FarmController` to contain `TemperatureSensor`, `HumiditySensor`, and `LightSensor` readings plus `WaterPump` and `Heater` controls. Describe which component is responsible for each operation.

## Self-check
1. What does `FarmController` contain?
2. Why is a sensor not a kind of controller?
3. What becomes easier when parts have focused jobs?

## Where this is used in my farm project
The real controller can coordinate separately testable sensors and actuators through composition.
