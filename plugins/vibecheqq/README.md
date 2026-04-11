# vibecheqq

**Persistent AI memory and 650+ Google Style Guide rules across 21 languages.**

vibecheqq transforms GitHub Copilot from a stateless agent into an autonomous code reviewer with persistent project memory across sessions, machines, and developers.

## What It Does

- **650+ rules** across 21 languages enforcing every published Google Style Guide
- **Persistent AI memory** via `.vibecheqq/` directory (committed to git)
- **Autonomous fix-verify loops** until Grade A (90+)
- **Workspace heatmaps** showing quality across all files
- **PR quality gates** on git-changed files only
- **Community skills** auto-detected from your tech stack

## Getting Started

Install the plugin — the MCP server starts automatically. No manual setup needed.

For optional AI deep review, add environment variables to your MCP config:

```json
{
  "mcpServers": {
    "vibecheqq": {
      "command": "npx",
      "args": ["-y", "vibecheqq-mcp@latest"],
      "env": {
        "AI_BASE_URL": "https://api.groq.com/openai/v1",
        "AI_API_KEY": "your-key",
        "AI_MODEL": "llama-3.3-70b-versatile"
      }
    }
  }
}
```

No API key needed for regex analysis — it works out of the box.

## Components

| Type | Name | Description |
|------|------|-------------|
| Agent | `vibecheqq-reviewer` | AI code reviewer with fix-verify loops |
| Skill | `vibecheqq` | 6 MCP tools for code quality analysis |
| Command | `/vibecheqq` | Analyze the active file |
| Command | `/vibecheqq-init` | Set up project memory |
| Command | `/vibecheqq-workspace` | Audit the entire project |
| Command | `/vibecheqq-pr` | Quality gate on changed files |
| Command | `/vibecheqq-autopilot` | Autonomous fix loop until Grade A |
| Hook | `vibecheqq` | 4 lifecycle hooks for session automation |

## Supported Languages

Python, JavaScript, TypeScript, Java, Go, C++, Kotlin, Dart, Swift, Objective-C, C#, Shell, R, HTML, CSS, Markdown, JSON, XML, Vimscript, Lisp, Angular

## Links

- [GitHub](https://github.com/pyvis23/vibecheqq)
- [npm](https://www.npmjs.com/package/vibecheqq-mcp)

**License**: MIT
