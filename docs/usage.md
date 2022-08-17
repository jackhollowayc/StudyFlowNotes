## Usage Notes

1. Run `node scripts/generate-summary.js` after adding a new study note to keep a weekly recap ready.
2. The CLI helpers in `src/cli/notesCli.js` stay intentionally minimal: they keep an in-memory session log and emit a simple status line for each action.
3. The `notes-config.json` file controls the export format and destination, so I can switch between Markdown or CSV without rewriting code.

The repo is meant for snapshotting ideas rather than handling real input, so these instructions stay short and practical.
