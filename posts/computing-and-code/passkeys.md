---
id: passkeys
title: 'Passkeys and the End of the Password'
author: Edmund Bennett
date: 2026-12-28
theme: computing-and-code
sub_theme: identity
tags:
  - identity
  - cryptography
  - ux
  - security
summary: >-
  Passkeys replace shared passwords with public-key credentials bound to a website's origin, making phishing far harder and account takeover less dependent on server breaches. Yet the convenience of synced passkeys creates new dependencies, and account recovery remains the problem the cryptography cannot solve.
image_url: '/assets/article-images/passkeys.png'
image_caption: 'The FIDO Alliance logo, steward of passkey and WebAuthn standards. Image: Wikimedia Commons.'
references:
  - 'W3C (2021). Web Authentication: An API for Accessing Public Key Credentials Level 2. W3C Recommendation, 8 April 2021.'
  - 'W3C (2026). Web Authentication: An API for Accessing Public Key Credentials Level 3. W3C Recommendation, 25 August 2026.'
  - 'FIDO Alliance (n.d.). Passkeys. https://fidoalliance.org/passkeys/'
  - 'FIDO Alliance (2025). Credential Exchange Format (CXF), Version 1.0, Proposed Standard, 14 August 2025.'
  - 'FIDO Alliance (2024). Credential Exchange Protocol (CXP), Version 1.0, Working Draft.'
  - 'Bonneau, J., Herley, C., van Oorschot, P. C., & Stajano, F. (2012). The Quest to Replace Passwords: A Framework for Comparative Evaluation of Web Authentication Schemes. IEEE Symposium on Security and Privacy.'
  - 'National Institute of Standards and Technology (2025). Digital Identity Guidelines: Authentication and Authenticator Management. NIST Special Publication 800-63B-4.'
---

## A login without a shared secret

The password is an unusually successful bad idea. It is easy to understand, easy to deploy, and works with almost any client that has a keyboard. It is also a secret shared between a user and a service, which means it can be phished, reused, guessed, leaked in a database breach, or sold. Decades of patches - hashing, salting, password managers, one-time codes, security questions - have made the failure modes less uniform without changing the underlying arrangement: to prove who you are, you send the server something it also knows.

A **passkey** changes the arrangement. Instead of a shared secret, the user's device holds a private key and the service stores only the corresponding public key. The private key never travels to the service. Authentication is a signature over a fresh challenge, verifiable by anyone holding the public key but reproducible by nobody else. The idea comes from FIDO2, which combines the W3C's **Web Authentication** API, or WebAuthn, with the FIDO Alliance's Client to Authenticator Protocol. WebAuthn became a W3C Recommendation at Level 2 in April 2021; Level 3 reached Recommendation in August 2026. The passkey is the consumer name for a discoverable FIDO2 credential used across devices, often through a platform's credential manager.

The change is more institutional than mathematical. Public-key signatures are old technology. What took time was agreeing on how a browser, an operating system, an authenticator, and a relying party should talk to one another, then persuading platforms and relying parties to implement the same ceremonies. Passkeys are therefore a case study in how identity infrastructure actually changes: not by a single cryptographic breakthrough, but by a long negotiation over interfaces, attestation, privacy, recovery, and liability.

## The ceremony, and why phishing fails

Using a passkey happens in two ceremonies. In **registration**, the relying party sends the browser a challenge, its identifier, and its requirements. The browser passes them to an authenticator, which creates a key pair scoped to the relying party's domain. The authenticator returns the public key and a credential identifier, and the relying party stores them. In **authentication**, the relying party sends a fresh challenge and a list of acceptable credential identifiers. The authenticator checks that the request is for the relying party it originally enrolled with, asks for consent and perhaps a biometric or PIN, and signs the authenticator data and a hash of the client data. The relying party verifies the signature, the challenge, the origin, and the flags recording whether the user was present and verified.

That ceremony is **phishing-resistant** for a structural reason. A password can be typed into any page that looks convincing; a FIDO credential cannot be released to an arbitrary origin. The browser records the actual origin in the signed client data, and the authenticator enforces the relying party identifier the credential was scoped to. An attacker who copies a bank's login page onto another domain can collect a password and a one-time code, but cannot produce an assertion the bank will accept, because the credential is bound to the bank's origin. Relay and real-time phishing proxies do not fix this: the signature covers the origin the browser saw.

This also changes the consequences of a server breach. If a service loses a password database, attackers may crack weak hashes and reuse the results elsewhere. If it loses a passkey database, they obtain public keys and credential identifiers, neither of which is a usable secret. That does not make the service unhackable: session cookies can be stolen, endpoints can be compromised, relying parties can misconfigure verification, and attackers can target recovery flows. But it removes one of the most productive attack surfaces in modern computing: the large, reusable, phishable shared secret.

## Two kinds of passkey

The word "passkey" covers arrangements with quite different security properties. A **device-bound** credential is generated and used inside a specific authenticator, such as a hardware security key or a platform secure enclave, and the private key is designed not to be exportable. A **synced** passkey is held by a credential manager - Apple's iCloud Keychain, Google Password Manager, Microsoft's credential manager, or a third-party password manager - that encrypts it and copies it to the user's other devices. The first offers stronger assurances about possession; the second offers a login that works on a new phone without a support call.

The distinction matters to assurance frameworks. NIST's SP 800-63B-4, finalised in 2025, treats "syncable authenticators" as acceptable at the lower assurance levels but not at AAL3, the highest level, where non-exportable hardware-bound keys remain the expectation. Synced passkeys can still be multi-factor: the credential is something you have, and a biometric or PIN check supplies something you know or are. But their security now depends on the credential manager's encryption, the account that protects the sync fabric, and the provider's recovery practices. Synchronisation turns a device-bound secret into a divisible asset, guarded by an infrastructure the relying party does not control.

That is not a reason to reject synced passkeys. For most consumer services, the realistic alternative is not a hardware key for every account; it is a password that is reused, phished, or reset through a weak email loop. Synced passkeys are a large usability improvement over both passwords and per-device credentials. But "passkey" is not a single security level, and the right choice depends on what the account can do: a social media login and a high-value bank transfer may reasonably require different authenticators.

## Recovery is the unsolved problem

Every authentication system has a recovery path, and that path is usually the weakest one. Passkeys strengthen the primary ceremony but do not solve what happens when the phone is lost, the laptop is stolen, the security key is left in a hotel room, or the credential manager account is locked. If the user has a second passkey, recovery may be as simple as using it. Many users will not. Then the relying party must fall back to something else: a password, an email reset link, an SMS code, a backup code, a support agent, or an identity-proofing service.

Each fallback reopens the door the passkey closed. Email and SMS can be phished or taken over; a support agent can be socially engineered; a reset flow can be abused to enrol a new credential. Attackers follow the cheapest path, and as passkeys become common on high-value accounts, the recovery path becomes a more attractive target. Synced passkeys push part of this problem up to the platform account: if the user can recover their Apple, Google, or Microsoft account, they can recover their passkeys. That may be more usable than a bank-run process, but it concentrates risk in a handful of cloud accounts and makes the platform's own account recovery the root of trust for many unrelated services.

There is no general solution, because recovery is not primarily a cryptographic problem. It is identity proofing under uncertainty: how can a service distinguish the rightful owner from an impostor when the owner has lost the object that proved ownership? Stronger recovery means more friction and more expensive support; cheaper recovery means weaker security. The familiar measures - several passkeys, a hardware key stored separately, recovery codes, recovery-event monitoring, identity verification - depend on users doing inconvenient things and on relying parties building flows that are easy to get wrong. Bonneau and colleagues' 2012 framework showed that authentication schemes trade benefits against one another; recovery is where that trade-off is hardest to hide.

## Portability and the credential-exchange problem

Synced passkeys make lock-in visible. If passkeys live in one platform's credential manager, moving to another ecosystem may mean re-enrolling every account, and the sync provider becomes a gatekeeper for identity. The FIDO Alliance has responded with two specifications: the **Credential Exchange Format**, or CXF, which defines how credentials including passkeys are represented for transfer, and the **Credential Exchange Protocol**, or CXP, which defines a secure channel for moving them between credential providers. CXF 1.0 became a Proposed Standard in August 2025, with errata in 2026; CXP remains a working draft as of late 2026.

The goal is user choice: a way to export and import credentials between managers without handing plaintext secrets to the network, and a foundation for better recovery and migration. It is closer to telephone number portability than to a cryptographic invention. Portability lowers switching costs and limits platform power, but it also creates a tension. A credential that can be exported for portability is, by design, less firmly bound to a single device. Providers will need different policies for different accounts, users will need to understand consent and encryption, and relying parties will need to accept moved credentials. The specifications are a beginning, not a universal export button.

## The slow end of the password

The phrase "end of the password" is rhetorically satisfying and technically premature. Passkeys are now supported by the major operating systems, browsers, and many consumer services; Google made them a default option for personal accounts in 2023, and enterprise identity providers have added support for security keys and passkey-based sign-in. But identity infrastructure is cumulative. Passwords remain inside legacy applications, shared service accounts, kiosks, smart televisions, command-line tools, and the recovery flows of otherwise modern services. Many organisations still rely on passwords for administrators and vendors, and many users will keep a password fallback for years because losing access is worse than the risk they perceive.

That persistence is not simply inertia. A password works on every client, can be written on paper, can be shared with a colleague, and can be recovered by a human. A passkey needs an authenticator, a browser or app that implements WebAuthn correctly, a credential manager or secure hardware, and a relying party that has thought through recovery. The migration is therefore uneven: fastest where the platform and service are large and the user experience is controlled, slowest where systems are old, embedded, shared, or regulated. Authentication from the 1960s time-sharing password to modern MFA is a history of additions, not replacements. Passkeys will follow that pattern unless relying parties deliberately remove password fallbacks, and doing so responsibly requires solving recovery first.

There is a material dimension to identity infrastructure that is easy to miss. A hardware security key is a small manufactured device; a synced passkey depends on phones, laptops, and data centres; a help desk that resets accounts is a labour system as well as a security control. Designing for longevity, repairability, and multiple authenticators is part of designing for security, because an identity system that forces frequent device replacement is not sustainable even if its cryptography is sound.

## Evidence and uncertainty

The cryptography and the origin-binding mechanism are well established, and WebAuthn has been standardised through two W3C Recommendation levels. The claim that passkeys are phishing-resistant is well grounded in protocol design and security testing; the claim that they will end account takeover is not. Field data on adoption and recovery attacks is patchy and often vendor-reported, and the security of a synced passkey depends on implementation details - encryption, key management, account recovery, attestation policy - that vary between providers. CXP is still a draft, and its interaction with device-bound assurance levels is unresolved. The most honest summary is that passkeys solve a real problem, the phishing and reuse of shared secrets, while relocating rather than eliminating the problem of proving who owns an account.
