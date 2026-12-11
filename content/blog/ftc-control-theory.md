---
title: "FTC Basics of Control Theory"
date: 2026-11-16
summary: Open-loop and closed-loop controllers, gain scheduling, and trapezoidal motion profiles.
---

## Open-loop vs. closed-loop

- **Open-loop**: drives a mechanism without looking at sensor feedback (like running a motor for 500ms and hoping it reached the right angle).
- **Closed-loop**: reads a sensor (encoder, IMU, etc.) every loop and adjusts the output based on how far off you are from the target.

## Open-loop controllers (feedforward)

### Static friction feedforward (`kS`)

Real mechanisms have friction that keeps them from moving at very low motor powers. Adding a small constant term in the direction of desired motion gets past that deadband:

```java
double error = desiredPosition - currentPosition;
double sign = Math.signum(error); // -1, 0, or 1
double output = sign * staticFriction + pid(error);
```

### kV-kA feedforward

![kV-kA feedforward formula: f(t) = Kv * Velocity + Ka * Acceleration](/images/ftc/kv-ka-feedforward.png)
*Source: [CTRL ALT FTC](https://www.ctrlaltftc.com/)*

This model predicts how much power a mechanism needs based on two terms:

- `kV`: voltage/power needed to hold a given velocity.
- `kA`: extra power needed to accelerate.

You can estimate both gains experimentally by feeding known inputs and matching the output to the motion you want.

## Closed-loop controllers

### Bang-bang

A bang-bang controller just slams the output to one extreme or the other depending on which side of the target you're on:

```java
if (error > 0) {
    armMotor.setPower(-1);
} else {
    armMotor.setPower(1);
}
```

It works in a few specific cases (like a flywheel), but for position control it overshoots and oscillates constantly.

### PID (Proportional-Integral-Derivative)

![PID controller equation combining proportional, integral, and derivative terms](/images/ftc/pid-formula.png)
*Source: [CTRL ALT FTC](https://www.ctrlaltftc.com/)*

PID calculates motor output from three terms based on the current error:

- **Proportional (`kP`)**: pushes harder the farther you are from the target. Does most of the heavy lifting.
- **Integral (`kI`)**: sums error over time to eliminate steady-state error (small leftover offset that `kP` alone can't overcome).
- **Derivative (`kD`)**: reacts to how fast the error is changing, dampening the motion to prevent overshoot.

## Gain scheduling

A single set of PID gains tuned for one angle or load often behaves poorly in another operating region (for instance, a heavy arm near horizontal vs. near vertical). Gain scheduling swaps gains depending on where the mechanism is:

```java
PIDCoefficients above45Degrees = new PIDCoefficients();
PIDCoefficients below45Degrees = new PIDCoefficients();
PIDController controller = new PID(above45Degrees);

while (loopIsRunning) {
    double armAngle = getArmAngle();
    double targetAngle = getReference();

    if (armAngle < 45) {
        controller.setCoefficients(below45Degrees);
    } else {
        controller.setCoefficients(above45Degrees);
    }

    double output = controller.calculate(targetAngle, armAngle);
    arm.setPower(output);
}
```

Instead of hard cutoffs like `if (armAngle < 45)`, real robots usually use an `InterpLUT` (Interpolated Look-Up Table) to smoothly interpolate gains between a few pre-tuned points.

## Motion profiling

If you hand a PID controller a huge setpoint jump all at once, it immediately asks for maximum power, which can cause wheel slip, brownouts, or mechanical shock.

A **motion profile** moves the controller's target gradually over time while capping velocity and acceleration. The most common one in FTC is a **trapezoidal motion profile**, named after the shape of its velocity graph:

1. **Acceleration**: target velocity ramps up at max acceleration.
2. **Cruise**: target velocity stays flat at max speed.
3. **Deceleration**: target velocity ramps back down to 0 at the target.

![Trapezoidal motion profile showing position and velocity curves over time](/images/ftc/trapezoidal-profile.png)
*Source: [CTRL ALT FTC](https://www.ctrlaltftc.com/)*

## Further reading

- [CTRL ALT FTC](https://www.ctrlaltftc.com/)
- [Intro to Control (WesleyAC)](https://blog.wesleyac.com/posts/intro-to-control-part-zero-whats-this)
- [GM0 Control Loops](https://gm0.org/en/latest/docs/software/concepts/control-loops.html)
