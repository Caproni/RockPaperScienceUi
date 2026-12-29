---
id: fusion-after-ignition
title: 'Fusion After Ignition: What NIF Did and Did Not Prove'
author: Edmund Bennett
date: 2026-12-28
theme: physics
sub_theme: energy
tags:
  - fusion
  - energy
  - plasma
  - systems-engineering
summary: >-
  On 5 December 2022, the National Ignition Facility produced more fusion energy than the laser energy that reached its target.
  That was a genuine scientific milestone, but it was not wall-plug breakeven, and it leaves the harder problems of repetition, tritium breeding, materials and cost largely unsolved.
image_url: '/assets/article-images/fusion-after-ignition.jpg'
image_caption: 'Exterior patio of the National Ignition Facility, where laser fusion ignition was achieved. Image: Wikimedia Commons / LLNL.'
references:
  - 'Abu-Shawareb, H. et al. (2024). Achievement of Target Gain Larger than Unity in an Inertial Fusion Experiment. Physical Review Letters.'
  - 'Hurricane, O. A. et al. (2024). Energy Principles of Scientific Breakeven in an Inertial Fusion Experiment. Physical Review Letters.'
  - 'Kritcher, A. L. et al. (2024). Design of the first fusion experiment to achieve target energy gain G > 1. Physical Review E.'
  - 'Zylstra, A. B. et al. (2022). Burning plasma achieved in inertial fusion. Nature.'
  - 'ITER Organization (2024). New baseline to prioritize robust start to exploitation. ITER Organization.'
  - "UKAEA (2024). Fusion research facility JET's final tritium experiments yield new energy record. UK Atomic Energy Authority."
  - 'Grulke, O. et al. (2024). Overview of the first Wendelstein 7-X long pulse campaign with fully water-cooled plasma facing components. Nuclear Fusion.'
  - 'Bannmann, S. et al. (2026). Tokamak level performance in the optimized stellarator Wendelstein 7-X with stable peaked density profiles. Physical Review E.'
  - 'Abdou, M. et al. (2015). Blanket/first wall challenges and required R&D on the pathway to DEMO. Fusion Engineering and Design.'
  - 'Zinkle, J. A. & Was, G. S. (2013). Materials challenges in nuclear energy. Acta Materialia.'
  - 'National Academies of Sciences, Engineering, and Medicine (2021). Bringing Fusion to the U.S. Grid. The National Academies Press.'
---

## The number everyone remembers

On 5 December 2022, an experiment at the National Ignition Facility in Livermore, California, did something no controlled fusion experiment had done. It delivered 2.05 megajoules of laser energy to a peppercorn-sized target and released about 3.15 megajoules of fusion energy: a target gain of roughly 1.5. The Department of Energy announced the result eight days later, and the peer-reviewed account appeared in _Physical Review Letters_ in February 2024. Later shots reached 3.88 and about 5.2 megajoules, with target gains approaching 2.4.

The figures are easy to reverse, and some retellings do: the shot did not produce 2.05 megajoules from 3.15 megajoules of laser light. It was the other way round. More important than the direction of the ratio is what it measures. The 2.05 megajoules was the ultraviolet laser energy arriving at the target, not the energy drawn from the grid, nor the electricity that could be sold. Target gain is fusion energy out divided by laser energy in: a genuine plasma-physics milestone, not a statement that fusion has become an energy source.

Public discussion compresses several thresholds into one word: "breakeven." Scientific breakeven at the target compares fusion yield with energy delivered to the fuel. Engineering breakeven would mean fusion energy exceeds the energy needed to drive the whole machine; wall-plug breakeven would mean the plant sends out more electricity than it takes in. NIF crossed the first threshold. It is far from the third, and the gap is not a matter of scaling up one clever target.

## What a hohlraum can and cannot do

NIF is an indirect-drive inertial confinement experiment. Its 192 laser beams, frequency-tripled to ultraviolet, enter a small cylindrical can called a hohlraum through holes in its ends. The laser energy heats the inner walls, which convert it into a bath of X-rays. Those X-rays ablate the outer layer of a fuel capsule suspended inside the hohlraum, and the recoil drives the capsule inward at hundreds of kilometres per second. A shell of frozen deuterium and tritium is compressed and heated until a hot spot forms, fusion begins, and alpha particles deposit enough energy to keep the burn going.

The December 2022 shot used a capsule about two millimetres across with a high-density carbon ablator, building on a design that had already produced a burning plasma in 2021. Laser pulses were shaped in time, balanced across 192 beams, aimed at a target with tolerances measured in microns, and diagnosed while the hohlraum destroyed itself. For a fraction of a nanosecond, the capsule became a tiny star.

Then the engineering ledger begins. NIF's flashlamp-pumped neodymium glass laser is not an efficient power driver. It draws roughly 300 to 400 megajoules from the grid to produce the 2.05-megajoule ultraviolet pulse, so a target gain of 1.5 corresponds to an overall wall-plug gain of roughly one per cent, before converting any fusion heat into electricity. The 3.15 megajoules of fusion yield is thermal energy; at a thermal-to-electric conversion efficiency of about a third, it would be about one megajoule of electricity, against hundreds consumed. NIF is a research facility, firing roughly once or twice a day; an inertial fusion power plant would need about ten shots per second.

That repetition rate changes the problem. A plant would need a target factory making perhaps a million capsules a day at pennies each, lasers or other drivers that survive continuous firing, a chamber that clears debris between shots, and a tritium recovery system for unburned fuel. NIF's targets contain expensive machined hohlraums and diamond capsules. They are experiments, not commodities. A larger laser would not fix those constraints; a different industrial system would.

## Tokamaks: gain in the plasma, not in the plant

Magnetic confinement takes the opposite approach. Instead of compressing a tiny capsule for a nanosecond, a tokamak holds a low-density deuterium-tritium plasma in a doughnut-shaped magnetic field for seconds or longer. The hot plasma is confined by superconducting coils, heated by neutral beams or radio-frequency waves, and kept away from the walls by a magnetic cage. The figure of merit is the fusion triple product: density, temperature and confinement time. The ready-made comparison is JET, the European tokamak at Culham in Britain.

JET's 1997 campaign produced 16 megawatts of fusion power from 24 megawatts of heating, a plasma gain of 0.67, and set records that stood for decades. In 2021 it released 59 megajoules over five seconds. In its final deuterium-tritium campaign, a pulse on 3 October 2023 produced 69 megajoules over 5.2 seconds from about 0.2 milligrams of fuel, announced in February 2024. That is roughly the energy in two kilograms of coal, but still less than the heating power put into the plasma. JET was never designed to generate electricity, breed tritium or run continuously. Its final campaign tested operating scenarios and exhaust handling that ITER will need.

ITER, under construction at Cadarache in France, is meant to make the next step: roughly 500 megawatts of fusion power from 50 megawatts of heating, a plasma gain of ten, sustained for several hundred seconds. Under the revised baseline adopted in 2024, research operations are scheduled for 2034 and deuterium-tritium operation for 2039; the rebaseline added several billion euros to the project. Even if ITER hits its targets, it will not generate electricity. It is a physics and engineering experiment with no turbine or fuel cycle of its own. A plasma gain of ten is not plant gain; magnets, cryogenics, pumps, heating and cooling all consume power.

Stellarators offer a different bargain. A tokamak drives a large toroidal current in the plasma, which makes the magnetic field but also makes the plasma vulnerable to sudden disruptions. A stellarator generates the confining field entirely with external coils, whose complicated three-dimensional shapes twist the field without a large current. That promises steady operation with less risk of disruption, at the cost of coils that are difficult to build, tight access for maintenance and complex plasma behaviour. Wendelstein 7-X in Greifswald, Germany, is the largest test. In 2023 it held a plasma for eight minutes and coupled 1.3 gigajoules of heating energy; in 2024 it set a stellarator triple-product record sustained for 1.9 seconds, comparable to tokamaks of similar size. That is impressive plasma physics, not yet a reactor, and it does not show that stellarators are cheaper or easier to maintain.

## The fuel cycle is the reactor

The easiest fusion reaction on Earth is deuterium plus tritium, producing a helium-4 nucleus and a 14.1 MeV neutron. Deuterium is abundant in seawater. Tritium is not: it is radioactive, with a half-life of 12.3 years, occurs naturally only in traces, and comes mainly from fission reactors. Civilian stocks are measured in kilograms, not the tonnes a fusion fleet would need.

A fusion plant must therefore breed its own tritium. The standard design surrounds the plasma with a blanket containing lithium, where neutrons drive reactions such as lithium-6 plus a neutron giving tritium and helium-4. A blanket also needs a neutron multiplier, often beryllium, to keep the tritium breeding ratio above one after losses, plus extraction and purification systems that process hot, irradiated material without leaking. Tritium permeates metals, is retained in plasma-facing components and is a radiation hazard. ITER will test several blanket concepts, but no fusion device has demonstrated a closed tritium fuel cycle at power-plant scale. A plant that cannot breed its fuel is not a commercial energy source; it is an expensive way of consuming a scarce isotope.

The neutrons are also the materials problem. In a deuterium-tritium plasma, roughly four-fifths of the fusion energy leaves as 14.1 MeV neutrons, compared with about 2 MeV in fission reactors. Fusion neutrons displace atoms in the first wall and blanket, produce helium and hydrogen by transmutation, and activate the structure itself. Materials must survive intense heat fluxes, neutron damage measured in displacements per atom, and corrosion from lithium-containing coolants, while remaining weldable and repairable. Tungsten, reduced-activation ferritic-martensitic steels and silicon carbide composites are candidates, but the irradiation database at fusion-relevant energies and doses is thin. ITER will not reach the fluence a commercial plant would accumulate; a dedicated irradiation facility is still being built. Remote maintenance is not an afterthought: components near the plasma will be radioactive and must be replaced by machines.

## Capital, repetition and the long road

Fusion is capital-intensive, with cheap fuel and no operational carbon emissions. Its economics depend on construction cost, the cost of capital, capacity factor, licensing and maintenance, not just plasma performance. ITER's delays are a reminder that integrating a fusion device is itself a research problem; its construction cost is measured in tens of billions of euros, and its schedule has slipped repeatedly. A 2021 National Academies report argued that the United States should aim for a fusion pilot plant in the mid-2030s to 2040s. Private companies now promise smaller, faster machines, often using high-temperature superconducting magnets or alternative concepts. Some approaches are scientifically serious; none has yet delivered fusion electricity to a grid.

Fusion has real attractions: no long-lived high-level waste comparable to spent fission fuel, no risk of a runaway chain reaction, a fuel supply that could be effectively inexhaustible if breeding works, and high-temperature heat for industry as well as electricity. It is not waste-free: activated structural materials and tritium are radiological hazards requiring careful management. It is not inevitably cheap: plants may be large, complex and expensive to finance. And it is not around the corner. The NIF result proves the plasma physics can work. The remaining problems sit where energy systems are actually built: lasers that fire continuously, targets that cost almost nothing, blankets that breed fuel, materials that survive neutrons, and a construction budget someone will fund.

## Evidence and uncertainty

The 2022 NIF shot is now well documented. Peer-reviewed measurements report a fusion yield of about 3.15 megajoules from 2.05 megajoules of 351-nanometre laser light, with a target gain of 1.5 plus or minus 0.1. The 3.1-megajoule figure in some papers is the same result rounded or calculated slightly differently. Later yields of 3.88 and 5.2 megajoules are reported in 2024 publications; the 5.2-megajoule shot used 2.2 megajoules of laser light. The 300 to 400 megajoules drawn from the grid is an estimate of NIF's power-conditioning demand, not a metered figure for every shot.

There is also legitimate debate about how to define ignition and gain. Target gain compares yield with laser energy at the target; capsule gain compares it with energy absorbed by the capsule; engineering gain compares it with the energy needed to drive the laser. These are not interchangeable. JET's 69-megajoule pulse was not a net-energy result, and ITER's Q of ten is a design target, not yet demonstrated; its 2034 and 2039 dates may slip again. W7-X's long pulses and triple-product record are important for stellarator physics, but they do not establish reactor viability.

The largest uncertainties are not about whether deuterium-tritium plasma can burn. They concern tritium breeding ratios, tritium losses, materials under fusion neutrons, the reliability and cost of repetitive drivers, and the economics of a first-of-a-kind plant. No fusion experiment has produced net electricity, and no one knows which approach, if any, will become commercially competitive. What can be said is narrower and still significant: a controlled fusion target can release more energy than the laser energy delivered to it.

The temptation after a result this dramatic is to tell a story of inevitability in either direction: fusion is solved, or fusion is a perpetual disappointment. The evidence supports neither. The physics has cleared a barrier that once looked forbidding; the engineering has not yet cleared the barriers that matter for a power plant.
