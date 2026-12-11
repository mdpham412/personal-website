---
title: "FTC OOP and Command-Based Programming with Ivy"
date: 2026-11-15
summary: Core Java OOP concepts and how to structure robot actions with Ivy commands.
---
## Java OOP crash course

A quick glossary of several terms that will show up:

- **Class**: a blueprint/data type describing properties and behavior.
- **Object**: a concrete instance of a class.
- **Method**: a function defined inside a class.
- **Member variable (field)**: a variable belonging to a class rather than a single method.
- **Constructor**: the special method that runs when you create a new object with `new`.

### Inheritance (`extends`)

A class can inherit fields and methods from another class using `extends`. The original class is the **superclass** (parent) and the new one is the **subclass** (child). For example, every FTC OpMode extends `OpMode` or `LinearOpMode`, inheriting `init()`, `loop()`, etc.

- Use `@Override` when replacing an inherited method.
- You only *have* to override inherited methods if they're marked `abstract`.

### Interfaces (`implements`)

An interface defines a contract of methods without storing state. When a class `implements` an interface, it has to implement every method in it unless that method is marked `default`.

### Access modifiers & `static`

By default, fields and methods are only visible inside the same package. You can narrow or widen that with:

- `public`: visible everywhere.
- `protected`: visible to the class itself and its subclasses.
- `private`: visible only inside the class itself.

Keep fields and methods as restricted as you can (usually `private` unless something outside genuinely needs them).

Marking a field or method `static` means it belongs to the class itself rather than individual objects, so you call it directly on the class name without calling `new`.

## Command-based programming with Ivy

Command-based programming breaks robot behavior into small, reusable actions called commands. Each Ivy command has four lifecycle hooks:

- `start()`: runs once when the command is scheduled.
- `execute()`: runs every loop tick while the command is active.
- `done()`: returns `true` when the command should stop.
- `end(endCondition)`: runs once when the command finishes, gets interrupted, or is suspended.

### Option 1: Command Builder (preferred)

For most actions, `Command.build()` with lambda expressions (inline anonymous functions) is the cleanest way to write a command. Every builder method is optional, so leave out anything you don't need:

```java
Command myFirstCommand = Command.build()
    .setStart(() -> {
        // runs once on start
    })
    .setExecute(() -> {
        // runs every loop
    })
    .setDone(() -> {
        // return true to finish
    })
    .setEnd(endCondition -> {
        // cleanup on finish or interrupt
    })
    .requiring(/* subsystem requirements */)
    .setInterruptedBehavior(/* behavior */)
    .setBlockedBehavior(/* behavior */)
    .setConflictBehavior(/* behavior */)
    .setPriority(/* priority */);
```

### Option 2: Implementing the `Command` interface

If a command needs its own internal state (timers, counters, cached targets), write a class that implements `Command` and instantiate it with `new ExampleCommand()`. Unlike the builder, you have to implement all interface methods:

```java
import com.pedropathing.ivy.Command;
import com.pedropathing.ivy.behaviors.*;
import java.util.Set;

public class ExampleCommand implements Command {
    public ExampleCommand() {}

    @Override public void start() {}
    @Override public void execute() {}
    @Override public boolean done() { return false; }
    @Override public void end(EndCondition endCondition) {}
    @Override public Set<Object> requirements() { return Set.of(); }
    @Override public int priority() { return 0; }
    @Override public InterruptedBehavior interruptedBehavior() { return null; }
    @Override public BlockedBehavior blockedBehavior() { return null; }
    @Override public ConflictBehavior conflictBehavior() { return null; }
}
```

## Utility commands & decorators

Ivy includes shorthand helpers for common patterns:

```java
// run once and finish immediately
Command activateShooter = instant(() -> shooter.activate());

// run forever until cancelled or interrupted
Command readColor = infinite(() -> currentColor = sensor.readColor());

// wait N milliseconds
Command pause = waitMs(500);

// wait until a condition becomes true
Command waitForArm = waitUntil(() -> armMotor.getCurrentPosition() > 100);

// run cleanup logic when a group gets cancelled
Command cleanup = onInterrupt(() -> armMotor.setPower(0));
```

Decorators wrap an existing command and return a new one without mutating the original:

```java
// run until a condition is met (internally a race with waitUntil)
Command runIntake = infinite(() -> intake.setPower(1.0)).until(intake::isFull);

// skip the command if a condition is already true at start time
Command raiseArm = raiseArmCommand.unless(() -> armIsAlreadyRaised);
```

## Combining commands

- **Sequential** (one after another):

  ```java
  Command seq = sequential(command1, command2, command3);
  // or chained:
  Command seq2 = command1.then(command2, command3);
  ```

- **Parallel** (all at once, finishes when all finish):

  ```java
  Command par = parallel(command1, command2, command3);
  // or:
  Command par2 = command1.with(command2, command3);
  ```

- **Race** (all at once, stops and cancels the rest when the first finishes):

  ```java
  Command r = race(command1, command2, command3);
  // or:
  Command r2 = command1.raceWith(command2, command3);
  ```

- **Deadline** (like race, but ends specifically when the deadline command finishes):

  ```java
  Command d = deadline(deadlineCommand, command1, command2, command3);
  ```

- **Repeat & Loop**:

  ```java
  Command threeTimes = repeat(command, 3);
  Command forever = loop(command); // pair with race() if you want a stop condition
  ```

## Running commands with the Scheduler

`Scheduler` is a static class, so you don't instantiate it. Schedule commands directly, and make sure `Scheduler.execute()` runs every tick inside your OpMode's `loop()`:

```java
import com.pedropathing.ivy.Scheduler;

Scheduler.schedule(exampleCommand);
// inside loop():
Scheduler.execute();
```

By default, scheduled commands run concurrently; wrap them in `sequential(...)` when order matters. Other handy methods on `Scheduler`:

- `isRunning(command)`: currently executing.
- `isScheduled(command)`: running, queued, or suspended.
- `cancel(command)`: stops a scheduled command.
- `reset()`: clears everything (good practice to call in `init()`).
