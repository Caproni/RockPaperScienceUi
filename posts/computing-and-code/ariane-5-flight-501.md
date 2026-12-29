---
id: ariane-5-flight-501
title: "Ariane 5 Flight 501: The Reuse That Wasn't"
author: Edmund Bennett
date: 2026-12-28
theme: computing-and-code
sub_theme: embedded
tags:
  - embedded
  - reuse
  - overflow
  - testing
summary: >-
  On 4 June 1996, the first Ariane 5 destroyed itself about half a minute after lift-off because
  an inertial navigation routine inherited from Ariane 4 overflowed on the new rocket's trajectory.
  The bug sat in code the flight did not need, ran on two computers that failed identically, and
  met a specification that never asked what should happen when the number got too big.
image_url: '/assets/article-images/ariane-5-flight-501.jpg'
image_caption: 'An Ariane 5 launch vehicle on the pad. Image: Wikimedia Commons / ESA.'
references:
  - 'Lions, J.-L. et al. (1996). Ariane 5 Flight 501 Failure: Report by the Inquiry Board. European Space Agency / CNES, 19 July 1996.'
  - 'European Space Agency (1996). Ariane 501 – Presentation of Inquiry Board report. ESA Press Release No. 33-1996, 23 July 1996.'
  - 'Jézéquel, J.-M. & Meyer, B. (1997). Design by Contract: The Lessons of Ariane. IEEE Computer, 30(1), 129–130.'
  - 'Nuseibeh, B. (1997). Ariane 5: Who Dunnit? IEEE Software, 14(3), 14–16.'
  - 'Dowson, M. (1997). The Ariane 5 Software Failure. ACM SIGSOFT Software Engineering Notes, 22(2), 84.'
---

## A rocket with borrowed guidance

Ariane 5 was supposed to be Europe's leap into the heavy-lift market: a bigger, more capable launcher than Ariane 4, able to place two large satellites into orbit on a single flight. Its maiden flight, designated 501, lifted off from Kourou in French Guiana on 4 June 1996 carrying four Cluster spacecraft, a fleet of European and American satellites built to study the Earth's magnetosphere.

To hold down cost and schedule, the programme reused hardware and software from Ariane 4 wherever it could. Among the borrowed pieces were the inertial reference systems, known by their French initials, SRI. Each SRI was a self-contained package of gyroscopes, accelerometers, and a computer that reported the launcher's attitude and motion. Ariane 5 carried two of them: one active, one on standby, so that a failure in one could be covered by the other. The Ariane 4 design had an excellent record. It was mounted at a different angle on Ariane 5 and served a different rocket, but the software inside was largely the same.

## Thirty-seven seconds

The launch sequence began with the main engine's ignition, a moment engineers call H0. About seven seconds later the solid boosters ignited, the hold-down clamps released, and the vehicle climbed away from the pad. For the first half-minute everything looked nominal.

At H0 plus 36.7 seconds — roughly thirty seconds after lift-off, at an altitude of about 3,700 metres — the standby SRI's computer stopped working. A fraction of a hundredth of a second later, the active SRI's computer failed for the same reason. The launcher's main flight computer suddenly had no valid attitude or guidance information. It interpreted diagnostic data from the dead inertial unit as if it were flight measurements, and ordered the nozzles of both solid boosters and the Vulcain main engine to extreme positions. The rocket veered sharply off its flight path, broke up under aerodynamic loads, and its self-destruct system fired as designed. All four Cluster satellites were lost.

The phrase "37 seconds after launch" is a common compression. The failure came 36.7 seconds after the start of the main-engine ignition sequence, about 30 seconds after the rocket actually left the ground, and the vehicle broke up shortly afterwards. The Inquiry Board chaired by Jean-Louis Lions reported on 19 July 1996, six weeks after the accident.

The cost is usually given as about $500 million. The Inquiry Board report itself gives no figure. Contemporary reporting attached roughly that sum to the four Cluster satellites, and an insurer was quoted saying that neither the launcher nor the satellites were covered. The four spacecraft were rebuilt and eventually launched as Cluster II in 2000.

## What overflowed, and why it was running

The SRI software was written in Ada and had been developed and qualified for Ariane 4. Among its functions was an alignment routine, used before launch to establish the inertial platform's orientation. Part of that routine produced a number called BH, short for horizontal bias: a value derived from the launcher's sensed horizontal velocity and used as an indicator of how well the alignment was holding.

The software took BH, stored as a 64-bit floating-point number, and converted it to a 16-bit signed integer. A 16-bit signed integer can hold values only from minus 32,768 to plus 32,767. On Ariane 4, BH remained comfortably inside that range. On Ariane 5 it did not. The new rocket's early trajectory differed from Ariane 4's, and its horizontal velocity in the first seconds of flight was several times higher. The value to be converted exceeded what the integer could represent.

The conversion was not protected against overflow. Ada raised an operand error; the exception handler shut down the SRI's computer. That was the immediate technical cause of the failure. The Inquiry Board traced the causes further: the conversion was one of the few comparable conversions in that part of the code without protection; the alignment function's result was not needed after lift-off, yet the function kept running; and the specification said nothing about what the software should do if BH exceeded the integer's range. With no requirement defining safe behaviour, the code did what its handler had always done: it stopped.

The usual shorthand needs care here. Commentators often say the overflow occurred in "dead code." It was not dead in the sense of unreachable. The alignment function was executing on both SRIs throughout the early flight. Its output was irrelevant to guidance after lift-off, but nothing switched it off. The Board noted that the alignment function, which served a purpose only before lift-off, remained operative afterwards, and that this had not been taken into account in the simulations. A routine whose results no longer matter can still kill the computer that runs it.

## Two computers, one failure mode

Ariane 5's redundancy was meant to make guidance robust: with two SRIs, losing one should have left the other to carry on. Instead the failure propagated through both within milliseconds.

Redundancy works against independent failures: a component wears out, a connector vibrates loose, a cosmic ray flips a bit in one channel and not the other. It does not protect against a fault that is identical in both channels. The two SRIs were the same design, running the same software, fed by the same physical motion. When the launcher's horizontal velocity pushed BH past the limit, both computed the same oversized value and both hit the same unprotected conversion. The standby unit actually failed first. The active unit followed almost immediately. The system had two copies of one single point of failure.

This is the distinction between common-cause and common-mode failure. The shared cause was the reused design and software; the shared mode was the same arithmetic overflow triggered by the same trajectory. Making the backup channel different — a different implementation, a different algorithm, or a hardwired backup — is expensive precisely because it defeats the economies that reuse promises. Reusing the same box twice gave the programme the appearance of redundancy without its protective substance.

## The organisation behind the reuse

The Inquiry Board's findings went beyond the overflow. It concluded that the failure was caused by specification and design errors in the SRI software, and that the extensive reviews and tests during Ariane 5's development had not included adequate analysis and testing of the inertial reference system or of the complete flight control system.

The reuse decision was the organisational root cause. Ariane 4's SRI had been tested and flown. Rather than re-deriving what it needed to do on Ariane 5, the programme inherited both the code and its assumptions. The Board observed that much of the SRI software had already been used on Ariane 4 and that its reuse was decided without adequate analysis and testing of the code and its specifications. Tests and reviews concentrated on what was new. The alignment function was old, assumed settled, and not examined against the new flight envelope; because it was not required in flight, it was also left out of trajectory simulations.

That gap is typical of reuse failures. A component's correctness is always relative to an environment: inputs, ranges, timing, physical context. When the environment changes, the old evidence of correctness no longer automatically transfers. The Ariane 5 team changed the trajectory and the mounting, kept the code, and did not revisit the question of whether the code's hidden assumptions — here, that BH would remain below 32,768 — still held. The decision to reuse was reasonable under schedule and budget pressure. What was missing was a process that treated reuse as a new safety claim requiring fresh evidence.

## What changed afterwards

The immediate response was to correct the SRI software and to re-examine all embedded software across the programme. The alignment function's operation in flight was disabled or made harmless, and the conversion that had raised the exception was fixed. The ESA's summary of the aftermath lists four programme actions: correcting the SRI problem; re-examining all embedded software; making the qualification testing environment more representative of the launcher; and introducing overlaps and deliberate redundancy between successive tests, so that no single test or review was the only check on a safety-relevant behaviour.

The next Ariane 5 flight, in October 1997, was a success, and the launcher went on to a long commercial career. The accident also became a fixture in software engineering education. Bertrand Meyer, who served on the Inquiry Board, drew on it in arguing for "design by contract," in which routines declare the preconditions and invariants they rely on and violations are treated as defects to be eliminated rather than as conditions to be handled. The case is now standard material on exception handling, range checks, and unchecked conversions.

For embedded systems more broadly, the lesson concerns the boundary between what a program computes and what the surrounding system needs. An exception handler that stops a unit is sensible on the ground, where a human can reset it, and catastrophic in a rocket. Fail-safe behaviour has to be specified per context, not inherited with the code.

## What we still get wrong

The popular version says Ariane 5 exploded because a 64-bit float was converted to a 16-bit integer. True, and too narrow. The conversion was a latent hazard; the accident was produced by the combination of that hazard with an alignment routine left running when it was no longer needed, an exception policy that disabled the entire guidance unit, and redundancy that duplicated the flaw instead of diversifying against it.

Calling the code "dead" is also misleading. Unreachable code does not execute. BH's routine executed, and its fault killed the computer. The right phrase is unnecessary running code — code whose output has become irrelevant but whose failure can still take down the system. That pattern is everywhere in long-lived systems: legacy diagnostics, obsolete checks, and old features still wired into production.

It is also wrong to say the software was not tested. It was tested extensively, for Ariane 4. The failure was that the new tests did not exercise the old routine with the new vehicle's data. More of the same tests would not have helped; different inputs were required. Nor was the loss the multi-billion-euro Ariane 5 development programme sometimes quoted. The immediate loss was the launcher and its four satellites, usually valued at around half a billion dollars.

## Evidence and uncertainty

The primary source is the Inquiry Board's report, based on telemetry, examination of the wreckage, and reproduction of the fault in tests. Its core technical findings are unusually clear: the two SRIs failed from an operand error during a 64-bit to 16-bit conversion of BH, the alignment function was still running after lift-off, the function was not accounted for in trajectory simulations, and reuse of the software was not supported by adequate re-analysis. Meyer and other participants add context on the design and contract issues, but the report is the authority.

Timing details vary slightly between accounts. The report places the standby unit's failure at H0 plus 36.7 seconds and the active unit's failure a few hundredths of a second later; some secondary accounts reverse the order or give slightly different intervals. The Board gives no cost figure, and estimates of the loss vary with what is included and whether insurance applies. The report does not reproduce the source code publicly, so the description of the BH routine rests on the Board's analysis rather than on an independent code audit. What is not uncertain is the shape of the failure: a rocket inherited a program whose assumptions its designers never re-examined, and two identical computers turned one bug into no guidance at all.
