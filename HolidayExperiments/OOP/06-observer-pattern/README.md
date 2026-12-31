# Lab 06: Observer pattern

## Goal
Decouple the source of a sensor update from the components that react to it. Use an observer-style event flow for changes that matter to farm control.

## Theory in plain words
- A subject publishes that something has changed.
- Observers subscribe to updates they care about.
- The subject need not know each observer's concrete type.
- Subscriptions need clear lifetime and removal rules.
- Events should carry enough information for observers to respond.

## Practical task
Design `TemperatureSensor` and `HumiditySensor` updates as events. Let `FarmController` observe the readings and decide whether `Heater` or `WaterPump` should react; consider whether `LightSensor` needs the same event contract.

## Self-check
1. Who publishes an update and who observes it?
2. How does observation reduce direct dependencies?
3. What should happen when an observer is removed?

## Where this is used in my farm project
Sensor events can notify `FarmController` without embedding actuator decisions in each sensor.
