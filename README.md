# StudyFlow Notes

StudyFlow Notes is a personal study tracker and synthesis journal that mirrors how I organize solo projects and research notes between deep work sessions. It collects session metadata, links to learning resources, and generates quick retrospectives for uneven, evening-only progress.

## Key goals

- Capture how each study block felt (focus level, effort, mood) without needing a heavy UI.
- Store links to podcast episodes, notes, and experiments so they surface when I revisit a topic.
- Provide a lightweight CLI/API layer that can export a weekly study summary for portfolio tracking.

## Architecture outline

1. A simple store for `StudySession` records with subject, duration, note link, and takeaways.
2. Supporting CLI utilities to add a session, tag it, and export timelines in Markdown.
3. Supplemental docs and research notes describing what the app can evolve into.

The repo stays deliberately lean with small increments, mirroring how I work after hours.
