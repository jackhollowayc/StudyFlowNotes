import { studySessions } from "../store/sessionStore.js";

export function listSessions() {
  if (!studySessions.length) {
    return "No sessions logged yet.";
  }

  return studySessions
    .map(
      (session) =>
        `${session.subject} · ${session.durationMinutes} min · tags: ${session.tags.join(
          ", "
        )}`
    )
    .join("\n");
}

export function addSession(payload) {
  studySessions.push(payload);
  return `Session for ${payload.subject} recorded.`;
}
