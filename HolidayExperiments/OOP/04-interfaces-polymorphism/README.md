# Lab 04: Interfaces and polymorphism

## Goal

## Theory in plain words
- An interface describes what an object can do, not how it does it.
- Polymorphism lets different types be used through a common contract.
- A virtual function enables runtime dispatch in C++.
- Interfaces reduce dependencies between components.

## Practical task
Define a common reading interface for `TemperatureSensor`, `HumiditySensor`, and `LightSensor`. Have `FarmController` consume readings through that interface while `WaterPump` and `Heater` remain separate actuators.

## Self-check
1. What does the sensor interface promise?
2. How can the controller use different sensor types?
3. When might runtime polymorphism be useful?

## Where this is used in my farm project
Interfaces allow `FarmController` to accept real, simulated, or replacement sensors.
