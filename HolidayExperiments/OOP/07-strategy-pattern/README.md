# Lab 07: Strategy pattern

## Goal
Make a control policy replaceable without changing the `FarmController` that uses it. Separate the decision about what to do from the sensor and actuator details.

## Theory in plain words
- A strategy is one interchangeable way to perform a task.
- The caller depends on a shared contract rather than a specific policy.
- Different policies can use different thresholds or schedules.
- Strategies are useful when alternatives should be selected or tested independently.

## Practical task
Design a control strategy that uses `TemperatureSensor`, `HumiditySensor`, and `LightSensor` readings to recommend actions. Have `FarmController` apply those recommendations using `WaterPump` and `Heater`; outline a second strategy for a different growing schedule.

## Self-check
1. What behavior varies between strategies?
2. What stays unchanged in `FarmController`?
3. How could a strategy be tested without physical actuators?

## Where this is used in my farm project
Strategies make growing policies replaceable while keeping component coordination stable.
