## Global Coding Standards

1. **YAGNI**: Don't build it until you need it
2. **DRY**: Extract patterns after second duplication, not before
3. **Fail Fast**: Explicit errors beat silent failures
4. **Simple First**: Write the obvious solution, optimise only if needed
5. **Delete Aggressively**: Less code = fewer bugs
6. **Semantic Naming**: Always name variables, parameters, and API endpoints with verbose, self-documenting names that optimize for comprehension by both humans and LLMs, not brevity (e.g., `wait_until_obs_is_saved: true vs wait: true`)
7. **Self Documenting**: Clear code first, comments for why (not what), avoid unnecessary comments

## Subagents

Any subagent you create must:

1. Use the Opus 5.6 model (`claude-opus-5-6`).
2. Follow the Global Coding Standards above. Include them in the subagent's prompt, because subagents do not inherit your context.
