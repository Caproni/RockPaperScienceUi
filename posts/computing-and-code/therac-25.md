---
id: therac-25
title: 'Therac-25: When the Machine Knew Best'
author: Edmund Bennett
date: 2026-12-28
theme: computing-and-code
sub_theme: safety-critical
tags:
  - safety-critical
  - software-engineering
  - medical
  - failure
summary: >-
  Between 1985 and 1987, the Therac-25 radiation therapy machine delivered massive overdoses to
  patients because software was asked to do safety work that hardware had once done independently.
  The accidents were not a single-bug story: they were a failure of architecture, verification, and
  an organisation that spent a year refusing to believe its own customers.
image_url: '/assets/article-images/therac-25.png'
image_caption: 'A medical linear accelerator used for radiation therapy. Image: Wikimedia Commons.'
references:
  - 'Leveson, N. G. & Turner, C. S. (1993). An Investigation of the Therac-25 Accidents. IEEE Computer, 26(7), 18–41.'
  - 'Leveson, N. G. (1995). Safeware: System Safety and Computers. Addison-Wesley.'
  - 'U.S. Government Accountability Office (1990). Medical Device Recalls: Examination of Selected Cases (GAO/PEMD-90-6).'
  - 'U.S. Food and Drug Administration, Center for Devices and Radiological Health (1986–1987). Radiological Health Bulletin.'
---

## A machine that was going to be simpler

When Atomic Energy of Canada Limited introduced the Therac-25 in 1983, it looked like a step forward for radiation therapy. The machine was a dual-mode medical linear accelerator: it could fire high-energy electrons at a tumour, or hit a tungsten target to produce megavoltage X-rays. It ran on a PDP-11 minicomputer, was more compact and cheaper than its predecessor, and promised tighter dose control through software.

The Therac-25 succeeded the Therac-6 and Therac-20, developed by AECL with the French firm CGR until the partnership ended in 1981. Those earlier machines had computers, but also **independent hardware interlocks** — relays, timers, and switches that could cut the beam or block treatment regardless of what the software believed. The Therac-25 kept the computer and reduced the hardware. The pitch was that software could do the guarding itself.

It was a plausible argument in 1983. Eleven units were installed, five in the United States and six in Canada, and between June 1985 and January 1987 six known accidents involved massive radiation overdoses. Some patients survived with severe injuries; at least three deaths were attributed to the overdoses.

## Eighteen months of overdoses

The first accident came on 3 June 1985 at the Kennestone Regional Oncology Center in Marietta, Georgia. A sixty-one-year-old woman being treated for recurrent breast cancer felt a rush of heat and a red-hot sensation. The hospital physicist estimated that she had received 15,000 to 20,000 rad where roughly 200 had been prescribed. When he telephoned AECL to ask whether the machine could overdose a patient, the company said it could not. The incident was never properly investigated.

On 26 July 1985, a patient in Hamilton, Ontario was overdosed during her twenty-fourth treatment. AECL suspected a faulty microswitch on the beam turntable, could not reproduce the fault, and quietly redesigned the mechanism. She died of cancer that November; an autopsy noted the radiation injury would have required a hip replacement. No medical device report followed.

In December 1985, at Yakima Valley Memorial Hospital in Washington, another patient developed a severe skin reaction on her hip. AECL's reply in February 1986 said the Therac-25 could not have caused the injury and that there had apparently been no other similar cases. On 21 March 1986 at the East Texas Cancer Center in Tyler, a patient named Voyne Ray Cox felt something like an electric shock and saw a flash of light. He died five months later. AECL engineers visited the next day, could not reproduce the fault, and suggested an electrical problem in the building.

On 11 April 1986, the same operator overdosed a second Tyler patient the same way; this time the hospital physicist, Fritz Hager, worked through the keystroke sequence with AECL's engineers, and the fault was reproduced. The FDA declared the Therac-25 defective in May 1986 and demanded a corrective action plan; routine use continued under interim instructions. On 17 January 1987 a second Yakima patient was overdosed, this time because of a **different software defect**: a one-byte counter wrapped around and bypassed a turntable check. In February 1987 the FDA and Canada's Health Protection Branch advised against routine use until corrections were made, and the FDA classified the action as a Class I recall.

## The race inside the turntable

Picture what sits between the electron gun and the patient. In X-ray mode, a high-current electron beam strikes a tungsten target, and the resulting X-rays are shaped by a flattening filter. In electron mode, the beam current is much lower; magnets sweep the beam, and a scattering foil spreads it across the treatment area. A rotating turntable carries the target, filter, and foil, and must sit in the correct position for the selected mode. Moving it takes several seconds.

The Therac-25 software was written in assembly and ran concurrent tasks: one handled keyboard input, another set up the machine. They shared variables without adequate synchronisation. The data-entry screen behaved like a word processor, so an operator could move the cursor back up the prescription and change an entry after the key that started setup had been pressed. If the operator typed X-ray mode and then quickly corrected it to electron mode — a routine edit for an experienced operator — the software could leave its internal mode variable set to electron while the turntable remained in the X-ray position. Setup had begun before the edit was finished, and the software never independently verified where the turntable actually was.

The result was the worst possible mismatch: a high-current, unscanned electron beam with no target or flattening filter in its path, concentrated on a small area instead of spread across the tumour. The dose reaching the patient could be a hundred times the intended amount. Nothing in the machine's hardware could notice.

Two further features made things worse. The error displayed in the Tyler accidents was **"Malfunction 54"**, meaning the dose monitor had seen an inconsistency — dose input 2 too high or too low. The operator's manual did not explain it. The machine entered a treatment pause but allowed the operator to press "P" to proceed, and operators had been told that a pause could be resumed this way. The console's dose reading did not reflect what had been given. An error message that neither explains itself nor stops the machine is not a safety feature; it is a prompt to keep going.

## The interlocks that were left out

The Therac-20 had the same family of software defects. What it also had was hardware that did not care what the software thought. Independent interlocks checked beam energy and turntable position, and a separate timer limited the dose regardless of the computer's accounting. When the Therac-20's software hit the same kind of race, the hardware tripped and treatment stopped. At least one Therac-20 tripped its breakers because of the bug, harming no patient.

The Therac-25's designers removed those interlocks because the software would perform the checks instead. That decision rested on assumptions never tested as a whole: that the software was correct, that it would always execute its checks before the beam came on, that its variables faithfully represented the physical machine, and that an operator would correctly interpret any error state. The March 1983 safety analysis of the Therac-25 did not examine software at all. One programmer was primarily responsible for the code, with occasional help, and there was no independent software verification or formal hazard analysis.

The deeper mistake was conceptual. Software was treated as a replacement for hardware safety functions rather than as one component in a system whose hazards had to be analysed independently of any single implementation. Reusing code from the Therac-20 felt efficient because the earlier machine had worked, but it had worked **because of the hardware that was now missing**.

## The organisation that could not believe it

Technical failure alone might have produced one accident. Six accidents over eighteen months required something else: an organisation that repeatedly dismissed the evidence in front of it.

When Kennestone asked whether an overdose was possible, AECL said no. When Yakima reported an injury, AECL said the machine was not responsible and that there had been no other similar cases. When Tyler reported an overdose, AECL tested briefly, failed to reproduce the fault, and blamed the hospital's electrical supply. Each explanation was individually plausible; cumulatively they formed a pattern of denial.

The regulatory environment made that denial easier to sustain. The Therac-25 had not gone through premarket approval, and the FDA could declare a device defective and require a corrective action plan, but could not simply order a recall. Hospitals often did not report adverse events; the Hamilton accident never became a formal medical device report. The company controlled the technical narrative, and no independent body with both authority and expertise forced the question. Even after the FDA's May 1986 declaration, the machine remained in routine use while the plan was negotiated. The second Yakima accident came from a different software bug that the earlier investigation had not uncovered.

## What changed afterwards

The Therac-25's corrective action plan grew to more than twenty changes to hardware, software, and documentation. Hardware interlocks were restored. A treatment terminated on a malfunction could no longer be resumed with a single keystroke. Turntable position was checked independently, and the console and manuals were revised. A final safety analysis followed in 1988.

The accidents became a founding case in software safety, cited in engineering, medical device regulation, and computer ethics ever since. Regulators moved toward clearer expectations for medical device software, including the lifecycle and risk-management requirements now embodied in standards such as IEC 62304 and ISO 14971. The Safe Medical Devices Act of 1990 required healthcare facilities to report device-related deaths and serious injuries to manufacturers and the FDA. Nancy Leveson's later work on system safety, including STAMP and STPA, drew on cases like this to argue that accidents are properties of whole systems — software, hardware, procedures, operators, and organisations together — rather than of one faulty line of code.

## What we still get wrong

The standard shorthand is that "a software bug killed patients." True in a narrow sense, misleading in a larger one. The race condition and the counter overflow were ordinary programming defects. What turned them into deaths was a design philosophy that removed independent physical protections and asked one layer of fallible code to police itself.

A second mistake is to read the story as "hardware good, software bad." The Therac-20's hardware did not make its software correct; it made its software's errors survivable. The goal is not to banish software from safety-critical systems but to ensure that hazards are controlled by defences that do not all share the same possible failure. Diversity and independence matter more than the label on the component.

A third is to treat operator behaviour as the root cause. The Tyler operator did nothing a competent operator would not do; the interface invited fast editing and offered a cryptic pause that could be resumed. When an investigation ends with "human error," it has usually stopped too early.

The commercial logic has not gone away either. Software is cheaper than hardware, easier to update, and easy to call more capable. Those are real advantages, but they are not safety arguments. Safety has to be argued separately, against the actual design, failure modes, and organisation that will operate it.

## Evidence and uncertainty

The fullest account is Leveson and Turner's 1993 investigation, which drew on FDA records, hospital correspondence, legal filings, and interviews to reconstruct both the accidents and the software behaviour. Their central claims — hardware interlocks present on the Therac-20 and absent on the Therac-25, a shared-variable race condition, the "Malfunction 54" pause and resume path, and a second counter-overflow bug found after the first fixes — are consistent across the accident record and later scholarship. AECL's source code and some internal documents were never made public, so parts of the reconstruction rest on observed behaviour and testimony rather than a line-by-line audit.

Dose estimates for the early accidents come from later calculations by physicists rather than direct measurement. The death toll is usually given as three patients whose deaths were attributed to the overdoses, with the Hamilton patient dying of cancer and a radiation injury as a contributing condition; sources count this differently. Marietta and Hamilton were never fully investigated, and the number of unreported near-misses is unknown.

What is not uncertain is the architecture of the failure. A machine was built to rely on software for functions previously guarded by independent hardware; that software was never subjected to the analysis such reliance demanded; and when patients were burned, the maker's first instinct for a year was to explain why it could not have happened.
