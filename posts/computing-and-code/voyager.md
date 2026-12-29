---
id: voyager
title: 'Voyager: Designing for Fifty Years'
author: Edmund Bennett
date: 2026-12-28
theme: computing-and-code
sub_theme: longevity
tags:
  - longevity
  - fault-tolerance
  - space
  - archival
summary: >-
  The two Voyager probes were built for a five-year tour of Jupiter and Saturn and are still
  returning data from interstellar space almost half a century later. Their longevity is not luck:
  it is the product of explicit design for graceful degradation, power margins, autonomous fault
  protection, and a cultural archive meant to outlast its makers.
image_url: '/assets/article-images/voyager.jpg'
image_caption: 'The Voyager Golden Record carried aboard both spacecraft. Image: Wikimedia Commons / NASA.'
references:
  - 'NASA Science (2026). Voyager: Where Are Voyager 1 and 2 Now? Mission status page, updated 17 April 2026.'
  - 'NASA/JPL (2025). NASA Turns Off 2 Voyager Science Instruments to Extend Mission. 5 March 2025.'
  - 'NASA/JPL (2026). NASA Shuts Off Instrument on Voyager 1 to Keep Spacecraft Operating. 17 April 2026.'
  - "NASA/JPL (2026). NASA Engineers Help Prolong Voyager 2's Science Mission. 4 August 2026."
  - 'Sagan, C., Drake, F. D., Druyan, A., Ferris, T., Lomberg, J. & Sagan, L. S. (1978). Murmurs of Earth: The Voyager Interstellar Record. Random House.'
  - 'Stone, E. C., Cummings, A. C., McDonald, F. B., Heikkila, B. C., Lal, N. & Webber, W. R. (2013). Science, 341(6142), 150-153.'
  - 'Gurnett, D. A., Kurth, W. S., Burlaga, L. F. & Ness, N. F. (2013). In Situ Observations of Interstellar Plasma with Voyager 1. Science, 341(6153), 1489-1492.'
---

## The mission that was not supposed to last

In the summer of 1977 two spacecraft left Cape Canaveral seventeen days apart. Voyager 2 went first, on 20 August; Voyager 1 followed on 5 September on a faster trajectory. The project had begun as Mariner Jupiter/Saturn 1977, a cut-down version of the cancelled "Grand Tour" of the outer planets. It was built for five years of work: Jupiter in 1979, Saturn in 1980 and 1981, and, if the hardware and money held, Uranus and Neptune for Voyager 2.

Each probe carried ten instrument sets and three radioisotope thermoelectric generators, turning the heat of decaying plutonium-238 into about 470 watts at launch. Their computers held roughly 70 kilobytes of memory between them. By the 2020s their transmitters were sending data across more than 20 billion kilometres at a few bits per second. Nothing in the charter said "fifty years", and the longevity was not an accident either. It came from generous power and thermal margins, redundant computers, conservative parts, software that could be changed from the ground, fault protection that could act alone, and an institution that kept the team alive.

## Fifty years in a paragraph

Voyager 1 reached Jupiter in March 1979 and Saturn in November 1980. Voyager 2 reached Jupiter in July 1979, Saturn in August 1981, Uranus in January 1986 and Neptune in August 1989. After Neptune, Voyager 2 turned south out of the ecliptic; Voyager 1 had already been sent north after Saturn, trading a final planet for a shorter path out of the solar system. Both crossed the termination shock - Voyager 1 in December 2004, Voyager 2 in August 2007 - and entered the heliosheath. Voyager 1 crossed the heliopause, where the solar wind gives way to interstellar plasma, on 25 August 2012; Voyager 2 followed on 5 November 2018. Voyager 1 is now more than 25 billion kilometres from Earth, about 170 times the Earth-Sun distance; radio signals take nearly a day each way.

The last decade has been a long goodbye to instruments. The cameras went off in 1989 and 1990, after Voyager 1's "family portrait" of the solar system on 14 February 1990. The plasma science instrument failed in 2007; the photopolarimeters, infrared and ultraviolet spectrometers, and planetary radio astronomy receivers followed between 1980 and 2008. In 2025 NASA turned off the cosmic ray subsystem on Voyager 1 and the low-energy charged particle instrument on Voyager 2; Voyager 1's low-energy charged particle instrument followed in April 2026. In 2026 the team performed an energy-saving manoeuvre nicknamed the "Big Bang" on both spacecraft, swapping groups of powered devices for lower-power alternatives while keeping the electronics warm. That bought enough margin to postpone the next instrument shutdown, on Voyager 2's cosmic ray subsystem, until 2028. In late 2026 Voyager 1 lost communications briefly in October and then science and engineering data in November; both were recovered.

As of late 2026, Voyager 1 still returns science from its magnetometer and plasma wave instrument, and Voyager 2 from those two plus its cosmic ray subsystem. Engineers think at least one instrument may keep working into the 2030s. They are careful not to promise it.

## Engineering for the long haul

Power is the clearest example of designing for the end at the beginning. The generators produce less every year: the plutonium decays with a half-life of about 87 years and the thermocouples degrade, so output falls by roughly 4 watts a year, about 0.8 per cent of the launch value. The decline is slow and predictable, so power engineers could plan decades ahead, agreeing with the science teams on the order in which instruments would be shut down. That agreement matters: when the choice is made in advance, by people not in the middle of a crisis, the mission can lose capabilities one at a time without losing the ability to operate at all.

The hardware was built for an environment that punishes complexity. Voyager's computers are simple, slow, and small, built with careful derating, shielding, redundancy where systems could be duplicated, and a preference for well-understood parts. The flight software is not frozen: it has been patched many times from the ground. In November 2023 Voyager 1 began sending back a repeating stream of nonsense after a chip in its flight data system failed. It took the team until April 2024 to work out a fix - move the formatting routine to another memory region and adjust the code to fit. With a round-trip light time of about 45 hours, every test took two days.

Fault protection is the layer beneath. By Neptune the round-trip light time was about eight hours, so the spacecraft had to look after itself. Its control software watches a small set of vital signs - power, temperature, attitude, computer health - and if something goes wrong it can switch to a backup computer, shed non-essential loads, re-aim the antenna at Earth, and execute a stored sequence that puts the spacecraft into a safe state until engineers respond. The rules are deliberately simple. Voyager's fault protection is not general-purpose artificial intelligence; it is a set of reflexes. Reflexes can be understood, reviewed, and predicted.

## The Golden Record

Voyager carried one thing that was not for the mission at all. Each spacecraft has a 12-inch gold-plated copper phonograph record in an aluminium case and a cover engraved with instructions for playing it and a map of fourteen pulsars that locates the Sun. The contents were chosen by a committee chaired by Carl Sagan, with Frank Drake, Ann Druyan, Timothy Ferris, Jon Lomberg, and Linda Salzman Sagan among its members, and documented in the 1978 book Murmurs of Earth. It holds 115 images encoded as analogue waveforms, greetings in 55 languages, the sounds of Earth - surf, wind, birds, whales, a heartbeat, laughter, a kiss, tools, trains - and about 90 minutes of music from Bach and Beethoven to Chuck Berry and Blind Willie Johnson's "Dark Was the Night".

The record is usually described as a message to aliens. It can also be read as the mission's longest design horizon: an artefact built to outlast the spacecraft, its power, and its makers. Designing for that meant asking who the reader would be, what shared knowledge could serve as a Rosetta Stone - the hydrogen atom's hyperfine transition, the pulsar map, the diagrams on the cover - and how to represent a civilisation in a small set of artefacts. Whatever one thinks of the selection, the exercise is a model of stewardship: an interface for someone who will never meet the designers.

## What longevity required

Voyager's longevity was not one trick but a stack of decisions that reinforced one another.

Margins. Power, thermal, propellant, and communications margins were built in when margins were cheap, and protected by discipline. The mission did not spend its reserves on early science when it might need them later. The discovery that some instruments could run with less heater power was not luck; it came from engineers questioning a margin set conservatively decades earlier.

Redundancy and simplicity. Computers had backups where backups were possible; fault-response rules were small enough to hold in the head; the spacecraft was designed to survive failures, not to be optimally efficient.

Autonomy with a leash. Fault protection could act alone because it had to, but its actions were bounded and meant to leave the spacecraft in a state from which ground controllers could recover it. Autonomy protected the option to get help; it did not replace it.

Reversibility. Reprogrammable memory meant a design error, a failed chip, or a new understanding of the environment could be answered with new code. Weeks of simulation before sending a patch, one change at a time where possible, kept the spacecraft alive through fixes nobody could have planned.

Institutions. The least visible margin is the team: a small, stable group at the Jet Propulsion Laboratory with deep documentation and a culture of caution. NASA's operations budget for both spacecraft - a few million dollars a year - has been sustained. When instruments were turned off in 2025 and 2026, the team was executing a plan years in the making.

## What we still get wrong

The story is often told as a lesson in building things to last, in the lazy version that says they built it well in the 1970s and it just kept going. That misses almost everything useful.

First, longevity was a set of choices, not a property of the era. The same laboratory built spacecraft that failed, and many missions have ended early for reasons of power, thermal design, or cost. Voyager's survival is evidence that explicit design for graceful degradation works. The question worth asking of any long-lived system is not "why did it last?" but "which decisions bought the extra decades?"

Second, graceful degradation beats fragile optimality. Voyager has lost seven of its ten instrument sets and is still doing unique science because it was designed to be useful at each stage of decline, not only at full capability. Systems designed on the assumption that everything works are fragile; systems that know how to lose functions and keep working are resilient. That means deciding in advance what matters most and spending the least important things first.

Third, autonomy must be legible. Voyager's fault protection worked because its rules were simple and its state space small. The more distant and fragile a system, the more its reflexes should be simple enough to audit and predict.

Fourth, stewardship is part of engineering. The Golden Record, the power plan, the documentation, and the shutdown sequence are forms of care for something beyond the current mission. Good engineers think about the end-of-life of their systems, what they leave behind, and who will have to read the instructions.

Finally, survivorship. Voyager is one data point. It benefited from generous reserves, a modest data rate, a relatively benign environment after Jupiter, a sustained operations budget, and skilled attention. The lesson is not "build it and it will last", but "if you want it to last, design for the end from the beginning, and keep caring for it long after the launch party".

## Evidence and uncertainty

The timeline is well documented: launches on 20 August and 5 September 1977; the planetary encounters; the heliopause crossings on 25 August 2012 and 5 November 2018, established from particle, plasma, and magnetic-field measurements and, for Voyager 1, confirmed by plasma-wave observations published in 2013. Distances and light times are known to small uncertainty from radio tracking. The power budget is an engineering estimate revised repeatedly as the team learned how the generators and heaters actually performed; the 2026 "Big Bang" produced a better result than predicted, which is why the next instrument shutdown slipped. NASA's mission updates are the primary public record for the 2025 and 2026 shutdowns, and that manoeuvre is recent enough that its long-term effects are still being assessed.

The Golden Record's contents are documented in Murmurs of Earth, but the selection was a human judgment shaped by its committee's tastes and assumptions; it is not a neutral census of Earth. What remains uncertain is which component will fail next, how much power will be left after another year of heater management, and how long the hardware can tolerate the cold. Projections of operation into the 2030s are extrapolations from a spacecraft that has already outlived every original expectation. As of late 2026, Voyager 1 is still transmitting science and engineering data, and both spacecraft are expected to keep going while the power lasts. Then they will fall silent. The records will remain.
