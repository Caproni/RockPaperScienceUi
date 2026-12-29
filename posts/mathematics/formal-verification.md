---
id: formal-verification
title: 'Formal Verification and the Proof Assistant'
author: Edmund Bennett
date: 2026-12-28
theme: mathematics
sub_theme: formal-methods
tags:
  - formal-methods
  - proof
  - correctness
  - verification
summary: >-
  From the Therac-25 and Ariane 5 disasters to CompCert, the Kepler conjecture and the Liquid
  Tensor Experiment, machine-checked proof has moved from logical curiosity to serious
  infrastructure. It can eliminate whole classes of error, but only by making its assumptions
  unusually explicit.
image_url: '/assets/article-images/formal-verification.jpg'
image_caption: 'An ancient mathematical papyrus attesting to the long history of proof. Image: Wikimedia Commons.'
references:
  - 'Leveson, N. G. & Turner, C. S. (1993). An Investigation of the Therac-25 Accidents. Computer, 26(7), 18–41.'
  - 'Lions, J.-L. et al. (1996). Ariane 5 Flight 501 Failure: Report by the Inquiry Board. European Space Agency.'
  - 'Wiedijk, F. (ed.) (2006). The Seventeen Provers of the World. Lecture Notes in Computer Science 3600. Springer.'
  - 'Gonthier, G. (2008). Formal Proof—The Four-Color Theorem. Notices of the American Mathematical Society, 55(11), 1382–1393.'
  - 'Leroy, X. (2009). Formal Verification of a Realistic Compiler. Communications of the ACM, 52(7), 107–115.'
  - 'Klein, G. et al. (2009). seL4: Formal Verification of an OS Kernel. Proceedings of the 22nd ACM Symposium on Operating Systems Principles, 207–220.'
  - 'Hales, T. C. (2005). A Proof of the Kepler Conjecture. Annals of Mathematics, 162(3), 1065–1185.'
  - 'Hales, T. et al. (2017). A Formal Proof of the Kepler Conjecture. Forum of Mathematics, Pi, 5, e2.'
  - 'Avigad, J. (2021). Reliability of Mathematical Inference. Synthese, 198(8), 7377–7399.'
  - 'Scholze, P. (2021). Liquid Tensor Experiment. Experimental Mathematics, 31(2), 349–354.'
  - 'de Moura, L. & Ullrich, S. (2021). The Lean 4 Theorem Prover and Programming Language. Automated Deduction – CADE 28, 625–635.'
---

## Two machines, two failures

On 4 June 1996, the maiden flight of Europe's Ariane 5 rocket ended about thirty-seven seconds after main-engine ignition. The launcher veered off its flight path, broke up and exploded. The inquiry board traced the loss to the inertial reference system, whose software had been reused from the smaller Ariane 4. A routine conversion of a 64-bit floating-point value into a 16-bit signed integer overflowed because the horizontal velocity on Ariane 5 was far larger than the old software had been designed to handle. An exception was raised; there was no handler; the guidance computer shut down. The backup computer ran the same software and failed for the same reason.

Eleven years earlier, a very different machine had begun injuring patients. Between June 1985 and January 1987 the Therac-25, a computer-controlled radiation therapy accelerator, delivered six massive overdoses, several of them fatal. Nancy Leveson and Clark Turner's investigation showed that the machine's safety depended on software after hardware interlocks present in earlier models had been removed. A race condition in the operator interface could leave the beam in a high-energy mode while the display indicated another configuration. The manufacturer initially denied that an overdose was possible. "Malfunction 54" was an error message with no helpful explanation in the manual.

Neither disaster was caused by a programmer forgetting how to add. Both were failures of specification, reuse and unexamined assumptions. Ariane 5 inherited code whose safe operating envelope belonged to another rocket. Therac-25 inherited software whose safety case belonged to machines with hardware protection. Testing samples inputs; it cannot prove that no input will overflow, that no timing interleaving can expose a race, or that a reused component still satisfies the assumptions under which it was written. That is the gap formal verification exists to close.

## What a proof assistant actually checks

Formal verification begins by writing down a mathematical statement of what a system is supposed to do, together with a precise model of how it behaves. The statement might be "for every input, the output satisfies this relation," "this program never accesses memory outside its allocation," or "no execution reaches this error state." A proof assistant is an interactive environment in which a human constructs a derivation of that statement from the rules of a logic.

The best-known systems are Coq, Isabelle, and Lean 4. Coq, now officially renamed the Rocq Prover, grew out of the Calculus of Inductive Constructions; Isabelle/HOL is built around higher-order logic; Lean 4 is a dependently typed programming language with a large mathematical library called mathlib. In all of them the proof is not a PDF that readers must trust. It is a script or term that the system's small kernel checks against fixed inference rules. Tactics and automation may be elaborate, but they generate proof objects that the kernel validates. This is the de Bruijn criterion: trust is concentrated in a small checker rather than spread across an entire proof.

Freek Wiedijk's 2006 collection _The Seventeen Provers of the World_ makes the diversity vivid. Seventeen systems, with different logics and different styles, formalized the same elementary theorem: the irrationality of the square root of two. The book is a reminder that proof assistants are not interchangeable black boxes. They are languages, with libraries, idioms and cultures. A formal proof is therefore a social object as well as a logical one: it depends on how definitions were chosen, what library lemmas were assumed, and whether the formal statement actually captures the informal claim.

## Compilers and kernels

The most convincing industrial case for formal verification is the compiler. A compiler bug can turn a correct source program into incorrect machine code, which is why safety-critical software is often certified at the source level while the executable is trusted. CompCert, developed by Xavier Leroy and collaborators, is a compiler from a large subset of C to assembly, written and proved correct in Coq. Its theorem is semantic preservation: for every source program that has a defined behaviour, the compiled code produces a behaviour allowed by the source semantics. The proof covers parsing, type checking, optimizations and code generation across the compiler's intermediate languages. Compiler-introduced miscompilation is ruled out, conditional on the source semantics, the target semantics, the assembler and linker, and the runtime environment.

The operating-system kernel seL4 made a similar argument at a larger scale. Gerwin Klein and colleagues proved in Isabelle/HOL that an abstract specification of the kernel is refined by an executable specification and, finally, by the C implementation. The C code was about 8,700 lines. The proof was roughly 200,000 lines and took around twenty person-years, including reusable frameworks and libraries. The effort found real bugs, but its theorem is conditional. As the authors emphasized, correctness of the compiler, assembly code, boot code and hardware was assumed.

These projects show both the power and the price of the method. A proof of semantic preservation quantifies over all inputs and all execution paths; it does not merely test a sample. But it demands a formal semantics, a machine-checkable proof and a great deal of skilled labour. Formal verification is not free. It is a way of spending effort early in exchange for a specific, sharply defined kind of assurance.

## Kepler, four colours, and liquid vector spaces

Mathematics has its own trust problem. Proofs grow long, rely on computation, or use results few readers can check. In 1976 the Four Color Theorem was proved with extensive computer assistance; in 2008 Georges Gonthier completed a formal proof in Coq, machine-checking both the combinatorial argument and the computation.

The Kepler conjecture, Thomas Hales's claim about the densest packing of equal spheres, went further. Hales announced a proof in 1998; the main paper appeared in the _Annals of Mathematics_ in 2005. The argument combined long geometric reasoning with large computer calculations, and the journal's referees could not certify every computational detail. Hales launched the Flyspeck project to formalize the whole proof. It was completed in 2014 and published in 2017 with more than twenty collaborators, using HOL Light and Isabelle/HOL; it covered both the mathematical text and the computer calculations. A proof accepted on expert judgment became a proof checked down to primitive rules in two independent systems.

The most visible recent example came from Peter Scholze. In December 2020 he challenged the Lean community to formalize the main theorem of his work with Dustin Clausen on liquid vector spaces, a formidable result in condensed mathematics. The key part was checked by June 2021; the full theorem was completed in July 2022. The project relied on Lean and mathlib and involved roughly a dozen mathematicians and computer scientists. It also changed the mathematics: formalization exposed small imprecisions in the original notes and helped Scholze see that a non-convex problem over the reals was being reduced to a convex problem over the integers. Scrutiny of this kind produces understanding, not just certification.

Jeremy Avigad's 2021 essay "Reliability of Mathematical Inference" places this in a wider frame. Ordinary mathematics depends on trust: in a community's checking, in stable definitions, in the absence of subtle gaps. Formal verification does not abolish that trust; it relocates it into a smaller, more inspectable set of foundations and definitions. It also does not replace understanding. A proof can be checked without being understood, and a formal statement can be verified while the intended meaning of its definitions remains contestable.

## The human cost of certainty

The romance of formal verification is that the machine does the hard part. The reality is that people do. Writing a formal specification is often harder than writing the program, because it forces choices that informal prose hides. Building a proof requires familiarity with the assistant's logic and libraries, patience with proof engineering, and constant maintenance as libraries evolve. Large formalizations can be hundreds of thousands of lines, with obscure dependencies and brittle proofs. Expert time is scarce; career rewards in academia and industry have not always matched the effort.

This is why formal methods have flourished in domains where the specification is stable and failure is unacceptable: compiler correctness, microkernels, cryptographic software, railway signalling, avionics, parts of the semiconductor and cloud industries. The Therac-25 and Ariane 5 cases are instructive because they sit at the boundary. A proof could have established that an interlock protocol never enters an inconsistent state, or that a conversion cannot overflow. But that would have required someone to specify those properties and to prove them about the actual deployed system, including its timing, its reused code and its human interface. Formal verification would have changed the question from "did our tests pass?" to "what, exactly, must always be true?" That question is valuable even when no proof is attempted.

## What a proof cannot tell you

A formal proof is only as good as its statement. Verification proves that an implementation satisfies a specification; it does not prove that the specification is the right one. The Ariane 5 specification omitted the new vehicle's trajectory data; the Therac-25 safety case assumed hardware interlocks. A beautiful proof of the wrong property is worse than useless, because it creates confidence without safety.

Formal proofs also rest on models. The hardware is assumed to behave as specified, the compiler and runtime are trusted or separately verified, the clock ticks as expected, the power stays on, and the physical world behaves as the model says. Therac-25 had an operator interface whose behaviour under rapid typing was not captured by a simple functional spec; Ariane 5 had a real-time system whose exception handling was part of the problem. Formal methods can model these things, but the model is always an abstraction, and the abstraction gap is exactly where accidents live.

Finally, there is the trusted base. Proof assistants rely on a small kernel and on the consistency of their logic. They may rely on axioms, definitions and libraries whose correctness is defended by mathematical argument rather than by another formal proof. CompCert's guarantee assumes the semantics of C and assembly; seL4's assumes hardware and boot code. One can shrink the trusted base, but one cannot make it vanish. The right claim is not "this system is absolutely correct." It is: "conditional on these explicit assumptions, this precise property holds for every execution." That is a far stronger claim than testing provides, and a far more honest one than marketing usually offers.

## Evidence and uncertainty

The historical record in the two motivating disasters is well documented, though not every detail is certain: Leveson and Turner reconstructed the Therac-25 accidents from regulatory records, lawsuits and interviews, and the Ariane 5 inquiry reported within weeks. The formal verification projects discussed here are public and machine-checked. CompCert, seL4, the Four Color Theorem proof, Flyspeck and the Liquid Tensor Experiment have all been inspected by third parties and built upon. Their theorems hold relative to their proof assistants, libraries and stated assumptions.

The uncertainty lies elsewhere. Cost estimates for verification are rough and context-dependent; seL4's twenty person-years included reusable frameworks, and future projects may be cheaper or not. Wiedijk's seventeen provers describe the field in 2006, not today. Whether formal methods can be made dramatically more productive, including through new automation, is an open engineering question. And the hardest problem remains specification: deciding what should be proved, and whether the formal model matches the system that will actually be built.

What is settled is narrower and important. Machine-checked proof can eliminate entire classes of error that testing cannot reach, and it forces assumptions into the open. Therac-25 and Ariane 5 were not failures of arithmetic. They were failures of unexamined inheritance. Formal verification is valuable because it makes inheritance examinable, one stated assumption at a time.
