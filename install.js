#!/usr/bin/env node
// install.js — registers all skills with Claude Code after npm install

const { execSync } = require("child_process");
const path = require("path");

const skills = [
  "pitch-deck-builder",
  "investor-update",
  "term-sheet-explainer",
  "hiring-brief",
  "competitive-intel",
];

for (const skill of skills) {
  const skillPath = path.join(__dirname, "skills", skill === "competitive-intel" ? `${skill}/SKILL.md` : `${skill}.md`);
  try {
    execSync(`claude skills add "${skillPath}"`, { stdio: "inherit" });
    console.log(`✓ Registered skill: ${skill}`);
  } catch {
    // claude CLI may not be available in all environments; skip silently
    console.log(`  Skipped (claude CLI not found): ${skill}`);
  }
}
