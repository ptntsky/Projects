# Lab 08: Error handling

## Goal
Represent bad readings and failed device operations as errors that callers must handle. Compare C++ error choices with Rust's explicit `Result` type.

## Theory in plain words
- External input and hardware can fail.
- Errors should explain what went wrong.
- Validate data before using it to make control decisions.
- Exceptions can report exceptional failures in C++.
- Rust `Result` makes success and failure explicit in the return type.

## Practical task
Specify errors for invalid `TemperatureSensor`, `HumiditySensor`, and `LightSensor` readings and for `WaterPump` or `Heater` failures. Decide how `FarmController` responds safely, then sketch the same operation with Rust `Result`.

## Self-check
1. Which failures should the controller expect?
2. Where should a reading be validated?
3. What information does `Result` make explicit?

## Where this is used in my farm project
Explicit failures prevent missing or invalid sensor data from silently triggering unsafe control.
