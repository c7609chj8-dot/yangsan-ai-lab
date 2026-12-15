export const courses = [
  { value: "ai-planning", name: "AI 기획반" },
  { value: "web-making", name: "웹 제작반" },
] as const;
export type Course = (typeof courses)[number]["value"];
export function isCourse(value: unknown): value is Course {
  return courses.some((course) => course.value === value);
}
export function isLabCode(value: unknown): value is string {
  return typeof value === "string" && value.length === 7 && /^LAB-[0-9]{3}$/.test(value);
}
