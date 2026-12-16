---
name: "long-form-templates"
description: "Use when Ilia asks for a blog article, case study, press release, webinar outline or other long-form template: gives the full structure of a state-of-the-art piece, a finished example, and a form where the person writes their own content and sees it laid out."
---

# Long-form templates

Goal: for each long-form format, show (1) the architecture: every part of a state-of-the-art piece and why it's there, (2) a finished example laid out exactly as it should look, and (3) an editor where the person writes their own version, part by part, and sees it laid out live.

## 1. Brief (ask only what's missing, max 4 questions, in one message)
- **Format(s)**: blog article, case study, press release, webinar outline, white paper, guide, opinion piece (op-ed).
- **Topic and reader**: what the piece answers, for whom, and what the reader should do after.
- **Brand and author**: company, author name and credentials (experience matters for trust), tone. Use the messaging architecture if it exists.
- **Sources available**: data, customer facts, quotes, studies.

If nobody is there to answer, make reasonable assumptions, list them at the top, and continue.

## 2. Blog article architecture (state of the art)
Write for people first; search engines reward content that shows real experience, expertise and trust, answers the question fully and is easy to read.
1. **Search intent and keyword** (planning, not shown): the question the reader types, the main keyword and 3–5 related ones; what already ranks and what it misses.
2. **Title (H1)**: the reader's question or promise, ≤ 60 characters, main keyword near the start.
3. **Meta title and meta description**: ≤ 60 and ≤ 155 characters; a reason to click.
4. **URL slug**: short, lowercase, keyword words only.
5. **Byline and date**: author with one line of credentials and a link to their profile; published and updated dates.
6. **Lead (first 2–3 sentences)**: answer the question directly; who this is for.
7. **Key takeaways box**: 3–5 bullets for skimmers.
8. **Table of contents** for pieces over ~1,200 words.
9. **Body sections (H2, with H3 under them)**: one idea per section, in the order the reader needs; each opens with its point, then explanation, an example or data, and what to do.
10. **Evidence**: original data, first-hand experience ("we tested…"), named sources and links to primary sources.
11. **Visuals**: one diagram, chart, table or screenshot per major section, with alt text and a caption.
12. **Expert quote or customer example**: real, named, with permission.
13. **FAQ section**: 3–5 real follow-up questions, short answers.
14. **Conclusion**: the answer in two sentences and the next step.
15. **Call to action**: one, relevant to the reader's stage (template, tool, demo, newsletter).
16. **Internal links** to 2–4 related pages; **external links** to sources.
17. **Author box**: photo, short bio, credentials.
18. **Structured data notes** (Article, FAQ) for the website team.
Length follows the question: as long as it takes to answer fully, usually 1,200–2,500 words.

## 3. Other formats
- **Case study**: headline with the result → summary box (customer, industry, challenge, solution, results with numbers) → about the customer → the challenge (in their words) → why they chose us (alternatives considered) → the solution and how it was rolled out → results (numbers, before and after, timeframe) → customer quote(s) → what's next → call to action. Needs the customer's written approval.
- **Press release**: headline (news, ≤ 100 characters) → subheadline → dateline (city, date) → lead paragraph (who, what, when, where, why) → details and context → quote from a leader → quote from a partner or customer → availability, price or next steps → boilerplate ("About [company]", 50–100 words) → media contact. Written in third person, about 400–600 words; "###" or "Ends" at the close.
- **Webinar outline**: title and promise → who it's for → agenda with timings (intro 5 min, 3 parts of ~12 min, live Q&A 10 min, close 3 min) → for each part: key point, example, slide list, poll or question → call to action → follow-up email and recording plan.
- **White paper or guide**: title → executive summary → the problem with data → framework or method → how to apply it → examples → checklist → about the author or company.
- **Opinion piece (op-ed)**: the claim → why now → three arguments with evidence → the strongest counterargument and the reply → what should happen.

## 4. Finished example
For each requested format, write a complete finished example for this brand and topic, laid out as it would appear on the website or in a press kit: headings, takeaway box, visuals as labelled placeholders, quote styling, FAQ, author box. Facts come from the brief or sources; anything unknown is a visible [placeholder].

## Industry lens
If the person names an industry, adapt to how that industry buys and what it may say. Regulated (food supplements, pharma, medical devices, finance): approved or substantiated claims only, no disease or guaranteed-result claims, required disclaimers, and a review step before use. Technical B2B (ingredients, chemicals, manufacturing): specifications, certifications, documents, supply security. Software and SaaS: integrations, security, time to value. Professional services: method, people, outcomes. Consumer, local and hospitality: offers, real reviews, booking. If no industry is named, stay industry-neutral. State "Industry lens: [industry]" or "Industry-neutral" at the top of the output.

## Let the person fill it in
Every template also works as a form the person can fill in themselves:
- One field per part of the structure, with a hint, a length limit and a live character or word counter (red when over the limit).
- A live preview next to the fields that shows the finished piece as it will look (a LinkedIn post in a feed card, an email in an inbox view, an article page, a flyer on a page).
- Fields start filled with the worked example, so the person sees a good answer first; a "Clear" button empties them and a "Reset" button brings the example back.
- Buttons to copy the result and to download it (text or Markdown; PDF or PNG for visual formats).
- Nothing typed is sent anywhere. If drafts are kept between visits, use browser storage wrapped in try/catch, and say so on the page.

## Write it well
- Plain, human language in the reader's words. Short sentences.
- Specific beats general: numbers, names and examples, each with a source.
- No buzzwords ("leverage", "unlock", "seamless", "cutting-edge", "best-in-class", "game-changer", "in today's fast-paced world").
- Never invent facts, numbers, customers, quotes, prices or reviews. Unknowns become visible [placeholders].

## Deliver
One artifact with a distinct header per section and navigation on top. Use a listed artifact type when one fits (Docs for documents, Sheets for tables and models, Slides for decks, Design for visual layouts, Dashboard for metrics); otherwise one self-contained HTML page. Brand colours of the company if known, otherwise Byzantine purple (#702963), near-black (#1F1A1E), light tint (#F6F1F5) and Montserrat. Flat and minimal: no stock photos, gradients or emoji. Force light colours so dark-mode viewers don't turn text white. Put Copy buttons on any text the person will reuse.
One page with a tab per format. Each tab has three parts: Architecture (the numbered parts with one line on why each matters), Example (the finished piece laid out as a real article page), and Write yours (the editor). Offer downloads as Markdown, Word-friendly text and PDF.

## Check before showing
- [ ] The blog architecture covers intent, title, meta, lead, takeaways, sections, evidence, visuals, FAQ, conclusion, call to action, links and author box
- [ ] The finished example reads as a real, publishable piece with real facts and visible placeholders
- [ ] The editor has a field per part with hints and counters, a live article preview, and sends nothing anywhere
- [ ] Case studies and quotes are marked as needing approval
- [ ] Every fact has a source or is marked as a placeholder or hypothesis; nothing invented
- [ ] Industry lens applied if an industry was named; otherwise marked industry-neutral
- [ ] Plain language, no buzzwords; readable in light and dark mode

## Handoff
In the reply: the formats prepared, the one to write first, and the facts or approvals still needed. Offer one next step: write the full first article, turn it into a LinkedIn carousel and newsletter, or plan a series of articles.
