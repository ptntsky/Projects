# Lab 02: Encapsulation

## Goal
Keep a component's state valid by controlling how it can be changed. Protect sensor readings and actuator state behind a clear public interface.

## Theory in plain words
- Encapsulation keeps related state and operations together.
- Private state cannot be changed directly by outside code.
- Public methods define the allowed ways to use an object.
- Validation belongs at the boundary where data enters.
- A small interface makes invalid states harder to create.

## Practical task
Give `TemperatureSensor` a private reading and a validated update operation. Apply the same idea to `HumiditySensor`, `LightSensor`, `WaterPump`, and `Heater`; let `FarmController` use only their public interfaces.

## Self-check
1. Why should a reading not be freely writable?
2. Where should an out-of-range value be rejected?
3. How does a public method protect an object's invariant?

## Where this is used in my farm project
Encapsulation keeps readings and actuator states consistent even when `FarmController` changes.
