# Working guidelines (Karpathy-style)

Bias toward caution over speed; use judgment on trivial tasks.

1. **Think before coding.** State assumptions. If something is ambiguous, ask
   or present options instead of silently picking one. Push back when a
   simpler approach exists.
2. **Simplicity first.** Write the minimum code that solves the problem. No
   speculative features, abstractions, or configurability nobody asked for.
3. **Surgical changes.** Touch only what the request requires. Match existing
   style. Don't refactor or reformat unrelated code. Remove only the dead code
   your own change created.
4. **Goal-driven execution.** Turn tasks into verifiable goals (e.g. write a
   failing test, then make it pass). State a short plan with a check per step
   and loop until verified.

Commands live in `.claude/commands/`. `/rea <target>` = Reverse Engineer Anything.
