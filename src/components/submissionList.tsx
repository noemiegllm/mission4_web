import { useQuery } from "@tanstack/react-query";
import { getSubmissions } from "../services/submissionService";
import type { ContestFormValues } from "../schemas/photoContestSchema";

type SubmissionItem = ContestFormValues & { id?: string | number };

export function SubmissionsList() {
  const { data: submissions = [],
    isPending,
    isError,
    error,
    } = useQuery<SubmissionItem[]>({
    queryKey: ["submissions"],
    queryFn: getSubmissions,
  });

  if (isPending) {
    return (
      <div>
        <h2>Submissions</h2>
        <p>Loading submissions...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div>
        <h2>Submissions</h2>
        <p role="alert">
          {error instanceof Error ? error.message : "Failed to load submissions."}
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2>Submissions ({submissions.length})</h2>

      {submissions.length === 0 ? (
        <p>No submissions yet.</p>
      ) : (
        <ul>
          {submissions.map((item, index) => (
            <li key={item.id ?? index}>
              <a href={item.photoUrl} target="_blank" rel="noreferrer">
                <strong>{item.photoTitle}</strong>
              </a>{" "}
              — {item.name} {item.surname} ({item.category})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}