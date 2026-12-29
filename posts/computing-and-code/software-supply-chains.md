---
id: software-supply-chains
title: 'Software Supply Chains: From SBOM to Reproducible Builds'
author: Edmund Bennett
date: 2026-12-28
theme: computing-and-code
sub_theme: build-systems
tags:
  - supply-chain
  - security
  - build-systems
  - reproducibility
summary: >-
  Modern software is assembled from hundreds of third-party parts by a pipeline that executes
  strangers' code, which makes the build system part of the attack surface. From SolarWinds
  and the xz-utils backdoor to SBOMs, SLSA provenance, Sigstore, lockfiles, and reproducible
  builds, this essay argues that trust in software is a material property produced by
  verifiable processes and sustained by maintainers.
image_url: '/assets/article-images/software-supply-chains.png'
image_caption: 'A supply-and-demand diagram illustrating upstream dependencies. Image: Wikimedia Commons.'
references:
  - 'CISA (2020). Emergency Directive 21-01: Mitigate SolarWinds Orion Code Compromise. Cybersecurity and Infrastructure Security Agency.'
  - 'CISA (2021). MAR-10318845-1.v1: SUNBURST. Cybersecurity and Infrastructure Security Agency Analysis Report AR21-039A.'
  - 'SolarWinds (2021). Form 8-K, 7 May 2021. U.S. Securities and Exchange Commission.'
  - 'Freund, A. (2024). backdoor in upstream xz/liblzma leading to ssh server compromise. oss-security mailing list, 29 March 2024.'
  - 'CISA (2024). Reported Supply Chain Compromise Affecting XZ Utils Data Compression Library, CVE-2024-3094. Cybersecurity and Infrastructure Security Agency.'
  - 'NTIA (2021). The Minimum Elements for a Software Bill of Materials (SBOM). U.S. Department of Commerce.'
  - 'SLSA (2026). Supply-chain Levels for Software Artifacts: Specification, version 1.2. Open Source Security Foundation.'
  - 'Newman, Z., Meyers, J. S. & Torres-Arias, S. (2022). Sigstore: Software Signing for Everybody. Proceedings of the ACM SIGSAC Conference on Computer and Communications Security (CCS).'
  - 'Lamb, C. & Zacchiroli, S. (2022). Reproducible Builds: Increasing the Integrity of Software Supply Chains. IEEE Software, 39(2).'
  - 'Reproducible Builds (2026). Reproducible Builds: Tools, Reports and Statistics. The Reproducible Builds project, reproducible-builds.org.'
  - 'Thompson, K. (1984). Reflections on Trusting Trust. Communications of the ACM, 27(8), 761–763.'
  - 'Wheeler, D. A. (2005). Countering Trusting Trust through Diverse Double-Compiling. Proceedings of the 21st Annual Computer Security Applications Conference (ACSAC).'
  - 'Birsan, A. (2021). Dependency Confusion: How I Hacked Into Apple, Microsoft and Dozens of Other Companies. Medium.'
  - 'Eghbal, N. (2016). Roads and Bridges: The Unseen Labor Behind Our Digital Infrastructure. Ford Foundation.'
---

## The pipeline is part of the product

A modern application is less a piece of writing than a logistics operation. A typical web project pulls in dozens of direct dependencies and hundreds of indirect ones, each maintained by someone the author has never met; its build runs on a platform that executes other third parties' code; and its artefact is assembled by tools themselves assembled from other tools. The path from a developer's source file to the binary or bundle running on a server is the software supply chain. For most of computing history it was treated as plumbing. Since 2020 it has been recognised as a prime attack surface, because compromising one link can reach thousands of victims at once while carrying the vendor's own signature.

Two incidents frame the modern conversation. The SolarWinds compromise of 2020 showed that an attacker who owns the build pipeline can ship malware inside a trusted, correctly signed update. The xz-utils backdoor of 2024 showed that an attacker who owns a maintainer's trust can put code into a release that passes automated checks because it was never in the audited source at all. Read together, they say something uncomfortable: the source repository, the build system, the release archive, and the signature are four different things, and trust in one does not imply trust in the others.

## Two breaches that rearranged the furniture

In 2020, intruders later attributed by the United States government to Russia's foreign intelligence service inserted the SUNBURST backdoor into SolarWinds's Orion network-management platform not by editing its source repository but by manipulating its automated build environment. A code injector later named SUNSPOT inserted the backdoor into builds released between March and June 2020. Because the malicious library was signed by SolarWinds and delivered through the normal update channel, it was trusted by design. About 18,000 customers downloaded the affected updates, though SolarWinds estimated that fewer than 100 were actually compromised through SUNBURST. On 13 December 2020, CISA issued Emergency Directive 21-01 ordering federal agencies to disconnect the affected versions.

Where SolarWinds compromised a build system, xz-utils compromised a person's trust. A contributor using the name Jia Tan spent roughly two years making legitimate contributions to xz-utils before becoming a co-maintainer. In the 5.6.0 and 5.6.1 release tarballs of early 2024, the backdoor existed only in the tarball, not in the upstream Git repository: a modified build script and disguised test files combined at build time to extract a prebuilt object and alter functions in liblzma, which could intercept authentication in OpenSSH's sshd on specific glibc-based x86-64 Linux systems. Andres Freund, a Microsoft engineer, noticed odd SSH behaviour and valgrind errors and reported the problem on 29 March 2024; the backdoor became CVE-2024-3094. Most stable distributions had not shipped it, though Fedora rawhide, openSUSE Tumbleweed, and Debian testing and unstable had. The episode also involved a pressure campaign on the original, unpaid maintainer. Both attacks worked because nobody could easily answer a simple question: what exactly went into this artefact, and who could have changed it?

## Inventories: the SBOM

The most basic answer is a software bill of materials. Like a food ingredient label, an SBOM is a machine-readable list of components, versions, suppliers, and dependency relationships. Following Executive Order 14028 in 2021, the National Telecommunications and Information Administration published minimum elements: supplier name, component name, version, other unique identifiers, dependency relationship, author of the SBOM data, and a timestamp. Two formats dominate: SPDX, maintained by the Linux Foundation and standardised through ISO/IEC 5962, and CycloneDX, from OWASP and now standardised as ECMA-424. The European Union's Cyber Resilience Act, in force since December 2024 with main obligations from December 2027, gives component transparency a legal footing.

SBOMs earned their reputation when Log4Shell arrived in December 2021: organisations that knew where Log4j was used could patch far faster than those that had to search. But an SBOM is a statement about an inventory, not a certificate of safety. The presence of a component does not mean a vulnerable code path is reachable, and Vulnerability Exploitability eXchange documents exist to say so. SBOMs are only as complete as the generators that produce them, often miss statically linked or vendored code, age quickly, and describe an artefact rather than the process that built it. They are necessary and insufficient.

## Provenance and signing

Provenance picks up where inventory stops by recording how an artefact was produced. SLSA, the Supply-chain Levels for Software Artifacts framework now stewarded by the Open Source Security Foundation, organises this into tracks and levels. The Build track runs from L0 to L3. L1 requires provenance showing how a package was built, which is enough to catch mistakes. L2 requires signed provenance generated by a hosted build platform, raising the cost of tampering after the build. L3 requires a hardened build platform with strong isolation and non-falsifiable provenance, raising the cost of tampering during the build. A Source track, added in version 1.1, covers version control, history, technical controls, and code review. SLSA is about the integrity of the path from source to artefact, not about whether the source is good or the artefact is safe.

Making provenance verifiable in practice owes much to Sigstore. Its keyless signing flow, available through the cosign tool, uses an OpenID Connect identity to obtain a short-lived certificate from Fulcio, signs the artefact or attestation with an ephemeral key, and records the event in Rekor, an append-only transparency log. The npm registry has accepted provenance attestations from GitHub Actions builds since 2023. The transparency log is the clever part: because signing events are public and auditable, an attacker who steals a maintainer's identity still risks detection. It is also the fragile part: verification is only as good as the identity provider, the CI workflow, and whether anyone actually checks.

## Lockfiles and the daily discipline

Long before an organisation reaches for transparency logs, it can make its builds deterministic about dependencies. A lockfile such as npm's package-lock.json records exact versions, download locations, and integrity hashes for the entire dependency graph. The command npm ci installs strictly from that file, refuses to proceed if it disagrees with package.json, and deletes node_modules first. Compared with npm install, which may quietly update the lockfile, it makes continuous-integration builds reproducible with respect to dependency versions and catches registry substitution through the integrity hash.

The limits are worth stating plainly. A lockfile freezes whatever was resolved, including a malicious version if it was already present. It says nothing about install scripts, which run arbitrary code during installation, and nothing about dependencies outside its scope, such as container base images or CI actions referenced by mutable tags. Dependency confusion, the technique Alex Birsan used in 2021 to get packages installed inside companies including Apple and Microsoft, works by registering public packages with the same names as internal ones and relying on resolver precedence. Typosquatting, compromised maintainer accounts, and abandoned packages outlive any single lockfile.

## Reproducible builds

Reproducible builds are the strongest integrity check for the artefact itself: given the same source, build instructions, and environment, the output should be bit-for-bit identical. In practice builds are non-deterministic because of timestamps, file ordering, absolute paths, locale settings, random seeds, and embedded build identifiers. The Reproducible Builds project and its tools, including the SOURCE_DATE_EPOCH convention, strip-nondeterminism, diffoscope for structured comparisons, and rebuilderd for independent rebuilds, exist to eliminate or explain those differences. Debian's reproducibility testing and rebuild infrastructure report that more than 95 percent of packages in its testing suite build reproducibly on amd64. Lamb and Zacchiroli argued in IEEE Software in 2022 that reproducibility is a practical foundation for supply-chain integrity.

What reproducibility buys is independence: anyone can rebuild from the published source and compare hashes rather than trusting a single build farm. What it does not buy is safety. A backdoor committed to the source repository reproduces perfectly. Ken Thompson's 1984 lecture "Reflections on Trusting Trust" showed that a compiler could insert a backdoor into the programs it compiles while leaving no trace in the source; David Wheeler's diverse double-compiling is one attempt to counter that. Reproducibility also depends on the toolchain, since two environments are identical only in a relative, defined sense. Yet the xz case shows the value: because the backdoor lived only in the release tarball, rebuilding from the audited Git tag would not have produced it. A strong rebuild-and-compare practice turns a source-archive mismatch from invisible into evidence.

## Trust as a material property

Trust in software is often discussed as if it were a reputation or a badge. Both incidents suggest it is better understood as a material property, located in concrete things: the code that was reviewed, the commits that were signed, the build environment that was isolated and logged, the hash that matches, the transparency-log entry that someone checks, the maintainer who had the time and support to say no. That reframes the economics. Nadia Eghbal's Roads and Bridges, published by the Ford Foundation in 2016, documented how much critical digital infrastructure rests on a small number of largely unpaid maintainers. The xz episode weaponised that precarity; SolarWinds showed that even well-resourced vendors can treat build integrity as secondary. SBOMs, SLSA levels, Sigstore signatures, lockfiles, and reproducible builds each harden one link, but compliance regimes can also generate paperwork without changing risk. The hard question is whether the institutions that depend on open-source software will pay for its maintenance and verification.

This site is a small example. Its repository commits a package-lock.json, its CI workflow installs with npm ci, runs lint, tests, a production build, end-to-end tests, and a dependency audit, and its container build starts from npm ci too. That discipline makes the dependency graph inspectable; it is still several hundred packages of mostly volunteer code fetched from a public registry, and the actions it uses are referenced by version tags rather than pinned commit hashes. Security here is a practice, not a state that has been achieved.

## Evidence and uncertainty

Supply-chain security is long on frameworks and short on measurement. Incident counts are biased by disclosure practices and detection ability: a compromise nobody notices is not counted, and one that is caught by luck, as xz was caught by the attention of one engineer, says little about whether recommended controls would have caught it. Attribution of SolarWinds to a particular intelligence service is a government assessment, not a publicly demonstrated fact. Studies of SBOM quality find incomplete component lists, missing dependency relationships, and inconsistent identifiers.

Adoption of SLSA and Sigstore is concentrated among large firms and projects already hosted on major platforms that generate provenance automatically; signing is more common than verification, and a signature proves provenance, not benevolence. Reproducibility statistics measure whether source packages rebuild in particular test environments, not whether the source is trustworthy or whether downstream users verify the result. The xz backdoor was discovered before it reached stable distributions through a combination of unusual technical symptoms and a single engineer's persistence; how much of that was skill and how much luck is unknowable. Lockfiles prevent some classes of accident and attack and create a false sense of completeness about others.

What is robust is the framing. The build pipeline executes third-party code and is therefore part of the attack surface. Source review without artefact verification leaves a gap between what was read and what was shipped. Maintainer capacity is a security parameter, not a staffing footnote. And the basic practices are available to small projects without pretending to be sufficient: commit a lockfile, install from it in CI, limit privileges, pin what you can, publish and check provenance, and prefer fewer dependencies. Trust is not something a project announces. It is something its artefacts allow others to check.
