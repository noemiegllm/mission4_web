import { z } from "zod";

export const listLevels = ["amateur", "semi-professional", "professional"] as const;
export const listCategories = ["Black and White", "Street", "Animals", "Landscape"] as const;

export const contestSchema = z
  .object({
    name: z.string().min(2, "The name is too short"),
    surname: z.string().min(2, "The surname is too short"),
    email: z.email("Invalid email"),
    age: z.coerce.number()
      .int()
      .min(18, "You must be of legal age"),
    level: z.enum(listLevels, {error : "Please select your experience level"}),
    category : z.enum(listCategories, {error : "Please select a contest category"}),
    photoTitle : z.string().min(2, "The title is too short"),
    photoUrl: z.url("Please enter a valid url"),
    description: z
      .string()
      .optional(),
    acceptsRules: z.literal(true, { error: "You must confirm that you own the copyright to this photograph",}),
    acceptsTerms: z.literal(true, { error: "You must accept the terms" }),
})

.refine(
  (data) => {
    if (data.level === "semi-professional" || data.level === "professional") {
      return Boolean(data.description && data.description.trim().length >= 15);
    }
    return true;
  },
  {
    error: "Description (min. 15 characters) is required for semi-pro and professional",
    path: ["description"],
  }
);

export type ContestFormValues = z.infer<typeof contestSchema>;

