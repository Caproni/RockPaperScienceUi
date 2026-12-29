---
id: tcp-ip-flag-day
title: 'The Flag Day That Built the Internet'
author: Edmund Bennett
date: 2026-12-28
theme: computing-and-code
sub_theme: protocols
tags:
  - internet
  - protocols
  - standards
  - migration
summary: >-
  On 1 January 1983 the ARPANET turned off its old host protocol and switched on TCP/IP. The
  cutover was planned in an RFC, carried out by a small community with a shared deadline, and
  never repeated on that scale. It is a case study in open standards, voluntary coordination
  and the path dependence that success brings.
image_url: '/assets/article-images/tcp-ip-flag-day.png'
image_caption: 'Logical map of the ARPANET in March 1977. Image: Wikimedia Commons.'
references:
  - 'Cerf, V. G. & Kahn, R. E. (1974). A Protocol for Packet Network Intercommunication. IEEE Transactions on Communications, 22(5), 637–648.'
  - 'Cerf, V. G., Dalal, Y. K. & Sunshine, C. A. (1974). Specification of Internet Transmission Control Program. RFC 675.'
  - 'Postel, J. (1981). Internet Protocol: DARPA Internet Program Protocol Specification. RFC 791.'
  - 'Postel, J. (1981). Transmission Control Protocol: DARPA Internet Program Protocol Specification. RFC 793.'
  - 'Postel, J. (1981). NCP/TCP Transition Plan. RFC 801.'
  - 'Leiner, B. M. et al. (1997). A Brief History of the Internet. Internet Society.'
  - 'Clark, D. D. (1988). The Design Philosophy of the DARPA Internet Protocols. SIGCOMM 1988, Computer Communication Review, 18(4), 106–114.'
  - 'Saltzer, J. H., Reed, D. P. & Clark, D. D. (1984). End-to-End Arguments in System Design. ACM Transactions on Computer Systems, 2(4), 277–288.'
  - 'Baran, P. (1964). On Distributed Communications: I. Introduction to Distributed Communications Networks. RAND Corporation.'
  - 'Davies, D. W., Bartlett, K. A., Scantlebury, R. A. & Wilkinson, P. T. (1967). A Digital Communication Network for Computers Giving Rapid Response at Remote Terminals. ACM Symposium on Operating System Principles.'
  - 'Clark, D. D. (1992). A Cloudy Crystal Ball: Visions of the Future. Proceedings of the Twenty-Fourth Internet Engineering Task Force.'
  - 'Jacobson, V. (1988). Congestion Avoidance and Control. SIGCOMM 1988, Computer Communication Review, 18(4), 314–329.'
  - 'Fuller, V., Li, T., Yu, J. & Varadhan, K. (1993). Classless Inter-Domain Routing (CIDR): an Address Assignment and Aggregation Strategy. RFC 1519.'
  - 'Egevang, K. & Francis, P. (1994). The IP Network Address Translator (NAT). RFC 1631.'
  - 'Deering, S. & Hinden, R. (1998). Internet Protocol, Version 6 (IPv6) Specification. RFC 2460.'
  - 'Deering, S. & Hinden, R. (2017). Internet Protocol, Version 6 (IPv6) Specification. RFC 8200.'
  - 'Arends, R., Austein, R., Larson, M., Massey, D. & Rose, S. (2005). DNS Security Introduction and Requirements. RFC 4033.'
  - 'Rescorla, E. (2018). The Transport Layer Security (TLS) Protocol Version 1.3. RFC 8446.'
  - 'Iyengar, J. & Thomson, M. (2021). QUIC: A UDP-Based Multiplexed and Secure Transport. RFC 9000.'
  - 'Google (2026). IPv6 Adoption Statistics. https://www.google.com/intl/en/ipv6/statistics.html'
---

## The day the network changed its mind

On 1 January 1983 the ARPANET, the packet-switched research network that had been running since 1969, switched off its host-to-host protocol and switched on TCP/IP. In the vocabulary that grew up around such migrations, it was a "flag day": a cutover with no backward compatibility, a date on which everything old was switched off and everything new had to be in place.

The date was not a surprise. It had been fixed in the NCP/TCP Transition Plan, RFC 801, published in November 1981, which set out a timetable, a migration path and deadlines for every host on the network. The flag day ended a campaign begun a decade earlier in the design of a protocol for connecting networks. It is worth studying because it shows what it takes to change the rules of a running system that cannot be shut down, and because the world it made is one in which such a change has never again been attempted at scale.

## From one network to many

The ARPANET's central idea was not the one most people remember. It used packet switching: messages are broken into small chunks that travel independently and are reassembled at the destination. Paul Baran at RAND developed the idea in the early 1960s for a survivable military voice network; Donald Davies at Britain's National Physical Laboratory gave it the name "packet". The ARPANET was proposed by Lawrence Roberts at the Pentagon's Advanced Research Projects Agency in 1967, built by Bolt Beranek and Newman, and connected its first four host computers in 1969. It was a resource-sharing network for researchers, not a bomb-proof command system; the survival story belongs to Baran's separate study, as the Internet's own historians note.

By 1970 the ARPANET had a host-to-host protocol, the Network Control Protocol, and by 1972 its first killer application, electronic mail. NCP assumed one network with reliable packet switches and treated it as a dependable pipe; it could not address networks beyond the ARPANET's switches and had no end-to-end error recovery of its own. Those assumptions broke when the agency began building packet radio and packet satellite networks. What was needed was not a better single network but a protocol that could join different networks without requiring any of them to change.

Vint Cerf and Bob Kahn published the answer in 1974: "A Protocol for Packet Network Intercommunication". The first TCP specification, RFC 675, appeared that December. Each network would stand on its own and need no internal changes to be connected. Communication would be best effort: if a packet was lost, the sending host would send it again. Simple gateways, later called routers, would forward packets without tracking individual conversations. There would be no global control. Reliability, ordering and retransmission would live in the hosts at the two ends, not in the network between them. The paper described one protocol, TCP; by 1978 forwarding and transport had been separated into the Internet Protocol and the Transmission Control Protocol. The modern specifications appeared in 1981 as RFC 791 for IP and RFC 793 for TCP.

The division of labour is the "end-to-end" principle, given its canonical form by Jerome Saltzer, David Reed and David Clark in 1984. Functions best performed by the endpoints should not be built into the network, which cannot know enough about applications to do them well, and every function added there becomes a dependency for every new application. The result asked little of the technology underneath and promised little to the applications above; that austerity let the Internet run over radio, satellite, copper and fibre, and let new applications appear without changing the network. David Clark's 1988 account lists the design's goals, roughly in order: multiplexing existing networks, survivability, heterogeneity, distributed management, cost and the accommodation of new uses.

## The plan

RFC 801 turned that architecture into a schedule. Every host organisation was to begin implementing IP/TCP by 1 January 1982. The principal services, Telnet for remote login, FTP for file transfer and a new Simple Mail Transfer Protocol for mail, had to be available over TCP. Because not every host could convert at once, the plan provided for "relay hosts" that spoke both NCP and TCP, and mail forwarders for hosts that could not speak SMTP. The timetable ran from first conversions in early 1982 to "normal Internet service" in July, "last NCP conversion completed" in November, and the full switch in January 1983, when NCP would be removed and the relays retired. A speculative table estimated 200 hosts in January 1982 and 250 a year later.

The document reads like a project manager who has seen shortcuts go wrong. One section warns that "some very tempting shortcuts in the implementation of IP and TCP" are not allowed, listing implementations that skipped checksums, fragment reassembly or segment reordering. Implementations existed for a remarkable range of machines, from BBN's Tenex, TOPS-20 and Unix systems to MIT's Multics and UCLA's IBM mainframes. By the deadline the Department of Defense had adopted the Internet model and TCP/IP as standards for all its packet networks, giving procurement officers a reason to insist on them and vendors a reason to build them.

The coordination held because the community was small, the money came largely from one agency, and the people writing the specifications were also writing and running the code. The Internet Configuration Control Board, created in 1979, and its successors, the Internet Activities Board and the Internet Engineering Task Force, gave that community a place to argue; Jon Postel, who edited the RFC series and administered protocol numbers, became its memory and referee.

## Why a flag day worked

A flag day is a brute instrument. It works only when there is an authority every participant recognises, a deadline every participant treats as real, and a community small enough that the authority can know who has complied. The Internet of 1982 satisfied all three conditions. It had DARPA as principal sponsor and the Department of Defense as anchor customer. It had public, free, short specifications, multiple independent implementations to test them against, and a small club of people who would see one another at the next meeting.

From that experience came the ethos David Clark described at an IETF plenary in 1992: "We reject: kings, presidents, and voting. We believe in: rough consensus and running code." The slogan is often quoted as folk wisdom. In fact it describes a specific way of making standards: a specification becomes a standard not when a committee declares it but when several independent implementations demonstrate that they can talk to one another. The RFC series was open to anyone to read and implement, and the protocol belonged to no one. That openness turned two protocols written for a Pentagon research programme into the common grammar of a global network.

The victory was not inevitable. The International Organization for Standardization's Open Systems Interconnection project had the blessing of many governments and most major computer vendors, while TCP/IP was a research project with a small user base. But TCP/IP had working, freely available implementations, a simple architecture, a growing community that used it daily, and no licensing apparatus to slow adoption. It won because it was deployed.

The same success produced the condition that makes flag days impossible. Once the Internet became common infrastructure, no one could switch it off, no single authority could set a date for everyone, and every change had to be compatible with what was already installed. The features that made the design extensible in 1980, a 32-bit address, best-effort service, no built-in security, became the features most expensive to change.

## The transitions that came after

The address space was the first problem. Thirty-two bits gave about four billion addresses, ample for a few hundred hosts and reckless by the 1990s. Classless inter-domain routing in 1993 and network address translation in 1994 stretched the supply. The long-term fix, IPv6, was chosen in the mid-1990s and specified in 1998. It has never had a flag day: no single authority could turn IPv4 off, no deadline would bind all operators, and millions of networks could not be coordinated like 250 hosts. IPv6 was designed to coexist with its predecessor on the same machines and links, and more than two decades later Google's public statistics still show fewer than half of its users reaching it over IPv6. The translators meant to be a temporary bridge have become part of the architecture.

The domain name system had a similar experience. DNSSEC, a set of extensions for signing domain name data, was designed in the late 1990s and specified in its current form in 2005; the root zone was signed in 2010. It defends against forged answers, but adoption has been uneven because signing and key management are demanding and the incentives fall on parties who would have to do the work. DNS over HTTPS and DNS over TLS have spread faster because they fit the interests of the parties deploying them.

Meanwhile the freedom of protocol designers shrank. TLS 1.3 had to make itself look to the network like TLS 1.2, because intermediary devices would drop connections whose version fields they did not recognise. QUIC, a new transport protocol, was built on UDP rather than TCP and encrypts its control information, because the existing transport machinery had grown too rigid to change. The end-to-end principle was not refuted by an argument; it was bent by deployment, as firewalls, network-address translators and load balancers took on jobs the original architecture had reserved for the endpoints.

A flag day is a privilege of youth. It becomes available only when a network is small, a single authority pays for it, and nearly everyone running it is in the same room. Mature infrastructures get dual stacks, translation layers and decades of gradual transition. Path dependence is another name for the memory of a network's first decisions: a successful protocol becomes the environment in which all later protocols have to live.

## Evidence and uncertainty

The date and the plan are unusually well documented. RFC 801 lays out the schedule and migration machinery in detail, the protocol specifications are public, and several principals have written histories of the period. What is less well documented is what actually happened, host by host, on 1 January 1983. The standard account is that NCP was removed from service that day, but the cutover compressed a process begun with the 1974 paper, continued through implementations and tests in the late 1970s, and planned over the preceding fifteen months. Host counts differ from source to source; RFC 801's 250 hosts is a projection, not a census. Some sites may have lagged, and the records of the day are thin.

The history was written largely by participants, which gives it authority and a certain smoothing. The priority of packet switching is contested: Baran's RAND work, Davies's NPL work and Kleinrock's theoretical work were different contributions, not a single invention. The contest between TCP/IP and OSI was not a blind test: OSI failed for a mixture of technical, institutional and timing reasons, and Clark's 1988 account is a retrospective statement of goals that also served to justify them.

On later transitions, statistics depend on what is counted. Google's IPv6 figures measure its own users, not all traffic, and different measurement points give different curves. DNSSEC deployment is uneven and hard to measure, since validation can happen at resolvers users never inspect. The end-to-end principle is a norm rather than a law: the protocols built on it were amended almost immediately, notably by Van Jacobson's congestion-control algorithms after the congestion collapses of the mid-1980s. What the record supports is narrower than the legend. A small, well-funded community with public specifications, working code, a migration path and a real deadline can retire a protocol in place. When those conditions disappear, the calendar replaces the flag day.
