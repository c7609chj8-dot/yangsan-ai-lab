export const courses = [
  { value: "ai-planning", name: "AI 기획반" },
  { value: "web-making", name: "웹 제작반" },
] as const;
export type Course = (typeof courses)[number]["value"];
export type ApplicationInput = { course: Course; lab_code: string };
export function isCourse(value: unknown): value is Course {
  return courses.some((course) => course.value === value);
}
export function isLabCode(value: unknown): value is string {
  return typeof value === "string" && value.length === 7 && /^LAB-[0-9]{3}$/.test(value);
}

export function isApplicationInput(value: unknown): value is ApplicationInput {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
  const input = value as Record<string, unknown>;
  return Object.keys(input).length === 2
    && Object.hasOwn(input, "course") && Object.hasOwn(input, "lab_code")
    && isCourse(input.course) && isLabCode(input.lab_code);
}
