---
id: local-first-software
title: 'Local-First Software and Durable Data'
author: Edmund Bennett
date: 2026-12-28
theme: computing-and-code
sub_theme: archival
tags:
  - local-first
  - crdt
  - archival
  - data-ownership
summary: >-
  A personal document written today may outlive the service that stores it, the application
  that renders it, and the company that runs both. This essay explores how local-first
  software, conflict-free replicated data types, and plain-text authoring can make data durable
  enough to survive platform decay, and why durability remains a practice rather than a product.
image_url: '/assets/article-images/local-first-software.jpg'
image_caption: 'The Xerox Alto, an early personal computer with local storage. Image: Wikimedia Commons.'
references:
  - 'Kleppmann, M., Wiggins, A., van Hardenberg, P. & McGranaghan, G. (2019). Local-first software: You own your data, in spite of the cloud. Proceedings of the ACM SIGPLAN International Symposium on New Ideas, New Paradigms, and Reflections on Programming and Software (Onward! 2019), 154–178.'
  - 'Shapiro, M., Preguiça, N., Baquero, C. & Zawirski, M. (2011). Conflict-Free Replicated Data Types. Stabilization, Safety, and Security of Distributed Systems (SSS 2011), Lecture Notes in Computer Science 6976, 386–400.'
  - 'Shapiro, M., Preguiça, N., Baquero, C. & Zawirski, M. (2011). A Comprehensive Study of Convergent and Commutative Replicated Data Types. INRIA Research Report RR-7506.'
  - 'Kleppmann, M. & Beresford, A. R. (2017). A Conflict-Free Replicated JSON Datatype. IEEE Transactions on Parallel and Distributed Systems, 28(10), 2733–2746.'
  - 'Kleppmann, M., Gomes, V. B. F., Mulligan, D. P. & Beresford, A. R. (2019). Interleaving anomalies in collaborative text editors. Proceedings of the 6th Workshop on Principles and Practice of Consistency for Distributed Data (PaPoC).'
  - 'Weidner, M. & Kleppmann, M. (2023). The Art of the Fugue: Minimizing Interleaving in Collaborative Text Editing. arXiv:2305.00583.'
  - 'Rothenberg, J. (1999). Ensuring the Longevity of Digital Documents. Scientific American, 280(1), 42–47.'
  - 'Kuny, T. (1997). A Digital Dark Ages? Challenges in the Preservation of Electronic Information. 63rd IFLA Council and General Conference.'
  - 'Rosenthal, D. S. H., Robertson, T. S., Lipkis, T., Reich, V. & Morabito, S. (2005). Requirements for Digital Preservation Systems: A Bottom-Up Approach. D-Lib Magazine, 11(11).'
  - 'Rosenthal, D. S. H. & Reich, V. (2000). Permanent Web Publishing. Proceedings of the USENIX Annual Technical Conference.'
  - 'ISO (2012). ISO 14721:2012, Space data and information transfer systems — Open archival information system (OAIS) — Reference model.'
  - 'Abramatic, J.-F., Di Cosmo, R. & Zacchiroli, S. (2018). Building the Universal Archive of Source Code. Communications of the ACM, 61(10), 29–31.'
  - 'Library of Congress (2023). Recommended Formats Statement. Library of Congress.'
---

## The document and its chain of custody

What would it take for a document written this year to be readable, and still editable, in 2050? The question sounds like a matter of file formats, and it is partly that. But a file is only the residue of a chain: the application that wrote it, the service that synchronised it, the account that authenticated you, the format that encoded it, and the software that will one day render it. When we entrust a note to a cloud application, we rely on a company to keep every link in that chain intact for decades. In the origin story on this site, I argued that paper's great gift was a cheapness that made copying, drafting, and comparison possible. Digital text is cheaper still. What it lacks is paper's indifference to institutions: a sheet of paper does not need its manufacturer to remain solvent in order to be read. Making digital documents similarly durable is not automatic; it has to be designed and maintained.

## The cloud bargain and platform decay

The bargain of software as a service is genuinely attractive. Someone else runs the servers, protects against disk failure, updates the application, synchronises across devices, and handles real-time collaboration. For most people, a good cloud service is a better custodian of their data than a laptop that may be lost or a backup drive that is never plugged in. The problem is structural: a personal archive is meant to last decades, while a consumer service often lasts a few years, and the incentives of company and owner diverge over time.

Platform decay rarely arrives as a single dramatic shutdown. More often it is a slow narrowing: prices rise, exports lose structure, APIs close, a product is acquired and folded into another, a format stops being readable by newer versions, or the service simply disappears. Google Reader closed in 2013, Vine closed in 2017, and Yahoo Groups shut down in 2019–2020, initially deleting its archives. Server-side data exists at the pleasure of the server's owner. Even where export exists, it routinely strips the context that gave the data meaning: comments, revision history, links, permissions, and database structure. The data becomes enshrined in the service that produced it, and the export is a flattened relic. Digital preservation specialists put it well: preservation is a process, not a format. The Open Archival Information System reference model, standardized as ISO 14721, treats long-term access as an active cycle of ingest, storage, migration, and verification, not a one-off act of saving.

## Local-first: a reversal of roles

In 2019, Martin Kleppmann, Adam Wiggins, Peter van Hardenberg, and Mark McGranaghan, working with the research lab Ink & Switch, published "Local-first software: You own your data, in spite of the cloud" at the Onward! symposium. They proposed seven ideals: work should be fast enough that the interface never shows a spinner; it should be available on multiple devices; the network should be optional; collaboration should be as good as cloud apps; data should remain accessible for the long now; security and privacy should be the default; and the user should retain ultimate ownership and control.

The architectural move is simple: the copy on your device is primary, and servers hold secondary copies that help synchronise and back up. In a conventional web application, the server owns the truth and the client sends requests and waits; withholding the network produces an error. In a local-first application, the local store is authoritative for the user. Edits happen immediately, and synchronisation is a background process that reconciles copies when a network appears. The server becomes an optional convenience, and the data lives in a format the user can keep.

## CRDTs: collaboration without a referee

Collaboration without a central server needs a way to merge edits that arrived in different orders on different machines and still leave everyone with the same result. Conflict-free replicated data types, or CRDTs, are the main answer. The term was coined by Marc Shapiro, Nuno Preguiça, Carlos Baquero, and Marc Zawirski in 2011. A CRDT is a data type whose concurrent operations can be merged in any order and any number of times and still converge. The merge is commutative, associative, and idempotent, a join on a semilattice; the associated guarantee is called strong eventual consistency.

A grow-only counter lets each replica keep its own tally and reaches the global total by taking the maximum of the per-replica values. A grow-only set merges by union. A register can use last-writer-wins ordering with logical clocks, or keep every concurrent value until a later write supersedes them. More elaborate CRDTs handle sets, maps, JSON documents, and collaborative text sequences; Automerge and Yjs are the best-known production implementations.

The name overpromises slightly. "Conflict-free" does not mean that two users' intentions are reconciled intelligently. It means the merge rule is deterministic and automatic. If two people edit the same sentence at once, the structure settles on a state without asking, and that state may surprise them. Last-writer-wins silently discards the loser. Sequence CRDTs can interleave characters from concurrent insertions in ways no human would write, as Kleppmann and colleagues documented in 2019; Yjs uses an algorithm called YATA and Automerge a related RGA-style scheme, while newer designs such as Fugue try to avoid the problem more systematically. CRDTs keep deleted or superseded content as tombstones and history, so memory grows, and reclaiming space requires knowing that every replica has seen an update. These are solvable engineering problems, but they are not free, and they show why local-first collaboration is hard to retrofit onto systems built around a central clock.

## Encryption, conflicts, and backup

Two further problems separate the demonstration from the archive. The first is encryption. A sync server that merges documents on the user's behalf must be able to read them, which sits awkwardly with end-to-end encryption. Local-first systems can instead encrypt data before it leaves the device and have the server relay opaque ciphertext, with each client decrypting and merging locally. That protects content, though not metadata such as who edits which document and when. It also makes key management the user's problem: multiple devices, group changes, revocation, and recovery. Lose the key and the data is gone even though every copy is safe; remove a member from a group and you do not erase what they already hold. Group key agreement protocols such as Messaging Layer Security, standardised as RFC 9420 in 2023, address some of this, but the trade-off between privacy, recoverability, and contractual deletion has no clean technical answer.

The second is deletion and corruption. Replication is not backup. A CRDT or sync engine faithfully propagates whatever happens, including a mistaken deletion, a botched migration, or a bug. Keeping three copies on three machines that all run the same synchronisation software is one copy of a mistake. Durable practice needs independent, versioned, ideally offline copies, checksums to detect silent bit rot, and periodic verification and restore tests. The preservation literature reached the same conclusion: lots of copies keep stuff safe, but only when they are independent, the custodians are diverse, and repairs happen routinely.

## What survives to 2050

What, then, makes a document likely to be readable in 2050? No format guarantees it, but some properties help. Plain text is the strongest foundation: UTF-8 text can be opened by any editor, inspected with basic tools, and printed. Markdown adds simple structure at the cost of a tiny syntax, though its many dialects mean that tables, footnotes, and extensions vary between renderers; CommonMark was an attempt to standardise the core. For richer documents, open, well-specified formats such as HTML, PDF/A, and OpenDocument are better bets than proprietary binaries whose specifications are unavailable. The Library of Congress maintains a Recommended Formats Statement for exactly this reason.

Metadata and provenance matter as much as encoding. A folder of files without dates, authors, or context can survive byte-perfectly and still become meaningless. A repository with a readable history, a licence, and a short README describing what the data is and how it was produced is more useful in twenty-five years than a larger, tidier pile. Software Heritage, founded in 2015, treats source code as cultural and scientific heritage and preserves it independently of any single forge. For the persistent web of links and citations, the Internet Archive performs a similar service. None of this solves software obsolescence, but it shifts the bet from the survival of one product to the survival of formats, copies, and institutions.

## This site as a small example

This site illustrates the approach by accident. Every essay, including this one, lives as a Markdown file with a block of YAML front matter in a Git repository. The posts directory is the source of truth. A small Node script, scripts/generate-sample-blogs.mjs, reads the files at build time and generates a TypeScript module that the Angular application renders. Nothing in the essays depends on a database or the website's servers. Anyone with a clone of the repository and the script can reconstruct every article as text, and Git history preserves earlier drafts, even though the site is a modern web application with a large dependency tree.

The limits are instructive too. The repository is hosted by a third party, the dependencies come from a package registry, and the build depends on a specific Node toolchain whose versions are pinned by a lockfile. Markdown embeds no rendering standard, so a reader in 2050 would have to infer conventions that are simple enough from the source. The content is far more durable than the presentation, which is the right order of priorities. The essays will be readable in any text editor even if the Angular application is long gone. The toolchain is a convenience around the text, not a condition of its survival.

## Evidence and uncertainty

The evidence is uneven. The formal properties of CRDTs are mathematically well established: convergence follows from the algebraic properties of the merge. Whether an editor preserves user intention is an empirical question, answered by user studies and incident reports, and implementations differ in how they handle concurrent edits.

Claims about platform decay rest largely on case studies. We notice the services that shut down or degrade, less often those that quietly keep running for twenty years, and never the counterfactual in which an owner kept a local archive. The claim that plain text is more durable than a proprietary format rests on the history of computing rather than controlled experiments: it is a judgement about how many dependencies must survive. Nobody has a fifty-year dataset of personal digital documents read by independent people, because the experiment is only now reaching middle age.

LOCKSS showed that redundant independent copies can keep web content alive for a long time, but it works because of the institutions and repair processes around the copies, not because copying is magic. Encryption protects confidentiality but creates new single points of failure in keys. A format can be open and still go unused; a proprietary format can survive because a large community and many tools support it.

The conclusion is modest. No format or architecture will make a document immortal, but durability is not a mystery either. It is a set of choices that favour independence over convenience: open formats, readable source text, many copies in many places with checksums, version history, documentation of meaning, and people or institutions with a reason to keep the files alive. Paper became durable partly because it was cheap and inert; digital documents are cheap but not inert. Their durability has to be renewed on purpose, which is exactly what the local-first idea asks us to take seriously.
