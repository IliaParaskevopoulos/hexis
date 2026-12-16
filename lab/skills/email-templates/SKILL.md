---
name: "email-templates"
description: "Use when Ilia asks for email templates: newsletter, launch or announcement, nurture sequence, event invite and follow-up, cold or warm outreach, onboarding, win-back; fillable, for any brand."
---

# Email templates

Goal: a library of email templates a team fills in for every send. Each has a subject line and preview text, a body structure, length limits, one worked example, a checklist, and a fillable form with a live inbox and email preview.

## 1. Brief (ask only what's missing, max 4 questions, in one message)
- **Brand and sender**: company, sender name (a person usually beats a brand name), tone, colours. Fetch the website; use the messaging architecture if it exists.
- **Audience and list**: customers, prospects, partners; B2B or consumer; languages.
- **Email types** needed (catalogue below) and the email tool used (Mailchimp, HubSpot, Brevo, Outlook, Gmail), so the format fits.
- **Goal of each**: read, click, reply, register, buy, book a call.

If nobody is there to answer, make reasonable assumptions, list them at the top, and continue.

## 2. Email rules
- **Subject line**: ≤ 50 characters, specific, no ALL CAPS or spam words; **preview text** 40–90 characters that adds to the subject, never repeats it.
- **Mobile first**: most email is read on a phone. One column, short paragraphs, the main point and call to action in the first screen.
- **One email, one job, one main call to action** (a button for marketing emails, a question for outreach).
- **Plain-text version** for every HTML email; alt text on images; never put key text only in an image.
- **Consent and law**: marketing email needs consent where required (GDPR in the EU, Swiss FADP), a clear sender, and an unsubscribe link. Cold B2B outreach must be relevant to the person's role and easy to opt out of.
- **Personalisation fields** like `{first_name}` with a fallback.

## 3. Template catalogue
1. **Newsletter**: subject + preview → one main story (headline, 2–3 sentences, link) → 2–3 short items → one call to action → footer.
2. **Launch or announcement**: subject → what's new in one line → why it matters (3 benefits) → proof → button → P.S. with a second reason.
3. **Nurture sequence (3–5 emails)**: each email = one problem → one idea → proof → soft next step; a schedule (day 0, 3, 7, 14, 21) and the goal of the whole sequence.
4. **Event or webinar**: invite → reminder (1 day before) → last call (1 hour before) → thank-you with recording → no-show version.
5. **Cold outreach**: reason for reaching out (a trigger) → relevance to their role → one question. Under 100 words; 2 follow-ups.
6. **Warm follow-up after a meeting**: thanks → what we agreed → attachment or link → next step with a date.
7. **Onboarding (welcome series)**: welcome → first win → help and contacts → check-in.
8. **Win-back or re-engagement**: we noticed → what's new → one easy reason to come back → option to unsubscribe.
9. **Customer update or price change**: what changes → when → why → what they need to do → contact.
10. **Request for review or case study**: thanks → small, specific ask → how easy it is → thank-you.

## 4. Each template card contains
Name and when to use it; subject line options (3) and preview text; body structure with fill-in fields and word limits; one worked example for this brand; a checklist (subject, preview, one call to action, mobile, plain text, unsubscribe); Copy buttons for subject, body and plain-text version.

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
Show each template with an inbox-row preview (sender, subject, preview text) and a phone-width email preview. Offer HTML and plain-text downloads.

## Check before showing
- [ ] Every email has 3 subject options, preview text and one main call to action
- [ ] Subject ≤ 50 characters; outreach under 100 words
- [ ] Consent, sender and unsubscribe handled for marketing emails
- [ ] The fillable form shows inbox and email previews and sends nothing anywhere
- [ ] Every fact has a source or is marked as a placeholder or hypothesis; nothing invented
- [ ] Industry lens applied if an industry was named; otherwise marked industry-neutral
- [ ] Plain language, no buzzwords; readable in light and dark mode

## Handoff
In the reply: the templates made, the first sequence to set up, and how to measure it (open rate as a rough signal, click and reply rates, unsubscribes). Offer one next step: write the full nurture sequence, a launch campaign, or import the templates into the person's email tool.
