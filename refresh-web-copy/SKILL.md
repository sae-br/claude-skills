---
name: refresh-web-copy
description: >
  Use this skill whenever a user is working on a website rebrand, copy refresh, or page-level copywriting project — especially when they need to draft, evaluate, or finalize web copy against a defined set of strategic priorities. Triggers include: "draft new copy for this page", "check this copy against our priorities", "finalize the homepage", "write the about page copy", "does this match our positioning?", "review this page copy", "refresh the website", "website copy proposal". Also use when the user provides current page copy + strategic context and wants a proposal for what to change and why.
---

<objective>
A structured process for drafting, evaluating, and producing new web page copy against a client's defined strategic priorities. Produces two outputs per page: clean new copy and a scorecard with rationale.

This skill follows a consistent 3-phase process for each page:

1. **Intake** — establish the inputs: current copy, any draft revisions, strategic context
2. **Evaluate** — score and annotate the draft against the client's stated priorities
3. **Output** — produce new copy + a scorecard/rationale document

The skill is client-agnostic. Strategic priorities, audience definition, and brand voice always come from the conversation context provided by the user — not from this skill.
</objective>

<quick_start>
**Starting fresh?** → Go to intake. Collect inputs, build the Page Brief, check the project index.
**Have a draft to evaluate?** → Go to evaluate. Run the 6-criteria scorecard, then produce output.
**Ready to produce the document?** → Go to output. Read `make-doc.js`, populate it, run it.
</quick_start>

<process>
<phase name="intake">
Before doing any writing or evaluation, confirm you have all of the following. If anything is missing, ask.

**Project Index Check**

Before proceeding, check whether a `00-project-index.md` exists in the Obsidian vault under the client's project folder. If it exists, ask the user: "I found a project index — is it current?" If it does not exist, create one using the structure below.

```markdown
# [Client Name] — Project Index

## Strategic Context
**[Doc title]**
[URL]
[One-sentence description of what this doc contains]

## Current Copy / Site Architecture
**[Doc title]**
[URL]
[One-sentence description]

## Deliverables
**[Page name] — New Copy & Scorecard** *(for client review)*
[URL — add once created]
Status: [Draft / In Review / Approved]
```

**Required Inputs**

| Input | Description |
|---|---|
| **Current copy** | The existing live page copy (text, section by section) |
| **Strategic priorities** | What the page must accomplish — audience, goals, CTAs, tone, method/positioning to convey |
| **Target audience** | Who the ideal visitor is, their psychology, what they need to feel |
| **Draft copy** (if exists) | Any in-progress revision to evaluate and build from; if none exists, you'll draft from scratch |
| **Page role** | Where this page sits in the user journey — entry point, conversion page, deep-dive, etc. |

**Extracting Context from the Conversation**

Strategic priorities are often spread across multiple documents in the conversation. Before proceeding, synthesize:
- Who is the primary audience? What's their psychology?
- What is the #1 goal of this page?
- What is the primary CTA? Secondary CTA?
- What method, process, or positioning must be visible on this page?
- What tone should the copy carry?
- Are there any explicit "don'ts" — things to avoid in copy or framing?

Summarize these in a brief **Page Brief** (5–10 bullets) and confirm with the user before proceeding.
</phase>

<phase name="evaluate">
Evaluate the draft copy (or current copy, if no draft exists) section by section against the Page Brief. For each section, assess:

**Evaluation Criteria**

**1. Audience Fit**
- Does this section speak to the right person?
- Would the target audience feel seen, understood, or called out (in a good way)?
- Is there anything that would make the wrong audience feel more targeted than the right one?

**2. Goal Alignment**
- Does this section move the visitor toward the page's stated goal?
- Does it contribute to the right emotional arc (e.g. feel understood → trust → curiosity → action)?

**3. CTA Logic**
- Is the call to action clear, well-timed, and framed in a way that lowers resistance?
- Does the CTA ask for the right level of commitment given where the visitor is in the page?

**4. Method/Positioning Clarity**
- If this page is supposed to communicate how the company works or what makes them different, is that visible?
- Is it shown rather than just stated?

**5. Tone and Voice**
- Does the copy sound like the brand as defined by the strategic context?
- Is it too salesy, too generic, too jargon-heavy, too casual, or off in some other way?

**6. Flow and Readability**
- Does this section connect logically to what came before and what comes after?
- Is the reading experience smooth? Any awkward transitions, redundant phrases, or structural confusion?

**Annotation Format**

For each section, produce a short annotation:

```
[SECTION NAME]
Score: ✅ Strong / ⚠️ Needs work / ❌ Misaligned
Issue(s): [1–2 sentences on what's working or not]
Suggested fix: [Specific edit or rewrite direction]
```
</phase>

<phase name="output">
Produce both outputs as a single .docx file.

**How to generate the document:**
1. Read `~/claude-skills/refresh-web-copy/templates/make-doc.js` — this is the format source of truth
2. Copy `make-doc.js` and replace all placeholder content with the real copy, scorecard rows, flagged decisions, and still needed items
3. Run the populated script to generate the .docx output file

The script uses these building blocks — use them exactly as shown in make-doc.js:
- `h2()` / `h3()` — section headings
- `italic()` — rationale lines beneath each section heading
- `copyBlock([...rows])` — all proposed copy goes inside copyBlock(); rows use type 'label', 'text', or 'spacer'
- `needs()` — inline [NEEDS: ...] callouts for missing assets
- `scorecardTable()` — three-column What Changed and Why table
- `needsTable()` — three-column Still Needed table

**Output 1: New Copy**

- One h3 + rationale + copyBlock per section, in scroll order
- copyBlock labels to use: EYEBROW, HEADING, SUBHEADING, BODY, CTA BUTTON, SECONDARY LINK
- For testimonial sections: use italic text rows for the quote, plain text for attribution
- For column sections: use a header copyBlock (EYEBROW/HEADING/SUBHEADING) + separate column copyBlock (COLUMN 1/2/3)
- Flag missing assets with needs()

**Output 2: Scorecard + Rationale**

- scorecardTable() with one row per changed section
- Numbered flagged decisions as body() paragraphs
- needsTable() with one row per [NEEDS: ...] item

**Delivery**
- Output as a .docx file for the user to paste into Google Docs for client review
- Remind the user to update the project's `00-project-index.md` in Obsidian with the Google Doc URL once created
</phase>
</process>

<output_format>
- Produce a single .docx file containing both New Copy and Scorecard
- Use `~/claude-skills/refresh-web-copy/templates/make-doc.js` as the format source of truth — copy it, populate it with real content, run it
- See `~/claude-skills/refresh-web-copy/references/orghealthteam-com/` for a completed example
</output_format>

<tone_guidelines>
When drafting or revising copy, apply these principles unless the client's context overrides them:

- **Lead with the reader, not the company.** Open sections with what the visitor feels or needs, not what the company does.
- **Show, don't just claim.** "We start with diagnosis, not advice" is stronger than "We take a unique approach."
- **Lower resistance, don't push conversion.** CTAs should feel like a natural next step, not a sales ask.
- **Earn the CTA.** Every CTA should come after the copy has done enough work that clicking feels obvious.
- **Specificity builds trust.** Vague claims ("we deliver results") erode trust. Specific process, specific outcomes, specific people build it.
- **Short sections, clear labels.** Senior-level readers scan before they read. Structure must reward scanning.
</tone_guidelines>

<success_criteria>
A successful website copy refresh delivers:

- **A single .docx file** containing New Copy (section by section) + Scorecard with rationale
- **Strategic alignment**: Every change is explicitly linked to a stated priority from the Page Brief
- **Client-ready format**: Copy is clearly labeled by section, ready to hand off to a designer or developer
- **Transparent decision-making**: Flagged decisions show where judgment calls were made
- **Actionable gaps**: Any `[NEEDS: ...]` items are clearly documented in both outputs
- **Consistent tone**: Copy matches the brand voice defined in strategic context
- **Project index updated**: User reminded to add the Google Doc URL to `00-project-index.md` in Obsidian
</success_criteria>
