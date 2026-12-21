# Reading list

| # | Reading | Author | Group | Why |
|---|---|---|---|---|
| 1 | [Building effective agents](https://www.anthropic.com/research/building-effective-agents) | Anthropic | Foundations | Workflows vs. agents, core patterns. Read the patterns; skip the note at the top about newer tooling |
| 2 | [LLM Powered Autonomous Agents](https://lilianweng.github.io/posts/2023-06-23-agent/) | Lilian Weng | Foundations | Classic overview: planning, memory, tool use |
| 3 | [ReAct / Toolformer](https://arxiv.org/abs/2210.03629) | Papers | Foundations | Skim for the ideas behind tool calling (Toolformer: https://arxiv.org/abs/2302.04761) |
| 4 | [Writing effective tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents) | Anthropic | Tools & context | Naming, descriptions, response shaping, tool evals |
| 5 | [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | Anthropic | Tools & context | The most cited guide on the subject |
| 6 | [Context Engineering for Agents](https://www.langchain.com/blog/context-engineering-for-agents) | LangChain | Tools & context | Write / select / compress / isolate |
| 7 | [Context Rot](https://research.trychroma.com/context-rot) | Chroma | Tools & context | Evidence that long context degrades |
| 8 | [Context Engineering: lessons from building Manus](https://manus.im/en/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus) | Manus | Tools & context | KV-cache hits, masking tools |
| 9 | [Equipping agents for the real world with Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) | Anthropic | Skills & MCP | Original design rationale for skills |
| 10 | [Agent Skills spec / MCP spec](https://modelcontextprotocol.io) | agentskills.io, modelcontextprotocol.io | Skills & MCP | Skills spec (https://agentskills.io/specification); MCP tools, resources, authorization. Note the 2026-07-28 MCP spec removed sessions and the initialize handshake. |
| 11 | [Agent Skills](https://addyosmani.com/blog/agent-skills/) | Addy Osmani | Skills & MCP | A real 20-skill library with a router skill |
| 12 | [Advanced tool use / Code execution with MCP](https://www.anthropic.com/engineering/advanced-tool-use) | Anthropic | Skills & MCP | Tool search, programmatic tool calling (also: https://www.anthropic.com/engineering/code-execution-with-mcp) |
| 13 | [Multi-agent research system / Don't Build Multi-Agents](https://www.anthropic.com/engineering/multi-agent-research-system) | Anthropic, Cognition | Architecture & safety | Read as a pair; they disagree. Cognition: https://cognition.com/blog/dont-build-multi-agents and its April 2026 follow-up https://cognition.com/blog/multi-agents-working |
| 14 | [The lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) | Simon Willison | Architecture & safety | Prompt injection risk for agents with private data |
| 15 | [MCP Authorization (spec 2026-07-28)](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) | Model Context Protocol | Gateways & security | OAuth 2.1 roles, resource indicators, audience validation, scope challenges |
| 16 | [MCP Security Best Practices](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices) | Model Context Protocol | Gateways & security | Confused deputy, token passthrough, SSRF, scope minimization |
| 17 | [Introducing the MCP Registry](https://blog.modelcontextprotocol.io/posts/2025-09-08-mcp-registry-preview/) | MCP blog | Gateways & security | Public catalog, moderation, and private subregistries for enterprises |
| 18 | [Making Claude Code more secure with sandboxing](https://www.anthropic.com/engineering/claude-code-sandboxing) | Anthropic | Gateways & security | Filesystem and network isolation for agent-run code |
| 19 | [SEP-2640: Skills Extension](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/seps/2640-skills-extension.md) | MCP Skills Over MCP working group | Gateways & security | The standard for serving skills over MCP, final since September 2026. Decision log: https://github.com/modelcontextprotocol/ext-skills/blob/main/docs/decisions.md |
| 20 | [Closing the agentic AI productionization gap](https://www.bloomberg.com/company/stories/closing-the-agentic-ai-productionization-gap-bloomberg-embraces-mcp/) | Bloomberg | Gateways & security | Optional. An enterprise MCP platform in production: client proxy, identity exchange, middleware |
| 21 | [A2A Protocol Specification v1.0](https://a2a-protocol.org/v1.0.0/specification/) | Linux Foundation | Gateways & security | Optional. Agent-to-agent standard: Agent Cards, tasks, and how it complements MCP |
