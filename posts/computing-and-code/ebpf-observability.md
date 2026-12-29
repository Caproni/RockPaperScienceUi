---
id: ebpf-observability
title: 'eBPF and the Observability Turn'
author: Edmund Bennett
date: 2026-12-28
theme: computing-and-code
sub_theme: systems
tags:
  - linux
  - observability
  - systems
  - kernel
summary: >-
  eBPF lets small verified programs run inside the Linux kernel, turning tracing, networking, and security into programmable extensions without kernel modules or application changes. This essay explains the mechanism, the verifier and privilege model, and the subtle ways instrumentation changes the system it observes.
image_url: '/assets/article-images/ebpf-observability.png'
image_caption: 'The Linux kernel and eBPF ecosystem. Image: Wikimedia Commons.'
references:
  - 'McCanne, S., & Jacobson, V. (1993). The BSD Packet Filter: A New Architecture for User-level Packet Capture. USENIX Winter 1993 Conference Proceedings.'
  - 'Fleming, M. (2017). A thorough introduction to eBPF. LWN.net.'
  - 'Gregg, B. (2017). BPF: Tracing and More. linux.conf.au 2017.'
  - 'Gregg, B. (2019). BPF Performance Tools: Linux System and Application Observability. Addison-Wesley.'
  - 'Hoiland-Jorgensen, T. et al. (2018). The eXpress Data Path: Fast Programmable Packet Processing in the Operating System Kernel. Proceedings of the 14th International Conference on Emerging Networking Experiments and Technologies (CoNEXT).'
  - 'Linux Kernel Documentation (n.d.). BPF Documentation. https://docs.kernel.org/bpf/'
  - 'Cilium (n.d.). BPF and XDP Reference Guide. https://docs.cilium.io/'
  - 'Aqua Security (n.d.). Tracee: Runtime Security and Forensics using eBPF. https://aquasecurity.github.io/tracee/'
---

## The question a dashboard cannot answer

A service is slow, but the dashboard is green. CPU and memory look normal, and the log records only successful requests. Somewhere between a packet arriving and a response leaving, a request waited - on a lock, a disk flush, or another service - and the evidence lived in the kernel for microseconds before vanishing.

Traditional monitoring answers questions anticipated when the instrumentation was written. Metrics count what someone chose to count; logs record what someone chose to print; traces depend on libraries compiled into the application. **Observability** is the capacity to ask new questions about a running system without first changing and redeploying it. eBPF puts a small, programmable instrument at the kernel's own event sources.

The turn is not merely a new tool. It changes where evidence is produced, who can produce it, and how quickly a hypothesis can be tested against a live fleet. It also changes how the kernel governs extension: Linux can now run third-party programs in its most privileged address space.

## From packet filters to programmable kernel

The ancestor of eBPF is the **BSD Packet Filter**, described by Steven McCanne and Van Jacobson in 1993. It moved packet filtering into the kernel: a tiny virtual machine ran a filter on each incoming packet, and only packets that passed were copied to user space. tcpdump and libpcap made this ubiquitous. Classic BPF was deliberately limited - a small accumulator, packet loads, arithmetic, and branches - and that limitation was part of its safety argument.

Extended BPF, or eBPF, entered Linux through Alexei Starovoitov's patches in 2014 and first appeared in Linux 3.18. It generalised the idea: 64-bit registers, a larger instruction set, helper functions, and **maps** that let programs store state and communicate with user space. It also gained hooks beyond packet arrival. By 2017, when Matt Fleming wrote his widely read LWN introduction and Brendan Gregg gave a linux.conf.au talk titled "BPF: Tracing and More", eBPF was being used for tracing and performance analysis as well as networking. Gregg's later book, BPF Performance Tools (2019), helped turn a kernel feature into a practitioner's discipline.

eBPF did not arrive as a general-purpose "run code in the kernel" facility and then seek uses. It grew from a packet-filtering sandbox, acquired maps and hooks, and was pulled into networking and observability by users who wanted questions the kernel had not exposed. BCC, bpftrace, and libbpf developed alongside it. The 2018 CoNEXT paper on the eXpress Data Path described how far the idea could go: programmable packet processing at the driver's ingress point.

## The verifier as a safety contract

An eBPF program is loaded into the kernel through the bpf() system call. Before it runs, the **verifier** statically analyses every reachable path. It checks that instructions are valid, memory accesses stay within permitted objects and stack bounds, pointers obey their type, helper calls receive the right arguments, loops are bounded, and execution cannot exceed complexity limits. Programs that pass run through an interpreter or, more commonly, after JIT compilation to native code.

This is a different safety model from loadable kernel modules. A module is arbitrary kernel code with the kernel's full authority; a bug can corrupt memory or panic the machine. An eBPF program is constrained to a subset of operations and must satisfy a machine-checked contract. That is the essential achievement behind "safe" in-kernel programming: not that the program is proven to compute the right answer, but that it respects memory-safety and control-flow rules under the kernel's model.

The model has costs and limits. The verifier is large and intricate, and the eBPF instruction set is deliberately constrained; features such as bounded loops arrived only after the verifier could handle them. The verifier itself is security-critical code and has had bugs, so the guarantee is never absolute. Program behaviour also depends on kernel version, architecture, and configuration. "Verified" means "accepted by this kernel's verifier on this path", not "correct for all time".

Privilege is the second half of the contract. Loading tracing programs requires capabilities such as CAP_BPF and CAP_PERFMON, which Linux split from CAP_SYS_ADMIN in version 5.8; networking programs generally require CAP_NET_ADMIN; and many distributions disable unprivileged BPF by default. Even so, a privileged eBPF program can read kernel memory, alter packets, or affect security decisions, so it is highly privileged. BPF tokens, introduced in Linux 6.9, let a privileged manager delegate a limited scope of BPF operations to containerised workloads - a step toward least privilege, not an end to the problem. The privilege model, not the verifier alone, keeps eBPF from becoming a universal backdoor.

## Maps, probes, and the shape of evidence

An eBPF program is event-driven. It is attached to a hook and executes when that hook fires. **Tracepoints** are stable, kernel-defined instrumentation points; **kprobes** can attach to almost any kernel function; **uprobes** attach to functions in user-space binaries; perf events, raw tracepoints, and LSM hooks cover other layers. The program reads a small amount of context, updates a map, and returns.

Maps are where the architecture matters. A hash map counts events by key; a per-CPU array avoids contention; a ring buffer streams variable-length records to user space; an LRU map keeps recent state. Because aggregation can happen inside the kernel, a probe on a function called millions of times per second need not emit millions of events; user space reads a compact summary. Modern toolchains use **BTF** and **CO-RE** (compile once, run everywhere) so portable eBPF programs adapt to different kernel layouts, and libbpf is the common library underneath many vendor tools.

The practical consequence is a different shape of evidence. Instead of sampling CPU stacks from outside and guessing, one can measure **off-CPU time**: how long a thread waited to be scheduled, and which stack it was blocked on. Instead of counting syscalls in the application, one can attach to the syscall hook and group latency by process, container, and call path. One can observe TCP retransmits, block-layer queue depth, page-cache misses, or which container opened which file, without rebuilding the application. In container environments, where processes are short-lived and identity is defined by namespaces and cgroups, the kernel is often the only stable place to attach.

## Observing the thing you are changing

It is tempting to present eBPF as a transparent window. It is not. Any probe executes in the kernel's context, consumes CPU, touches memory, and produces data that must be buffered, copied, and stored. On a hot path, observing changes latency, cache behaviour, and scheduling. Ring buffers overflow; events are dropped; collecting a stack trace costs far more than incrementing a counter. A probe attached to a network function can turn a manageable packet rate into a CPU crisis if it runs on every packet and writes to a shared map.

This is the observer problem in a systems setting, with a practical corollary: **instrumentation must be designed with a budget**. Good eBPF tools aggregate in the kernel, filter before recording, sample where full coverage is unnecessary, and use per-CPU data structures to avoid lock contention. Production tracing is often enabled narrowly, for seconds or minutes, rather than left running at maximum granularity. A tracing system that cannot see its own dropped events is producing misleading evidence.

The XDP data path makes the tension especially clear. XDP programs run at the driver's ingress path, before the kernel allocates the usual socket buffer, and can pass, drop, or redirect packets at very high rates. That makes them attractive for denial-of-service mitigation and load balancing; Meta's Katran and Cilium are prominent examples. An XDP program that drops packets is no longer merely observing; it is part of the network's control loop. Counters and decisions can diverge when maps fill, traffic is redirected, or a driver behaves differently from the generic fallback path. Observability and enforcement become one programmable surface, and the feedback loop must be reasoned about explicitly.

There are subtler epistemic limits too. Kprobes attach to function symbols, and kernel functions get inlined, renamed, or reorganised across versions; a probe that worked on one kernel may silently miss events on another. Tracepoints are more stable but cover only what kernel developers chose to instrument. Uprobes depend on user-space symbols and compiler output and can be defeated by optimisation. CO-RE and BTF reduce this fragility but do not abolish it. eBPF lets you ask new questions; it does not guarantee that the hook you chose sees the event you care about.

Security raises the stakes. The same capability that lets an operator inspect syscalls lets a privileged attacker hide activity, tamper with security decisions, or exfiltrate kernel memory. Observability agents are privileged software; their supply chain, signing, configuration, and update process matter as much as their probes. Runtime-security tools built on eBPF, such as Aqua's Tracee, are powerful because they sit at the kernel boundary, which also means they must be protected from the workloads they monitor. The verifier defends kernel integrity against malformed programs; it does not defend a deployment against an operator who can load any valid program.

## An institution inside the kernel

The deeper story is institutional. Linux's eBPF subsystem is a shared platform maintained through upstream review, stable user-space interfaces, and a common toolchain. Vendors who compete in observability and security contribute probes, libraries, and verifier improvements to the same kernel. That arrangement has let a capability that began as a packet filter spread across tracing, networking, and security without forking the operating system into incompatible instrumented variants. Infrastructure grows through governance as much as code: the verifier, helper API, and review process are the constitution that makes extension safe enough to permit.

There is also an environmental cost. Consolidating agents into kernel-level instrumentation can reduce duplicated sidecars and CPU overhead; Cilium's replacement of parts of the traditional iptables and kube-proxy data path is a real efficiency argument, and lower CPU per packet is lower energy per packet. But cheaper observation encourages more of it. Telemetry is stored, replicated, indexed, and queried, and those operations consume electricity, memory, and storage. The rebound is not an argument against eBPF; it is an argument for treating observability as a budget to be governed rather than a flood to be maximised.

## Evidence and uncertainty

The technical core is well documented: eBPF's verifier, maps, hooks, JIT, and privilege model are described in kernel and tooling literature, and its use in tracing and networking is widespread. The historical record is reasonably clear, though popular accounts compress it. On the tracing side, two 2017 sources are often merged in recollection: Matt Fleming's LWN article "A thorough introduction to eBPF" and Brendan Gregg's linux.conf.au talk "BPF: Tracing and More". Performance claims are less certain than architectural claims. Vendor benchmarks vary with workload, kernel version, and configuration, and a probe that costs little in one service can be ruinous in another. The security literature is still catching up with the feature set, and the boundary between what the verifier guarantees and what remains the operator's responsibility is easy to overstate.

What can be said with confidence is narrower. eBPF turns the kernel into an extensible observational platform while keeping a safety gate in front of extension. It makes previously expensive questions cheap to ask, but it makes the system being observed part of the measurement apparatus. The observability turn is therefore not only a story about better dashboards. It is a story about a new engineering responsibility: to instrument deliberately, to account for the cost of looking, and to remember that a system busy measuring itself is no longer quite the system it was before.
