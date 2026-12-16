---
name: "contact-segmentation"
description: "Use when Ilia asks to segment a contact list, clean a CRM export, score leads or personalise outreach to a large list of contacts."
---

# Contact segmentation

## 1. Brief (ask only what's missing, max 4 questions, in one message)
Fetch the company's website, deck or the files given first; ask only for what you can't find:
- The contact file and its source
- Goal of the outreach and the offer
- ICP or segments you already use

If nobody is there to answer, make reasonable assumptions, list them at the top, and continue.

## 2. Clean (with code)
Deduplicate, standardise names, countries, job titles and company names, flag invalid emails and personal addresses, mark missing fields. Report counts before and after.

## 3. Segment
Rules for role (decision maker, user, technical, procurement), seniority, industry, company size, region, relationship stage (customer, lead, lapsed). Use title keyword rules first; review uncertain rows in a sample.

## 4. Score
Fit (ICP match) and engagement (opens, replies, purchases) scores, with weights shown.

## 5. Message per segment
For each segment: angle, proof, call to action, and an email template with personalisation fields.

## 6. Output
The enriched file (original columns + segment, score, flags), a summary chart of segment sizes, and send rules (consent, unsubscribes, sending volume).

## Industry lens
If the person names an industry, adapt to how that industry buys and what it may say. Regulated (food supplements, pharma, medical devices, finance): approved or substantiated claims only, no disease or guaranteed-result claims, required disclaimers, and a review step before use. Technical B2B (ingredients, chemicals, manufacturing): specifications, certifications, documents, supply security. Software and SaaS: integrations, security, time to value. Professional services: method, people, outcomes. Consumer, local and hospitality: offers, real reviews, booking. If no industry is named, stay industry-neutral. State "Industry lens: [industry]" or "Industry-neutral" at the top of the output.

## Write it well
- Plain, human language in the reader's words. Short sentences.
- Specific beats general: numbers, names and examples, each with a source.
- No buzzwords ("leverage", "unlock", "seamless", "cutting-edge", "best-in-class", "game-changer", "in today's fast-paced world").
- Never invent facts, numbers, customers, quotes, prices or reviews. Unknowns become visible [placeholders].

## Deliver
One artifact with a distinct header per section and navigation on top. Use a listed artifact type when one fits (Docs for documents, Sheets for tables and models, Slides for decks, Design for visual layouts, Dashboard for metrics); otherwise one self-contained HTML page. Brand colours of the company if known, otherwise Byzantine purple (#702963), near-black (#1F1A1E), light tint (#F6F1F5) and Montserrat. Flat and minimal: no stock photos, gradients or emoji. Force light colours so dark-mode viewers don't turn text white. Put Copy buttons on any text the person will reuse.
Deliver the enriched file as .xlsx or .csv (the format given), with a summary dashboard.

## Check before showing
- [ ] All processing done with code; counts reported
- [ ] Segmentation rules visible and editable
- [ ] Consent and opt-outs respected
- [ ] Every segment has an angle and template
- [ ] Every fact has a source or is marked as a placeholder or hypothesis; nothing invented
- [ ] Industry lens applied if an industry was named; otherwise marked industry-neutral
- [ ] Plain language, no buzzwords; readable in light and dark mode

## Handoff
In the reply: number of usable contacts, the main segments and sizes, and where to start. Offer one next step: write the outreach sequence for the top segment.
