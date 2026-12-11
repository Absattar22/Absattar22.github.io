import { describe, expect, it } from "vitest";
import { experiences } from "../components/ExperienceSection";

describe("experience dates", () => {
  it("ends the latest BlackRock role in October 2026", () => {
    const latestRole = experiences.find((experience) => experience.title.startsWith("BlackRock Technologies"));

    expect(latestRole?.date).toBe("Jan 2026 – Oct 2026");
  });
});