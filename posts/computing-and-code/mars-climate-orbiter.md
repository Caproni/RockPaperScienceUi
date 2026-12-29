---
id: mars-climate-orbiter
title: 'Mars Climate Orbiter: One Unit, One Spacecraft'
author: Edmund Bennett
date: 2026-12-28
theme: computing-and-code
sub_theme: interfaces
tags:
  - units
  - interfaces
  - verification
  - nasa
summary: >-
  On 23 September 1999, NASA's Mars Climate Orbiter was lost on arrival at Mars because one team's
  ground software reported thruster impulses in pound-force seconds while another team's navigation
  software expected newton-seconds. The error was only one factor in a chain of organisational
  failures that nine months of drifting trajectory data had failed to stop.
image_url: '/assets/article-images/mars-climate-orbiter.jpg'
image_caption: 'Artist’s impression of the Mars Climate Orbiter. Image: Wikimedia Commons / NASA.'
references:
  - 'Stephenson, A. G. et al. (1999). Mars Climate Orbiter Mishap Investigation Board: Phase I Report. National Aeronautics and Space Administration, 10 November 1999.'
  - 'Mars Climate Orbiter Mishap Investigation Board (2000). Report on Project Management in NASA (Phase II). National Aeronautics and Space Administration, March 2000.'
  - 'Jet Propulsion Laboratory (1999). Mars Climate Orbiter Team Finds Likely Cause of Loss. NASA/JPL News Release, 30 September 1999.'
  - 'NASA Safety Center (2009). Lost in Translation: The Mars Climate Orbiter Mishap. Safety Message, August 2009.'
  - "Hoffer, W. & Hoffer, M. M. (1989). Freefall: A True Story. St. Martin's Press."
---

## A weather satellite for Mars

In December 1998, NASA launched the Mars Climate Orbiter from Cape Canaveral to become the first interplanetary weather satellite: a small spacecraft meant to orbit Mars, study its atmosphere and surface as a climate observatory, and relay radio traffic for the Mars Polar Lander due to arrive in December 1999. The mission belonged to NASA's "faster, better, cheaper" era and was split across organisations. Lockheed Martin Astronautics in Denver built the spacecraft and some ground support software; the Jet Propulsion Laboratory in Pasadena supplied navigation software and ran operations. The spacecraft cost roughly $328 million.

For nine months, the orbiter flew a quiet cruise from Earth to Mars with the problem that killed it present almost all that time. It was not a broken sensor or a failed engine. It was a number, passed between two software systems, that meant something different to each side.

## Nine months of small errors

A spacecraft in cruise does not coast in perfect silence. Its reaction wheels accumulate angular momentum, and every so often small thrusters fire to unload them — events called angular momentum desaturations, or AMDs. Each firing gives a tiny push, and navigators need to know every push because the impulses accumulate into the predicted trajectory.

Lockheed Martin's ground software, a program called SM_FORCES, calculated the impulse of each AMD event from thruster performance data and wrote the results into a file called Small Forces. It computed the impulse in pound-force seconds, the unit implied by the data it was given. JPL's orbit determination software read the same file and expected impulse in newton-seconds. One pound-force second is about 4.45 newton-seconds, so every AMD impulse was underestimated by a factor of roughly 4.45 — in the fourth significant figure, not the first.

On its own, the mistake was small; it was also frequent. AMD events occurred ten to fourteen times more often than the navigation team had expected, multiplying the opportunities for error. By the time the orbiter neared Mars, the mismatch between the modelled trajectory and the actual one amounted to tens of kilometres.

The navigators noticed something was off. Their tracking data did not quite match predictions, and AMD events were more frequent than planned. They discussed the discrepancy and adjusted their models as best they could, but the mismatch never produced a clear alarm. It looked like the ordinary noise of deep-space navigation — a slightly inaccurate model, something to refine. The root-cause analysis that followed the loss found the unit error on 29 September 1999, six days after the spacecraft was gone.

## September: the numbers drift

By early September 1999, the navigation team was preparing the final trajectory correction before arrival. A manoeuvre called TCM-4, computed on 8 September, was designed to make the first close pass over Mars — the first periapsis — occur about 226 kilometres above the surface. It was executed as planned on 15 September, with a measured velocity change very close to the target.

In the week between TCM-4 and orbit insertion, orbit determination showed the predicted first periapsis drifting down into the 150 to 170 kilometre range. One hour before the burn, with more precise tracking, the estimate fell as low as 110 kilometres. The mission's own analysis put the minimum survivable periapsis at about 80 kilometres.

A contingency manoeuvre, TCM-5, could have raised the approach altitude, but executing it would have delayed orbit insertion and complicated communications for the Mars Polar Lander. According to NASA's later safety review, the team chose to stick to the original timeline.

The orbit insertion burn began at 09:00:46 UTC on 23 September 1999. The spacecraft was supposed to spend about twenty-one minutes behind Mars, out of radio contact, while it slowed into orbit. Instead its signal disappeared at 09:04:52 UTC, 49 seconds early, and the planned reappearance never came. Searches continued for two days before the mission was declared lost. Reconstruction of the tracking data put the first periapsis at about 57 kilometres, well inside the atmosphere and below the 80-kilometre threshold.

The communication blackout did not cause the loss; it belonged to the design of the arrival. But it removed the last chance for real-time diagnosis. By the time the expected reacquisition failed, the spacecraft had already flown through the atmosphere.

## The interface that had no contract

The Mishap Investigation Board, chaired by Arthur Stephenson, stated the root cause plainly: the failure to use metric units in the coding of a ground software file, Small Forces, used in trajectory models. Thruster performance data in English units had been used in the code where metric units were required.

That sentence compresses a great deal. The mismatch was not an isolated typo inside one program; it lived at the boundary between two organisations, two software systems, and two sets of conventions. The Small Forces file carried numbers without units attached. Lockheed Martin's tool produced values consistent with the data it consumed; JPL's software read values it assumed were in the units it required. No shared contract made the unit explicit at the boundary, and no test compared a physical result across it.

This is the characteristic failure of interfaces between teams. Within a single program, a variable's type carries some of its meaning. Between programs, and especially between organisations, meaning is carried by documentation, schemas, and convention, all weaker than a compiler. The Small Forces numbers were plausible in either unit. A wrong sign or a misplaced decimal would have produced an obviously absurd trajectory; a factor of 4.45 produced one that was merely a little off.

The historical echo is the Gimli Glider. On 23 July 1983, Air Canada Flight 143, a Boeing 767, ran out of fuel at 41,000 feet because the refuelling calculation had mixed pounds and kilograms. With the fuel quantity indicating system inoperative, ground staff used a pounds-per-litre conversion factor where kilograms per litre were required, loading roughly half the fuel the flight needed. The crew glided more than a hundred kilometres to a former air base at Gimli, Manitoba, and landed on a converted drag strip; the nose gear collapsed, but no one died. Different country, different industry, sixteen years earlier, and the same shape of error: a physical quantity crossed a boundary between people and tools that did not share its unit, and the number was plausible enough to pass.

## Why nobody caught it

The unit error was necessary for the loss, but it was not sufficient. The Mishap Investigation Board identified a series of contributing causes that turned a small, persistent discrepancy into a destroyed spacecraft: inadequate independent verification and validation of the ground software and trajectory models; inadequate communication between the development, operations, and navigation elements of the project; inadequate systems engineering at the interfaces; and a failure to use the project's formal anomaly-reporting process when the navigation team noticed discrepancies. The navigation team, the Board found, was somewhat isolated, and its concerns did not reach the people with authority to change the plan.

Behind those findings lay the management context of the "faster, better, cheaper" programme: lean staffing, tight cost and schedule targets. The Board's Phase II report examined how NASA's project management practices contributed. The navigation team effectively served as the independent check on Lockheed Martin's trajectory inputs, but independence of team does not guarantee independence of assumptions. The check compared two sets of numbers that were supposed to be in the same units and were not. Everyone verified their own step; no one owned the meaning of the quantity where the steps joined.

## What changed afterwards

The Board's recommendations were directed at those gaps: verify units and interface definitions in all software; strengthen independent verification and validation; enforce the anomaly-reporting process; improve systems engineering and communication across project elements; and give mission assurance enough authority to act on concerns. NASA and JPL changed project reviews and mission assurance, and the loss of Mars Climate Orbiter and, three months later, Mars Polar Lander prompted a broader rethinking of "faster, better, cheaper." NASA's software engineering requirements now impose stronger verification and traceability obligations on the most critical systems.

The accident became a standard teaching case for unit safety in software. Languages and libraries now make units easier to encode directly: Ada's strong numeric typing, F# units of measure, and units libraries for C++, Rust, Python, and Java let developers express quantities like newton-seconds in code and have the compiler reject mismatched arithmetic. Schema tools can carry unit metadata, and contract tests can compare two teams' outputs against an independent physical calculation. None of this was exotic in 1999, and all of it is cheaper now. The organisational lesson is harder: a units library on one side of an interface does not help unless the contract across it is explicit, owned, and tested from both ends.

## What we still get wrong

The neat version is that one engineer at Lockheed Martin forgot to convert units. That framing is comforting because it locates the failure in a person, but the Board found a project-wide failure to verify an interface and act on warning signs. The programmer who wrote SM_FORCES worked from thruster data expressed in English units; the program did what that data implied. The defect was in the contract between organisations, and no one owned it.

A second shortcut is that a simple unit test would have caught it. It would not, unless the test crossed the boundary. Each side's software was internally consistent; unit tests written inside either team would have passed. What was missing was a test that took real thruster data, ran it through Lockheed Martin's pipeline, fed the impulse into JPL's model, and compared the answer with an independent calculation of the same event. End-to-end reconciliation catches semantic errors that local tests cannot see.

A third is to treat this as a story about metric versus imperial units. The metric system is not the lesson. Physical quantities carry semantics — units, coordinate frames, time scales, sign conventions, rounding rules — that most programming languages do not check. A spacecraft can be lost to pounds versus kilograms, and a trading system to a currency or lot-size convention, for the same reason.

Finally, the blackout was not the villain; it was a planned feature of orbit insertion. The missed chances came earlier, when a persistent trajectory discrepancy was visible for months and never escalated into a formal anomaly. The information existed; the process for turning it into action did not work.

## Evidence and uncertainty

The primary record is the two-part report of the Mars Climate Orbiter Mishap Investigation Board: Phase I (10 November 1999) on the loss and Phase II (March 2000) on project management. The root cause — the Small Forces file in pound-force seconds feeding a navigation model expecting newton-seconds — is stated in both the Board's report and JPL's 30 September 1999 announcement, and the factor of about 4.45 follows from the definition of the pound-force. The reconstructed periapsis of 57 kilometres is a post-loss calculation from tracking data, not a direct observation; no wreckage was recovered.

The contributing causes are documented, but the human detail is reconstructed from interviews, emails, and records, and participants have described the September decisions differently. The claim that TCM-5 was declined partly to avoid disrupting Mars Polar Lander comes from NASA's later safety message; the Phase I report describes the anomaly-handling failures more broadly. Cost figures vary with accounting boundaries. What is not in doubt is the sequence: a unit mismatch at an organisational boundary, a discrepancy that accumulated quietly for nine months, a navigation team whose warnings did not change the outcome, and a spacecraft that arrived about 57 kilometres above Mars when it needed to stay above 80.
