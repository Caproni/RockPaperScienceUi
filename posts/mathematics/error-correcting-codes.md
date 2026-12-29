---
id: error-correcting-codes
title: 'Error-Correcting Codes: From Hamming to the Transmission of Images from Deep Space'
author: Edmund Bennett
date: 2026-12-28
theme: mathematics
sub_theme: coding-theory
tags:
  - coding-theory
  - reliability
  - space
  - information
summary: >-
  Reliable communication is not built from perfect hardware but from deliberate mathematical
  redundancy. The journey from Hamming's parity-check frustration to Voyager's images of Io and
  the codes inside every phone shows how that idea became infrastructure.
image_url: '/assets/article-images/error-correcting-codes.png'
image_caption: 'A QR code, whose Reed-Solomon redundancy allows damaged codes to be read. Image: Wikimedia Commons.'
references:
  - 'Hamming, R. W. (1950). Error Detecting and Error Correcting Codes. Bell System Technical Journal, 29(2), 147–160.'
  - 'Shannon, C. E. (1948). A Mathematical Theory of Communication. Bell System Technical Journal, 27(3), 379–423; 27(4), 623–656.'
  - 'Reed, I. S. & Solomon, G. (1960). Polynomial Codes over Certain Finite Fields. Journal of the Society for Industrial and Applied Mathematics, 8(2), 300–304.'
  - 'Elias, P. (1955). Coding for Noisy Channels. IRE Convention Record, Part 4, 37–46.'
  - 'Viterbi, A. J. (1967). Error Bounds for Convolutional Codes and an Asymptotically Optimum Decoding Algorithm. IEEE Transactions on Information Theory, 13(2), 260–269.'
  - 'Gallager, R. G. (1962). Low-Density Parity-Check Codes. IRE Transactions on Information Theory, 8(1), 21–28.'
  - "Berrou, C., Glavieux, A. & Thitimajshima, P. (1993). Near Shannon Limit Error-Correcting Coding and Decoding: Turbo-Codes. Proceedings of ICC '93, 1064–1070."
  - 'Arıkan, E. (2009). Channel Polarization: A Method for Constructing Capacity-Achieving Codes for Symmetric Binary-Input Memoryless Channels. IEEE Transactions on Information Theory, 55(7), 3051–3073.'
  - 'Jet Propulsion Laboratory (2014). Voyager Telecommunications. Deep Space Communications and Navigation Series, Monograph 13, Chapter 3. NASA.'
  - 'Morabito, L. A. et al. (1979). Discovery of Currently Active Extraterrestrial Volcanism. Science, 204(4396), 972.'
  - 'Costello, D. J. & Forney, G. D. (2007). Channel Coding: The Road to Channel Capacity. Proceedings of the IEEE, 95(6), 1150–1177.'
  - '3GPP (2018). Technical Specification 38.212: Multiplexing and Channel Coding (Release 15).'
---

## A signal from Jupiter

On 5 March 1979, Voyager 1 passed within a few hundred thousand kilometres of Jupiter and returned thousands of images of cloud bands, the Great Red Spot, and the sulfur-streaked surface of Io. Three days later the navigator Linda Morabito, processing a navigation image on a computer display, noticed a faint umbrella-shaped smudge at the edge of Io's disc: a volcanic plume, the first active volcano found beyond Earth.

Every image reached Earth as a stream of bits. Voyager 1's high-gain antenna was 3.7 metres across, its X-band transmitter ran on about 23 watts, and the signal crossed roughly five astronomical units before reaching a dish of the Deep Space Network. Along the way it was buried in noise, and the raw link made errors constantly. What arrived at JPL was a sequence of bits that could be decoded, corrected, and assembled into pictures of a world no one had seen closely before.

The machinery that made this possible began in the late 1940s at Bell Telephone Laboratories. Its central idea is counter-intuitive: reliability is not the absence of errors but the deliberate addition of structured redundancy, so that errors can be detected and undone.

## Hamming's question

Richard Hamming joined Bell Labs in 1946. The laboratory was building relay computers that read data from punched paper tape and checked their work with parity bits; when a parity check failed, the machine stopped. Hamming later recalled coming in on two successive weekends to find that the machine had halted early on a parity error, abandoning hours of computation. If it could detect an error, he asked, why could it not locate and correct it?

His 1950 paper, "Error Detecting and Error Correcting Codes," answered the question. Hamming's (7,4) code takes four data bits and adds three check bits, producing seven-bit codewords whose 16 valid patterns differ from one another in at least three positions. That separation is the **Hamming distance**, and it does all the work: flip one bit of a valid codeword and the result is closer to the original than to any other valid codeword, so a decoder can restore it. More generally, a code whose minimum distance is d corrects up to (d − 1)/2 errors.

Hamming also saw the limits. Around each codeword sit the received words within one bit flip — one at distance zero and n at distance one — and these spheres must not overlap. For a binary code of length n carrying k data bits, the sphere-packing bound is 2^k (n + 1) ≤ 2^n. The (7,4) code meets it with equality: a perfect code, filling all 128 seven-bit strings with 16 non-overlapping spheres of 8.

Claude Shannon had already set the outer limit. His 1948 noisy-channel coding theorem says that every channel has a capacity C and that for any rate below C there exist codes with arbitrarily small error probability, while above C no such codes exist. Shannon's proof was an existence argument: random codewords work on average, but they come with no obvious way to decode them. Hamming's codes were explicit, practical, and far below capacity. For the next half-century coding theory lived in that gap.

## Reed–Solomon, and the convolutional detour

In 1960 Irving Reed and Gustave Solomon, at MIT Lincoln Laboratory, published a short paper, "Polynomial Codes over Certain Finite Fields," that treated a message as a polynomial. A block of k data symbols becomes the coefficients of a polynomial of degree less than k, and the codeword is its list of values at n points of a finite field, with n greater than k. Two distinct polynomials of degree less than k can agree at no more than k − 1 points, so any two codewords differ in at least n − k + 1 positions — the largest minimum distance possible for a code of length n and dimension k. Because symbols can be bytes from a field of 256 elements, a single symbol error can represent eight bit errors; interleaving turns a burst of damage on a scratched disc or fading radio link into isolated errors that the algebra can repair. Reed–Solomon codes, with fast decoding algorithms developed by Berlekamp, Massey, and others, became workhorses of storage: the cross-interleaved code on a compact disc, DVD product codes, QR code blocks.

A different idea came from Peter Elias, whose 1955 paper "Coding for Noisy Channels" introduced **convolutional codes**. Instead of encoding fixed blocks independently, a convolutional encoder is a small finite-state machine: it takes one message bit at a time, passes it through a shift register, and emits several parity bits derived from the current bit and its neighbours. Decoding searches a trellis, a graph of encoder states and transitions labelled with output symbols. Andrew Viterbi's 1967 paper gave an efficient dynamic-programming method for finding the most likely path through that trellis, now called **Viterbi decoding**. His algorithm was initially thought too expensive, then became a NASA standard; Viterbi went on to co-found Linkabit and Qualcomm.

## Voyager: reliability at five astronomical units

The two ideas met in the Voyager missions, launched in 1977. Each spacecraft carried a 3.7-metre high-gain antenna, X-band and S-band transmitters, and a telemetry system built around a brutal link budget. At Jupiter the spacecraft could send about 115 kilobits per second, and the signal arrived so faint that the effective data rate depended on large ground antennas, cooled low-noise receivers, and every decibel of coding gain available.

The primary code was a convolutional code of rate one-half and constraint length seven, decoded by Viterbi. Every message bit was represented by two transmitted bits, and the decoder used the trellis to pick the most likely path through the noise. For some non-image engineering telemetry Voyager added a (24,12) Golay outer code before the convolutional encoder. The image data from the Jupiter and Saturn flybys were sent uncompressed, relying on the convolutional code to keep the residual error rate tolerable.

The pictures of Io's volcanoes were therefore not error-free transmissions but error-corrected ones. The bits arrived wrong often enough that an uncoded system would have failed; the code pushed the error rate low enough that doubtful image segments could be replayed from the tape recorder or patched during processing.

The coding grew stronger as the spacecraft travelled outward and the signal weakened. Voyager carried a Reed–Solomon encoder from launch, originally for image compression, but ground decoders were not ready until later. Beginning with Voyager 2's Uranus encounter in January 1986, an outer Reed–Solomon (255,223) code over bytes was switched on, interleaved with the inner convolutional code. The concatenation cut the decoded bit-error rate to roughly 10⁻⁶ and made lossless image compression practical over the deep-space link. The same architecture — Reed–Solomon outside, convolutional inside, interleaved between them — became a deep-space standard and the backbone of satellite broadcasting.

## Closing the gap to Shannon

For decades after Shannon, practical codes remained a few decibels from capacity: workable, but wasteful of power or bandwidth. The gap closed in the 1990s, through two ideas that had been waiting for cheap computation.

The first was a rediscovery. In 1962 Robert Gallager had described **low-density parity-check (LDPC) codes**: long block codes defined by a sparse parity-check matrix, decoded by passing messages back and forth between bit nodes and check nodes. For the standards of the day the decoding was expensive and the analysis hard, so the idea lay dormant. In the mid-1990s David MacKay and Radford Neal in Cambridge, and Niclas Wiberg in Sweden, revived LDPC codes and showed that iterative decoding brought them remarkably close to the Shannon limit. The second was the **turbo code** of Claude Berrou, Alain Glavieux, and Punya Thitimajshima in 1993: two convolutional encoders separated by an interleaver, decoded by feeding soft information back and forth between them. Turbo codes came within a fraction of a decibel of capacity in simulations, and the coding community initially did not believe the results.

Then came a code with a proof. In 2009 Erdal Arıkan introduced **polar codes**, based on channel polarization: when copies of a channel are combined and split recursively, the resulting subchannels tend toward either noiseless or useless, and data is sent only on the good ones. Polar codes were the first explicit, low-complexity family provably achieving capacity for symmetric binary-input memoryless channels. They carry the control channels of 5G while LDPC codes carry the data; turbo codes served the previous cellular generation.

## Codes everywhere, and what reliability is made of

Every QR code is built from Reed–Solomon codewords. Wi-Fi, digital television, satellite links, optical fibre, and 5G rely on a menu of convolutional, turbo, LDPC, or polar codes. Flash memory in phones and solid-state drives uses error correction, increasingly LDPC with soft-decision decoding, because the raw storage is unreliable and the controller simply spends more redundancy on it. The internet's TCP uses a different strategy — detect errors with checksums and retransmit — trading latency for simplicity, while real-time links such as video calls and live streaming prefer to correct forward.

The history offers a few lessons. **Redundancy is not the opposite of efficiency; it is what makes efficiency usable.** A code adds bits and decoder complexity, yet it lets a transmitter reach reliability that would otherwise demand enormous power or perfect hardware. The right question is never "how do we eliminate errors?" but "which errors can we afford, and how cheaply can we detect and correct them?"

**Existence is not construction.** Shannon showed that good codes exist; it took Hamming's explicit codes, Reed and Solomon's algebra, Elias's state machines, Viterbi's algorithm, Gallager's sparse graphs, and Arıkan's polarization to turn the promise into practice. **Timing matters too.** Gallager's codes were correct in 1962 and ignored for thirty years because decoding them was uneconomical; LDPC and turbo codes arrived when integrated circuits made iterative decoding affordable. Ideas do not win on merit alone; they wait for the technology that makes them cheap.

## Evidence and uncertainty

The core mathematical results are theorems: the sphere-packing bound, the minimum-distance rule, the Reed–Solomon distance bound, the optimality of Viterbi decoding for a given convolutional code, and the capacity-achieving property of polar codes. Their statements are not in doubt, though real systems are always messier than the textbook versions.

The historical record for the key publications is solid. Hamming's account of the weekend relay-computer failures is a recollection, not a laboratory log, and the image of a single moment of inspiration compresses years of Bell Labs work on error detection and switching theory.

For Voyager, the coding architecture is documented in NASA's deep-space communications monograph: a rate-1/2, constraint-length-7 convolutional inner code with Viterbi decoding, a (24,12) Golay outer code for some non-image telemetry, and the later concatenated Reed–Solomon (255,223) outer code first used at Uranus in 1986, credited with a bit-error rate near 10⁻⁶ that enabled lossless image compression. The Jupiter data rate was about 115 kilobits per second at roughly five astronomical units; link margins varied with antenna size, weather, and spacecraft attitude, and residual errors were a normal part of operations. The claim that every transmitted bit arrived perfectly would be false; the point of the code was that the system could tolerate the errors that did occur.

What cannot be quantified is the counterfactual: how much of Voyager's scientific yield depended on the coding rather than the antennas, recording, or processing. What is not uncertain is the principle. The pictures of Io's volcanoes arrived across five astronomical units of noisy space because engineers assumed the channel would fail and built the mathematics to repair it.
