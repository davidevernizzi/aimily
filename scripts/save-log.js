#!/usr/bin/env node
/**
 * Stop hook: saves the session transcript to memory/logs/YYYY-MM-DD.md.
 * Claude Code passes a JSON payload on stdin with transcript_path and session_id.
 * Each message is appended as a readable log entry.
 * Multiple sessions on the same day are appended to the same file.
 */

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const logsDir = path.join(root, 'memory', 'logs');

let payload = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => { payload += chunk; });
process.stdin.on('end', () => {
  try {
    const data = JSON.parse(payload);
    saveLog(data);
  } catch {
    // No stdin or invalid JSON — skip silently
    process.exit(0);
  }
});

function saveLog(data) {
  const transcriptPath = data.transcript_path;
  const sessionId = data.session_id || 'unknown';

  if (!transcriptPath || !fs.existsSync(transcriptPath)) {
    process.exit(0);
  }

  // Read transcript (JSONL — one JSON object per line)
  const lines = fs.readFileSync(transcriptPath, 'utf8')
    .split('\n')
    .filter(Boolean);

  const messages = [];
  for (const line of lines) {
    try {
      const entry = JSON.parse(line);
      // Each entry may be a message with role + content
      if (entry.role && entry.content) {
        const text = typeof entry.content === 'string'
          ? entry.content
          : entry.content
              .filter(b => b.type === 'text')
              .map(b => b.text)
              .join('');
        if (text.trim()) messages.push({ role: entry.role, text: text.trim() });
      }
    } catch {
      // skip malformed lines
    }
  }

  if (messages.length === 0) process.exit(0);

  // Build log entry
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10);
  const timeStr = now.toTimeString().slice(0, 5);

  fs.mkdirSync(logsDir, { recursive: true });
  const logFile = path.join(logsDir, `${dateStr}.md`);

  const separator = fs.existsSync(logFile) ? '\n---\n' : '';
  const header = `${separator}\n## Session ${timeStr} (${sessionId.slice(0, 8)})\n\n`;

  const body = messages.map(m => {
    const label = m.role === 'user' ? '**User**' : '**Assistant**';
    // Truncate very long messages (tool outputs, etc.) to keep logs readable
    const text = m.text.length > 2000 ? m.text.slice(0, 2000) + '\n…[truncated]' : m.text;
    return `${label}: ${text}`;
  }).join('\n\n');

  fs.appendFileSync(logFile, header + body + '\n');

  // Commit to data repo if it exists
  const memoryDir = path.join(root, 'memory');
  if (fs.existsSync(path.join(memoryDir, '.git'))) {
    const { execSync } = require('child_process');
    try {
      execSync(`git -C "${memoryDir}" add logs/`, { stdio: 'ignore' });
      execSync(`git -C "${memoryDir}" diff --cached --quiet || git -C "${memoryDir}" commit -m "log: session ${dateStr} ${timeStr}"`, { stdio: 'ignore' });
    } catch {
      // commit failure is non-fatal
    }
  }

  process.exit(0);
}
