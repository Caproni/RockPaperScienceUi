---
id: protein-design
title: 'Protein Structure, Prediction, and the New Experimental Loop'
author: Edmund Bennett
date: 2026-12-28
theme: biology
sub_theme: structural-biology
tags:
  - structural-biology
  - ai
  - scientific-method
summary: >-
  AlphaFold and RFdiffusion turned protein structure prediction and design into routine
  computational steps, but they did not replace the laboratory. They changed which experiments
  are worth doing, and made the verification loop between prediction and wet-lab test the centre of the field.
image_url: '/assets/article-images/protein-design.png'
image_caption: 'A ribbon diagram of protein structure, the raw material of protein design. Image: Wikimedia Commons.'
references:
  - 'Jumper, J. et al. (2021). Highly accurate protein structure prediction with AlphaFold. Nature.'
  - 'Baek, M. et al. (2021). Accurate prediction of protein structures and interactions using a three-track neural network. Science.'
  - 'Abramson, J. et al. (2024). Accurate structure prediction of biomolecular interactions with AlphaFold 3. Nature.'
  - 'The Nobel Committee for Chemistry (2024). Computational Protein Design and Protein Structure Prediction. Scientific Background on the Nobel Prize in Chemistry 2024. Royal Swedish Academy of Sciences.'
  - 'Watson, J. L. et al. (2023). De novo design of protein structure and function with RFdiffusion. Nature.'
  - 'Kuhlman, B. et al. (2003). Design of a novel globular protein fold with atomic-level accuracy. Science.'
  - 'Dauparas, J. et al. (2022). Robust deep learning-based protein sequence design using ProteinMPNN. Science.'
  - 'Lin, Z. et al. (2023). Evolutionary-scale prediction of atomic-level protein structure with a language model. Science.'
---

## A problem that took a century, then a decade

For half a century after the first protein structures were solved, determining the shape of a protein was a project measured in years. The Protein Data Bank, founded in 1971, began with a handful of structures and held well over a hundred thousand by 2020. Then, in November of that year, AlphaFold 2 produced predictions in the blind CASP14 assessment that were, for many targets, as accurate as the experiments used to check them.

The temptation is to say that protein folding was solved. A more accurate statement is that a particular part of the problem became dramatically tractable: predicting the static three-dimensional structure of a single, well-behaved protein from its amino acid sequence and the sequences of its evolutionary relatives. That is an enormous achievement. It is also not the whole of structural biology, and the gap is where most of the interesting questions now live.

## The CASP14 moment

The Critical Assessment of protein Structure Prediction, or CASP, has run every two years since 1994. Groups receive sequences for proteins solved experimentally but not yet published and submit blind predictions, because a convincing model can be wrong in details that matter for binding or catalysis.

In 2020, AlphaFold 2, developed by DeepMind, achieved a median backbone accuracy of 0.96 angstroms root-mean-square deviation across CASP14 domains, against 2.8 angstroms for the next-best method, and a median domain GDT score of 92.4. For roughly two-thirds of targets, its predictions were competitive with experimental structures. The results, published by John Jumper and colleagues in _Nature_ in 2021, were met with astonishment and immediate practical recognition.

AlphaFold 2 was not a solitary leap: it built on the Protein Data Bank, decades of CASP benchmarking, the co-variation of residues that touch in three dimensions, and earlier deep learning systems. Within months, Baker's group published RoseTTAFold, a three-track network approaching AlphaFold 2's accuracy and extending the approach to protein complexes.

AlphaFold DB opened in 2021 with models for the human proteome and model organisms; by 2022 it held more than 200 million predicted structures, and ESMFold showed that useful structures could be predicted from single sequences without deep alignments.

## What the models actually learned

It helps to be precise about what AlphaFold 2 represents. Its input is a multiple-sequence alignment, a stack of related sequences from many organisms, plus information about the target residues. Its Evoformer module learns which positions vary together and which residue pairs are likely to be close in space; a structure module then proposes coordinates consistent with those constraints. The network is trained on known structures; it is not solving the physics of protein folding from scratch, and it does not simulate the folding pathway.

That distinction explains much of the pattern of success and failure. When a protein has many close homologs, the evolutionary signal is rich and the prediction is often superb. When a sequence is an orphan, belongs to a novel fold, or has been designed by humans rather than evolution, the signal is thinner and the prediction can be poor. The model reports per-residue confidence (pLDDT) and expected error in relative domain positions. Low confidence often flags disorder or error; high confidence does not guarantee that the predicted state is biologically relevant.

## From single proteins to complexes: AlphaFold 3

Proteins rarely work alone. They bind nucleic acids, small molecules, ions, lipids and each other, and change shape as they do so. AlphaFold 2 was trained mainly on single chains, so extending it to complexes required a separate system, AlphaFold-Multimer. In May 2024, DeepMind and Isomorphic Labs published AlphaFold 3, which handles proteins, DNA, RNA, ligands, ions and modified residues within one architecture, using a diffusion module to generate atomic coordinates.

On the PoseBusters protein-ligand benchmark, AlphaFold 3 placed 76.4 percent of ligand poses within 2 angstroms of the experimental position, against 52.3 percent for the docking program AutoDock Vina, and it substantially outperformed earlier methods on protein-nucleic acid and antibody-antigen interfaces. Independent evaluations have been more qualified: some analyses found that a substantial fraction of predicted ligand poses violated basic chemical plausibility, with steric clashes or strained geometry, even when the pocket was roughly right. The model still returns a single static structure, not an ensemble of physiological states.

Access became a controversy of its own. AlphaFold 3 was initially available only through a web server for non-commercial use, and DeepMind released the code and weights in late 2024 for academic work only, with commercial access through Isomorphic Labs. The restriction sat awkwardly beside the open distribution of AlphaFold 2, and open alternatives such as RoseTTAFold All-Atom, Chai-1 and Boltz appeared within months.

## The other half of the loop: design

Predicting nature's structures is one task; inventing new ones is another. The 2024 Nobel Prize in Chemistry recognized both: half went to David Baker for computational protein design, and half to Demis Hassabis and John Jumper for structure prediction. Baker's laboratory had been designing proteins since the early 2000s, when Rosetta-based methods produced Top7, a 93-residue protein with a fold not observed in nature whose crystal structure matched the design closely. That work was slow, but it established that proteins could be treated as engineerable matter.

The deep learning era transformed the pace. In 2022, the Baker group and collaborators introduced ProteinMPNN, a neural network that designs amino acid sequences for a given backbone. In 2023, RFdiffusion used a denoising diffusion model to generate protein backbones from scratch: monomers, symmetric assemblies, target-binding proteins and scaffolds for catalytic sites. In a typical pipeline, RFdiffusion proposes a backbone, ProteinMPNN assigns a sequence, AlphaFold or RoseTTAFold checks whether it is likely to fold as intended, and the best candidates are ordered as genes, expressed and tested by binding assays, crystallography or cryo-electron microscopy. Dozens of designed binders and assemblies have been validated experimentally, some with nanomolar affinities.

Design is the reverse of prediction: it asks what sequence will produce a desired shape or function, a stringent test of whether models capture the constraints that make proteins fold and bind. Yet the loop remains experimental: many designs never express, fold incorrectly or fail to bind, and the hit rate depends on the target, assay and screening effort.

## How the practice of biology changes

The most important consequence of AlphaFold and its successors is not that computers replaced experiments. It is that they changed which experiments are worth doing.

For structural biologists, prediction has become a routine first step: molecular replacement in X-ray crystallography is faster with a good search model, cryo-electron microscopy maps are interpreted with predicted models, and crystallographers use predictions to choose constructs, trim flexible tails and spot errors in density. For a cell biologist, a predicted model of an uncharacterized protein can suggest a domain boundary, a binding pocket or a residue worth mutating, turning a blind screen into a directed experiment.

In medicine, the effect is indirect but growing. Models of kinases, G-protein coupled receptors, ion channels and viral glycoproteins generate hypotheses about how mutations cause disease and where small molecules might bind. Tools derived from AlphaFold, such as AlphaMissense, score millions of human missense variants for likely pathogenicity, giving clinical geneticists hypotheses to test. Virtual screening against predicted pockets has yielded new chemical starting points in academic labs, though no medicine has yet reached approval on the strength of structure prediction alone.

The deeper change is cultural. A structural prediction is now cheap enough to be treated as a hypothesis rather than a result. Instead of asking whether a structure can be obtained, a researcher asks which of many plausible structures and mutations to test, and how to design an assay that distinguishes between them. Automated laboratories and high-throughput screens push the same logic further: the unit of progress becomes the closed loop of design, build, test and learn, not the single paper.

## What structure prediction still cannot tell us

**Dynamics.** A protein is not a statue. It samples an ensemble of conformations, switches between active and inactive states, folds along a pathway and binds partners through induced fit or conformational selection. A single predicted structure can suggest a state but cannot say how much of each state exists, how fast they interconvert, or how a mutation shifts the balance. NMR, single-molecule fluorescence, hydrogen-deuterium exchange, time-resolved cryo-electron microscopy and molecular dynamics remain essential; AlphaFold 3's diffusion samples are no substitute for a measured ensemble.

**Complexes and environments.** AlphaFold 3 improved complex prediction, but transient and weak interactions, large assemblies, antibody-antigen interfaces, membrane proteins in lipid bilayers, and interactions modulated by pH, ions, crowding and post-translational modification remain difficult. Accuracy on RNA complexes and small-molecule ligands still trails accuracy on protein folds, and a confident interface can be a false positive.

**Intrinsically disordered regions.** Roughly a third of eukaryotic proteins contain long regions that do not adopt a fixed fold. These regions are central to transcriptional regulation, signalling and phase separation, and their function depends on flexibility. Predictors assign them low confidence, which is honest, but a low-confidence loop is not an ensemble and says little about which partner will bind or how the region behaves in a crowded cell. Disorder is not a predictor failure; it is a mismatch between question and representation.

**Function.** Structure is necessary for understanding function but nowhere near sufficient. A predicted structure does not say whether a protein is an enzyme, what reaction it catalyses, where it lives, when it is expressed, what modifies it, or how it is regulated. Predicting binding sites is not predicting affinity or specificity; predicting pathogenicity is not measuring it. The dark proteome remains dark even when its structures are known.

**Chemistry and confidence.** Diffusion-based models do not enforce all the stereochemical and energetic constraints a physical model would. Ligand poses can sit in the right pocket with the wrong chemistry; side chains can clash; metal coordination can be wrong. Confidence metrics are imperfectly calibrated, especially on proteins unlike those in the training set, and benchmarks can saturate or leak as predicted structures proliferate.

## Evidence and uncertainty

What is firmly established is narrower than the headlines and more useful than the scepticism. For many well-folded proteins with deep sequence alignments, AlphaFold 2 produces structures of near-experimental accuracy, as blind CASP assessment and independent reproductions show. AlphaFold 3 extends useful prediction to many protein complexes, nucleic acids and ligand-bound systems, with clear gains on the authors' benchmarks and real deficits in physical plausibility and dynamics. Generative design has produced novel proteins, including binders and folds, validated experimentally, and the 2024 Nobel Prize reflected a real intellectual shift.

What remains uncertain is larger. We do not know how far these methods generalize to novel folds, designed proteins, membrane environments and transient complexes, or whether structure prediction will meaningfully shorten drug discovery timelines rather than merely make bad candidates fail earlier and cheaper. We do not know how proprietary models and AlphaFold 3's licensing will shape who can do structural biology, or whether the open ecosystem will keep pace. And we should distrust any claim that folding, function or design has been solved in a way that makes experiment optional.

The better description is that structural biology acquired a powerful new instrument, one that sits in the loop between thought and bench. A protein structure used to be an endpoint; now it is a working assumption, cheap enough to generate in batch and wrong often enough to require checking. The laboratory has not become less important. It has become the place where models are kept honest, and the loop between prediction and experiment is the real unit of progress.
