export class StudySession {
  constructor({ subject, durationMinutes, focus, notes, resources, tags }) {
    this.subject = subject;
    this.durationMinutes = durationMinutes;
    this.focus = focus;
    this.notes = notes;
    this.resources = resources;
    this.tags = tags;
    this.loggedAt = new Date();
  }

  describe() {
    return `${this.subject} session (${this.durationMinutes} min) - Focus: ${this.focus}.`;
  }

  static sample() {
    return new StudySession({
      subject: "self-study notes",
      durationMinutes: 35,
      focus: "steady",
      notes: "Tried a new spaced-repetition flow.",
      resources: ["https://example.com/decks"],
      tags: ["evening-session", "draft"],
    });
  }
}
