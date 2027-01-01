# Lab 08: Error handling

## Goal
Represent bad readings and failed device operations as errors that callers must handle.

## Theory in plain words
- External input and hardware can fail.
- Errors should explain what went wrong.
- Validate data before using it to make control decisions.
- Exceptions can report exceptional failures in C++.

## Practical task
Specify errors for invalid `TemperatureSensor`, `HumiditySensor`, and `LightSensor` readings and for `WaterPump` or `Heater` failures. Decide how `FarmController` responds safely.

## Self-check
1. Which failures should the controller expect?
2. Where should a reading be validated?
3. What information should an error message carry?

## Where this is used in my farm project
Explicit failures prevent missing or invalid sensor data from silently triggering unsafe control.
