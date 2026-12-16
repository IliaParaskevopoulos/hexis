---
name: "market-sizing"
description: "Use when Ilia asks to size a market (TAM, SAM, SOM), estimate market potential or check if a market is big enough, any industry."
---

# Market sizing

## 1. Brief (ask only what's missing, max 4 questions, in one message)
Fetch the company's website, deck or the files given first; ask only for what you can't find:
- Product and price (or average deal value per year)
- Target customers and regions
- Your realistic reach: sales team, channels, years ahead

If nobody is there to answer, make reasonable assumptions, list them at the top, and continue.

## 2. Definitions
- **TAM**: total yearly revenue if every possible customer bought.
- **SAM**: the part you can serve with your product, regions and channels today.
- **SOM**: what you can realistically win in 3–5 years, given competition and capacity.

## 3. Bottom-up (primary)
Number of target customers (from registries, industry associations, statistics offices such as Eurostat, BFS, census data, or databases) × share that has the need × average yearly value. Show each number with its source and year.

## 4. Top-down (cross-check)
Industry report total × share of the relevant segment × share of the region. Note the source and that report figures vary. If top-down and bottom-up differ by more than 3×, explain why.

## 5. SOM logic
From capacity (sales reps × deals per rep per year × deal value) and from expected market share; take the lower.

## 6. Sensitivity
Low, base and high case for the 3 assumptions that move the result most.

## Industry lens
If the person names an industry, adapt to how that industry buys and what it may say. Regulated (food supplements, pharma, medical devices, finance): approved or substantiated claims only, no disease or guaranteed-result claims, required disclaimers, and a review step before use. Technical B2B (ingredients, chemicals, manufacturing): specifications, certifications, documents, supply security. Software and SaaS: integrations, security, time to value. Professional services: method, people, outcomes. Consumer, local and hospitality: offers, real reviews, booking. If no industry is named, stay industry-neutral. State "Industry lens: [industry]" or "Industry-neutral" at the top of the output.

## Write it well
- Plain, human language in the reader's words. Short sentences.
- Specific beats general: numbers, names and examples, each with a source.
- No buzzwords ("leverage", "unlock", "seamless", "cutting-edge", "best-in-class", "game-changer", "in today's fast-paced world").
- Never invent facts, numbers, customers, quotes, prices or reviews. Unknowns become visible [placeholders].

## Deliver
One artifact with a distinct header per section and navigation on top. Use a listed artifact type when one fits (Docs for documents, Sheets for tables and models, Slides for decks, Design for visual layouts, Dashboard for metrics); otherwise one self-contained HTML page. Brand colours of the company if known, otherwise Byzantine purple (#702963), near-black (#1F1A1E), light tint (#F6F1F5) and Montserrat. Flat and minimal: no stock photos, gradients or emoji. Force light colours so dark-mode viewers don't turn text white. Put Copy buttons on any text the person will reuse.
Build the model in a Sheets artifact (or .xlsx if asked) with inputs, formulas and the sensitivity table; add a summary visual of nested circles or bars.

## Check before showing
- [ ] Bottom-up and top-down both shown, with the gap explained
- [ ] Every input has a source and year, or is marked as an assumption
- [ ] SOM is limited by capacity, not just a percentage
- [ ] Assumptions are editable in the model
- [ ] Every fact has a source or is marked as a placeholder or hypothesis; nothing invented
- [ ] Industry lens applied if an industry was named; otherwise marked industry-neutral
- [ ] Plain language, no buzzwords; readable in light and dark mode

## Handoff
In the reply: TAM, SAM, SOM (base case), the assumption that matters most, and how to check it. Offer one next step: a go-to-market plan, or the market slide for a deck.
