---
id: quantum-error-correction
title: 'Quantum Computing After the Hype: Error Correction as the Real Milestone'
author: Edmund Bennett
date: 2026-12-28
theme: physics
sub_theme: quantum
tags:
  - quantum
  - error-correction
  - computability
summary: >-
  The important quantum-computing news is not another qubit-count record but the first
  convincing demonstrations that error correction improves as systems grow. Below-threshold
  logical qubits are a genuine milestone, yet they remain far from the machines needed to
  threaten public-key cryptography.
image_url: '/assets/article-images/quantum-error-correction.jpg'
image_caption: 'A quantum processor used in error-correction experiments. Image: Wikimedia Commons.'
references:
  - 'Shor, P. W. (1994). Algorithms for Quantum Computation: Discrete Logarithms and Factoring. Proceedings of the 35th Annual IEEE Symposium on Foundations of Computer Science, 124–134.'
  - 'Grover, L. K. (1996). A Fast Quantum Mechanical Algorithm for Database Search. Proceedings of the 28th Annual ACM Symposium on Theory of Computing, 212–219.'
  - 'Kitaev, A. Yu. (2003). Fault-Tolerant Quantum Computation by Anyons. Annals of Physics, 303(1), 2–30.'
  - 'Google Quantum AI (2023). Suppressing quantum errors by scaling a surface code logical qubit. Nature, 614, 676–681.'
  - 'Google Quantum AI and Collaborators (2025). Quantum error correction below the surface code threshold. Nature, 638, 920–926 (published online 9 December 2024).'
  - 'Reichardt, B. W. et al. (2024). Demonstration of Quantum Computation and Error Correction with a Tesseract Code. arXiv:2409.04628.'
  - 'Bravyi, S. et al. (2024). High-Threshold and Low-Overhead Fault-Tolerant Quantum Memory. Nature, 627, 778–782.'
  - 'Gidney, C. & Ekerå, M. (2021). How to Factor 2048 Bit RSA Integers in 8 Hours Using 20 Million Noisy Qubits. Quantum, 5, 433.'
  - 'Gidney, C. (2025). How to Factor 2048 Bit RSA Integers with Less Than a Million Noisy Qubits. arXiv:2505.15917.'
  - 'National Institute of Standards and Technology (2024). FIPS 203, 204 and 205: Post-Quantum Cryptography Standards.'
  - 'National Institute of Standards and Technology (2026). Transition to Post-Quantum Cryptography Standards. NIST Internal Report 8547.'
---

## The fragile qubit

A classical bit is a switch. A qubit is a continuous quantum state that must remain coherent long enough to be manipulated, entangled and read out. Coherence is fragile. Qubits relax toward their ground state, lose their phase relationship with the environment, pick up noise from control electronics, and interact with neighbours they were not meant to touch. Two-qubit gate errors on leading platforms are commonly between a tenth of a percent and one percent. Measurement is imperfect, and some errors are correlated: a stray pulse or a high-energy particle can upset many qubits at once.

This is why qubit counts mislead. Adding physical qubits to a noisy machine adds more places for noise to enter. A device with a thousand mediocre qubits is not automatically more useful than one with a hundred slightly better ones. The central engineering question is whether quantum information can be encoded redundantly so that errors are detected and corrected faster than they accumulate, and adding more physical qubits makes the logical qubit better rather than worse.

Quantum error correction is harder than the classical version because the no-cloning theorem forbids copying an arbitrary unknown quantum state. One cannot store three copies and take a majority vote. A logical qubit is instead spread across many physical qubits in an entangled code, while ancilla qubits measure parity checks, or syndromes, that reveal whether an error occurred without revealing the encoded information. A classical decoder interprets the syndrome history and chooses a correction; the data qubits are not directly inspected until readout.

The most studied code is the surface code, introduced in the late 1990s and developed by Alexei Kitaev and others. Data qubits sit on a square grid with measurement qubits between them; local parity checks are measured repeatedly; the resulting pattern of defects is decoded. A surface code of distance _d_ uses on the order of 2d² physical qubits per logical qubit: 17 for d = 3, 49 for d = 5, 97 for d = 7. Distance measures how many physical errors the code can tolerate. If the physical error rate is below a threshold, the logical error rate falls exponentially as distance grows.

## The threshold, at last

For years, experiments sat on the wrong side of that conditional. Adding qubits made the logical error rate worse, or barely better, because the physical components were not clean enough and syndrome measurement introduced its own faults. In 2023, Google Quantum AI reported a distance-5 surface code on a 72-qubit chip that modestly outperformed a distance-3 code: 2.914 percent versus 3.028 percent logical error per cycle. The improvement was historic, but the suppression factor was only about 1.04 per distance step: the system was, at best, skating along the threshold.

In December 2024, Google published the result that changed the picture. Using its 105-qubit Willow processor, the team ran distance-5 and distance-7 surface codes with a real-time decoder. Increasing the distance by two suppressed the logical error rate by a factor of Λ = 2.14 ± 0.02. The distance-7 logical qubit, encoded in 101 physical qubits, reached 0.143 percent ± 0.003 percent error per cycle. Its lifetime exceeded that of the best physical qubit by a factor of 2.4, so the experiment was operating on the correct side of both the threshold and the break-even point.

The caveats matter. This was a memory experiment, not a fault-tolerant algorithm. The logical qubit was protected while stored and repeatedly checked; logical gates, magic-state preparation and routing many logical qubits are separate problems. An error rate of 0.143 percent per cycle is far from the 10⁻¹⁰ or lower that large algorithms would need. Suppression by a factor of two per distance step means reaching such rates requires much larger codes, more qubits, more decoding bandwidth, and control electronics that do not drown the device in heat and crosstalk. The result proves the curve can bend downward. It is not a finished computer.

Other approaches explore different trade-offs. In 2024, Microsoft and Quantinuum used a tesseract subsystem colour code on a 56-qubit trapped-ion machine to encode four logical qubits in 16 physical qubits each, creating up to twelve logical qubits and demonstrating repeated error correction alongside computation. An entangled twelve-logical-qubit state showed a circuit error rate about 22 times lower than the corresponding physical circuit. But the code has distance four, and trials in which uncorrectable errors were detected were rejected, with at least half accepted. Post-selection is not real-time fault tolerance. Meanwhile, IBM researchers have proposed quantum low-density parity-check codes with lower overhead: a 2024 paper by Sergey Bravyi and colleagues described codes preserving twelve logical qubits for ten million syndrome cycles using 288 physical qubits at a 0.1 percent physical error rate, where a surface code would need more than 4,000. These require non-local connectivity and more complex decoding, and have not been demonstrated at that scale. The surface code is not the only possible architecture; the field is a contest of codes, decoders, connectivity and hardware.

## What Shor does and does not break

The reason the world pays for quantum computing is not error correction. It is algorithms. In 1994 Peter Shor showed that a quantum computer could factor large integers and compute discrete logarithms in polynomial time. That result is revolutionary because those problems underpin most public-key cryptography: RSA, Diffie-Hellman key exchange, and elliptic-curve cryptography. A sufficiently large, fault-tolerant quantum computer running Shor's algorithm would break them, not by brute force but by quantum interference and the Fourier transform over a cyclic group.

That sentence contains an enormous conditional. The machine must be large enough and reliable enough to run billions of controlled operations. In 2021 Craig Gidney and Martin Ekerå estimated that factoring a 2048-bit RSA integer in about eight hours would require roughly twenty million noisy physical qubits under plausible assumptions, using about six thousand logical qubits and billions of Toffoli gates. A 2025 preprint by Gidney reduces the requirement to under a million noisy qubits and a run time of under a week, still with roughly 1,600 logical qubits. These are engineering roadmaps, not imminent capabilities, and they depend on hardware assumptions. But they show why cryptographers cannot wait for the first large machine before migrating.

The threat is not uniform. Shor's algorithm attacks public-key schemes built on factoring and discrete logarithms. It does not break symmetric ciphers such as AES in the same catastrophic way. Lov Grover's 1996 search algorithm gives a quadratic speed-up for unstructured search: finding a key among 2ⁿ possibilities takes about 2^(n/2) quantum queries instead of 2ⁿ. That effectively halves the security level of an n-bit symmetric key, so AES-256 retains roughly 128 bits of quantum security under Grover; doubling key sizes and using long hash outputs restores most of the margin. Grover's algorithm also requires coherent access to an oracle and many repeated applications, making it expensive under error correction. Quantum computers are not known to solve NP-complete problems efficiently.

The honest summary is narrower than the popular version. Large fault-tolerant quantum computers would devastate RSA and elliptic-curve cryptography. They would weaken symmetric cryptography moderately, not eliminate it. They would be extraordinary for simulating quantum systems, and potentially for some optimization and linear-algebra problems, though the advantage there is often less certain. "Quantum computers will break all encryption" is a headline. "They will break the public-key cryptography we use, unless we replace it" is the accurate statement.

## Migration is already underway

The response is post-quantum cryptography: classical algorithms designed to resist both classical and quantum attacks. In August 2024, NIST published its first three final standards: FIPS 203 for ML-KEM, a lattice-based key-encapsulation mechanism; FIPS 204 for ML-DSA, a lattice-based signature; and FIPS 205 for SLH-DSA, a stateless hash-based signature. HQC, a fourth key-establishment algorithm, was selected in 2025 as an alternative. In October 2026, NIST finalised IR 8547, which calls for deprecating quantum-vulnerable public-key algorithms after 2030 and disallowing them in NIST standards after 2035.

The migration is not a thought experiment. Hybrid key exchange, combining a classical key exchange with ML-KEM so a connection stays secure if either is broken, is deployed in major browsers and being built into protocols and hardware. The reason is "harvest now, decrypt later": an adversary can record encrypted traffic today and wait for a quantum computer to decrypt it. Whether that day is fifteen years or fifty years away, data with a long confidentiality lifetime, such as health records, diplomatic cables or intellectual property, is already exposed if migration waits.

The costs are real. Post-quantum keys and signatures are larger, straining constrained devices, certificate chains and some protocols. The algorithms are newer than RSA and elliptic curves, so their security has received less scrutiny; lattice problems are believed hard but not proven to be. Certification regimes, hardware roots of trust, firmware and supply chains must be updated. The transition itself creates risk, and NIST's 2035 deadline is less than a decade away for systems built to last decades.

## The real milestone, and its limits

The error-correction results of 2023 to 2025 matter because they change the burden of proof. Before below-threshold demonstrations, skeptics could reasonably ask whether quantum error correction was a theoretical construction that would never pay for its overhead. The Google experiments show that, on at least one superconducting platform and one code family, the expected exponential suppression is visible. That is the point at which quantum computing begins to look less like an exotic physics experiment and more like an engineering discipline with a steep but measurable path.

It is still a steep path. Useful fault-tolerant machines will need many logical qubits, reliable logical gates, low-overhead magic-state distillation, fast classical decoding, cryogenic or photonic interconnects, and manufacturing yields that are nowhere near demonstrated. Early fault-tolerant machines will likely be used first for quantum chemistry and materials problems, where the system being simulated is naturally quantum and the output can be compared with experiment. Consumer applications will not need them. Many problems marketed as quantum today will remain faster or cheaper on classical computers for a long time.

The right posture is neither hype nor dismissal. Quantum computing has a real algorithmic prize, a real engineering bottleneck and a real security consequence that is already reshaping cryptography. Error correction is the bottleneck that determines when the prize becomes available. The qubit-count headlines are a poor guide. The number to watch is the logical error rate, and whether it keeps falling as the machine grows.

## Evidence and uncertainty

The below-threshold claim is precise but conditional. It means that, for a particular surface-code memory on a particular processor and decoder, increasing the code distance reduced the logical error rate. It does not mean that all error sources are understood, that the result will scale unchanged to larger arrays, or that a logical gate is protected. Google's distance-7 memory still has an error rate of roughly one in seven hundred per cycle. The Microsoft and Quantinuum result relies on post-selection and a small code; the IBM qLDPC proposal remains a theoretical estimate awaiting hardware. Resource estimates for Shor's algorithm depend on hardware assumptions and have fallen over time; even the 2025 figures are far beyond any existing machine.

On cryptography, the standards and transition timelines are public, but the timeline for a cryptographically relevant quantum computer is uncertain. The threat to RSA and elliptic-curve cryptography is well established in principle; the threat to symmetric cryptography is a manageable reduction in security margin; claims that quantum computers will trivially break AES-256 or solve NP-complete problems are overstated. The most defensible conclusion is that long-lived public-key systems are already compromised in principle, migration is slow and expensive, and the error-correction milestone, while real, does not make migration optional.
