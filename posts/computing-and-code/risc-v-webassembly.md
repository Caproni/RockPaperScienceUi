---
id: risc-v-webassembly
title: 'RISC-V, WebAssembly, and the Opening of Compute'
author: Edmund Bennett
date: 2026-12-28
theme: computing-and-code
sub_theme: open-standards
tags:
  - risc-v
  - wasm
  - open-standards
  - architecture
summary: >-
  Two open specifications, RISC-V for instruction sets and WebAssembly for portable code, promise to make computation more auditable, durable, and contestable. This essay examines what openness buys, what it does not, and why standards are institutional settlements rather than technical solutions.
image_url: '/assets/article-images/risc-v-webassembly.png'
image_caption: 'The RISC-V logo representing an open instruction set architecture. Image: Wikimedia Commons.'
references:
  - 'Asanovic, K., & Patterson, D. A. (2014). Instruction Sets Should Be Free: The Case for RISC-V. UC Berkeley Technical Report EECS-2014-146.'
  - 'Waterman, A. (2016). Design of the RISC-V Instruction Set Architecture. PhD dissertation, University of California, Berkeley.'
  - 'RISC-V International (2024). The RISC-V Instruction Set Manual, Volume I: Unprivileged ISA and Volume II: Privileged Architecture.'
  - 'RISC-V International (2024). RVA23 Profile, Version 1.0.'
  - 'W3C (2019). WebAssembly Core Specification, W3C Recommendation, 5 December 2019.'
  - 'W3C (2025). WebAssembly Core Specification 2.0, W3C Candidate Recommendation Draft, 16 June 2025.'
  - 'Haas, A. et al. (2017). Bringing the Web up to Speed with WebAssembly. Proceedings of the 38th ACM SIGPLAN Conference on Programming Language Design and Implementation (PLDI).'
---

## Two kinds of openness

A processor and a web browser are usually discussed as opposite kinds of thing: one is silicon, heavy with capital and patents; the other is software, apparently weightless and endlessly revisable. Yet the two technologies at the centre of this essay have converged on the same institutional strategy. **RISC-V** is an open instruction set architecture: a public specification of what a processor must do, offered for anyone to implement. **WebAssembly**, or Wasm, is an open portable binary format: a public specification of a low-level program that any conforming runtime can execute, whether that runtime lives inside a browser, a server, or an embedded device.

Both are attempts to turn a foundational interface into a commons. Neither is a complete technology. An instruction set is not a chip, and a binary format is not a compiler or an operating system. Both depend on a wide ecosystem of compilers, operating systems, verification tools, debuggers, and hardware; both are shaped by committees, patent policies, and commercial rivalry. The interesting question is therefore not whether openness is good in the abstract. It is what openness actually changes, and what it leaves stubbornly unchanged.

The distinction matters because "open" is now a marketing word as much as a governance arrangement. A specification can be published without being truly implementable by outsiders. A format can be open while one or two browser engines decide what it means in practice. A chip can be built around an open instruction set while containing proprietary firmware and closed accelerators. The useful discipline is to ask, for each layer, who may implement, who may inspect, who bears the cost of conformance, and who captures the value once the standard succeeds.

## RISC-V: an instruction set as a public document

RISC-V began at the University of California, Berkeley, around 2010 as a clean-slate teaching and research architecture. Its designers, Krste Asanovic and David Patterson prominent among them, argued that existing instruction sets had become both technically awkward and institutionally expensive: x86 was baroque and tightly controlled by a small number of firms, while Arm's architecture was licensable but still governed by a dominant vendor. Their 2014 technical report was bluntly titled "Instruction Sets Should Be Free". Andrew Waterman's 2016 dissertation set out the design in detail, and the project soon outgrew its academic origins.

The architecture is deliberately spare. A minimal base integer instruction set, RV32I or RV64I, is combined with modular extensions for multiplication, atomics, floating point, compressed instructions, vector processing, and more. That modularity lets a tiny embedded core implement only what it needs, while an application processor selects a richer combination. But modularity creates a familiar problem: if every vendor chooses a different set of extensions, software cannot rely on anything beyond the base. RISC-V International's **profiles**, such as the RVA23 profile ratified in 2024, are the institutional answer. They define a baseline bundle that operating systems and application binaries can assume, turning a menu of extensions into a platform.

The specification is published under a permissive licence, and RISC-V International, which moved its headquarters to Switzerland in 2020, governs the ratification process. A company or an individual can implement the architecture without seeking a discretionary licence from a single incumbent. That is the core of the "free" claim, and it is a genuine change. It lowers the permission cost of entering the processor market, makes the interface available for public audit, and allows developers to design specialised variants without negotiating with an architecture owner.

What it does not do is make a processor. Designing, verifying, and fabricating a competitive core still consumes years of engineering and hundreds of millions of dollars; access to advanced foundries and electronic design automation tools is concentrated and expensive. Many RISC-V implementations are proprietary, just as many Arm implementations are. There are open-source cores, such as Rocket, BOOM, CVA6, and Ibex, which are valuable for research and for lightly resourced projects, but an open core is not automatically a verified, manufacturable, or secure product. Nor is the specification self-enforcing: conformance suites, certification, and trademark rules are separate institutional functions, and a "RISC-V" label does not by itself guarantee that a chip behaves correctly or performs well.

The ecosystem remains the harder problem. Arm's advantage was never simply its instruction encoding; it was the decades of compiler tuning, operating-system porting, middleware, debug tooling, and developer familiarity built around it. RISC-V has made rapid progress in toolchains and Linux support, and its modularity has found real traction in embedded controllers, storage, networking, and domain-specific accelerators. Yet binary compatibility across implementations, performance parity in high-volume markets, and the sheer inertia of existing software are slow to overcome. An open instruction set changes who is allowed to compete. It does not hand anyone a competitive product.

## WebAssembly: a target that outlives its first host

WebAssembly arrived from a different direction. In the early 2010s, JavaScript was the only universal language of the browser, and asm.js was an ingenious attempt to make a subset of it fast enough for games and other demanding applications. WebAssembly was announced in 2015 as a shared binary target that browsers could compile efficiently and that other languages could target without pretending to be JavaScript. It became a W3C Recommendation in December 2019. Later versions added single-instruction multiple-data operations, reference types, bulk memory operations, and more; WebAssembly 2.0 was published as a Candidate Recommendation Draft in 2025, while the community group's 3.0 specification continues to extend the language.

The design is a stack machine with structured control flow, a linear memory sandbox, and explicit imports and exports. A module is validated before it runs: its instructions must be well typed, its memory accesses must stay within declared bounds, and it cannot reach outside its sandbox except through functions the host has chosen to provide. That combination is why WebAssembly can be embedded in a browser page, a content-delivery edge worker, a plugin system, or a database extension without granting the module the run of the machine. It is also why it is attractive as a compilation target: C, C++, Rust, Go, and many other languages can be lowered to it, and a runtime can compile it ahead of time or just in time.

The 2017 PLDI paper by Andreas Haas and colleagues described the design and its performance, arguing that WebAssembly could approach native speed for many workloads while preserving the web's security model. That promise has been realised unevenly, as one would expect. Performance depends heavily on the runtime, the workload, and the quality of the toolchain; garbage-collected languages and heavy use of host calls behave differently from tight numerical code. The format is also not a complete operating environment. The WebAssembly System Interface, or WASI, and the newer component model are attempts to define how modules obtain files, network access, clocks, and each other's services, but these are younger and more contested than the core language.

Here again, openness buys specific things. It allows multiple independent engines, such as those in browsers and standalone runtimes, to implement the same semantics. It makes the format available for inspection and long-term archival. It supports portability across operating systems and processor architectures, which is why WebAssembly has become useful outside the browser, from serverless platforms to plugin sandboxes. And it subjects a critical piece of web infrastructure to a public specification process rather than leaving it to one vendor's private bytecode.

It does not buy a frictionless engineering world. The core specification is only one part of the platform; the host's capabilities define what a module can actually do, and a badly designed host interface can undo the sandbox. Browser vendors still hold enormous influence over which proposals are implemented quickly and which languish. Compilers, debuggers, profilers, and test suites are expensive to maintain. Conformance is not the same as security: a correct implementation can still suffer from speculative-execution side channels, bugs in imported host functions, or application-level logic errors. Openness makes scrutiny possible; it does not perform the scrutiny.

## Standards are institutions, not technical victories

It is tempting to tell the history of RISC-V and WebAssembly as a simple triumph of open over closed. The site's companion essay on the War of the Currents is a useful corrective. Alternating current did not win because it was a more elegant physical principle than direct current. It won because transformers and induction motors made it the more complete system, because a coalition of firms built the generating and transmission network around it, and because a world's fair, a waterfall, and a merger settled the commercial argument. Standards succeed when they align enough complementary assets to make adoption self-reinforcing.

RISC-V and WebAssembly are engaged in the same kind of work. RISC-V needs foundries, chip designers, operating-system vendors, compiler teams, and device makers to make its profiles meaningful. WebAssembly needs browser engines, language runtimes, cloud providers, and tool authors to keep its ecosystem coherent. The standards lower some barriers to coordination, but they do not supply the coordination itself. They also relocate competition rather than abolishing it: if the instruction set or binary format is a commodity, value moves to implementation quality, chip design, software ecosystems, cloud services, and the data and distribution advantages of incumbents.

There is an environmental dimension to this institutional view. Open specifications may extend the useful life of software and reduce lock-in to a single vendor's roadmap, which can be a form of material thrift: code written decades earlier may still run on new hardware, and older machines may remain useful with new software. But openness can also accelerate proliferating device categories, each with its own silicon, batteries, and packaging. A more competitive instruction-set market might produce cheaper, lower-power chips for sensors and embedded systems; the same dynamic could multiply the number of connected objects whose lifecycle impacts are rarely counted. Standards shape markets, and markets have footprints.

## Evidence and uncertainty

The record of what open specifications permit is clear: RISC-V has moved from a Berkeley research project to a global standards body with ratified profiles and commercial implementations, and WebAssembly has become a W3C Recommendation with multiple independent runtimes. What is much less certain is how far either will displace incumbents in their most valuable markets, and how quickly. Claims about RISC-V performance or market share are often advanced by interested parties and depend on what is being counted; claims about WebAssembly's cross-platform future depend on host interfaces that are still being standardised. The historical comparison with electricity is illuminating but not predictive: standards are contingent settlements, and the complementary assets that matter differ from one era to the next.

What survives the hype is a narrower and more durable point. Openness is a governance choice about who may implement, inspect, and extend an interface. It is valuable because it distributes permission and makes long-term stewardship possible beyond the lifespan of any one company. It is not a substitute for engineering, certification, ecosystem-building, or public oversight. The opening of compute is real, but it is an opening of constitutions rather than a gift of machines.
