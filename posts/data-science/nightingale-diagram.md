---
id: nightingale-diagram
title: "Florence Nightingale's Diagram and the Power of a Well-Chosen Chart"
author: Edmund Bennett
date: 2026-12-28
theme: data-science
sub_theme: data-visualization
tags:
  - data-visualization
  - statistics
  - public-health
  - policy
summary: >-
  In 1858 Florence Nightingale printed a circular chart of army mortality that made disease look
  like what it was: a preventable scandal. The polar area diagram is celebrated as a masterpiece
  of persuasion and criticised as a hard chart to read, and both judgements are right.
image_url: '/assets/article-images/nightingale-diagram.jpg'
image_caption: 'Portrait of Florence Nightingale, whose diagrams transformed public health. Image: Wikimedia Commons.'
references:
  - 'Nightingale, F. (1858). Notes on Matters Affecting the Health, Efficiency, and Hospital Administration of the British Army. Harrison and Sons.'
  - 'Nightingale, F. (1859). A Contribution to the Sanitary History of the British Army during the Late War with Russia. John W. Parker and Son.'
  - 'Nightingale, F. (1860). Notes on Nursing: What It Is, and What It Is Not. Harrison.'
  - 'Farr, W. (1852). Report on the Mortality of Cholera in England, 1848–49. George E. Eyre and William Spottiswoode.'
  - 'Cohen, I. B. (1984). Florence Nightingale. Scientific American, 250(3), 128–137.'
  - 'Tufte, E. R. (1997). Visual Explanations: Images and Quantities, Evidence and Narrative. Graphics Press.'
  - 'Cleveland, W. S., & McGill, R. (1984). Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods. Journal of the American Statistical Association, 79(387), 531–554.'
  - 'Small, H. (1999). Florence Nightingale: Avenging Angel. Constable.'
---

## A report nobody was obliged to read

Florence Nightingale returned from the Crimea in 1856 as the most famous woman in Britain and one of its most inconvenient. The public knew her as the Lady with the Lamp; the Army knew her as a relentless correspondent who would not let go of what she had seen at Scutari. In 1858 she produced her evidence to the Royal Commission on the Sanitary Condition of the Army: a bulky privately printed volume, _Notes on Matters Affecting the Health, Efficiency, and Hospital Administration of the British Army_, drafted while she was largely confined to bed with illness from the war.

It was dense with tables, returns, and argument, and almost nobody was going to read it. So Nightingale did what good data communicators do: she made a picture. Folded into the report, and separately printed for circulation, was the "Diagram of the Causes of Mortality in the Army in the East." Copies went to ministers, senior officers, and members of Parliament. It showed at a glance that the British soldier in the Crimea was far likelier to die of disease than of Russian shot.

## The numbers behind the picture

After the war Nightingale fell in with William Farr, the statistician of the General Register Office. Farr had turned the Registrar-General's reports into a model of vital statistics: he classified causes of death, including the "zymotic" diseases — epidemic, endemic, and contagious infections — calculated rates, and campaigned for sanitary reform with numbers.

Nightingale and Farr corresponded for decades. He advised her on the analysis of army mortality and on the design of her diagrams; she became one of his most effective political allies. From the collaboration came the move that gives the diagram its force: she reported **rates, not counts**. Her wedges measured deaths per thousand soldiers per year on a common scale, so a month with more troops could be compared honestly with a month with fewer. Raw totals could flatter or frighten; only a denominator makes them speak.

She carried the same conviction into hospital statistics. At the International Statistical Congress in London in 1860 she put forward, with Farr, a proposal for a uniform plan of hospital statistics: every hospital should report the same quantities — beds, admissions, deaths, and rates — so institutions could be compared and held to account. The Royal Statistical Society made her an honorary member in 1858. Her argument was modern: data become useful when they are standardized, comparable, and published.

## Reading the diagram

The diagram consists of two circular charts, one for each year from April 1854 to March 1856, each divided into twelve equal wedges, one per month, running clockwise. Each wedge is split by cause: zymotic diseases, wounds, and "all other causes." The radius of each wedge is scaled so that its **area** is proportional to the mortality rate, and a note explains the method: "The Areas of the blue, red, & black wedges are each measured from the Centre as the common vertex." Blue stood for zymotic disease — in Nightingale's phrase, "preventible or mitigable" — red for wounds, black for all other causes.

The impression is immediate: in the first year, blue swallows the circle. In the winter of 1854–55 the blue wedges swell to many times the area of the red, and deaths from wounds are a narrow sliver. In the second circle the whole figure shrinks, and by the winter of 1855–56 the blue has collapsed. Anyone who has seen it can state its argument without reading a number: the army was being killed by its own sanitary conditions, and when those conditions were fixed, the killing stopped.

In the first year of the war, the great majority of British deaths in the East — commonly estimated at around four out of five — were from disease rather than battle. Typhus, typhoid, cholera, and dysentery tore through crowded, filthy, poorly ventilated barracks and hospitals. A soldier who survived the Charge of the Light Brigade was likelier to die in bed than on the field.

## Why a rose, and not a table

Why did she choose this strange circular form? Partly because the data were seasonal: months recur, and a circle shows a year as a cycle. Partly because two years side by side share one radial scale, so a reader can see at a glance whether the winter catastrophe repeated. And partly, surely, because of how it looks: the diagram is arresting in a way a table of rates is not. The huge blue petals are not a neutral presentation of numbers; they are an argument about priorities, and Nightingale knew it.

She wanted her graphics read by people who would never open her appendix: cabinet ministers, Army officers, MPs. She made sure the diagram circulated separately and used it again in 1859 in _A Contribution to the Sanitary History of the British Army during the Late War with Russia_. By 1858 the chart was both an indictment and a before-and-after: the first year recorded a failure, the second was offered as proof that sanitary work had succeeded. A chart that convicted the past and vindicated the remedy at once was hard to answer.

## The modern critique

A polar area chart, or "coxcomb," fixes the angle of every category and encodes quantity as area extending from a common centre. In the psychophysical experiments of William Cleveland and Robert McGill (1984), position along a common scale proved the most accurate visual encoding, while area and angle were among the least accurate. People instinctively read the radius of a wedge rather than its area, and because area grows with the square of the radius, that habit overstates the difference between large and small values. Nightingale's note had to tell readers explicitly that the areas, not the radii, were the measure.

There is a second problem: her categories overlap rather than stack. Each cause was drawn as a wedge from the same centre, so the eye must sort blue, red, and black outward from the middle, comparing curved outer edges across different angles. A line chart or a row of small bar charts of monthly death rates, with separate series for zymotic disease and wounds, would let a reader extract values and compare years with far greater precision.

Edward Tufte's _Visual Explanations_ (1997) argues that a graphic succeeds when it makes the evidence for a decision visible, and that position, length, and slope are easier to read than area or volume. By that standard the coxcomb is flawed as an instrument of analysis. Yet it is not the only standard. Nightingale's goal was not to let statisticians extract numbers; it was to make a legislature act. I. Bernard Cohen's 1984 essay in _Scientific American_ helped restore her to the history of statistics because she understood what pure chart craft can miss: a graphic is a tool for changing minds, and its design should follow the decision it is meant to influence.

## What the chart did, and what it could not prove

The diagram worked. The Royal Commission reported in 1858, and its recommendations, pressed by Nightingale's written evidence and relentless lobbying — she never appeared before it in person — led to a programme of barrack and hospital reform: better drainage, water supply, ventilation, kitchens, and latrines. She later turned the same machinery on sanitary conditions in India. How much of the later fall in soldiers' mortality belongs to these reforms, as against the general sanitary improvement of Victorian Britain, is debated; that the Army's own hospitals and barracks were transformed is not.

But the second year cannot be read as the result of one intervention. Several things changed at once: the Sanitary Commission arrived and acted, food, clothing, and shelter improved, the first terrible winter ended, the hospitals were reorganised, and the fighting wound down after Sevastopol fell in September 1855. There was no control group. The historian Hugh Small, in _Florence Nightingale: Avenging Angel_ (1999), argued that the decisive improvement came before the sanitary works could have mattered, and that better food and shelter did more than Nightingale's later account allowed. Other historians dispute parts of that case. The diagram's first year is more solid evidence than its second.

Nightingale was also a sanitarian rather than a germ theorist. She explained disease through foul air, damp, dirt, overcrowding, and bad drainage, and remained sceptical of the bacteriological revolution of Pasteur and Koch. Yet her measures attacked the conditions germs need, even though her theory of why they worked was not the modern one. It is a useful companion to the story of John Snow: effective action on partial mechanistic knowledge.

## A chart becomes infrastructure

The 1858 report stands at the head of a career in which Nightingale treated data as an instrument of government. The Nightingale Training School at St Thomas's Hospital opened in 1860, funded by public subscription; her _Notes on Nursing_ (1860) became one of the most widely read books of the age. It is an argument about observation and environment: nursing consists in putting the patient in the best condition for nature to act upon him, and the nurse's first duty is to notice — fresh air, cleanliness, light, warmth, quiet, diet.

Her legacy is larger than a circular chart: hospital statistics and the public comparison of institutions descend in part from her campaigns, along with a habit of mind modern public health has inherited — a well-chosen chart can turn a private catastrophe into a public decision. "Flatten the curve" was the same kind of argument in 2020, and it invited the same questions: what is on the axes, what is the denominator, what does the picture leave out?

## Evidence and uncertainty

Three cautions belong here. First, the data underneath it were gathered in wartime. "Zymotic" is a nineteenth-century category that bundles together diseases modern medicine separates; typhus and typhoid were often confused in the Crimea, and "preventible" was a political programme as much as a diagnosis. Death rates required estimates of troop strength, and the returns were not complete. The direction and rough size of the finding are robust; the exact numbers are not.

Second, the causal story is weaker than the descriptive one. Mortality in the East fell dramatically in the second year, but the diagram cannot separate sanitation from food, shelter, the end of winter, the fall of Sevastopol, or the reorganisation of the hospitals. The claim that the chart itself caused the reforms is also an inference: Nightingale was already a celebrated and well-connected advocate when the Royal Commission was appointed. The chart amplified a case others were already making; it did not make it alone.

Third, the critique of the coxcomb is a critique of precision, not honesty. Cleveland and McGill's findings concern how accurately people read values, not whether Nightingale's picture told the truth. Her chart was accurate to its own rules and misleading only to a reader who assumed that bigger meant proportionally bigger in radius. That is why modern style guides are wary of polar areas and pies with many slices. But it is a reason to use such charts knowingly, not to pretend that precision is the only virtue a chart can have.

What Nightingale understood, in the end, is that a chart is never just a chart. It is a claim, aimed at an audience, inside an institution. She had honest denominators, a vivid form, a report, a commission, a network of allies, and a remedy to recommend: the whole chain had to hold for the picture to change policy, and it did. The polar area diagram is not the most precise way to show monthly mortality rates. It may have been the most effective way, in 1858, to show a Parliament that soldiers were dying of preventable filth — and to make it do something about it.
