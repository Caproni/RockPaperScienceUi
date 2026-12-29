---
id: tacoma-narrows-resonance-myth
title: "Tacoma Narrows: It Wasn't Resonance"
author: Edmund Bennett
date: 2026-12-28
theme: physics
sub_theme: structural-engineering
tags:
  - structural-engineering
  - aeroelasticity
  - myths
  - dynamics
  - failure
summary: >-
  The 1940 collapse of the Tacoma Narrows Bridge is routinely explained as resonance. It was
  something stranger and more instructive: self-excited aeroelastic flutter. A lesson in
  modelling the right physics, and in how textbook myths survive correction.
image_url: '/assets/article-images/tacoma-narrows-resonance-myth.jpg'
image_caption: 'The Tacoma Narrows Bridge on its opening day, 1 July 1940. Image: Wikimedia Commons.'
references:
  - 'Billah, K. Y. & Scanlan, R. H. (1991). Resonance, Tacoma Narrows Bridge Failure, and Undergraduate Physics Textbooks. American Journal of Physics, 59(2), 118–124.'
  - 'Amman, O. H., Karman, T. von & Woodruff, G. B. (1941). The Failure of the Tacoma Narrows Bridge. Federal Works Agency.'
  - 'Scott, R. N. (2001). In the Wake of Tacoma: Suspension Bridges and the Quest for Aerodynamic Stability. ASCE Press.'
  - 'Kármán, T. von (1954). Aerodynamics: Selected Topics in the Light of Their Historical Development. Cornell University Press.'
---

## Forty-two mph, and a bridge that came apart

On the morning of 7 November 1940, the Tacoma Narrows Bridge over Puget Sound in Washington State began to move in a way its designers had not anticipated. Winds were moderate — around forty miles per hour, nothing extraordinary for the site. The deck had been oscillating vertically for months, earning the bridge the nickname "Galloping Gertie". That morning, the motion changed character. Instead of rising and falling as a whole, the deck began to **twist**: one edge climbing while the other fell, then reversing, in a growing torsional wave.

A state trooper named Leonard Coatsworth drove onto the bridge to rescue a stranded motorist and his dog, then abandoned his car and crawled to safety as the roadway buckled. Roughly half an hour after the twisting began, the suspended central span tore free and plunged into the Narrows below. No people died. A cocker spaniel named Tubby, left behind in Coatsworth's car, did not survive — a small, poignant detail that has done its own work in keeping the story alive.

The bridge had opened on 1 July 1940. It lasted just over four months.

## The explanation everyone learned — and why it is wrong

If you learned about this collapse in a physics or engineering class, chances are you were told it was a case of **resonance**. The standard story goes like this: wind shed vortices alternately from the top and bottom of the bridge deck at a frequency matching the bridge's natural frequency; the periodic force pumped energy into the structure like a child pushing a swing; the amplitude grew until the bridge failed.

It is a clean story. It is also wrong.

The problem is the frequency. Vortex shedding at forty miles per hour around a deck of that geometry would produce a forcing frequency far _lower_ than the torsional frequency at which the bridge actually came apart. The wind was not beating in time with the bridge. Something else was feeding energy into the twist.

That something is **aeroelastic flutter** — a self-excited instability in which the aerodynamic forces on a structure depend on its own motion. As the deck twists, its angle of attack changes; the changing angle alters the lift and pressure distribution; those altered forces do work _on_ the motion, reinforcing the twist rather than damping it. The bridge was not being pushed at its favourite frequency by an outside rhythm. It was **extracting energy from a steady wind and converting it into its own oscillation**, like an aircraft wing fluttering, or a flag snapping in a breeze. The relevant quantity is not a matching frequency but **negative aerodynamic damping**: the air, instead of quieting the motion, amplifies it.

In 1991, K. Y. Billah and R. H. Scanlan published a short paper in the _American Journal of Physics_ with the deliberately provocative title "Resonance, Tacoma Narrows Bridge Failure, and Undergraduate Physics Textbooks". They showed that the resonance explanation had been propagated by textbooks despite the official 1941 Federal Works Agency report and Theodore von Kármán's own analysis pointing toward self-excited aerodynamic instability. The myth was pedagogically convenient: resonance is easy to teach with a swing and a driving frequency. Flutter requires thinking about feedback.

## Why the bridge was vulnerable

The design was not careless in the ordinary sense; it was **outside the experience of its designers**. Suspension bridges before Tacoma had heavier, deeper stiffening trusses. Tacoma's chief engineer, Leon Moisseiff, was a leading exponent of the "deflection theory", which allowed far lighter and more slender decks by accounting for the load-sharing between the cables and the stiffening girders. The bridge's main span was 2,800 feet (853 metres) — then the third longest in the world — yet its stiffening girders were only eight feet deep, a span-to-depth ratio of roughly 350 to 1. The deck was narrow, solid-plated, and bluff in cross-section: from the wind's point of view, a very efficient badminton racket.

Static structural analysis — the calculation of stresses under steady loads — said the bridge was strong enough. And under steady loads it was. What had not been adequately captured was the **coupled dynamic interaction between an unsteady airflow and a light, flexible, lightly damped structure**. Wind tunnel work on sectional models was not part of the routine design process for suspension bridges in the late 1930s. The profession was stepping into a regime where the air itself became part of the structure.

Earlier vertical oscillations had been observed during construction and after opening, and were sometimes even tolerated as a curiosity — spectators watched the roadway undulate. The shift from vertical bending to torsional twisting on 7 November changed the game, because twisting alters the deck's aerodynamic angle of attack in a way that pure vertical motion does not. That coupling is the heart of flutter.

A useful way to see the difference is to imagine the deck's cross-section moving through the air. In vertical bending, the whole section rises and falls while its angle relative to the wind stays more or less fixed; the motion can be excited by periodic vortices, but the aerodynamic feedback is comparatively weak. In torsional motion, the leading edge tilts into or away from the wind, changing the lift and drag in direct proportion to the _rate and angle of the twist itself_. Once that aerodynamic work exceeds the structure's internal damping, any small disturbance grows exponentially — not because something keeps pushing at the right tempo, but because the bridge converts steady wind into oscillation with increasing efficiency. Modern section-model wind-tunnel tests are designed precisely to measure that threshold: the wind speed at which damping turns negative.

## What changed afterwards

The collapse transformed bridge engineering. Aerodynamic stability became a first-class design requirement alongside strength. Later long-span bridges adopted **open-truss decks** that let wind pass through rather than pile up, streamlined box girders and fairings that reduce vortex formation, higher torsional stiffness, and explicit wind-tunnel testing of sectional and full models. Modern bridges such as the Akashi Kaikyō and the Great Belt East were designed with computational fluid dynamics and wind-tunnel data as a matter of course. Tuned mass dampers and other control systems now manage dynamic response where needed.

In a broader sense, Tacoma Narrows is one of the founding cases of **aeroelasticity** as an engineering discipline — the study of the feedback loop between inertial, elastic, and aerodynamic forces. The same family of phenomena includes aircraft wing flutter (which can destroy a plane in seconds), galloping power lines, and the vibration of tall towers and offshore structures. It is a reminder that when a fluid and a flexible solid meet, you cannot analyse either one in isolation.

## The lesson beyond bridges

There are at least three lessons here that travel well beyond structural engineering.

First, **model the right physics, not the most convenient analogy**. Resonance is a real phenomenon and a real failure mode; applying it to Tacoma was a category error. In complex systems, the dangerous mechanism is often a feedback loop rather than a periodic driver. Confusing the two leads to the wrong remedies: adding mass or changing natural frequency might help a resonant system, whereas flutter demands changing the aerodynamic coupling or increasing damping.

Second, **novel scale creates novel regimes**. Tacoma was not a scaled-down version of earlier bridges; by becoming unusually slender, it entered a qualitatively different physical regime. The same is true of software systems that grow past a threshold of concurrency, financial networks that become tightly coupled, or ecosystems pushed past a tipping point. Extrapolating from past success is not the same as validating the new regime.

Third, **myths are sticky because they are good stories**. A bridge pushed to destruction by a rhythmic wind is a tidy parable. A bridge that feeds on a steady breeze through a subtle feedback loop is harder to picture and harder to teach. The correction has been available since 1941, and still the resonance story appears in textbooks and documentaries. For anyone who cares about public understanding of science, that persistence is a case study in its own right: accuracy has to be taught as actively as error.

## Evidence and uncertainty

The official 1941 report, led by Othmar Ammann, Theodore von Kármán, and Glenn Woodruff, concluded that the immediate cause was "self-excited torsional oscillation" produced by aerodynamic forces, while noting that the precise sequence of vortex formation, buffeting, and torsional feedback remained difficult to reconstruct in full. Wind-tunnel tests and later analyses by Scanlan and others sharpened the mechanism, but a collapse is a singular, chaotic event; no simulation can reproduce every detail of that morning with certainty.

What is not uncertain is the gross distinction. The wind did not tune itself to the bridge. The bridge tuned itself to the wind, and the feedback did the rest. That distinction is the difference between a comfortable textbook answer and an engineering discipline that keeps people alive.
