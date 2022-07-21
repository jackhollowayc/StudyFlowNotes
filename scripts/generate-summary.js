#!/usr/bin/env node
import { StudySession } from "../src/models/studySession.js";
import fs from "fs";
import path from "path";

const configPath = path.resolve("notes-config.json");
const config = JSON.parse(fs.readFileSync(configPath, "utf8"));

// Minimal summary builder to keep the repository grounded.
const session = StudySession.sample();
const summaryLines = [
  `# Weekly Study Summary`,
  `- Subject: ${session.subject}`,
  `- Duration: ${session.durationMinutes} minutes`,
  `- Focus: ${session.focus}`,
  `- Config format: ${config.export.format}`,
];

fs.mkdirSync(path.dirname(config.export.path), { recursive: true });
fs.writeFileSync(config.export.path, summaryLines.join("\n") + "\n");
console.log(`Summary written to ${config.export.path}`);
