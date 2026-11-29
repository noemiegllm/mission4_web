import type { ContestFormValues } from "../schemas/photoContestSchema";

export async function createSubmission(data: ContestFormValues) {
  await fetch("http://localhost:3001/submissions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}