import type { ContestFormValues } from "../schemas/photoContestSchema";

export async function createSubmission(data: ContestFormValues) {
  const res = await fetch("http://localhost:3001/submissions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if(!res.ok){
    throw new Error("Failed to create submission");
  }
}

export async function getSubmissions() {
  const res = await fetch("http://localhost:3001/submissions");
  if (!res.ok) {
    throw new Error("Failed to fetch submissions");
  }
  return res.json();
}