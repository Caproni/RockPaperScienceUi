---
id: synthetic-data-provenance
title: 'When Models Eat Their Own Data: Synthetic Data and Provenance'
author: Edmund Bennett
date: 2026-12-28
theme: data-science
sub_theme: provenance
tags:
  - synthetic-data
  - provenance
  - evaluation
  - epistemology
summary: >-
  Generative models are increasingly trained on outputs produced by other models, raising the
  risk that recursive training narrows what they know while contaminated benchmarks hide the
  loss. The useful response is not a ban on synthetic data but better provenance: knowing what
  is human, what is generated, and what remains an independent test of either.
image_url: '/assets/article-images/synthetic-data-provenance.png'
image_caption: 'Diagram of an artificial neural network. Image: Wikimedia Commons.'
references:
  - 'Shumailov, I. et al. (2024). AI models collapse when trained on recursively generated data. Nature, 631, 755–759.'
  - 'Alemohammad, S. et al. (2023). Self-Consuming Generative Models Go MAD. arXiv:2307.01850 (presented at ICLR 2024).'
  - 'Sainz, O. et al. (2023). NLP Evaluation in Trouble: On the Need to Measure LLM Data Contamination for Each Benchmark. Findings of EMNLP 2023, 10776–10787.'
  - 'Longpre, S. et al. (2024). Consent in Crisis: The Rapid Decline of the AI Data Commons. NeurIPS 2024 Datasets and Benchmarks Track.'
  - 'Coalition for Content Provenance and Authenticity (2024). C2PA Technical Specification, Version 2.1. September 2024.'
  - 'European Parliament and Council (2024). Regulation (EU) 2024/1689 (Artificial Intelligence Act), Article 53.'
  - 'European Commission (2025). Explanatory Notice and Template for the Public Summary of Training Content for General-Purpose AI Models. C(2025) 5235 final.'
---

## The tail that disappears

A generative model does not learn the world. It learns a compressed approximation of a corpus and samples from that approximation. The distinction sounds academic until the samples become training data for the next model, which learns an approximation of an approximation. In July 2024, Ilia Shumailov and colleagues published a paper in _Nature_ with a blunt title: "AI models collapse when trained on recursively generated data."

Their experiments were small by frontier standards, but the mechanism is not. When a model learns from text or images produced by its predecessor, the tails of the original distribution go first: rare words, unusual constructions, minority variants, the untidy edge of human expression. What remains is smoother and easier to predict. Repeated over generations, the drift compounds. The authors distinguished early collapse, in which the distribution loses its tails, from late collapse, in which the model converges on narrow, repetitive output. Each generation adds approximation and sampling error; if the next generation treats those errors as evidence about the world, they are learned rather than averaged away. Sina Alemohammad and colleagues, in "Self-Consuming Generative Models Go MAD," found a related pattern in image models: without enough fresh real data, later generations lose quality, diversity, or both.

These experiments did not train a frontier model on the open web for years, and they do not prove that every use of synthetic data degrades. Generated code, mathematics and reasoning traces are already used successfully, often because an answer can be checked; a laboratory with a licensed archive, fresh human feedback and careful filtering may be insulated for a long time. The hazard is structural: it strikes anyone drawing from a shared pool that no longer records where its contents came from. Genuine human data becomes more valuable as synthetic content becomes more abundant.

## The web is becoming a provenance problem

The web was once a rough sample of human activity. It now also contains model-generated prose, synthetic images and chatbot pages, most of it unlabelled. Crawlers cannot reliably tell a forum post from a fluent paraphrase of one, and the incentives point toward producing more synthetic content cheaply.

Meanwhile, the human supply is being enclosed. Data Provenance Initiative researchers audited roughly 14,000 domains behind three widely used training corpora, C4, RefinedWeb and Dolma. Between April 2023 and April 2024, restrictions rose sharply: by their estimate, more than 5 percent of C4 tokens and more than 28 percent of the most actively maintained, critical sources in C4 had become fully restricted by robots.txt; terms of service covered about 45 percent of C4. These figures measure expressed preferences, not actual collection, and C4 is an older corpus. But the direction is clear. The low-friction pool of public human text is shrinking while generated text grows.

The issue is therefore not simply "real versus synthetic." A corpus now mixes both, and downstream users need to know which is which, where each part came from, what licence or consent governed it, and what transformations were applied. Without that, a developer cannot control the mixture, an auditor cannot reproduce the experiment, and a rights holder cannot trace a work. This is a provenance problem before it is a scarcity problem.

## The test set is a scientific instrument

Machine-learning evaluation assumes that the data used to judge a system is independent of the data used to build it. Collect examples, split them into training and test sets, train on one and measure on the other. The test set is an instrument, a sample of the task the model has not seen. When its items leak into training, the score measures memory rather than generalization.

Contamination is old, but internet distribution has made it pervasive. Benchmark questions appear in papers, repositories, forums and course materials. A crawler that sweeps the web before a benchmark is released may already have captured its items. Oscar Sainz and colleagues argued in a 2023 position paper that NLP evaluation was "in trouble" because the extent of contamination is unknown and difficult to measure; contamination inflates scores and can lead the field to the wrong conclusions about which methods work.

The result is an unusual scarcity. Training data may be abundant; clean evaluation data is not. A benchmark is valuable because many people have not seen it, and it loses that value once it circulates widely. So laboratories keep evaluation sets private, commission fresh human-written problems, rotate held-out sets, or use tasks with independently checkable answers: proofs, tested code, predictions of experimental outcomes. Synthetic data can be part of a valid evaluation only under strict conditions: fresh items must come from a separate, trusted generator or grounded simulator, and their answers must be checked independently of the model under test. If the same model family writes the questions, answers and grading rubric, the evaluation is a mirror, not a measurement. A clean test set is a scientific instrument, and it needs a chain of custody.

## Provenance is a claim, not a certificate

The most mature attempt to put provenance into everyday media is the Content Credentials specification developed by the Coalition for Content Provenance and Authenticity, or C2PA. When a camera, editing application or generation service creates or modifies an asset, it records descriptive statements, called assertions, in a manifest. Assertions might describe the capture device, editing actions, the ingredients of a composition, or that the content was generated with a trained algorithm. The assertions are referenced by a claim, digitally signed by the producer. The manifest is bound to the content by a hard binding such as a cryptographic hash, or by a soft binding such as an invisible watermark or fingerprint. Validators check the signature, the bindings and the signer's credentials against a trust list.

C2PA is a real advance because it makes provenance tamper-evident and portable across tools. But a valid manifest says only that a particular signer signed a particular set of assertions about an asset, and that the asset has not changed since the binding was made. It does not say that the assertions are true, that the signer is trustworthy, or that the content is accurate. A malicious actor can sign false statements. A platform can strip metadata. A screenshot can launder an image out of its manifest, which is why soft bindings and watermark recovery matter. Text is harder to bind durably than images, and adoption is uneven. Content Credentials are a claim about provenance, valuable in the way a signature on a lab notebook is valuable, but not a certificate of truth.

The same logic should extend from media files to datasets. A training corpus needs a lineage: source, licence, whether each part was human-written or machine-generated, filtering and augmentation, and how the mixture was assembled. That is harder than signing a JPEG, because datasets are vast, composite and constantly rebuilt, and detailed lineage can expose the value of a private corpus.

Regulation has arrived cautiously. The European Union's Artificial Intelligence Act, Regulation (EU) 2024/1689, requires providers of general-purpose AI models to make publicly available a sufficiently detailed summary of the content used for training. The Commission's July 2025 template asks them to identify categories including public, licensed, scraped, user and synthetic data. For synthetic data, the provider need only confirm its use and modality, not the provenance of the generating model. The summary is self-reported, coarse, and only becomes fully applicable to older models by August 2027. It is a disclosure norm rather than an audit, but it gives researchers and rights holders a document to argue with and creates an incentive to build internal data inventories. The next step is verifiable infrastructure: dataset-level manifests, hashes of training mixtures, signed declarations of synthetic content, and independent checks of whether a model's data story matches its behaviour.

## What synthetic data is actually good for

None of this makes synthetic data waste. Some of its most successful uses are precisely where an independent validator stands outside the loop.

Privacy and augmentation are two. Synthetic data can let statistical agencies, hospitals and firms share the structure of sensitive records without releasing them; combined with a formal guarantee such as differential privacy, the guarantee is the product and the rows are a means of analysis. But synthetic data is not automatically anonymous: models can memorize rare combinations, and an unguarded generator can leak information about its inputs. A manufacturer with a thousand images of a defective weld, or a hospital with a few hundred examples of a rare condition, may likewise train on synthetic variations that expand coverage of a known gap. Here too the question is not "real or synthetic?" but "synthetic in what way, and how is it validated?" A generator that invents implausible defects teaches the classifier the wrong lesson.

Simulation is the third and largest. Robots trained in synthetic warehouses, vehicles tested on generated streets, chips evaluated on synthetic workloads: these work because the simulator supplies labels and control that the real world cannot provide at scale. The sim-to-real gap is the central risk, managed by measuring transfer rather than pretending the gap is absent. Synthetic data is also natural where outputs can be mechanically checked: a proof by a proof assistant, a program by tests, an arithmetic answer by symbolic validation. There the validator breaks the self-consuming loop.

The common thread is that synthetic data is strongest when anchored to something outside the generative model: a privacy definition, a physical simulator, a domain expert, a verifier. It is weakest when used as a substitute for human experience and judged by the same model family that produced it.

The deeper lesson is that the value of data depends on its relationship to the world, and that relationship is easily destroyed by copying and mixing. Provenance infrastructure means preserving human data with clear consent, marking generated content at creation, guarding evaluation sets as instruments, and asking vendors for dataset manifests, not just model cards. A model trained on its own kind may look fluent while losing the edges of what it was meant to represent; the loss will not announce itself.

## Evidence and uncertainty

The model-collapse findings are robust as experiments and limited as forecasts. Shumailov and colleagues demonstrated degradation in controlled settings with small models and synthetic feedback loops; they did not show that frontier-scale training must collapse. Large developers have proprietary human data, licensed archives, human feedback and verification tools that can interrupt the loop, and some uses of synthetic data plainly improve capability. The right conclusion is conditional: where fresh human data and independent validation are absent, recursive training tends toward distributional narrowing; where they are present, synthetic data can be part of a healthy training mix.

The contamination evidence is clear in mechanism but uncertain in magnitude. Benchmark leakage is difficult to detect, especially for closed models, and estimates depend on assumptions about what was scraped and when. The Data Provenance Initiative figures measure restrictions expressed in robots.txt and terms of service, not actual training use. C2PA adoption is partial, metadata can be stripped, and a valid credential proves only a signed claim about an asset, not its truth. The EU AI Act's training-data summary is a coarse, self-reported disclosure obligation; its effect will depend on enforcement and on whether better dataset-level tools emerge.

What is not uncertain is the asymmetry. Human experience, independent measurement and clean evaluation are costly to produce and easy to copy into oblivion. Synthetic data is abundant and useful, but it cannot tell us whether it is right about the world. Only something outside the loop can do that. Provenance is the name for keeping that outside in view.
