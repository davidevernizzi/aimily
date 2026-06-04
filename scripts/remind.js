#!/usr/bin/env node
/**
 * Session-end reminder check.
 * Scans follow_ups.md and objectives.md for overdue items.
 * Prints a single nudge to stdout (picked up by the Stop hook).
 * Exits silently if nothing is overdue or files don't exist yet.
 */

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const today = new Date();
today.setHours(0, 0, 0, 0);

function readFile(name) {
  try {
    return fs.readFileSync(path.join(root, 'memory', name), 'utf8');
  } catch {
    return '';
  }
}

function parseISODate(str) {
  const m = str.match(/\d{4}-\d{2}-\d{2}/);
  if (!m) return null;
  const d = new Date(m[0]);
  return isNaN(d.getTime()) ? null : d;
}

const nudges = [];

// Check follow_ups.md for overdue open items
const followUps = readFile('follow_ups.md');
const fuBlocks = followUps.split(/^##\s+/m).slice(1);
for (const block of fuBlocks) {
  const titleMatch = block.match(/^(.+)/);
  const dueMatch = block.match(/\*\*Due \/ check by\*\*:\s*(.+)/);
  const statusMatch = block.match(/\*\*Status\*\*:\s*(\w+)/);
  if (!titleMatch || !dueMatch || !statusMatch) continue;
  const status = statusMatch[1].trim().toLowerCase();
  if (status !== 'open') continue;
  const due = parseISODate(dueMatch[1]);
  if (due && due < today) {
    nudges.push(`Follow-up overdue: "${titleMatch[1].trim()}" was due ${dueMatch[1].trim()}`);
  }
}

// Check objectives.md for items not reviewed in 14+ days
const objectives = readFile('objectives.md');
const objBlocks = objectives.split(/^##\s+/m).slice(1);
for (const block of objBlocks) {
  const titleMatch = block.match(/^(.+)/);
  const reviewedMatch = block.match(/\*\*Last reviewed\*\*:\s*(.+)/);
  const statusMatch = block.match(/\*\*Status\*\*:\s*([^\n]+)/);
  if (!titleMatch || !reviewedMatch || !statusMatch) continue;
  const status = statusMatch[1].trim().toLowerCase();
  if (status === 'achieved' || status === 'on hold') continue;
  const reviewed = parseISODate(reviewedMatch[1]);
  if (reviewed) {
    const days = Math.floor((today - reviewed) / 86400000);
    if (days >= 14) {
      nudges.push(`Objective not reviewed in ${days} days: "${titleMatch[1].trim()}"`);
    }
  }
}

if (nudges.length > 0) {
  // Surface only the most urgent nudge to avoid noise
  console.log(`\n⚠️  ${nudges[0]}`);
  if (nudges.length > 1) {
    console.log(`   (+${nudges.length - 1} more — run /followup or /weekly-review to review)`);
  }
}
