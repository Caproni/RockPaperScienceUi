---
id: landauer-shannon
title: 'Landauer, Shannon, and the Thermodynamics of Information'
author: Edmund Bennett
date: 2026-12-28
theme: mathematics
sub_theme: information-theory
tags:
  - information-theory
  - thermodynamics
  - computation
  - energy
summary: >-
  Shannon gave information a unit, and Landauer asked what it costs to erase. Their answer — at
  least kT ln 2 of heat per forgotten bit — sits far below the electricity bill of today's data
  centres, which is exactly what makes it worth understanding.
image_url: '/assets/article-images/landauer-shannon.jpg'
image_caption: 'Claude Shannon, founder of information theory. Image: Wikimedia Commons.'
references:
  - 'Shannon, C. E. (1948). A Mathematical Theory of Communication. Bell System Technical Journal, 27(3), 379–423; 27(4), 623–656.'
  - 'Landauer, R. (1961). Irreversibility and Heat Generation in the Computing Process. IBM Journal of Research and Development, 5(3), 183–191.'
  - 'Bennett, C. H. (1973). Logical Reversibility of Computation. IBM Journal of Research and Development, 17(6), 525–532.'
  - 'Szilard, L. (1929). On the decrease of entropy in a thermodynamic system by the intervention of intelligent beings. Zeitschrift für Physik, 53, 840–856.'
  - 'Maxwell, J. C. (1871). Theory of Heat. Longmans, Green.'
  - 'Bennett, C. H. (1987). Demons, Engines and the Second Law. Scientific American, 257(5), 108–116.'
  - 'Landauer, R. (1991). Information is Physical. Physics Today, 44(5), 23–29.'
  - "Bérut, A. et al. (2012). Experimental verification of Landauer's principle linking information and thermodynamics. Nature, 483, 187–189."
  - 'Norton, J. D. (2011). Waiting for Landauer. Studies in History and Philosophy of Modern Physics, 42(3), 184–198.'
  - 'International Energy Agency (2025). Energy and AI. Paris: IEA.'
  - 'Masanet, E. et al. (2020). Recalibrating global data center energy-use estimates. Science, 367(6481), 984–986.'
  - 'Shehabi, A. et al. (2024). 2024 United States Data Center Energy Usage Report. Lawrence Berkeley National Laboratory.'
---

## Two papers about a bit

In 1948, Claude Shannon, then at Bell Telephone Laboratories, published a paper that turned "information" from a vague synonym for news into a quantity that could be measured, compressed, and sent reliably. In 1961, Rolf Landauer, at IBM's research laboratory in Yorktown Heights, published a much shorter paper asking a different question: what does it cost, in heat, to perform a logical operation? The answers to the two questions were eventually welded together into a principle that now bears Landauer's name: erasing one bit of information dissipates at least kT ln 2 of energy, where k is Boltzmann's constant and T is the temperature.

At room temperature that is about 2.9 × 10⁻²¹ joules — unimaginably small, roughly the kinetic energy of a single air molecule. Yet the principle has become unexpectedly relevant in the age of AI. Data centres consume hundreds of terawatt-hours of electricity a year, and a growing share of that is spent on models built out of bits. It is tempting to invoke Landauer's name as a hard physical ceiling on the energy of computation, and equally tempting to dismiss him as irrelevant because real chips miss his bound by many orders of magnitude. Both reactions miss the point. Landauer tells us what is fundamental; Shannon tells us what "a bit" means; and the gap between the bound and the electricity bill measures how much of our computing is still an engineering choice rather than a law of nature.

## Shannon gives information a unit

Shannon's paper, "A Mathematical Theory of Communication," appeared in two instalments in the _Bell System Technical Journal_ in 1948. Its radical move was to ignore meaning. A message is a selection from a set of possible messages, and the amount of information it carries measures how much uncertainty that selection resolves. If a source emits symbols with probabilities p, the uncertainty per symbol is the entropy H = −Σ p log₂ p, measured in bits — a term suggested by Shannon's Bell Labs colleague John Tukey.

From that definition flowed two theorems that still define the field. The source-coding theorem says that a source of entropy H bits per symbol can be compressed to just above H bits per symbol and no further without loss. The noisy-channel coding theorem says that a channel has a capacity C, and that for any rate below C there exist coding schemes that make the error probability as small as one likes; above C, reliable communication is impossible. Together they separated two things that had been muddled: what a message contains, and how much redundancy a noisy channel requires. Shannon's proof of the second theorem was non-constructive — it showed that randomly chosen codes work on average, without saying how to build or decode one. Building codes that approach the capacity is the story of error-correcting codes, Hamming's included.

## Maxwell's demon and Szilard's engine

The physics of information had been uneasy since James Clerk Maxwell proposed his demon in the 1860s. A tiny intelligent being, stationed at a hole in a partition between two gases, might let fast molecules through one way and slow ones the other, creating a temperature difference and extracting work from a single heat bath. In 1929 Leo Szilard reduced the puzzle to its simplest form: a box containing one molecule, a piston, and an observer. The observer measures which half of the box the molecule occupies, traps it with a partition, and lets it expand against the piston, extracting kT ln 2 of work. Intelligence seems to have turned information into free energy, violating the second law of thermodynamics.

For decades the proposed resolutions focused on the act of measurement — perhaps it costs energy to look at the molecule. The answer that stuck came from Landauer and Bennett and was sharpened in the 1980s: measurement itself can be performed reversibly. The cost lies elsewhere. The observer's result is stored in memory; before the cycle can repeat, that memory must be reset, and resetting a bit whose value is not retained is a logically irreversible act that sends at least kT ln 2 of heat into the environment. The demon's apparent profit is exactly cancelled by the price of forgetting. The second law survives, but only once information is treated as a physical quantity.

## Landauer's price

Landauer's 1961 paper, "Irreversibility and Heat Generation in the Computing Process," asked why computing produces heat. The obvious answers — current flowing through resistance, mechanical friction, the energy of switching — did not satisfy him, because each was in principle avoidable. What could not be avoided, he argued, was logical irreversibility. A logical operation is reversible if its inputs can be recovered from its outputs. Erasing a bit — setting it to zero regardless of its prior value — is the starkest irreversible case: two distinct logical states are mapped to one.

Landauer's argument was thermodynamic. Before the erasure the bit carries one bit of entropy, a factor of two in the number of possible logical states; afterwards it carries none. If the device is in contact with a heat bath at temperature T, the second law requires that the entropy lost from the logical state be compensated by entropy exported to the bath. For each erased bit that means a minimum heat of kT ln 2, about 2.9 × 10⁻²¹ joules at 300 kelvin, or roughly 0.018 electronvolts. The bound applies per logically irreversible operation, not per transistor and not per clock cycle. A computation that discards no information is not forbidden from being dissipationless; a computation that throws a bit away is charged a fixed fee.

## Bennett's reversible detour

Charles Bennett, Landauer's colleague at IBM, asked in 1973 whether real computation must throw information away. His paper "Logical Reversibility of Computation" showed that any computation that can be done by an ordinary Turing machine can be done by a reversible one whose every step is one-to-one. The catch is that a reversible machine cannot simply discard its intermediate work; it must keep it, and the accumulated history — Bennett called it garbage — grows with each step. His way around this was a trick now known as compute-copy-uncompute: run the computation forward, copy the answer, then run the whole computation backward to recover the input, leaving only the copied answer to be erased. The cost of the computation itself can be made arbitrarily small in principle; the only unavoidable Landauer cost is erasing the answer, and if the answer is kept, even that is deferred. Bennett's later reviews connected this to Maxwell's demon and helped make the thermodynamics of information standard physics.

The practical moral is easy to overstate. Reversible computation is possible in principle, but it demands that machines keep their history and that switching happen slowly enough to stay near equilibrium — slower than leakage currents care for. Real processors are overwhelmingly irreversible: they overwrite registers, collapse gate outputs, refresh memory. That is why a modern chip dissipates a great deal of heat without violating Landauer. The principle is a lower bound on the price of forgetting, not an engineering specification for a laptop.

## What this means for AI and data centres

Put the numbers side by side and the scale gap is staggering. Erasing a terabyte of bits at Landauer's rate costs roughly 2.3 × 10⁻⁸ joules in principle. A single modern logic gate's switching event costs closer to an attojoule or a femtojoule, hundreds to hundreds of thousands of times kT ln 2; fetching a bit from off-chip DRAM costs picojoules, hundreds of millions of times more. Most of a data centre's electricity never reaches a transistor's logical operation at all: it is spent moving data between memory and processor, converting and regulating power, running fans and chillers, and sitting in leakage current. The Boltzmann limit on how sharply transistors switch — at least about 60 millivolts per decade of current at room temperature — puts a floor under supply voltage, and so under the energy per operation of conventional CMOS, far above Landauer's bound.

The stakes are no longer only philosophical. The International Energy Agency estimated in 2025 that data centres consumed about 415 terawatt-hours in 2024, roughly 1.5 per cent of the world's electricity, and projected consumption to more than double to around 945 terawatt-hours by 2030, about as much as Japan uses today. A Lawrence Berkeley National Laboratory report put United States data-centre use at 176 terawatt-hours in 2023 and projected 325 to 580 by 2028. Much of the projected growth is attributed to AI: training large models and serving billions of queries, each of which multiplies matrices and streams weights through memory. For a while, efficiency kept data-centre energy nearly flat even as traffic soared: Masanet and colleagues estimated that global data-centre energy use grew only modestly between 2010 and 2018 despite rapid growth in workloads, as hyperconverged hardware, better cooling, and large cloud facilities improved efficiency. That decoupling now looks fragile.

Landauer's principle helps frame what is and is not at stake. It is not a reason to expect AI's energy bill to hit a wall soon; the erasure bound is many orders of magnitude below present costs, and incremental engineering will not run into it this century. It is a reminder that "the energy cost of a bit" is layered: a thermodynamic floor, a device-physics floor set by switching and error rates, and a systems cost set by memory hierarchies and cooling. The deeper lesson of reversible computing is that if computation keeps growing while energy supply does not, eventually the way to square the circle is to stop discarding so much information — through reversible logic, better locality, or architectures that keep data where they are used. The energy problem of AI is not that erasure is expensive; it is that everything around the bit is.

## Evidence and uncertainty

Shannon's theorems and the mathematics of entropy and capacity are not in dispute. Landauer's principle is widely accepted and has been tested directly: in 2012, Antoine Bérut and colleagues trapped a colloidal particle in a double-well optical potential, erased one bit of logical state, and measured the heat released. At slow erasure speeds the heat approached kT ln 2, matching the bound; at faster speeds it exceeded it. The experiment confirmed the principle in a carefully controlled classical system, though not for every possible protocol.

The principle's foundations are still debated. John Norton and others have argued that it cannot be derived from the second law plus the laws of mechanics alone, and that claims about the entropy cost of "logical irreversibility" smuggle in assumptions about how an agent operates on a memory. Defenders respond that the principle is a theorem about a well-defined class of procedures — erasing a bit in contact with a bath — and that the assumptions hold for any physical memory. The consensus among practitioners is that the bound is genuine for logically irreversible erasure; the disagreement is about how much metaphysics it carries.

The energy numbers are softer. The IEA's estimate and its doubling projection are modelling exercises with wide scenario ranges; studies draw the boundary of "data centre" differently and rely on incomplete industry reporting. The finding that efficiency decoupled energy from traffic between 2010 and 2018 is a retrospective estimate, and the trend has changed since. What is not uncertain is the order of magnitude: erasing a bit costs about 10⁻²¹ joules in principle, while the real electricity bill of computation is many orders of magnitude larger and is dominated by moving and managing data rather than by the logical act of forgetting.
