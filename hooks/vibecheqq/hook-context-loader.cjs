#!/usr/bin/env node
// VibeCheqq SessionStart hook — loads conventions, last session, pending tasks into AI context
// Works with both Claude Code and VS Code Copilot
const fs = require('fs');
const path = require('path');

const chunks = [];
process.stdin.on('data', (d) => chunks.push(d));
process.stdin.on('end', () => {
    let cwd = process.cwd();
    try {
        const data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        if (data.cwd) cwd = data.cwd;
    } catch (e) {}

    const vibecheqqDir = path.join(cwd, '.vibecheqq');

    if (!fs.existsSync(vibecheqqDir)) {
        process.exit(0);
    }

    const context = [];

    // Load conventions
    const conventionsPath = path.join(vibecheqqDir, 'conventions.md');
    if (fs.existsSync(conventionsPath)) {
        const conventions = fs.readFileSync(conventionsPath, 'utf-8').trim();
        if (conventions) {
            context.push('[VibeCheqq] Project conventions loaded. Follow these rules:');
            context.push(conventions);
        }
    }

    // Load session log (last entry for continuity)
    const sessionLogPath = path.join(vibecheqqDir, 'session-log.md');
    if (fs.existsSync(sessionLogPath)) {
        const log = fs.readFileSync(sessionLogPath, 'utf-8').trim();
        if (log) {
            const sections = log.split(/^## /m).filter(Boolean);
            if (sections.length > 0) {
                const lastSession = sections[sections.length - 1].trim();
                context.push('\n[VibeCheqq] Last session:');
                context.push('## ' + lastSession);
            }
        }
    }

    // Load pending tasks
    const tasksPath = path.join(vibecheqqDir, 'tasks.md');
    if (fs.existsSync(tasksPath)) {
        const tasks = fs.readFileSync(tasksPath, 'utf-8').trim();
        if (tasks) {
            const pending = tasks.split('\n').filter(line =>
                line.match(/^\s*\[[ /]\]/)
            );
            if (pending.length > 0) {
                context.push('\n[VibeCheqq] Pending tasks:');
                context.push(pending.join('\n'));
            }
        }
    }

    // Check for skills directory
    const skillsDir = path.join(vibecheqqDir, 'skills');
    if (fs.existsSync(skillsDir)) {
        const skills = fs.readdirSync(skillsDir).filter(f =>
            f.endsWith('.md') && f !== 'README.md'
        );
        if (skills.length > 0) {
            context.push('\n[VibeCheqq] Available skills: ' + skills.join(', '));
            context.push('Load ONLY the relevant skill before building a feature.');
        }
    }

    if (context.length > 0) {
        const fullContext = context.join('\n');
        console.log(JSON.stringify({
            systemMessage: '[VibeCheqq] Project context loaded (conventions, last session, pending tasks).',
            hookSpecificOutput: {
                hookEventName: 'SessionStart',
                additionalContext: fullContext
            }
        }));
    }
    process.exit(0);
});
