# Lab 10: Farm simulator

## Goal
Bring the earlier OOP ideas together in a small, simulated vertical farm. Keep each component focused while `FarmController` coordinates readings, decisions, failures, and actions.

## Theory in plain words
- Model components as objects with clear responsibilities.
- Encapsulate state and validate data at boundaries.
- Compose a controller from replaceable parts.
- Use interfaces for sensor and policy variation.
- Publish updates without tightly coupling observers.
- Select control behavior through strategies.
- Handle missing data and device failures explicitly.
- Use STL containers and algorithms for sample histories.

## Practical task
Plan a simulator containing `TemperatureSensor`, `HumiditySensor`, `LightSensor`, `WaterPump`, `Heater`, and `FarmController`. Feed sequences of simulated readings, notify observers, select a control strategy, handle invalid data and actuator failures, and summarize results with STL algorithms. Keep the implementation stub-only until you are ready to code.

## Self-check
1. Which objects own state and which coordinate behavior?
2. How can a new sensor implementation be substituted?
3. How does the controller behave after invalid data or device failure?
4. Which earlier lab concepts appear in the simulation?

## Where this is used in my farm project
This lab is the design blueprint for combining the farm's sensors, actuators, and controller into a testable model.
