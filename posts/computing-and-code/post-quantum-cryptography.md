---
id: post-quantum-cryptography
title: 'Post-Quantum Cryptography: Migrating the World Before It Has To'
author: Edmund Bennett
date: 2026-12-28
theme: computing-and-code
sub_theme: security
tags:
  - cryptography
  - security
  - protocols
  - migration
summary: >-
  Quantum computers capable of breaking RSA and elliptic-curve cryptography do not yet exist,
  yet the replacement standards are finished and the migration clock is already running.
  This essay explains what Shor's algorithm changes, what the new NIST standards contain, and
  why moving the world's public-key infrastructure is a decades-long problem of inventory,
  protocols, and long-lived secrets.
image_url: '/assets/article-images/post-quantum-cryptography.jpg'
image_caption: 'A quantum computing demonstration system. Image: Wikimedia Commons.'
references:
  - 'Shor, P. W. (1994). Algorithms for quantum computation: discrete logarithms and factoring. Proceedings of the 35th Annual IEEE Symposium on Foundations of Computer Science, 124–134.'
  - 'Gidney, C. & Ekerå, M. (2021). How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits. Quantum, 5, 433.'
  - 'NIST (2024). FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard. National Institute of Standards and Technology.'
  - 'NIST (2024). FIPS 204: Module-Lattice-Based Digital Signature Standard. National Institute of Standards and Technology.'
  - 'NIST (2024). FIPS 205: Stateless Hash-Based Digital Signature Standard. National Institute of Standards and Technology.'
  - 'NIST (2026). NIST IR 8547: Transition to Post-Quantum Cryptography Standards. National Institute of Standards and Technology.'
  - 'NSA (2022). Commercial National Security Algorithm Suite 2.0 (CNSA 2.0). National Security Agency.'
  - 'NSA (2026). Commercial National Security Algorithm Suite 2.0 and Quantum Computing: Frequently Asked Questions, version 2.2. National Security Agency.'
  - 'CISA, NIST & NSA (2023). Quantum-Readiness: Migration to Post-Quantum Cryptography. Cybersecurity and Infrastructure Security Agency.'
  - 'Beullens, W. (2022). Breaking Rainbow Takes a Weekend on a Laptop. Advances in Cryptology – CRYPTO 2022.'
  - 'Castryck, W. & Decru, T. (2023). An efficient key recovery attack on SIDH. Advances in Cryptology – EUROCRYPT 2023.'
  - 'Apple (2024). iMessage with PQ3: The new state-of-the-art in quantum security. Apple Security Engineering Blog.'
  - 'NIST (2025). NIST Selects HQC as Fifth Algorithm for Post-Quantum Encryption. National Institute of Standards and Technology.'
---

## A quiet standard

On 13 August 2024, the United States National Institute of Standards and Technology published three documents that most people will never read and that almost everyone will eventually depend on. FIPS 203, 204, and 205 were the first completed federal standards for post-quantum cryptography: algorithms designed to keep secrets safe against an adversary armed with a large quantum computer. The publication capped an eight-year public competition that began in 2016 and drew candidate algorithms from around the world. It was also the starting gun for a migration that will take decades.

Cryptography is unusual among technologies in that its failures are silent. A bridge that is overloaded creaks and cracks; a broken cipher keeps producing plausible ciphertext. The threat from quantum computing is stranger still, because the machines that motivate the change do not yet exist in a useful form. That combination of an invisible threat and an invisible defence makes the migration easy to defer, and expensive to defer too long.

## What Shor's algorithm breaks

In 1994 Peter Shor, then at Bell Labs, showed that a quantum computer could find the prime factors of large integers and solve discrete logarithms in polynomial time. The result was startling because the security of most public-key cryptography rests on the presumed difficulty of exactly those problems. RSA depends on factoring; Diffie-Hellman key exchange, DSA, and elliptic-curve variants depend on discrete logarithms in various groups. Using quantum period-finding and phase estimation, Shor's algorithm would recover private keys from public ones. A single machine of sufficient size and reliability would not merely weaken these systems; it would end them.

Two qualifications matter. First, symmetric cryptography and hash functions are much less affected. Grover's algorithm gives a quadratic speedup for unstructured search, which effectively halves key length against brute force, so AES-256 and SHA-384 or SHA-512 remain comfortable while smaller parameters would not. Second, a machine capable of running Shor's algorithm at cryptographic scale has not been built. The best public resource estimates remain daunting: Craig Gidney and Martin Ekerå showed in 2021 how RSA-2048 could in principle be factored in about eight hours using roughly 20 million noisy physical qubits, and later proposals have reduced that count substantially. Current devices have thousands of physical qubits at most and are only beginning to demonstrate error correction at the scale such a computation would need.

## Three standards

NIST's answer is three standards built on two families of mathematics. FIPS 203 specifies ML-KEM, derived from the CRYSTALS-Kyber submission, a key-encapsulation mechanism whose security rests on the hardness of module-lattice problems. FIPS 204 specifies ML-DSA, derived from CRYSTALS-Dilithium, a digital signature scheme based on related lattice problems. FIPS 205 specifies SLH-DSA, derived from SPHINCS+, a stateless hash-based signature scheme whose security rests only on the properties of cryptographic hash functions.

The pair of signature standards is deliberate redundancy. Lattice schemes are fast and produce reasonably small objects, but they are relative newcomers with more complicated algebra and more room for implementation mistakes. Hash-based signatures are conservative, with security arguments examined for decades, but they are slow and bulky. An ML-DSA-65 signature is about 3,300 bytes and its public key about 1,950 bytes; SLH-DSA signatures range from roughly 7,850 to nearly 50,000 bytes. ML-KEM-768 public keys are about 1,180 bytes and ciphertexts about 1,090 bytes. None of these is outrageous on a modern network, and all are much larger than the 32-to-256-byte keys and signatures typical of elliptic-curve and RSA systems. NIST has kept diversifying: in 2025 it selected HQC, a code-based key-encapsulation mechanism, as a backup to ML-KEM, and it has moved the Falcon-derived FN-DSA signature toward standardisation.

## Harvest now, decrypt later

Key establishment moved first, for a simple reason: encrypted traffic can be copied today and stored until a machine exists to break it. This is the "harvest now, decrypt later" threat. An adversary does not need to break a session in real time; it only needs to record it and wait. Data with a long confidentiality lifetime — diplomatic cables, state secrets, medical and genomic records, legal advice, personnel files, source code, the private keys that protect other secrets — is already exposed to a future decryption capability. Whether any particular intelligence service is doing this at scale is not publicly documented, but the logic is difficult to argue with. The relevant deadline is not the date of the quantum computer; it is that date minus the number of years the data must stay secret.

For signatures the timing is different. A quantum computer able to forge a signature does not retroactively invalidate a signature checked last week, so authentication migration is less immediately urgent than key exchange. But code-signing keys, certificate authorities, firmware roots of trust, and long-lived signed documents create their own exposure, and a signature created today may be verified a decade from now. Both halves of public-key infrastructure need migration; they do not need it on the same schedule.

So the first deployment pattern is hybridisation: combine a classical algorithm and a post-quantum one, so that a connection remains secure unless both are broken. Chrome and Cloudflare began deploying hybrid key exchange at scale in 2024, using X25519 with ML-KEM-768 after an earlier Kyber parameter set. Apple's iMessage adopted a hybrid design called PQ3 in 2024, and Signal added PQXDH in 2023. Hybrids cost bandwidth and computation and complicate protocol state machines, but they hedge two risks at once: that lattices turn out weaker than believed, and that a new implementation has a bug.

## The inventory is the hard part

Swapping a library is the easy part. The Quantum-Readiness guidance issued jointly by CISA, NIST, and NSA in 2023 describes the real work as a lifecycle: inventory where public-key cryptography is used, prioritise by risk and data lifetime, build a plan, and treat crypto-agility as an architectural requirement. An inventory is a surprisingly large undertaking. Public-key cryptography sits in TLS certificates and their chains, SSH host and user keys, VPNs, code signing, package repositories, email signing and encryption, document signatures, hardware security modules, smart cards, trusted platform modules, secure boot, mobile basebands, payment terminals, industrial controllers, medical devices, cars, satellites, and identity documents.

Each of those sits in a different renewal cycle. A web-server certificate can be replaced in a day. A root certificate embedded in firmware may live for fifteen years. A satellite may be designed for twenty and launched with hardware that cannot be updated. A hospital's infusion pumps, a substation's remote terminal units, a factory's robots: these are computers with cryptographic libraries baked in. Organisations that have never had a complete list of their certificates, keys, and algorithms are discovering that they have needed one all along. A Cryptography Bill of Materials, generated by scanning source code, binaries, and network traffic, is becoming part of the same discipline as a software bill of materials.

Protocols have different migration paths. TLS 1.3 was designed with a key schedule flexible enough to accommodate new key-exchange groups, which is why hybrid key exchange arrived within a year or two of the standards. ML-KEM is a key-encapsulation mechanism, not a Diffie-Hellman function, so protocols that expected a shared exponent must be adjusted. Certificate formats and authorities must carry larger keys and signatures; DNSSEC, with its small UDP responses and fragmentation problems, may need new transport and record designs; SSH, IKE, CMS, and OpenPGP each have their own communities, release cycles, and installed bases. The standards are a beginning, not a finish line.

## Deadlines and their limits

Policy schedules now give the migration a calendar, even without a quantum computer. NIST IR 8547, published as an initial public draft in November 2024 and finalised in October 2026, sets out the retirement of quantum-vulnerable algorithms in NIST standards: they are deprecated after 2030 and disallowed after 2035. For United States national security systems, the NSA's Commercial National Security Algorithm Suite 2.0 narrows the allowed choices to the strongest parameter sets and, under timelines summarised in its updated FAQ, requires CNSA 2.0 in all new acquisitions from 1 January 2027, phases out equipment that cannot support it by the end of 2030, and mandates it by the end of 2031. These dates are not predictions about quantum hardware. They are procurement and planning instruments meant to force motion through institutions that move slowly.

It helps to remember how long previous cryptographic transitions took. The Advanced Encryption Standard replaced the Data Encryption Standard as a federal standard in 2001, roughly five years after NIST called for candidates, yet migration of legacy systems continued for years afterwards. The deprecation of SHA-1 began in the mid-2000s and is still not complete in every corner of the internet. Migration is not a product launch; it is a slow replacement of the installed base, paced by budgets, procurement, certification, and the plain fact that nobody gets promoted for replacing a cipher that still appears to work. The organisations that will do well began inventorying and adding agility early.

There is also a risk of overcorrection. Predictions of a "Q-day" have been made for years and have been wrong for years. A security programme driven by a date rather than by data-lifetime analysis can spend money in the wrong places, or freeze in the face of vendor marketing. The sensible framing is risk-based: identify what must stay secret longer than the plausible arrival time of a large quantum computer, protect that first with hybrids, and build the machinery to move everything else on a managed schedule.

## Evidence and uncertainty

The largest uncertainty is physical: no one knows when a cryptographically relevant quantum computer will exist, if ever. Resource estimates are engineering analyses, not demonstrations. Gidney and Ekerå's 2021 estimate of 20 million noisy qubits and eight hours for RSA-2048 has been revised downward by later work, and future improvements could lower it further; every estimate depends on assumptions about gate error rates, routing, magic-state distillation, and the circuit being optimised. Whatever the exact number, it is far beyond today's machines, which is why the threat is often described as distant until, suddenly, it is not.

The cryptographic uncertainty is different. ML-KEM and ML-DSA are not proven secure; they rest on the presumed hardness of lattice problems, supported by decades of cryptanalysis and reductions in the random-oracle model. The field has been humbled before: Rainbow, a signature finalist in the NIST process, was broken by an attack that ran on a laptop over a weekend in 2022, and SIKE, a key-encapsulation alternative built on supersingular isogenies, fell the same year. The attacks struck schemes inside the standardisation process, which is exactly what a public process is for. Implementation security adds another layer: timing leaks, fault attacks, weak random-number generators, and decapsulation failure handling have undone more deployed cryptography than algebra ever has.

The "harvest now, decrypt later" hypothesis rests on inference about intelligence practices rather than published evidence at scale. It is logically strong even if instances are difficult to confirm. Policy timelines are commitments, not physics; they can be revised, and the final text of IR 8547 is stricter than its draft. What is not uncertain is the direction: RSA and elliptic-curve cryptography as used today are vulnerable in principle to Shor's algorithm, replacement standards exist and are already deployed in hybrids, and inventorying and migrating a global public-key infrastructure takes years regardless of when the machine arrives. The best time to begin was before the standards were final. The second-best time is before the data is copied.
