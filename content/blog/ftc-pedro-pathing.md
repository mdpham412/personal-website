---
title: "FTC Autonomous & TeleOp with Pedro Pathing"
date: 2026-11-17
summary: How to utilise Pedro Pathing and Ivy for autonomous actions and teleop control.
---

Quick reference for setting up and using [Pedro Pathing](https://pedropathing.com/docs/pathing) for FTC autonomous path following and TeleOp driving.

## Core concepts

- **Follower**: the main Pedro class that tracks robot pose and calculates drivetrain powers to follow a path.
- **Pose**: a position and heading on the field (`x`, `y`, `heading`).
- **Path**: a route between poses made up of **planar movement** (2D `x`/`y` motion) and **heading interpolation** (how the robot rotates along the way).
- **Bezier curve**: a smooth curve defined by start, end, and control points.

### Planar movement types

- **Line**: straight path between two poses.
- **Bezier curve**: smooth curved path using control points.
- **Concatenation**: chaining multiple lines/curves into one path.
- **Custom**: user-implemented curve (generally skip unless you have a strong reason).

### Heading interpolation types

- **Constant**: holds one fixed heading the whole path.
- **Linear**: rotates at a steady rate from start heading to end heading.
- **Tangential**: always faces the direction the robot is moving.
- **Facing point**: keeps pointing at a specific `(x, y)` coordinate on the field.
- **Piecewise**: mixes multiple heading modes across different fractions of the path.
- **Custom**: user-defined heading function (usually unnecessary).

## Coordinate system

Pedro Pathing and the stock FTC SDK do not share the same field origin or axes, so convert values whenever you mix them (for example with AprilTag poses).

![Pedro Pathing field coordinate system from (0, 0) to (141.5, 141.5) with heading angles](/images/ftc/pedro-coords.png "size=1080x1080")
*Source: [Pedro Pathing Documentation](https://pedropathing.com/docs/pathing)*

## PoseFactory and poses

```java
import com.pedropathing.api.PoseFactory;
import com.pedropathing.math.Pose;

// switch to PoseFactory.radians() if you prefer radians, just stay consistent
private final PoseFactory p = PoseFactory.degrees();

// format: (x, y, heading)
private final Pose startPose = p.of(24, 24, 0);
private final Pose park = p.of(48, 48, 90);

// mirror across an axis (handy for red/blue alliance autos)
// all poses created AFTER mirroring are reflected across that line
p.mirrorX(71.5);
p.mirrorY(71.5);
```

## Building paths

Storing paths as methods (instead of static fields) is usually better because you can pass parameters or adapt dynamically if poses change:

```java
import static com.pedropathing.api.Paths.*;
import com.pedropathing.paths.Path;

// preferred: method returning a Path
private Path parkPath() {
    return line(startPose, park).linear(startPose, park);
}

// straight line with linear heading interpolation
Path linePath = line(start, end).linear(start, end);

// bezier curve with tangential heading
Path curvePath = curve(start, control, end).tangent();

// combining paths (outer interpolation overrides the inner ones)
Path combined = path(linePath, curvePath).tangent();

// paths default to tangent if omitted, but it's clearer to always specify one
Path piecewisePath = combined.heading(
    Interpolator.piecewise()
        .until(0.5, Interpolator.tangent)
        .until(1, Interpolator.linear(start, end))
);
```

## Autonomous usage (with Ivy)

```java
import com.pedropathing.ivy.Command;
import com.pedropathing.ivy.Scheduler;
import static com.pedropathing.ivy.Scheduler.schedule;
import static com.pedropathing.ivy.groups.Groups.sequential;
import static com.pedropathing.ivy.pedro.PedroCommands.follow;

private Command autoRoutine() {
    return sequential(
        follow(follower, startToScore()),
        // add mechanism commands and extra paths here
        follow(follower, parkPath())
    );
}

@Override
public void init() {
    Scheduler.reset();
    follower = Constants.create(hardwareMap);
    follower.setPose(startPose);
    follower.update();
}

@Override
public void start() {
    schedule(autoRoutine());
}

@Override
public void loop() {
    follower.update();
    Scheduler.execute();

    telemetry.addData("X", follower.pose().x());
    telemetry.addData("Y", follower.pose().y());
    telemetry.addData("Heading", Math.toDegrees(follower.pose().heading()));
    telemetry.addData("Follower Mode", follower.mode());
    telemetry.update();
}
```

## TeleOp usage

Pedro includes built-in bot-centric and field-centric TeleOp control. For competition robots, use Pedro's TeleOp driver rather than writing your own from scratch: [Pedro TeleOp guide](https://pedropathing.com/docs/pathing/guide/teleop-usage).

## Handy Follower methods & controllers

Useful state queries on `follower`:

- `follower.mode()`: returns `FOLLOW`, `HOLD`, `MANUAL`, or `IDLE`.
- `follower.completion()`: progress (`0` to `1`) along the current path segment.
- `follower.remainingDistance()`: distance left along the path.
- `follower.distanceToEndpoint()`: straight-line distance to the endpoint.
- `follower.closestPose()`: nearest pose on the path to the robot.
- `follower.pathIndex()`: index of the current segment in a chained path.
- `follower.currentCurve()` / `follower.currentPath()`: the active curve or path object.

Pedro also bundles common controllers you can compose together:

```java
Controller pCtrl = Controller.proportional(kP);
Controller pidCtrl = Controller.pid(kP, kI, kD);

// switch controllers based on an error threshold
PiecewiseController piecewise = Controller.piecewise(pCtrl);
piecewise.put(threshold, pidCtrl);

// feedforwards
Controller kSCtrl = Controller.staticFeedforward(kS);
Controller kVCtrl = Controller.proportionalFeedforward(kV);

// combining / scaling
Controller combined = pCtrl.plus(kSCtrl).times(scalar);
```

For fine-tuning stops and speed limits, see [End Constraints](https://pedropathing.com/docs/pathing/reference/endconstraints) and [Path Constraints](https://pedropathing.com/docs/pathing/reference/pathconstraints).
