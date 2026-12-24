---
title: "FTC Electrical & Wiring Reference"
date: 2026-11-18
summary: Some useful skills, identification and usage of common connectors and wiring tips.
---

## Good starter videos & docs

- Soldering basics: [YouTube walkthrough](https://www.youtube.com/watch?v=3jAw41LRBxU&t=367s)
- Crimping (mostly JST and Dupont): [YouTube walkthrough](https://www.youtube.com/watch?v=A8TIqNG7Yfk)
- ESD mitigation: [FIRST ESD Mitigation Guide](https://ftc-resources.firstinspires.org/ftc/archive/2027/team/esd-mitigation)

## Connectors

### JST connectors

- **JST PH**: 3-pin (RS485 between Control/Expansion/Servo hubs) or 4-pin (I2C and sensors).
- **JST XH**: usually only seen on the motor side of encoder cables.
- **JST VH**: 2-pin motor power connector on the REV hubs.

### Servo & power connectors

- **Dupont**: standard 3-pin servo connectors.
- **Bullet connectors**: motor-side power leads.
- **XT30 / XT30U**: soldered hub power connectors.
- **Anderson Powerpole**: solid power connector (better than XT30, just pricier and less common in FTC).
- **WAGO 221**: lever splicing connectors (rarely needed on a competition bot, handy for quick test rigs).

## Wire gauges (AWG)

Lower AWG means a thicker wire that handles more current safely.

- **Power**: 18 AWG minimum, 16 AWG recommended minimum, 14 AWG preferred for longer runs. Silicone jacketing is worth it over stiff PVC, especially around XT30 connectors.
- **Servo**: 22 AWG minimum, 20 AWG recommended/preferred.
- **Sensor / I2C / RS485**: 28 AWG minimum, 24 AWG recommended/preferred.

## Connector identification

- **Bullet**
  ![3.5mm bullet motor power cable](/images/ftc/connector-bullet.jpg "size=800x800")
- **Dupont / Servo**
  ![3-pin Dupont servo extension cable](/images/ftc/connector-dupont.jpg "size=1280x1280")
- **JST VH**
  ![2-pin JST VH motor power connector](/images/ftc/connector-jst-vh.png "size=1280x1280")
- **JST PH**
  ![4-pin JST PH sensor connector](/images/ftc/connector-jst-ph.png "size=622x622")
- **WAGO 221**
  ![WAGO 221 inline lever connector](/images/ftc/connector-wago.webp "size=900x795")
- **Anderson Powerpole**
  ![Red and black Anderson Powerpole connector housings and contacts](/images/ftc/connector-powerpole.webp "size=425x425")

*Connector photos: [goBILDA](https://www.gobilda.com/) (Bullet, Dupont), [REV Robotics](https://docs.revrobotics.com/duo-control) (JST VH, JST PH), [WAGO](https://www.wago.com/) (221), [Anderson Power Products](https://www.andersonpower.com/) (Powerpole).*

## REV Control Hub pinout

![REV Robotics Control Hub port and pinout diagram](/images/ftc/rev-hub-pinout.png "size=1075x1390")
*Source: [REV Robotics](https://docs.revrobotics.com/duo-control)*

## Battery internal resistance (IR) & ESD

- **Internal Resistance (IR)**: when a battery is under load, its output voltage drops below its resting voltage because of internal resistance. High IR means bigger voltage drops and brownouts under heavy draw, so lower IR is better. Save your lowest-IR batteries for matches. [SparkFun's guide](https://learn.sparkfun.com/tutorials/measuring-internal-resistance-of-batteries/internal-resistance) covers how to measure IR with a proper load resistor.
- **ESD (Electrostatic Discharge)**: sudden static discharge between parts can reboot hubs or kill electronics. Use resistive grounding strap(s) to bleed it off safely.

## Competition wiring tips

- Label both ends of every wire.
- Ziptie harnesses cleanly to plates and tuck everything clear of moving parts.
- Crimp wires to the length you actually need, and crimp spares before competition day.
- Skip the USB 2.0 port on the Control Hub.
- Check and decompress XT30 pins periodically if power feels loose: [REV XT30 troubleshooting](https://docs.revrobotics.com/duo-control/troubleshooting-the-control-system/expansion-hub-troubleshooting#xt30-pins-are-compressed).
- Label every battery and don't leave them sitting on chargers indefinitely.
- Ground all metal structural parts, and never attach a grounding strap to an anodized surface (anodizing is non-conductive).
