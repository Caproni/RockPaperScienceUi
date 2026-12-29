---
id: software-crisis-1968
title: 'The Software Crisis of 1968'
author: Edmund Bennett
date: 2026-12-28
theme: computing-and-code
sub_theme: software-engineering
tags:
  - software-engineering
  - history
  - project-management
summary: >-
  In October 1968, a small group of programmers, mathematicians and managers met in Garmisch and gave a name to their troubles: the software crisis. More than half a century later the tools have been transformed, but the essential difficulty Frederick Brooks described has not gone away, and each generation of silver bullets has had to learn that lesson again.
image_url: '/assets/article-images/software-crisis-1968.jpg'
image_caption: 'An IBM System/360 mainframe console. Image: Wikimedia Commons.'
references:
  - 'Naur, P. & Randell, B., eds. (1969). Software Engineering: A Report on a Conference Sponsored by the NATO Science Committee, Garmisch, Germany, 7-11 October 1968. NATO Scientific Affairs Division, Brussels.'
  - 'Buxton, J. N. & Randell, B., eds. (1970). Software Engineering Techniques: Report on a Conference Sponsored by the NATO Science Committee, Rome, Italy, 27-31 October 1969. NATO Scientific Affairs Division, Brussels.'
  - 'Brooks, F. P. (1975/1995). The Mythical Man-Month: Essays on Software Engineering. Reading, MA: Addison-Wesley.'
  - 'Brooks, F. P. (1986). No Silver Bullet: Essence and Accident in Software Engineering. Proceedings of the IFIP Tenth World Computing Conference.'
  - 'Dijkstra, E. W. (1968). Go To Statement Considered Harmful. Communications of the ACM, 11(3), 147-148.'
  - 'Ensmenger, N. L. (2010). The Computer Boys Take Over: Computers, Programmers, and the Politics of Technical Expertise. Cambridge, MA: MIT Press.'
  - 'Kahneman, D. & Tversky, A. (1979). Intuitive prediction: biases and corrective procedures. TIMS Studies in Management Sciences, 12, 313-327.'
  - 'Peng, S., Kalliamvakou, E., Cihon, P. & Demirer, M. (2023). The Impact of AI on Developer Productivity: Evidence from GitHub Copilot. arXiv:2302.06590.'
  - 'Becker, J., Rush, N., Barnes, B. & Rein, D. (2025). Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity. METR.'
---

## A word chosen to provoke

In October 1968, some fifty programmers, mathematicians, engineers and managers from eleven countries met at a hotel in Garmisch-Partenkirchen in Bavaria, under the sponsorship of the NATO Science Committee. The title of the meeting was, by design, a provocation: software engineering. The conference report, edited by Peter Naur and Brian Randell and published in January 1969, explained the choice: "The phrase 'software engineering' was deliberately chosen as being provocative, in implying the need for software manufacture to be based on the types of theoretical foundations and practical disciplines, that are traditional in the established branches of engineering." The phrase, proposed by the conference chairman, Fritz Bauer, was a demand rather than a description: software had none of the codes, textbooks and accumulated practice of the older disciplines. The label that attached itself to the meeting was equally loaded: the software crisis. It named a gap, between what computers were being asked to do and what programmers could reliably deliver, that seemed to be widening.

## What the crisis looked like

By the late 1960s computers ran bank ledgers, airline reservations, defence networks, payrolls and the Apollo guidance computers. As they moved into institutions, a pattern emerged: hardware kept getting faster, while software kept getting larger, harder to build, harder to understand and harder to change.

IBM's System/360 made the pattern vivid. Announced on 7 April 1964, it was a family of compatible machines, and IBM spent roughly $5 billion developing it, the largest privately funded industrial gamble of its day. The hardware was a triumph. The operating system was another matter. OS/360, managed by Fred Brooks, arrived late and cost far more than planned; it was far larger and more defect-ridden than its schedule and budget had assumed. The software outlived the hardware that gave rise to it, and the cost of keeping it alive long outlasted the cost of building it.

The Garmisch report described a larger disorder: projects chronically late and over budget, systems that did not do what users needed, programs unreadable even to their authors months later, and a labour force of programmers whose training and supply were unsettled. Months earlier, Edsger Dijkstra's "Go To Statement Considered Harmful" had been a symptom of the same discovery: programs were mathematical objects that needed a theory, not just constructions to be debugged. The historian Nathan Ensmenger has also argued that "software crisis" was partly a professional project: a new occupation used the language of crisis to claim expertise against managers who thought programmers could be hired and tested like assembly-line workers. Both readings can be true: the failures were real, and the label did political work.

## Brooks and the tar pit

The book that gave the crisis its lasting vocabulary was Frederick Brooks's The Mythical Man-Month: Essays on Software Engineering (1975), drawn from his time managing OS/360. Its first image is the tar pit: great and small beasts struggling in the same sticky ground. "The programmer, like the poet, works only slightly removed from pure thought-stuff," Brooks wrote, building "castles in the air, from air, creating by exertion of the imagination." Executing the product in a machine is the easy part. The hard part is making the conceptual structure coherent and keeping it coherent as others add their own.

From that came the most famous sentence in software management: "Adding manpower to a late software project makes it later." Brooks's explanation is an arithmetic of coordination: people working alone can talk through design questions implicitly, but in a team the number of communication paths grows roughly as the square of its size. New people must be trained by the very people whose schedules are already slipping. Some tasks cannot be divided at all: "The bearing of a child takes nine months, no matter how many women are assigned." The "mythical man-month" is the manager's central mistake: treating persons and time as interchangeable, as if progress were proportional to headcount rather than dependent on conceptual work that cannot be parallelised.

Brooks drew several corollaries. The most important is conceptual integrity: "I contend that conceptual integrity is the most important consideration in system design." A system designed by a committee becomes a compromise among incompatible visions; better to let one architect design the core and surround that person with a "surgical team" of specialists. He described the "second-system effect", the tendency of designers to cram every deferred idea into their next system, and advised them to "plan to throw one away; you will, anyhow." In the 1995 anniversary edition he became a strong advocate of incremental development: building a small working system and growing it.

## No silver bullet

In 1986, at the IFIP World Computer Congress, Brooks returned with "No Silver Bullet: Essence and Accident in Software Engineering". Its thesis was blunt: "There is no single development, in either technology or in management technique, that by itself promises even one order-of-magnitude improvement in productivity, in reliability, in simplicity."

The argument turns on a distinction borrowed from Aristotle. Software has an essence and accidents. The essence is the conceptual construct: "The essence of a software entity is a construct of interlocking concepts: data sets, relationships among data items, algorithms, and invocations of functions." The hard part of building software, Brooks wrote, is "the specification, design, and testing of this conceptual construct, not the labor of representing it and testing the fidelity of the representation." Everything else, the language, the compiler, the editor, the memory limit, is accident: real, costly, but not inherent in what software is.

Brooks expected real gains against accident: better languages, time-sharing, richer environments and libraries would reduce the friction of turning a design into running code. But accidental complexity would never dominate the ledger for long, because as soon as one constraint is removed, ambition expands into a larger conceptual problem. Hence his practical advice: buy rather than build what is not distinctive; refine requirements with rapid prototypes; grow systems incrementally; and cultivate a few great designers. The essay is often remembered as a declaration of despair. It is more accurately a declaration of priorities.

## What changed, and what did not

The decades since 1968 have delivered a great deal. High-level languages, garbage collection, type systems and static analysis removed whole categories of error from everyday work. Version control, code review, automated testing and continuous integration turned programming into an empirical discipline with feedback loops. Open-source software and package registries made a vast commons of reusable code available at near-zero marginal cost, and formal verification now produces provably correct microkernels and compilers for projects with unusual budgets. By any measure, the accidental complexity of building a system has fallen enormously.

And yet the familiar phenomena persist. Large projects are still late; requirements still arrive ambiguous and mutate when users see the first version; integration is still where schedules die. Brooks noted that programmers are incurable optimists, and what Kahneman and Tversky later called the planning fallacy explains why: estimates are made from the inside of a novel design, not from the record of similar ones. Every generation has produced its silver bullet, from structured programming and object orientation to offshoring, agile methods and no-code platforms, and every generation has discovered that the bullet was real but not silver: it solved a genuine problem in the accidental terrain and then became part of the terrain itself, bringing new coordination costs and new failure modes.

The deeper continuity is conceptual integrity. The scarce resource in software is not typing; it is the capacity to form a precise, shared understanding of what a system should do and how its parts fit together, and then to preserve it across time, staff changes and shifting requirements. The other continuity is that software is not manufactured but designed and then evolved: most of the cost of a long-lived system lies after its first release, even though the prestige and the estimates attach to the initial build. The engineering metaphor has been productive, but its manufacturing half has misled for six decades.

## The permanent crisis: dependencies and the new silver bullet

The modern form of accidental complexity is the dependency graph. A small application now typically pulls in hundreds of packages, direct and transitive, maintained by strangers, each with its own assumptions, licences and security history. Why write a date parser when thousands of person-hours have already gone into one? But the result is a system whose behaviour depends on code no one on the team has read, and when one small package breaks or is compromised, the failure propagates everywhere. In March 2016 a developer removed an eleven-line package called left-pad from the dominant JavaScript registry, and thousands of projects failed to build. In December 2021 a remote-code-execution flaw in Log4j, a Java logging library embedded in countless enterprise systems, forced emergency patching across the industry. The pattern was captured in a 2020 xkcd cartoon: all modern digital infrastructure resting on a tiny project that someone in Nebraska has maintained since 2003. Reuse solved a Brooksian problem and created a new one: the commons itself needs maintenance, and nobody's schedule includes it.

The newest candidate for a silver bullet is artificial intelligence. A widely cited 2023 study of GitHub Copilot, run by its own researchers, found that participants given the tool completed one specific web-server task roughly 55 per cent faster than a control group. Against that, a 2025 randomised trial by METR, working with sixteen experienced open-source developers on their own mature repositories, found that they took about 19 per cent longer on 246 real tasks when AI tools were available, while believing they had been faster and having forecast a speed-up before they began. Both can be true: they measure different work. The evidence so far fits Brooks's expectation: AI compresses the accidental part of programming, such as boilerplate, API recall and translating between languages, and leaves the essential part, deciding what to build, specifying it precisely, verifying that it does so and integrating it with everything else, roughly where it was. If coding is a third of the effort in a project, even an infinitely fast coder caps out at a one-third saving, and gains in one phase can be eaten by new work in review, testing and trust.

## Evidence and uncertainty

The Garmisch report was compiled from tapes and notes, edited to preserve disagreement rather than consensus, and based on about fifty mostly European and North American participants; it is an eloquent source, not a representative survey. There were no reliable statistics on project failure in 1968, and the industry's favourite figures, the percentages of projects "failed" or "challenged", come from surveys with contestable definitions and response biases. "Software crisis" was partly a rhetorical construction, as Ensmenger argues, and software engineering has never acquired the licensure and legal accountability that "engineering" implies in civil practice.

Brooks's laws are likewise not laws of nature. They are generalisations from a handful of very large projects, and the coordination arithmetic is a heuristic rather than a measurement. Incremental development, open-source ecosystems and modern tooling have changed the constants, sometimes dramatically, even if not the shape of the curve. On artificial intelligence the uncertainty is larger still: both the Copilot and METR studies are small, task-specific and tied to particular tools and populations, and results for experienced developers in mature repositories may not transfer to novices, greenfield work or the next generation of models. What can be said with confidence is narrower: tools are changing the accidental terrain quickly in some settings. The essential terrain moves more slowly, and its state is best judged by the oldest test in the discipline: whether a system does what its users need, reliably, at a cost they can bear, for as long as they need it.

The crisis of 1968 was never a problem to be solved once. It was a condition to be inhabited, with better tools, better institutions and more honesty about what tools can and cannot touch.
