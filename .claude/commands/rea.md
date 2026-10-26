---
description: REA - Reverse Engineer Anything (code, app, API, file format, product, process)
argument-hint: <target: path, URL, binary, file, API, or product>
---

Reverse engineer "$ARGUMENTS" for understanding and interoperability. Only work
on things the user owns or is authorized to analyze; stop and ask if
authorization is unclear.

1. **Scope**: state what the target is and what question we are answering.
2. **Observe**: gather evidence first (read files, run read-only commands,
   inspect network/API responses, file headers, strings, docs, public pages).
   Use `/nimble:search` or web tools for public information when useful.
3. **Map**: structure, components, data flow, formats, protocols, dependencies,
   entry points. Use a diagram or table where it helps.
4. **Infer**: hypotheses about how and why it works. Label every claim as
   *observed*, *inferred*, or *unknown*.
5. **Verify**: test hypotheses with minimal, non-destructive experiments.
6. **Report**: concise write-up of findings, open questions, and a suggested
   way to rebuild or integrate it. Save to `docs/rea/<target>.md` if asked.

Never fabricate behavior you did not observe.
