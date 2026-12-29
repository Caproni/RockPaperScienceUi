---
id: john-snow-broad-street
title: "John Snow's Pump and the Birth of Data-Driven Epidemiology"
author: Edmund Bennett
date: 2026-12-28
theme: data-science
sub_theme: epidemiology
tags:
  - epidemiology
  - visualization
  - causality
  - cholera
  - public-health
summary: >-
  The Broad Street cholera map is often told as a simple victory of data over dogma. The real
  story is subtler, and more instructive: a natural experiment, a contested mechanism, and a
  symbolic pump handle.
image_url: '/assets/article-images/john-snow-broad-street.jpg'
image_caption: 'The handle of the Broad Street pump associated with John Snow’s cholera investigation. Image: Wikimedia Commons.'
references:
  - 'Snow, J. (1849). On the Mode of Communication of Cholera. John Churchill.'
  - 'Snow, J. (1855). On the Mode of Communication of Cholera, 2nd ed. John Churchill.'
  - 'Whitehead, H. (1884). Report on the Cholera Outbreak in the Parish of St. James, Westminster, during the Autumn of 1854.'
  - 'Vinten-Johansen, P. et al. (2003). Cholera, Chloroform, and the Science of Medicine: A Life of John Snow. Oxford University Press.'
  - 'Tufte, E. R. (1997). Visual Explanations: Images and Quantities, Evidence and Narrative. Graphics Press.'
---

## A neighbourhood in August

In the late summer of 1854, cholera struck the Soho district of London with terrifying speed. Within days, households around Broad Street (now Broadwick Street) were losing family members; in total more than five hundred people died in the space of roughly ten days. London had already endured earlier cholera epidemics in 1832 and 1848–49, so the disease was familiar and the explanation seemed settled.

The prevailing theory was **miasma**: cholera, like other fevers, was thought to be caused by poisonous vapours rising from decaying organic matter, filth, and stagnant air. It was an intelligible theory for its time. Disease clustered in poor, foul-smelling districts; bad air seemed an obvious culprit. It also carried a moral and political charge, encouraging blame to settle on the living conditions of the poor rather than on the water supplies that served them.

**John Snow** — physician, anaesthetist, and an unusually careful observer — had already argued in 1849 that cholera was spread not by air but by the ingestion of contaminated water. The 1854 outbreak gave him a chance to test that claim in a dense urban setting, and what he did with it is a foundational episode in the history of data science.

## The map, and what it could not prove

Snow plotted the deaths on a street map of Soho, working with the local curate, Henry Whitehead, to align addresses with house numbers. The resulting dot map, published in the second edition of _On the Mode of Communication of Cholera_ (1855), shows cases clustering around the pump in the middle of Broad Street. It is one of the most famous visual arguments ever made.

But here is the part that is usually left out: **the map by itself was not the proof**. A cluster of dots around a pump is a pattern, and patterns are ambiguous. Perhaps miasma was worse in that street; perhaps the same poverty that produced filth also produced susceptibility; perhaps the pump simply stood at the centre of a dense neighbourhood. Snow's actual argument was stronger than the picture, because he combined the spatial pattern with a set of **comparisons** that functioned as natural experiments:

- The **Poland Street workhouse**, a few hundred yards from the Broad Street pump, had its own well. Its inmates — over five hundred of them — recorded very few cholera deaths.
- The **Lion Brewery** on Broad Street had its own private well, and its workers, who mostly drank beer, were largely spared.
- People who had used the Broad Street pump and then moved away, or whose households were on the edge of the cluster, were traced individually through interviews. Snow followed where victims had drawn water, not merely where they lived.

That is the key methodological move. Snow did not just ask _where_ deaths occurred; he asked _what the cases had in common that the non-cases did not_. He built a comparison group out of the city itself. Modern epidemiology calls this a natural experiment; modern data science would call it careful feature selection in the presence of confounding.

## The pump handle, and the uncomfortable footnote

The most repeated line from this story is Snow's account of persuading the parish guardians to remove the handle of the Broad Street pump:

> "I had an interview with the Board of Guardians of St James's parish, on the evening of Thursday, 7th September 1854, and represented the above circumstances to them. In consequence of what I said, the handle of the pump was removed on the following day."

The image is irresistible: one physician, one map, one removed handle, an epidemic halted. It has become the founding myth of public-health data work, complete with a replica pump and a pub named after him on the street.

The historical record is messier. The outbreak had already begun to decline before the handle came off; the number of new cases was falling from its peak around the end of August. Later analysis suggests that removing the handle probably prevented some additional cases, but it did not single-handedly end the epidemic. Whitehead, who initially opposed Snow's waterborne theory, traced the likely index case to a baby in a nearby house whose soiled nappies were washed into a leaking cesspit close to the pump well — a detail Snow himself treated sceptically, because it did not fit his preferred timeline. A commemorative plaque on the site now reads "near this site was the Broad Street pump and the handle was removed on 8 September 1854."

This is not a reason to diminish Snow. It is a reason to take him more seriously. The power of his work was never that one dramatic intervention stopped a plague; it was that he assembled **multiple independent lines of evidence** — spatial clustering, group comparisons, individual histories, and a plausible route of contamination — in a year when the official orthodoxy pointed in a completely different direction.

## What the miasma episode teaches about expertise

It is tempting to mock the miasma theorists as superstitious fools. That would be a mistake, and an unhelpful one. Miasma was a coherent inference from real observations: cholera really did concentrate in filthy, crowded, ill-drained neighbourhoods; foul air really was a marker of those conditions; and no one had yet seen the bacterium _Vibrio cholerae_ (Robert Koch identified it in 1883, nearly thirty years later). Snow was arguing for an invisible mechanism against a visible one, with only statistical and comparative evidence to support him.

That is a common structure in the history of science. The correct theory is often the less intuitive one, and it wins not by being obvious but by **predicting comparisons that the older theory cannot explain**. Why did the workhouse and the brewery escape while the houses around them suffered? Miasma struggled to answer; waterborne transmission answered cleanly.

Snow also understood the limits of his own evidence. He did not claim to have identified the poison itself, only the route. He freely conceded that he had not isolated the specific cholera poison from the water and demonstrated that it produced the disease; that, he acknowledged, was a valid objection. In modern terms, he separated **causal identification** from **mechanistic identification**, and argued that the former can be sufficient for action even while the latter is still unknown. Public health often works that way: you do not need the complete microscope view to close a contaminated well.

## From dot map to dashboard

The Broad Street map has had a long afterlife. It is a direct ancestor of spatial epidemiology, of the choropleth and dot-density maps used in modern outbreak response, and of the geographic information systems that turned public-health data into a visual discipline. Edward Tufte used it as an exemplar of explanatory graphics; epidemiologists still teach it alongside the later, more sophisticated mapping of the 1854 London water companies, where households supplied by the Southwark and Vauxhall Company suffered far higher cholera rates than those served by the Lambeth Company — a comparison that gave Snow an even cleaner natural experiment after the outbreak.

The lineage runs straight into the present. During the COVID-19 pandemic, dashboards, wastewater monitoring, and neighbourhood-level case maps became everyday tools, and the same questions returned: what is the denominator, who is missing from the data, what confounds the cluster, and what action is justified before the mechanism is fully understood? The tools are faster and the maps are interactive, but the intellectual structure is Snow's.

The strongest confirmation of his method came not from Broad Street but from the years that followed, when London's water companies competed for customers across interleaved streets. Households served by the **Southwark and Vauxhall Waterworks Company** drew Thames water downstream of London's sewage outfalls; those served by the **Lambeth Waterworks Company** had moved their intake upstream. Comparing cholera mortality across the two supply areas, while holding geography largely constant, Snow found a death rate several times higher among Southwark and Vauxhall customers. That comparison is closer to a controlled experiment than the famous dot map, and it is one reason modern epidemiologists regard Snow as a founder of observational causal inference rather than simply the man who removed a pump handle.

## Evidence and uncertainty

Two cautions are worth carrying forward. First, **a visualization is an argument, not a proof**. Snow's map persuaded because it was backed by interviews, well records, and comparisons; a beautiful chart without that scaffolding can easily become a beautiful error. Second, **case counts depend on ascertainment**. Deaths were recorded by parish clerks and relayed through neighbours; some cases went unrecorded, and addresses were not always precise. Snow's numbers were good enough for the decision he needed to make, which is often the standard that real-world evidence must meet.

There is a final, quieter lesson in Snow's life. He was also the anaesthetist who administered chloroform to Prince Albert in 1853, and a critic of the careless dosing that killed patients in the early years of anaesthesia. In both medicine and epidemiology he was preoccupied with the same thing: the difference between a plausible story and a demonstrated one, and the responsibility that comes with acting on the difference before certainty arrives.

That is the spirit of data science worth keeping — not the triumph of a single map, but the discipline of asking what else could explain the pattern, and then going out to check.
