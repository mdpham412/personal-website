---
title: "FTC Programming Basics"
date: 2026-11-14
summary: Hardware setup, OpModes, using actuators and sensors, and basic drivetrain movement.
---

## Hardware configuration

Before your code can talk to anything on the robot, the Control Hub needs a config file mapping port numbers to device names.

- Driver Station App walkthrough: [FTC Docs](https://ftc-docs.firstinspires.org/en/latest/hardware_and_software_configuration/configuring/getting_started/getting-started.html#creating-a-configuration-file-using-the-driver-station)
- XML-based configuration (allows for version control of robot configuration): [Pedro Pathing XML guide](https://github.com/Pedro-Pathing/Documentation-1.0.9/blob/master/general/xml.md) and [FtcXmlConfigGenerator](https://xml.davisluxenberg.com/)

## OpModes

An OpMode is just a single program you can pick and run from the Driver Station. The FTC SDK gives you two styles: `OpMode` (iterative) and `LinearOpMode`. Both can do the same things, though iterative `OpMode` is usually cleaner to read and more common.

### Iterative OpMode (preferred)

```java
// imports omitted
@TeleOp(name = "OpMode", group = "test")
public class ExampleOpMode extends OpMode {
    @Override
    public void init() {
        // runs once when you hit INIT
    }

    @Override
    public void start() {
        // runs once when you hit PLAY
    }

    @Override
    public void loop() {
        // runs repeatedly while the OpMode is active
    }
}
```

### LinearOpMode

```java
@TeleOp(name = "LinearOpMode", group = "test")
public class BasicOpMode_Linear extends LinearOpMode {
    @Override
    public void runOpMode() {
        // runs on INIT
        waitForStart();
        runtime.reset();
        // runs once on PLAY
        while (opModeIsActive()) {
            // main loop
        }
    }
}
```

## Working with hardware

### Motors

```java
// 1. declare and grab from hardwareMap (DcMotorEx gives velocity + extra methods)
private DcMotorEx exampleMotor;
exampleMotor = hardwareMap.get(DcMotorEx.class, "exampleMotor1");

// 2. direction
exampleMotor.setDirection(DcMotor.Direction.REVERSE);
exampleMotor.setDirection(DcMotor.Direction.FORWARD);

// 3. what happens when power is set to 0
exampleMotor.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);
exampleMotor.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.FLOAT);

// 4. run modes
exampleMotor.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER); // zero the encoder (usually during init)
exampleMotor.setMode(DcMotor.RunMode.RUN_WITHOUT_ENCODER);    // manual power (what we use most)
exampleMotor.setMode(DcMotor.RunMode.RUN_USING_ENCODER);      // hub-controlled velocity
exampleMotor.setMode(DcMotor.RunMode.RUN_TO_POSITION);        // hub-controlled position

// 5. driving the motor
exampleMotor.setPower(1.0);                        // ranges from -1 to 1.  used in the RUN_WITHOUT_ENCODER mode
exampleMotor.setVelocity(100.0, AngleUnit.DEGREES); // used in the RUN_USING_ENCODER mode
exampleMotor.setTargetPosition(1);                 //  used in the RUN_TO_POSITION mode

// 6. reading encoders
// note: these are measured at the bare motor shaft before the gearbox. to get accurate shaft rpm you need to convert it using the correct gearbox ratio
// (for a goBILDA Yellow Jacket, 28 ticks = 1 bare-shaft revolution)
exampleMotor.getCurrentPosition();
exampleMotor.getVelocity(AngleUnit.DEGREES);
```

### Servos

```java
private Servo exampleServo = hardwareMap.get(Servo.class, "exampleServo");

exampleServo.setDirection(Servo.Direction.FORWARD);

// optional: widen PWM range (maxes out at 500 to 2500 microseconds, some servos may not reach this range)
exampleServo.setPwmRange(new PwmControl.PwmRange(500, 2500));

exampleServo.setPosition(1.0); // ranges from 0.0 to 1.0, sets the angle of the servo shaft
exampleServo.getPosition();    // disclaimer: returns the last commanded position, NOT the physical angle
```

### Continuous Rotation Servos (CRServo)

```java
private CRServo exampleCRServo = hardwareMap.get(CRServo.class, "exampleCRServo");
exampleCRServo.setPower(1.0); // ranges from -1 to 1, sets the speed of the servo shaft
```

### Sensors

```java
private DigitalChannel digitalDevice = hardwareMap.get(DigitalChannel.class, "digitalDevice");
private AnalogInput analogInput = hardwareMap.get(AnalogInput.class, "analogSensor");
private NormalizedColorSensor colorSensor = hardwareMap.get(NormalizedColorSensor.class, "colorSensor");

// digital
digitalDevice.setMode(DigitalChannel.Mode.INPUT);
boolean state = digitalDevice.getState();

// analog (returns voltage from 0 to 3.3V)
double voltage = analogInput.getVoltage();

// color sensor
NormalizedRGBA colors = colorSensor.getNormalizedColors();
```

### Limelight 3A

```java
// 1. init
Limelight3A limelight = hardwareMap.get(Limelight3A.class, "limelight");
limelight.setPollRateHz(100);
limelight.start();

// 2. pick a pipeline (0-9, configured in the Limelight web UI)
limelight.pipelineSwitch(0);

// 3. read results
LLResult result = limelight.getLatestResult();
if (result != null && result.isValid()) {
    int currentPipeline = result.getPipelineIndex(); // good for confirming a switch happened
    List<FiducialResult> fiducials = result.getFiducialResults(); // AprilTags

    double tx = result.getTx(); // horizontal offset (degrees)
    double ty = result.getTy(); // vertical offset (degrees)
    double ta = result.getTa(); // target area (%)

    // MegaTag1 localization
    Pose3D botpose = result.getBotpose();

    // MegaTag2 localization (needs robot yaw from IMU)
    double robotYaw = imu.getAngularOrientation().firstAngle;
    limelight.updateRobotOrientation(robotYaw);
    Pose3D botposeMt2 = result.getBotpose_MT2();
}
```

## Mecanum drivetrain

If you want the full math and code walkthrough, [GM0's mecanum guide](https://gm0.org/en/latest/docs/software/tutorials/mecanum-drive.html) is the best starting point.

### Wheel rotation directions

Mecanum wheels need to be mounted in an X-pattern (viewed from above) so their rollers cancel out or combine forces cleanly when strafing:

![Mecanum wheel rotation directions for driving, strafing, and turning](/images/ftc/mecanum-wheels.png "size=963x1006")
*Source: [goBILDA Product Insights](https://www.gobilda.com/)*

### Bot-centric vs. field-centric driving

In bot-centric mode, pushing the stick forward drives wherever the front of the robot happens to be pointing. In field-centric mode, forward is always away from the driver regardless of how the robot is rotated:

![Comparison of field-centric, bot-centric, and field-aligned rotational tracking driving modes](/images/ftc/robot-vs-field-centric.png "size=479x169")
*Source: FTC 24751's DECODE engineering portfolio*
