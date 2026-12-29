---
id: apollo-1202
title: "Apollo's 1202 Alarm: Graceful Overload in the AGC"
author: Edmund Bennett
date: 2026-12-28
theme: computing-and-code
sub_theme: real-time
tags:
  - apollo
  - real-time
  - scheduling
  - resilience
summary: >-
  During the final descent to the Moon, the Apollo Guidance Computer repeatedly flashed program
  alarms 1201 and 1202 at the crew because a radar interface was flooding it with interrupts.
  A priority-driven executive shed low-priority work and restarted without losing the mission:
  a rare, well-documented case of overload handled by design.
image_url: '/assets/article-images/apollo-1202.jpg'
image_caption: 'The Apollo Guidance Computer display and keyboard (DSKY). Image: Wikimedia Commons / NASA.'
references:
  - 'National Aeronautics and Space Administration (1969). Apollo 11 Mission Report. Manned Spacecraft Center, MSC-00171.'
  - 'Cherry, G. W. (1969). Exegesis of the 1201 and 1202 Alarms Which Occurred During the Mission G Lunar Landing. MIT Instrumentation Laboratory, AGC 370-69.'
  - "Hall, E. C. (1972). Apollo Guidance, Navigation and Control: MIT's Role in Project Apollo, Volume III: Computer Subsystem. Charles Stark Draper Laboratory."
  - 'Martin, F. H. (1994). Apollo 11: 25 Years Later. Apollo Lunar Surface Journal, NASA History Division.'
  - 'Hamilton, M. H. (2018). What the Errors Tell Us. IEEE Software, 35(5), 32-37.'
  - 'Johnson, M. S. & Giller, D. R. (1971). The Software Effort. MIT Instrumentation Laboratory.'
---

## "Program Alarm"

At 20:05 UTC on 20 July 1969, the lunar module Eagle began its powered descent toward the Sea of Tranquility. Twelve minutes and thirty-five seconds later its footpads touched the surface. Between those two moments, five times, the guidance computer interrupted the descent with a program alarm.

The first came about five minutes in, at roughly 33,500 feet. "Program Alarm," Neil Armstrong said, with what the mission transcript charitably calls the slightest touch of urgency. "It's a 1202." In Mission Control, guidance officer Steve Bales consulted Jack Garman, who had worked through what each alarm code meant, and the judgement came back: go. "We're Go on that alarm," Capsule Communicator Charlie Duke told the crew.

A second 1202 arrived about forty seconds later. Then, at around 3,000 feet, came a 1201, followed by two more 1202s within forty seconds. Each time the answer was go. "We're Go. Same type. We're Go."

The alarms were not a sign that the computer was failing. They were the sound of it deciding what it could afford not to do. The distinction between those two things is one of the most useful lessons in the history of software engineering.

## What the guidance computer was supposed to do

The Apollo Guidance Computer (AGC) was small by modern standards: about 2,048 words of erasable core memory, roughly 36,000 words of fixed, hand-woven rope memory, 16-bit words, and a memory cycle of 11.7 microseconds. It had to guide, navigate and control the lunar module in real time, with a crew depending on it and no second chance.

The LM's software, known as LUMINARY, ran under an operating system called the **Executive**: a priority-driven, event-driven, asynchronous executive. Programs, or "jobs", each had a priority. Guidance and control had to run on time; the navigation job SERVICER, for example, was scheduled every two seconds. Lower-priority work — refreshing the display, computing an optional number for the crew — could wait. Working storage was handed out in small pools: **core sets** held a job's temporary state, and **VAC areas** were another pool of erasable memory. As many as eight programs could be active at once in the LM.

Crucially, the designers assumed that demand would sometimes exceed capacity. When it did, the Executive raised a **program alarm** on the display, shed low-priority work to free the pools, and **restarted** the current computation from a safe point — flushing temporary storage while protecting the state vector, the computer's knowledge of where the spacecraft was and how fast it was moving. A 1202 alarm meant no free core sets were left; a 1201 meant no free VAC areas. The machine was not announcing its death. It was announcing that it was triaging.

## Five alarms over the Sea of Tranquility

The crew and controllers had prepared for trouble; they had not prepared for this exact trouble. What made the last twelve minutes of the descent different was the computer's workload.

During the braking phase, the software was busy with guidance, and the crew had to "incorporate" the landing radar as its data arrived. About five minutes in, at 33,500 feet, the first 1202 appeared. The crew radioed it; Houston confirmed, "We're Go on that alarm." Around forty seconds later a second 1202 arrived. In the approach phase, at about 3,000 feet, the computer signalled a 1201 and then two more 1202s within the next forty seconds or so. Each alarm set off a restart and a burst of activity: the crew watched the display cycle, the computer reacquired the guidance state, and the descent continued.

The crew adapted as humans do. Aldrin stopped asking the computer to display the time remaining until pitchover, a routine that could be replaced by other means; Armstrong asked Houston to call out the "Delta-H" reading by voice rather than having the computer calculate it. Later, approaching the surface, Armstrong chose not to use the computer to retarget the landing site, and he took manual control of the final hover to steer clear of a boulder field. The alarms changed how the crew used the machine, and the crew changed the machine's workload in turn.

## The rendezvous radar that would not stop talking

The cause was not the landing radar. It was the **rendezvous radar**, the instrument the lunar module would use to find the command module in orbit if the crew had to abort and rendezvous. Before descent the crew switched it on and set its mode switch to AUTO (or SLEW), following their checklist, so that it would be ready if needed. Its coupling data units were energised, but the radar was not under the computer's control — that is what the LGC switch position was for.

The interface was a trap. With the radar in AUTO or SLEW, its angular resolvers were excited by a signal no longer synchronised with the computer's reference. The computer's counter units hunted for a lock that never came, generating a stream of "counter increment requests" — up to 6,400 per second per axis. Those requests arrived as **counter interrupts**, the highest-priority input the computer handled, and each demanded a memory cycle. Two channels at full tilt consumed about 12,800 cycles a second, roughly 15 percent of the machine's computational time, counting pulses that meant nothing.

On a quiet day the AGC might have absorbed that. During descent it could not. Jobs such as SERVICER began to overrun their two-second slots; a fresh copy was scheduled while the previous one was still unfinished. Multiple copies filled the core sets and VAC areas, and the Executive began to alarm and restart. The MIT Instrumentation Laboratory's post-flight analysis blamed "a high frequency train of counter increment requests" from the rendezvous radar's electronic coupling data units. The mission report put the loss at more than 10 percent; later accounts say about 15 percent.

Why had nobody caught it? The crew had done what the checklist said. The simulations used to train crews for the descent exercised procedures, but the radar switch was not wired to a computer in those sessions, so the interaction never appeared. The fault lay in the seams — between a radar switch position, a hardware interface, and an operating system that treated every pulse as top priority — and seams are what simulations built along functional lines tend to miss.

## Designed for overload

The most remarkable part of the story is what did not happen. The computer did not hang. Guidance and control were not lost. Each restart flushed the temporary pools, discarded lower-priority work and resumed the high-priority job from a safe point. The mission report's summary is almost anticlimactic: the guidance software performed well and the descent continued.

That outcome was not luck. It came from a design philosophy that treated **overload as an operating condition** rather than an exception. Priorities meant that low-priority work could wait so that high-priority work could run. Restart with protection meant that, rather than continuing with corrupted or incomplete state, the software resumed from a known-good point with the state vector intact. An honest interface meant that 1201 and 1202 reached the crew as priority alarms they had a vocabulary for. And preparation on the human side meant that the controllers had already worked out which executive alarms could be "go".

Margaret Hamilton, who led the MIT Instrumentation Laboratory's software effort and is widely credited with popularising the term "software engineering", has insisted that the alarms were the software doing its job. The priority displays and the restart mechanism were not added after the fact; they were part of the design. The software, she wrote in 2018, had to be ultra-reliable and also able to "detect an error and recover from it in real time". Apollo 11 was the proof that the approach could work when the unexpected arrived ten minutes before touchdown.

## What changed afterwards

The immediate fix was small. The cause was worked out overnight after the landing: a hardware engineer named George Silver recalled "cycle stealing" when the rendezvous radar switch was left in AUTO, and telemetry confirmed the switch's position. Before the ascent from the Moon, Flight Director Glynn Lunney told the crew to put the rendezvous radar switch in the manual position.

In the longer run, the episode became a founding example for real-time and safety-critical software. Priority-based scheduling, watchdog timers, protected restarts and the idea that a system should degrade gracefully instead of failing completely all belong to the same family of ideas. Martin, who was at MIT during the landing, recalled that the experience shaped the argument for retaining a priority-driven, asynchronous executive in later NASA software. Hamilton's team continued to develop the error-detection-and-recovery approach through Apollo and Skylab.

For the wider industry, the landing arrived in the same era as the coining of "software engineering" and the 1968 NATO conference that gave the field its name. Apollo 11 was the demonstration that deliberately engineered software could be trusted with lives when the requirements were ruthless and the tests were close to real.

## What we still get wrong

The familiar version says the guidance computer "malfunctioned" and almost caused the landing to be aborted. That gets it backwards. The computer did what it had been designed to do: it noticed it was overloaded, told the crew, shed the least important work, restarted, and kept flying the descent. The mission report records that guidance and control were not affected. An alarm that reliably means "I am shedding work, and I am still in control" is not a malfunction; it is a safety feature.

A second error is to call it a "checklist error" by Buzz Aldrin. The crew followed a procedure intended to leave the rendezvous radar ready in case of an abort. Later engineering accounts, notably Don Eyles's and Ars Technica's 2019 reconstruction, put the emphasis on the interface and its documentation: the computer could be flooded by a radar that was energised but not under its control, and neither the procedure nor the simulators made that consequence visible. Blaming the checklist is another way of not blaming the system design.

A third error is to imagine Hamilton's team fixing a bug during the landing. The flight software was woven into rope memory; it could not be patched at the last minute, and no patch was needed. The work that saved the landing had been done years earlier, in the decisions to make the Executive priority-driven and restartable and to design for overload deliberately. Prevention is invisible in the drama it prevents: the alarms are remembered, the design decisions that made them survivable are not.

## Evidence and uncertainty

The event is documented from several directions: the Apollo 11 Mission Report (1969), whose section 16.2.5 explains the executive-overflow alarms and the rendezvous radar's counter interrupts; the MIT Instrumentation Laboratory's "Exegesis of the 1201 and 1202 Alarms" (August 1969), written days after the landing; Eldon Hall's official history of the computer (1972); Fred Martin's recollection for the Apollo Lunar Surface Journal (1994); and Margaret Hamilton's later accounts.

Small uncertainties remain. The transcript gives the first alarm at 102:38:26, while the mission report's table places it at 102:39:02; the MIT exegesis gives approximate offsets from powered-descent initiation. The share of computational capacity lost is quoted variously as "more than 10 percent" and "about 15 percent", depending on assumptions about pulse rate and which cycles are counted. The full causal story was reconstructed after the landing, in overnight work by MIT and NASA staff, and depends partly on personal recollection. What would have happened if the overload had continued, or if the radar had been left in AUTO through the final approach, is not known: the crew were prepared to abort, and the margin between "restart" and "unrecoverable" was not quantified. The restarts worked, but they were not free. Each one cost time and discarded work, and the descent's success is a statement about a specific overload, not a guarantee for any overload.
