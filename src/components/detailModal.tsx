import { useEffect } from "react";
import type { ContestFormValues } from "../schemas/photoContestSchema";

export type SubmissionItem = ContestFormValues & { id?: string | number };

type SubmissionModalProps = {
  submission: SubmissionItem | null;
  onClose: () => void;
};

export function DetailModal({ submission, onClose }: SubmissionModalProps) {
  useEffect(() => {
    if (!submission) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [submission, onClose]);

  if (!submission) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-photo-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-eyebrow">
              {submission.category} · {submission.level}
            </span>
            <h3 id="modal-photo-title">{submission.photoTitle}</h3>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-image-frame">
            <img src={submission.photoUrl} alt={submission.photoTitle} />
          </div>

          <div className="modal-details">
            <div className="modal-section">
              <h4>Description</h4>
              <p>
                {submission.description?.trim()
                  ? submission.description
                  : "No description provided."}
              </p>
            </div>

            <div className="modal-section">
              <h4>Photographer</h4>
              <dl className="photographer-info">
                <div>
                  <dt>Name</dt>
                  <dd>
                    {submission.name} {submission.surname}
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>{submission.email}</dd>
                </div>
                <div>
                  <dt>Age</dt>
                  <dd>{submission.age} years old</dd>
                </div>
                <div>
                  <dt>Level</dt>
                  <dd>{submission.level}</dd>
                </div>
                <div>
                  <dt>Category</dt>
                  <dd>{submission.category}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}