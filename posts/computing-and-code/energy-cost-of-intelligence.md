---
id: energy-cost-of-intelligence
title: 'The Energy Cost of Intelligence'
author: Edmund Bennett
date: 2026-12-28
theme: computing-and-code
sub_theme: ai-energy
tags:
  - ai
  - energy
  - datacentres
  - sufficiency
  - thermodynamics
summary: >-
  Training runs dominate the headlines, but inference at scale, cooling, water use, hardware
  manufacturing, and grid siting shape the environmental bill of artificial intelligence.
  This essay follows the joules from Landauer's principle to the substation next door, and asks
  whether efficiency alone can be enough.
image_url: '/assets/article-images/energy-cost-of-intelligence.jpg'
image_caption: 'Rows of servers inside a data centre. Image: Wikimedia Commons.'
references:
  - 'Landauer, R. (1961). Irreversibility and heat generation in the computing process. IBM Journal of Research and Development, 5(3), 183–191.'
  - 'Jevons, W. S. (1865). The Coal Question: An Inquiry Concerning the Progress of the Nation, and the Probable Exhaustion of Our Coal-Mines. Macmillan.'
  - 'Patterson, D., Gonzalez, J., Le, Q., Liang, C., Munguia, L.-M., Rothchild, D., So, D., Texier, M. & Dean, J. (2021). Carbon Emissions and Large Neural Network Training. arXiv:2104.10350.'
  - 'Patterson, D., Gonzalez, J., Hölzle, U., Le, Q., Liang, C., Munguia, L.-M., Rothchild, D., So, D., Texier, M. & Dean, J. (2022). The Carbon Footprint of Machine Learning Training Will Plateau, Then Shrink. Computer, 55(7), 18–28.'
  - 'Sevilla, J., Heim, L., Ho, A., Besiroglu, T., Hobbhahn, M. & Villalobos, P. (2022). Compute Trends Across Three Eras of Machine Learning. Proceedings of the International Joint Conference on Neural Networks (IJCNN).'
  - 'Gupta, U., Kim, Y. G., Lee, S., Tse, J., Lee, H.-H. S., Wei, G.-Y., Brooks, D. & Wu, C.-J. (2021). Chasing Carbon: The Elusive Environmental Footprint of Computing. Proceedings of the IEEE International Symposium on High-Performance Computer Architecture (HPCA).'
  - 'Li, P., Yang, J., Islam, M. A. & Ren, S. (2023). Making AI Less Thirsty: Uncovering and Addressing the Secret Water Footprint of AI Models. arXiv:2304.03271.'
  - 'Shehabi, A., Smith, S. J., Hubbard, A., Newkirk, A., Lei, N., Siddik, M. A. B., Holecek, B., Koomey, J., Masanet, E. & Sartor, D. (2024). 2024 United States Data Center Energy Usage Report. Lawrence Berkeley National Laboratory, LBNL-2001637.'
  - 'Google (2024). 2024 Environmental Report. Google LLC.'
  - 'Google (2026). 2026 Environmental Report. Google LLC.'
  - 'Google (2025). Measuring the environmental impact of delivering AI at Google scale. Google LLC.'
  - 'IEA (2025). Energy and AI. International Energy Agency, Paris.'
  - 'Central Statistics Office Ireland (2026). Data Centres Metered Electricity Consumption 2025. CSO, Dublin.'
---

## Every answer is a small industrial act

When a large language model answers a question, nothing visible seems to happen. The exchange feels about as material as consulting a well-read friend, which is misleading. Behind every answer sit rows of accelerators drawing hundreds of watts each, cooling plants moving heat into the sky or a river, substations, transmission lines, and a supply chain of fabrication plants, metals, and water. Elsewhere on this site I observed that a data centre is a building full of heat, water, steel, and electricity. This essay takes that sentence seriously.

Argument about AI and energy has fixated on one question: how much electricity does it take to train a large model? Training was the first part anyone could count, and a few enormous runs made memorable headlines. But training is episodic. Inference, the continuous work of answering requests, is diffuse, relentless, and grows with every user and product feature. Add cooling, water, land, grid connections, and chip manufacturing, and the training headline becomes the visible tip of a longer ledger.

## Landauer's floor

The deepest physical constraint was stated in 1961 by Rolf Landauer at IBM. In "Irreversibility and Heat Generation in the Computing Process" he argued that erasing one bit of information dissipates at least kT ln 2 of energy, where k is Boltzmann's constant and T is absolute temperature. At room temperature that is about 2.9 × 10⁻²¹ joules, an almost absurdly small quantity. His insight was not that computers are inefficient but that information is physical: a bit must live in some physical state, and discarding that state has a thermodynamic price.

The principle is often misread as a limit on computation itself; it applies to logically irreversible operations such as resetting a register, and reversible computing could in principle approach it. Existing CMOS sits many orders of magnitude above the bound: a transistor switching event costs something like ten thousand to a million times kT, and much of a real processor's energy goes not to arithmetic but to moving data between memory and logic. Landauer supplies a compass, not a forecast.

## From training headlines to inference

The first serious accounting of large-model training came from David Patterson and colleagues at Google. Their 2021 paper, "Carbon Emissions and Large Neural Network Training", found that the answer depends enormously on choices unrelated to the mathematics. Sparse mixture-of-experts models could use less than a tenth of the energy of dense peers; the carbon intensity of the local grid varied five- to tenfold within one country; and cloud facilities were up to twice as efficient as typical enterprise ones. Combined, these choices could shift a training footprint a hundredfold.

Their 2022 paper in IEEE Computer, "The Carbon Footprint of Machine Learning Training Will Plateau, Then Shrink", made two lasting points. Four best practices — better architecture, faster machines, efficient training mechanics, and cleaner location — could cut training energy by up to 100 times and emissions by up to 1,000 times. And training is not where most machine-learning energy goes: in weeks sampled in 2019, 2020, and 2021, machine learning was 10 to 15 percent of Google's total energy use, about three-fifths of it inference. The authors argued that some widely cited earlier estimates had overstated training by orders of magnitude.

That conclusion is often quoted as reassurance, and should be quoted more carefully. It describes one hyperscale company with custom silicon, clean-power procurement, and unusually good internal measurement. It measures one company's share, not a planetary total. And it concedes the main point: at the company that trained some of the largest models of the era, inference was already the larger half.

Compute growth ran the other way. In "Compute Trends Across Three Eras of Machine Learning", Jaime Sevilla and colleagues found that before 2010 training compute doubled roughly every 20 months; since the deep-learning era began, frontier training compute has doubled roughly every six months. Cheaper computation per unit has been consumed and more than consumed by the expanding frontier.

## Cooling, water, and the grid next door

Inference is where the arithmetic becomes ordinary. Every search suggestion, summarised document, and agent loop that plans and calls tools is a burst of computation that did not exist before someone added a model to a product. Energy per request is not a constant of nature: it depends on model size, prompt and answer length, batching, caching, reasoning steps, and hardware utilisation. Google's own 2025 figure for a median Gemini text prompt was about 0.24 watt-hours and 0.26 millilitres of water: negligible once, consequential billions of times a day, and incomplete as a lifecycle measure.

The International Energy Agency's 2025 report, Energy and AI, estimated that data centres consumed about 415 terawatt-hours in 2024, roughly 1.5 percent of global electricity. In its base case that more than doubles to about 945 terawatt-hours by 2030 and reaches about 1,200 by 2035, slightly more than Japan uses today. Data-centre electricity emissions were put at about 180 million tonnes in 2024, rising to around 300 million tonnes by 2035 in the base case and up to 500 million in a higher-growth case: below 1.5 percent of energy-sector emissions, but among the fastest-growing sources. Globally, data centres account for around a tenth of electricity-demand growth to 2030; in the United States, nearly half. A global footnote can be a national planning problem.

Power usage effectiveness, or PUE, divides total facility energy by energy delivered to IT equipment. Google reported a fleet-wide annual PUE of 1.10 for 2023 and 1.09 for 2025, citing an industry average nearer 1.58. PUE measures overhead well and says nothing about whether the computation is efficient, useful, or powered by coal; it is a facility metric promoted into a sustainability metric.

Cooling connects computing to local hydrology. Evaporative cooling is efficient in energy terms and thirsty in water terms; air cooling or closed loops trade water for electricity. Google's data-centre water consumption rose 17 percent in 2023, to 6.1 billion gallons. Pengfei Li and colleagues estimated in "Making AI Less Thirsty" (2023) that training GPT-3 in Microsoft's United States facilities could have directly evaporated about 700,000 litres of freshwater, with millions of litres more from generating its electricity, and that a conversation of 20 to 50 questions could consume around half a litre. The figures are contested, but make a necessary point: water stress is local and seasonal, and a facility in a drought-prone basin is a different proposition from one beside a river with surplus flow.

Siting concentrates these effects. Nearly half of United States data-centre capacity sits in five regional clusters, and the IEA warns that around a fifth of planned projects could be delayed by grid connection queues, with new transmission taking four to eight years in advanced economies. In Ireland, data centres accounted for 23 percent of metered electricity consumption in 2025, up from 5 percent in 2015, according to the Central Statistics Office. In the IEA base case, half of additional demand is met by renewables, with natural gas and nuclear each adding meaningful volumes. Where a facility sits determines the marginal generator it calls on, the transmission it requires, and who pays.

## The hardware you never see

Operational electricity is easy to see because it arrives on a utility bill. Hardware has a footprint too. In "Chasing Carbon" (2021), Udit Gupta and colleagues showed that manufacturing can dominate lifetime emissions for many devices; for servers and short-lived accelerators, the balance depends on how long the hardware is used and how fully it is utilised. Fabrication plants are among the most energy- and water-intensive industrial facilities on earth, and the IEA notes that China refines around 99 percent of the world's gallium, a metal used in advanced chips. AI clusters turn over quickly, and a server replaced every three or four years carries its embodied carbon into a much shorter operating life. Embodied emissions sit under Scope 3, rest on supplier estimates with wide error bars, and are rarely comparable across vendors — the least visible and least standardised part of the ledger.

## Jevons in the server hall

In 1865 William Stanley Jevons noticed that James Watt's improved steam engine did more work per ton of coal, yet British coal consumption kept rising as cheaper power encouraged more engines and factories. The pattern became known as the Jevons paradox, or more generally the rebound effect: efficiency lowers the effective price of a service, and demand expands to meet it. Computing has repeated it. Laptops are far more efficient per operation than their predecessors, yet the IEA reports that global data-centre electricity consumption grew by about 12 percent a year since 2017, more than four times faster than total electricity consumption. Efficiency gains made new workloads attractive: video streaming, cloud storage, and now generative AI. This is not an argument against efficiency, which reduces cost per token and relieves pressure on grids. It is an argument against treating efficiency as a sufficient climate policy. Whether a gain produces absolute savings depends on how elastic demand is and how the productivity is spent.

## Sufficiency is not austerity

That is why the interesting question is not only "how many joules per token?" but "how many tokens does this task need, and should it exist in this form?" Sufficiency in computing means matching the tool to the job: distilling and quantising models so smaller ones can do the work, caching repeated results, routing easy requests to cheap models, running inference on the user's own device where that is good enough, and declining to embed a model in every feature simply because it is possible.

None of this makes AI uniquely villainous. The IEA estimates that existing AI applications could cut emissions by an amount equal to around 5 percent of energy-related emissions in 2035 — larger than the data-centre footprint but far smaller than what is needed, and subject to rebound of its own. The sober position holds both facts: data centres are about 1.5 percent of global electricity today, not the main event in planetary terms, and one of the fastest-growing loads, concentrated in particular grids and watersheds, on a trajectory that could almost triple by 2035.

## Evidence and uncertainty

Almost every number here is a model output, and the boundaries chosen often matter more than the sophistication inside. Is a facility's boundary the IT load or the whole building? Are emissions counted by grid location or by purchased renewable certificates? Is the comparison annual, which flatters intermittent purchases, or hourly? Is hardware manufacturing included, and amortised over how long a life? Each choice can change the answer by large factors. Training estimates have been revised sharply: the 2022 Patterson paper argued that some earlier published figures were two to five orders of magnitude too high because they assumed inefficient hardware, dense models, and dirty locations. The IEA's 2035 range of roughly 700 to 1,700 terawatt-hours states uncertainty, not a forecast. Water estimates depend on cooling technologies and site-level data that are rarely disclosed.

What is solid is narrower. There is a thermodynamic floor, and contemporary computing sits far above it. Modern information processing is a material industry of mines, fabs, buildings, water, and copper. Frontier training compute outran efficiency gains for more than a decade. Inference is a large and probably growing share of machine-learning energy, and its total scales with how many people use it and how often. Above all, the impacts that matter most are local: the substation, the reservoir, the ratepayer, the transmission corridor. The energy cost of intelligence is paid in those places, and the useful question is not whether intelligence is worth the electricity in the abstract, but how much of it, from which model, running where, at what hour, for which purpose.
