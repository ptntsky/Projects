# Lab 04: Interfaces and polymorphism

## Goal
Let `FarmController` work with different sensors through one stable contract. Compare a C++ interface with a Rust trait without tying control code to a concrete sensor.

## Theory in plain words
- An interface describes what an object can do, not how it does it.
- Polymorphism lets different types be used through a common contract.
- A virtual function enables runtime dispatch in C++.
- A Rust trait names shared behavior and can be used as a generic bound or trait object.
- Interfaces reduce dependencies between components.

## Practical task
Define a common reading interface for `TemperatureSensor`, `HumiditySensor`, and `LightSensor`. Have `FarmController` consume readings through that interface while `WaterPump` and `Heater` remain separate actuators. Compare the design with a Rust trait.

## Self-check
1. What does the sensor interface promise?
2. How can the controller use different sensor types?
3. When might runtime polymorphism be useful?

## Where this is used in my farm project
Interfaces allow `FarmController` to accept real, simulated, or replacement sensors.
