# Development notebook directives

Use these instructions for any software project. Copy this file and [the template](lab-template.md) into its docs directory. Link both from the project's contributor or agent instructions. Adapt filenames to the repository. Preserve existing records.

## During development

1. Start by reading the priority backlog and latest report. Briefly identify the current experiment, the next unfinished step and any blocker. Follow the owner's latest direction.
2. Keep a chronological Markdown transcript separate from the report. Capture available project prompts and public replies with speaker names. Preserve wording for quotations. Label omissions, uncertain audio, excerpts and paraphrases. Deduplicate overlapping voice transcripts. Omit secrets, unrelated private material and private reasoning. Record decisions and their technical basis.
3. Capture unnamed work as actionable backlog items. Use P0 for the current experiment, P1 for follow-on work and P2 for exploration. Record the next action, evidence needed for completion and any dependency. Distinguish proposed priorities from owner commitments. Mark work complete only after verification.
4. Keep the evidence needed to repeat each experiment. Record relevant equipment, versions, inputs, commands, observed failures, changes and results as they occur. For each UI report save one representative screenshot of the running application with a unique name. Check for private content. Embed it by relative path with alt text and a numbered caption explaining the state. For headless work use a trace, table or diagram and explain why there is no UI image.

## At a milestone or session close

Create one dated IEEE-style technical report per major question. Continue an existing report if the session only completes that experiment. Use Markdown, a descriptive title, a short abstract, index terms, Roman-numbered sections, numbered evidence and bracketed references. Keep the AI writing credit to one quiet line under the title. Identify the human contributor's actual role. This is a development record, not a claim of IEEE publication.

### Pass 1 · Establish the evidence

Read the transcript, artifacts, test output and backlog together. Identify the objective and what would count as success. Separate proposed features, actual implementation, observed behavior and interpretation. Identify missing evidence. Never invent equipment, quotations, test results or historical details. Label follow-up tests separately from the original trial.

### Pass 2 · Reconstruct the procedure

Write enough chronological detail for a colleague to reproduce the work from a clean checkout. Specify initial conditions, controls, variables, tools, exact commands, expected observations and reset steps. Explain important failures and corrections. Include relevant code or data references and practical limitations. Rerun feasible checks before making claims. Distinguish the current reproduction path from earlier development attempts.

### Pass 3 · Connect the story and verify

Read as a technical narrator. Every two or three paragraphs, where the evidence changes the direction, explain what was learned, what remains uncertain and why the next step follows. Use a concrete result or decision. Remove filler and repetitive signposting. Write the abstract last. Check numerical claims, units, links, figure visibility and attribution. Preserve negative findings and avoid generalizing from one user or one fixture.

End with the smallest next experiment and an observable success criterion. Update the backlog and transcript. Offer direct links to the report and supporting evidence. Keep spoken progress brief.
