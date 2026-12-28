export type SceneId = "boot" | "profile" | "quests" | "skills" | "contact";

export interface SceneMeta {
  id: SceneId;
  index: number;
  code: string;
  label: string;
  shortLabel: string;
  xpOnVisit: number;
}

export const SCENES: SceneMeta[] = [
  { id: "boot", index: 0, code: "01", label: "BOOT", shortLabel: "START", xpOnVisit: 0 },
  { id: "profile", index: 1, code: "02", label: "PLAYER PROFILE", shortLabel: "PROFILE", xpOnVisit: 80 },
  { id: "quests", index: 2, code: "03", label: "QUEST LOG", shortLabel: "QUESTS", xpOnVisit: 100 },
  { id: "skills", index: 3, code: "04", label: "SKILL TREE", shortLabel: "SKILLS", xpOnVisit: 90 },
  { id: "contact", index: 4, code: "05", label: "PARTY INVITE", shortLabel: "COMMS", xpOnVisit: 80 },
];

// Silky iOS Liquid Glass damped spring physics
export const HUD_SPRING = {
  type: "spring" as const,
  stiffness: 245,
  damping: 25,
  mass: 0.92,
};

export const SOFT_SPRING = {
  type: "spring" as const,
  stiffness: 180,
  damping: 24,
  mass: 1,
};

export const KONAMI_SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
] as const;
