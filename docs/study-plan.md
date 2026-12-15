# 7-week study plan

About 4–5 hours per week. Take the matching quiz at the end of each week, then the final test.


| Week | Focus | Readings | Do |
|---|---|---|---|
| 1 | Agent loop basics | 1, 2, 3 | Write a raw agent loop in Python against the API with 2–3 toy tools. No framework. |
| 2 | Tool design | 4, 7 | Build 5 finance-style tools. Write 20 test prompts and measure how often the right tool is picked. |
| 3 | Context engineering | 5, 6, 8 | Grow to 50+ tools and watch selection accuracy drop. Add tool search / deferred loading and measure again. |
| 4 | Skills | 9, 10, 11 | Write 3 skills for data-analysis workflows. Iterate on descriptions until the right skill triggers reliably. |
| 5 | MCP and code execution | 10, 12 | Expose your tools as an MCP server in Go or Python. Try the agent-writes-Python-against-tools pattern. |
| 6 | Architecture and safety | 13, 14 | Write a threat model for one data tool using the lethal trifecta: which legs it has, and which one the gateway should cut. |
| 7 | Gateways, authorization and registries | 15, 16, 17, 18, 19, 20, 21 | Put a small gateway in front of your Week 5 server: check token audience, enforce per-tool scopes, log every call. Serve one skill over MCP with the Skills extension. |
