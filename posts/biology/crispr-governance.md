---
id: crispr-governance
title: 'CRISPR and the Governance of Editable Life'
author: Edmund Bennett
date: 2026-12-28
theme: biology
sub_theme: bioethics
tags:
  - crispr
  - genetics
  - bioethics
  - governance
summary: >-
  A bacterial enzyme became a programmable editor of genomes, and then a licensed medicine,
  in barely a decade. The harder question is not what CRISPR can change but who decides where
  its boundaries lie, and how those decisions are kept open to revision.
image_url: '/assets/article-images/crispr-governance.png'
image_caption: 'Molecular structure of a CRISPR-Cas9 complex. Image: Wikimedia Commons.'
references:
  - 'Jinek, M. et al. (2012). A programmable dual-RNA-guided DNA endonuclease in adaptive bacterial immunity. Science.'
  - 'Komor, A. C. et al. (2016). Programmable editing of a target base in genomic DNA without double-stranded DNA cleavage. Nature.'
  - 'Anzalone, A. V. et al. (2019). Search-and-replace genome editing without double-strand breaks or donor DNA. Nature.'
  - 'National Academies of Sciences, Engineering, and Medicine (2017). Human Genome Editing: Science, Ethics, and Governance. National Academies Press.'
  - 'National Academies of Sciences, Engineering, and Medicine (2020). Heritable Human Genome Editing. National Academies Press.'
  - 'Frangoul, H. et al. (2024). Exagamglogene Autotemcel for Severe Sickle Cell Disease. New England Journal of Medicine.'
  - 'Locatelli, F. et al. (2024). Exagamglogene Autotemcel for Transfusion-Dependent Beta-Thalassemia. New England Journal of Medicine.'
  - 'Gillmore, J. D. et al. (2021). CRISPR-Cas9 In Vivo Gene Editing for Transthyretin Amyloidosis. New England Journal of Medicine.'
  - 'World Health Organization (2021). Human Genome Editing: Recommendations. World Health Organization.'
---

## A medicine that began as a curiosity

In November 2023, the UK Medicines and Healthcare products Regulatory Agency authorized Casgevy, a CRISPR-Cas9 therapy for sickle cell disease and transfusion-dependent beta-thalassemia. A month later the US Food and Drug Administration approved it for sickle cell disease, adding beta-thalassemia in January 2024. It was the first regulatory approval anywhere for a CRISPR-based medicine, arriving eleven years after the paper that made the technology programmable.

That speed is worth sitting with. Drug development usually moves in decades; here a mechanism pulled out of bacterial immunity went from bench result to licensed product within a single research career. But the approvals also made an older question concrete. Casgevy edits a patient's own blood stem cells outside the body and returns them, so the edits stop with that patient. Heritable editing, which would alter every cell of a future child and pass to their descendants, remains the line most of the world has chosen not to cross. Understanding why that line holds, and where it is fraying, requires looking at both the biology and the institutions around it.

## A bacterial defence, turned into a tool

In 2012, Jennifer Doudna, Emmanuelle Charpentier and colleagues published a paper in _Science_ describing a surprisingly simple system. The bacterium _Streptococcus pyogenes_ uses an RNA-guided enzyme, Cas9, to recognize and cut foreign DNA as part of its immune memory. Jinek and colleagues showed that the two natural RNA molecules could be fused into a single guide RNA, and that changing the guide sequence was enough to redirect Cas9 to a chosen DNA target. The enzyme was not a bespoke protein engineered for every new target; it was a generic cutter that could be reprogrammed with a short strand of RNA. Doudna and Charpentier shared the 2020 Nobel Prize in Chemistry, and by 2013 several groups, including Feng Zhang's, had shown that the system worked in human cells.

CRISPR spread through laboratories faster than almost any technique in modern biology for economic as much as intellectual reasons. A researcher no longer needed to order a new protein for every experiment or master the craft of designing zinc fingers or TALENs; a guide sequence could be designed on a laptop and ordered for a few dozen dollars. The cost of editing a specific site fell by orders of magnitude, and the number of people who could attempt it rose accordingly. That democratization is a scientific triumph. It is also the first reason governance is difficult: the capacity to edit genomes is no longer concentrated in a handful of laboratories a regulator can visit.

## Precision is a spectrum, not a switch

The first generation of CRISPR editors cut both strands of DNA and relied on the cell's own repair machinery to stitch the break back together. That is powerful but untidy: cells repair double-strand breaks by several routes, and error-prone joining can leave small insertions, deletions or larger rearrangements, with outcomes varying from cell to cell.

In 2016, David Liu's group introduced **base editors**, which fuse a catalytically impaired Cas9 to an enzyme that chemically converts one DNA base into another. The first cytosine base editors changed C-G pairs to T-A; adenine base editors, reported in 2017, converted A-T to G-C. Because the DNA backbone is nicked rather than severed, base editing produces fewer insertions and deletions, though it can still edit unintended "bystander" bases near the target. In 2019, Andrew Anzalone in the Liu laboratory described **prime editing**, which uses a Cas9 nickase fused to a reverse transcriptase and an engineered RNA template to write new sequence at a chosen site. Prime editing can in principle install all twelve kinds of single-base substitution as well as small insertions and deletions, without making a double-strand break.

Each step reduced one kind of risk while leaving another in place. Off-target cutting at sites that resemble the guide sequence is the best known; a guide RNA is long enough to be specific most of the time, but not always. More unsettling, several studies after 2018 reported that Cas9 cutting can produce large deletions and complex rearrangements that standard sequencing might miss, and methods such as GUIDE-seq and CIRCLE-seq are now standard preclinical checks. "Precision" is therefore a comparative word: newer editors are more predictable than older ones, but none is error-free, and the relevant question is whether the benefit outweighs the measured risk in a particular disease.

## The boundary that matters: somatic and germline

A somatic edit affects the cells of one person and stops there. A germline edit is made in an embryo, egg, sperm or sperm- or egg-producing tissue, and every descendant inherits it.

Casgevy is somatic in the strictest sense: it edits CD34-positive blood stem cells removed from the patient, targeting an enhancer of _BCL11A_ so that red blood cells keep producing fetal hemoglobin. In the pivotal sickle cell trial, 44 patients received the therapy; among 30 with enough follow-up, 29 (97 percent) were free of severe vaso-occlusive crises for at least twelve consecutive months, with median follow-up of 19.3 months. In transfusion-dependent beta-thalassemia, 32 of 35 evaluable patients achieved transfusion independence. These are interim results from single-arm studies, not cures proven over a lifetime, but they are real benefits for diseases causing recurrent pain crises, organ damage and early death.

Heritable editing has no such record. In November 2018, the Chinese researcher He Jiankui announced that twin girls had been born after embryos were edited to disrupt _CCR5_, a gene associated with HIV entry. The work was condemned globally, and He was convicted in 2019 of illegal medical practice. Yet the episode showed how quickly a boundary that seemed solid in seminar rooms could be crossed by someone with money, conviction and a permissive local environment. A 2017 report from the National Academies of Sciences, Engineering, and Medicine recommended against clinical heritable genome editing until safety and efficacy were established and broad social consensus existed; a 2020 follow-up explored conditions under which it might be permitted, a framing critics read as normalizing a distant prospect. The third International Summit on Human Genome Editing in 2023 concluded that heritable editing remained unacceptable.

## Governance is a patchwork, and that is the problem

The rules that stand between a laboratory and a heritable edit are national, not global. The Council of Europe's Oviedo Convention prohibits heritable genetic modification for its parties, but not all European states have ratified it. The United Kingdom permits mitochondrial donation, a form of germline modification that replaces faulty mitochondria, and has licensed clinics to offer it since 2017, while prohibiting other heritable edits. In the United States, Congress has used appropriations riders to bar federal agencies from approving or funding heritable genome editing in embryos, but there is no comprehensive federal statute governing private clinics. China has strengthened rules, yet enforcement depends on local institutions. Several countries have no explicit legislation at all.

This patchwork has three consequences. First, the same act can be lawful in one jurisdiction and criminal in another, which creates incentives for regulatory tourism. Second, a single country's decision cannot protect anyone else's descendants, so a heritable edit performed anywhere becomes a shared inheritance risk. Third, governance tends to react to events rather than anticipate them. International summits and the World Health Organization's 2021 recommendations have produced norms, registries and expert committees, but no binding prohibition. Norms matter, but only as much as the institutions willing to enforce them.

## Delivery, conditioning, and the costs of a cure

Even in the somatic domain, where the ethical case is clearest, the bottleneck is not the guide RNA. It is delivery and access. Casgevy requires harvesting a patient's blood stem cells, editing them in a specialized facility, then giving high-dose busulfan to clear bone marrow space before the edited cells are infused. That conditioning carries risks, including infertility and secondary malignancy, and requires weeks of hospital care; the edited cells must then engraft and persist for life.

Delivering editors inside the body faces different constraints. Adeno-associated virus vectors can carry a Cas9 gene and guide RNA, but their cargo capacity is roughly 4.7 kilobases, so researchers often need split vectors or smaller Cas9 variants; pre-existing immunity and the difficulty of redosing limit their use. Lipid nanoparticles, familiar from mRNA vaccines, can carry messenger RNA encoding Cas9 and the guide, but they currently deliver most efficiently to the liver. A notable success was lipid nanoparticles carrying Cas9 messenger RNA and a guide targeting _TTR_ in transthyretin amyloidosis, reported by Gillmore and colleagues in 2021; liver editing was achievable partly because the liver is the tissue nanoparticles naturally reach.

Then there is price. Casgevy was launched in the United States at a list price of $2.2 million, and the alternative lentiviral gene therapy Lyfgenia at $3.1 million. For a disease whose burden falls heavily on families in sub-Saharan Africa, India, the Middle East and marginalized communities in rich countries, that price is an access catastrophe dressed as a cure. Manufacturers point to a one-time treatment replacing a lifetime of pain crises, transfusions and hospitalizations, and health economists can build cost-effectiveness cases at high thresholds. But a threshold value of a life-year is a policy choice, not a natural constant. Without new payment models, manufacturing capacity in low- and middle-income countries, and health systems able to manage these therapies, CRISPR cures will widen the very inequities they could reduce.

## Why the technology outruns the rules

Technical capability outpaced governance because the cost of experimenting fell faster than the cost of deciding. Legislatures move on annual or multi-year cycles; international consensus moves more slowly still. And the research is distributed across thousands of labs and dozens of companies, each responding to its own incentives and funders.

There is a deeper issue, too. Many of the hardest questions are not yes-or-no questions about whether to use CRISPR but about access, consent, disability and justice: whether editing should aim only to cure disease, or also to alter traits, and who defines what counts as a disease worth editing away. Those questions cannot be answered by sequencing DNA. They require the people affected to be in the room, not merely informed afterwards.

## Evidence and uncertainty

The clinical evidence for CRISPR is early and encouraging rather than mature. The exa-cel trials are single-arm and open-label, with median follow-up of about twenty months in both sickle cell disease and beta-thalassemia; they cannot tell us about outcomes over decades. The Food and Drug Administration required long-term follow-up studies, and off-target editing and late malignancy risks will be watched for years. Base and prime editing have not yet been approved in any therapy, and their long-term safety in humans is largely unmeasured. The claim that germline editing is safe enough for clinical use is not supported by evidence; the more important point is that even if it were safe, the governance questions would remain. The history of He Jiankui is a warning against assuming that formal rules arrive before someone is willing to break them.

CRISPR has made editing ordinary, at least in the laboratory, and that ordinariness is not a defeat; it is the precondition for a technology to be tested, improved and, in some cases, approved. The task for governance is to keep the boundary between somatic therapy and heritable modification clear while building international mechanisms more durable than a summit declaration. The task for medicine is to make sure that the therapies already approved do not remain curiosities of wealth. A technology that can edit life should be judged by what it changes in practice, not only in press releases.
