import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getSubmissions } from "../services/submissionService";
import {
  listCategories,
  listLevels,
  type ContestFormValues,
} from "../schemas/photoContestSchema";
import { DetailModal, type SubmissionItem } from "./detailModal";

export function SubmissionsList() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [selectedSubmission, setSelectedSubmission] =
    useState<SubmissionItem | null>(null);

  const {
    data: submissions = [],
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

  const filteredSubmissions = submissions.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    const matchesLevel =
      selectedLevel === "all" || item.level === selectedLevel;
    return matchesCategory && matchesLevel;
  });

  const hasActiveFilter = selectedCategory !== "all" || selectedLevel !== "all";

  return (
    <div>
      <h2>
        Submissions ({filteredSubmissions.length}
        {hasActiveFilter ? ` / ${submissions.length}` : ""})
      </h2>

      <div className="filters-bar">
        <div className="filter-group">
          <label htmlFor="filter-category">Category</label>
          <select
            id="filter-category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All categories</option>
            {listCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="filter-level">Level</label>
          <select
            id="filter-level"
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
          >
            <option value="all">All levels</option>
            {listLevels.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </div>
      </div>

      {submissions.length === 0 ? (
        <p>No submissions yet.</p>
      ) : filteredSubmissions.length === 0 ? (
        <p>No submissions match the selected filters.</p>
      ) : (
        <ul>
          {filteredSubmissions.map((item, index) => (
            <li key={item.id ?? index}>
              <button
                type="button"
                className="submission-title-btn"
                onClick={() => setSelectedSubmission(item)}
              >
                <strong>{item.photoTitle}</strong>
              </button>{" "}
              — {item.name} {item.surname} ({item.category} · {item.level})
            </li>
          ))}
        </ul>
      )}

      <DetailModal
        submission={selectedSubmission}
        onClose={() => setSelectedSubmission(null)}
      />
    </div>
  );
}