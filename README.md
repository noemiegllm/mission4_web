# Photo Contest Registration App

This is a responsive web application built with **React**, **Vite**, **React Hook Form**, **Zod**, and **TanStack Query**, backed by **`json-server`** on port `3001`. It allows photographers to register for an open-call photo contest with schema-driven validation, accessible error feedback, and live updates of submitted entries.

---

## AI Usage

- **Tools used:** Gemini

- **Parts developed with AI:**

- Wiring `useMutation` and `useQuery` with `queryClient.invalidateQueries` and form `reset()` so new submissions appear immediately without reloading the page.
- Adding loading, error, and empty states to `SubmissionsList`, along with accessible form attributes (`aria-invalid`, `aria-describedby`, `role="alert"`) and feedback.
- Building the css

- **Parts written by hand:**

- Project folder structure (`schemas/`, `services/`, `components/`) and initial React Hook Form + Zod setup.
- Validation rules in `photoContestSchema.ts` (including enums, URL/email checks, copyright/terms literals, and cross-field rules) and API calls in `submissionService.ts`.

- **Prompts Example:**

1. *"I would like the submission to appear directly on the screen with the others when I submit my form, wto the page having to reload."*

2. *"For now, I can submitt my form and the submission is saved in the json file but I would like the json file content displayed on the screen. Create the get function."*

---

## Autopsy

Problems Encountered:
- **Using `queryClient`:** I had trouble understanding how to use `queryClient` because I had already implemented the simplest possible version of saving data to the file and didn't see why I needed to add it.
  **Decision made:** I asked Gemini for explanations on its role (invalidating cached queries so the list refreshes automatically after a mutation) and adapted my code.
- **Port `3001` vs. React port:** I didn't understand why we had to use port `3001` instead of the port used by React.
  **Decision made:** I realized port `3001` is used for `json-server`, meaning two listening ports are needed to run the backend mock server and the React frontend simultaneously.