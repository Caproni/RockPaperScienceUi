---
id: causal-inference
title: 'Causal Inference in an Observational World'
author: Edmund Bennett
date: 2026-12-28
theme: data-science
sub_theme: statistics
tags:
  - causality
  - statistics
  - policy
  - experiment-design
summary: >-
  Prediction asks what is likely to happen; causal inference asks what would have happened
  otherwise. From John Snow's London water comparisons to difference-in-differences and causal
  graphs, the discipline is less a set of formulas than a habit of making assumptions explicit.
image_url: '/assets/article-images/causal-inference.png'
image_caption: 'CONSORT flowchart for a randomized controlled trial. Image: Wikimedia Commons.'
references:
  - 'Snow, J. (1855). On the Mode of Communication of Cholera, 2nd ed. John Churchill.'
  - 'Pearl, J. & Mackenzie, D. (2018). The Book of Why: The New Science of Cause and Effect. Basic Books.'
  - 'Imbens, G. W. & Rubin, D. B. (2015). Causal Inference for Statistics, Social, and Biomedical Sciences: An Introduction. Cambridge University Press.'
  - "Angrist, J. D. & Pischke, J.-S. (2009). Mostly Harmless Econometrics: An Empiricist's Companion. Princeton University Press."
  - 'Card, D. & Krueger, A. B. (1994). Minimum Wages and Employment: A Case Study of the Fast-Food Industry in New Jersey and Pennsylvania. American Economic Review.'
  - 'Angrist, J. D. (1990). Lifetime Earnings and the Vietnam Era Draft Lottery: Evidence from Social Security Administrative Records. American Economic Review.'
  - 'Imbens, G. W. & Angrist, J. D. (1994). Identification and Estimation of Local Average Treatment Effects. Econometrica.'
  - 'Baicker, K. et al. (2013). The Oregon Experiment: Effects of Medicaid on Clinical Outcomes. New England Journal of Medicine.'
  - 'Shmueli, G. (2010). To Explain or to Predict? Statistical Science.'
  - 'Kleinberg, J., Ludwig, J., Mullainathan, S., & Obermeyer, Z. (2015). Prediction Policy Problems. American Economic Review.'
  - 'Deaton, A. & Cartwright, N. (2018). Understanding and misunderstanding randomized controlled trials. Social Science & Medicine.'
---

## The question behind the prediction

Modern data science is very good at telling us what is likely to happen next: a fraud model flags a suspicious transaction, a hospital algorithm ranks patients by readmission risk. But the questions that matter most in medicine and policy are usually counterfactual. Would this patient have recovered without the drug? Did the minimum wage increase cost jobs?

Such questions ask what would have happened under a different choice, and that alternative is never directly observed. No amount of data on what did happen can fill the gap by itself. Causal inference is the set of methods and habits of mind that make the gap explicit and try to close it honestly. It is less a branch of mathematics than a discipline of comparison: every causal claim rests on a comparison whose fairness needs a story.

## What would have happened otherwise

The cleanest statement of the problem uses potential outcomes. For each person, firm or neighbourhood, imagine two outcomes: with treatment and without it. The causal effect is the difference between them, but we observe only one. This is the fundamental problem of causal inference.

In an experiment, the comparison group provides the missing outcome; in an observational study, it is constructed by design and modelling, and its credibility depends on assumptions that cannot be tested directly. Two assumptions are usually in the background: that one unit's treatment does not affect another's outcome, and that the treatment is a single well-defined thing rather than a bundle of versions. Both are routinely violated in policy settings, where spillovers and implementation differences are the norm.

Confounding is the most familiar threat. A naive comparison mixes the effect of treatment with every other way the groups differ. The classic illustration is Simpson's paradox in a study of kidney-stone treatments reported by Charig and colleagues in the _British Medical Journal_ in 1986. Overall, open surgery succeeded in 78 percent of cases and percutaneous nephrolithotomy in 83 percent, which seems to favour the newer procedure. Within stone-size groups, open surgery did better in both: 93 percent against 87 percent for small stones, and 73 percent against 69 percent for large ones. The newer procedure had been used disproportionately on easier stones, so the aggregate number pointed the wrong way. The data do not announce whether stone size is a confounder, a mediator or a consequence of treatment; only knowledge of the world (a treatment cannot cause the size of a stone already present) tells us to compare within stone-size groups.

## Randomization as a design solution

Assigning treatment at random breaks the link between treatment and confounding. Randomized controlled trials do not eliminate confounding by measuring it; they prevent it, in expectation, by making treatment independent of every pre-existing characteristic, measured or unmeasured. R. A. Fisher gave the idea its modern statistical form, and the Medical Research Council's 1948 trial of streptomycin for tuberculosis became a template for the clinical trial. Blinding, placebo controls, intention-to-treat analysis and pre-registered outcomes protect that logic against human ingenuity in finding spurious effects.

Randomization has spread well beyond medicine. In 2008, Oregon filled roughly ten thousand places in its Medicaid programme for low-income uninsured adults by lottery. Because the lottery determined who was offered insurance, researchers could compare winners and losers without worrying that the insured were healthier or more motivated. The Oregon Health Insurance Experiment, reported by Baicker and colleagues in 2013, found that Medicaid increased health-care use and reduced financial strain and depression, but did not significantly improve the physical health markers measured at two years.

Yet randomized trials have limits. Many treatments cannot be randomized ethically: we cannot assign people at random to smoke or live in poverty. Trials are expensive, and their results often arrive after the policy decision. Non-compliance means that randomization identifies the effect of being offered treatment, not necessarily of receiving it. And a trial tells us only about the population, sites and implementation it studied; Deaton and Cartwright argue that the authority of randomized trials depends heavily on context. Randomization solves confounding for the sample at hand, not external validity.

## Natural experiments and the lesson of John Snow

When randomization is impossible, researchers look for natural experiments: sources of variation in treatment generated by something other than the outcome, and plausibly treated as if random. The founding case is John Snow's investigation of cholera in London.

Snow had argued since 1849 that cholera travelled in water. In 1854, while the Broad Street outbreak unfolded in Soho, he was exploiting a much larger comparison in south London. Two companies supplied water to the same districts. The Southwark and Vauxhall Company drew from the Thames at Battersea Fields, within the tidal reach where the river carried London's sewage; Lambeth had moved its intake upstream to Thames Ditton in 1852. Where both operated, their pipes ran down the same streets, and which company served a house depended on decisions made years before. Snow observed that each supplied "both rich and poor, both large houses and small," and that the two groups were divided "without their choice, and, in most cases, without their knowledge."

His assistants recorded the water source for each cholera death. In the first seven weeks of the 1854 epidemic, Southwark and Vauxhall houses suffered 1,263 deaths among 40,046 houses, or 315 per 10,000, while Lambeth houses suffered 98 among 26,107, or about 37 per 10,000: roughly eight to one. Snow also compared 1849 with 1854: before Lambeth moved its intake, mortality had been similarly high in both sets of districts; afterwards it rose where Southwark and Vauxhall alone supplied the water and fell where Lambeth did. Broad Street offered a second comparison: the Poland Street workhouse and the Lion Brewery, both with private wells and largely spared, though one housed selected poor people and the other healthy adults who mostly drank beer.

Snow's evidence was not a randomized trial: water source was not assigned by coin flip, and the companies' customers could have differed in unmeasured ways. He answered that worry by noting that the supplies were intermingled street by street, and by pointing to the mechanism: the companies differed in intake location, and Lambeth's move preceded the change in mortality. He triangulated across the 1854 and 1849 comparisons, the Broad Street clusters and institutional contrasts. The modern label is difference-in-differences with a before-and-after check; the label mattered less than the reasoning.

## Difference-in-differences and other designs

Difference-in-differences formalizes Snow's comparison: take the change in outcome for a treated group and subtract the change for a comparison group exposed to the same shocks. If the groups would have followed parallel trends without treatment, the difference of differences estimates the effect. In their 1994 study of fast food, David Card and Alan Krueger compared restaurants in New Jersey, where the minimum wage rose from $4.25 to $5.05 in 1992, with those in eastern Pennsylvania, where it did not. Employment in New Jersey relative to Pennsylvania did not fall measurably, contradicting the simplest prediction that a higher wage floor must destroy jobs. Later work has found modest effects in some settings, so the study is best read as a challenge to overconfidence.

The design rests on the parallel-trends assumption, partly checkable in pre-treatment data but never fully testable. When units adopt a policy at different times, the usual two-way fixed-effects estimator can compare early and late adopters misleadingly, so economists have developed new estimators for staggered adoption. Selection into treatment can also create a dip in outcomes before the policy begins, as Ashenfelter found with job-training programmes, and synthetic control methods generalize the design to a single treated unit.

Regression discontinuity exploits arbitrary cutoffs, such as a test score that determines admission, assuming that units just above and below are similar enough that a jump in outcomes at the cutoff is attributable to treatment. Instrumental variables use variation that affects treatment but is assumed to affect the outcome only through treatment. Joshua Angrist used the Vietnam-era draft lottery as an instrument for military service, and Angrist and Krueger used quarter of birth to study schooling. Imbens and Angrist showed that such designs identify the effect only for compliers, whose treatment status responds to the instrument. The exclusion restriction is rarely testable and must be defended by argument.

## Graphs and potential outcomes: two languages for one logic

Two traditions dominate the field. The potential-outcomes framework, associated with Jerzy Neyman and Donald Rubin and codified by Imbens and Rubin, starts from the two outcomes each unit might experience and focuses on defining the estimand, handling compliance and stating assumptions. The graphical tradition, associated with Judea Pearl and popularized in _The Book of Why_, represents assumptions as directed acyclic graphs and gives rules, such as the back-door criterion, for deciding which variables to condition on.

Graphs make assumptions visible and catch subtle errors: conditioning on a collider, a common effect of two variables, can create a spurious association, and adjusting for every measured variable can introduce bias as surely as ignoring a confounder. Potential outcomes force precision about what effect is estimated, for whom and with what treatment definition. As Nancy Cartwright put it, no causes in, no causes out: no data set can choose a causal model for you. Sensitivity analyses such as the E-value or Rosenbaum bounds show how strong an unmeasured confounder would have to be to overturn a result.

## Prediction, explanation, and modern policy evaluation

A model can predict which defendants will miss court or which restaurants will have hygiene violations without any causal understanding. Kleinberg, Ludwig, Mullainathan and Obermeyer call these prediction policy problems, and for them a black-box predictor can be the right tool. But when the question is whether a programme reduces recidivism or whether a hospital closure harms mortality, a predictive model is not enough. Supervised learning can help causal work by estimating propensity scores, balancing covariates and estimating heterogeneous effects through causal forests and double machine learning, but it cannot manufacture identification. A model trained on observational data will happily reproduce the biases it learned.

The last two decades have been called a credibility revolution in empirical economics: observational studies now pair difference-in-differences, instrumental variables and regression discontinuity with administrative data and pre-analysis plans, while randomized evaluations have spread through development economics, education and health policy. That is real progress, with its own risks: specification searching can find a significant result under one design and not another, publication bias inflates published effects, and a clever natural experiment may identify an effect that applies only to a narrow population.

## Evidence and uncertainty

Every causal claim rests on assumptions that evidence can support but not prove. Randomization removes confounding in expectation, but not selection into the trial, non-compliance, attrition, spillovers or the problem of generalizing beyond the study population. Observational designs rest on assumptions that are partly untestable: parallel trends, the exclusion restriction, continuity at a cutoff, or comparable donor units in a synthetic control. Honest work reports those assumptions, checks what can be checked, tests sensitivity to what cannot, and triangulates across designs that fail in different ways.

John Snow is a useful model because he did not have modern statistics. He had a theory, a comparison, a baseline, a mechanism and an institution willing to act; he also did not identify the cholera bacterium, and his conclusions about the mechanism were debated for decades. His work was persuasive because he made his comparisons inspectable, down to individual houses. Causal inference is not a machine for producing certainty; it is a discipline for making argument public and testable, and for remembering that a prediction is not an explanation of what would happen if we acted differently.
