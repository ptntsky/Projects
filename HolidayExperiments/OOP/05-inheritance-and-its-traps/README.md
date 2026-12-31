# Lab 05: Inheritance and its traps

## Goal
Recognize when inheritance models a genuine substitutable relationship and when it creates unwanted coupling. Prefer composition for the farm's parts.

## Theory in plain words
- Inheritance reuses or specializes a base class.
- A derived type should be usable anywhere its base is expected.
- A deep hierarchy spreads assumptions across many classes.
- Composition reuses behavior by connecting objects instead.
- Use inheritance only when the relationship and contract are clear.

## Practical task
Draw one tempting but awkward hierarchy involving `FarmController`, sensors, `WaterPump`, and `Heater`. Redesign it with composition and interfaces so the controller coordinates parts without pretending they are one another.

## Self-check
1. What does substitutability require?
2. Why is a sensor not naturally a type of `FarmController`?
3. How can composition avoid a fragile base class?

## Where this is used in my farm project
The farm model favors replaceable components over a hierarchy that couples unrelated devices.
