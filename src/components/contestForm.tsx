import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  type ContestFormValues,
  contestSchema,
  listCategories,
  listLevels,
} from "../schemas/photoContestSchema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createSubmission } from "../services/submissionService";

export function ContestForm() {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contestSchema),
    defaultValues: {
      name: "",
      surname: "",
      email: "",
      age: 18,
      level: listLevels[0],
      category: listCategories[0],
      photoTitle: "",
      photoUrl: "",
      description: "",
      acceptsRules: false as unknown as true,
      acceptsTerms: false as unknown as true,
    },
  });

  const mutation = useMutation({
    mutationFn: createSubmission,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["submissions"] });
      reset();
    },
  });

  function onSubmit(data: ContestFormValues) {
    mutation.mutate(data);
  }

  const isBusy = isSubmitting || mutation.isPending;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div>
        <label htmlFor="name">First name</label>
        <input
          id="name"
          {...register("name")}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && (
          <p id="name-error" role="alert">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="surname">Last name</label>
        <input
          id="surname"
          {...register("surname")}
          aria-invalid={!!errors.surname}
          aria-describedby={errors.surname ? "surname-error" : undefined}
        />
        {errors.surname && (
          <p id="surname-error" role="alert">
            {errors.surname.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          {...register("email")}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && (
          <p id="email-error" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="age">Age</label>
        <input
          id="age"
          type="number"
          {...register("age")}
          aria-invalid={!!errors.age}
          aria-describedby={errors.age ? "age-error" : undefined}
        />
        {errors.age && (
          <p id="age-error" role="alert">
            {errors.age.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="level">Level</label>
        <select
          id="level"
          {...register("level")}
          aria-invalid={!!errors.level}
          aria-describedby={errors.level ? "level-error" : undefined}
        >
          {listLevels.map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl}
            </option>
          ))}
        </select>
        {errors.level && (
          <p id="level-error" role="alert">
            {errors.level.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="category">Category</label>
        <select
          id="category"
          {...register("category")}
          aria-invalid={!!errors.category}
          aria-describedby={errors.category ? "category-error" : undefined}
        >
          {listCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.category && (
          <p id="category-error" role="alert">
            {errors.category.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="photoTitle">Photo title</label>
        <input
          id="photoTitle"
          {...register("photoTitle")}
          aria-invalid={!!errors.photoTitle}
          aria-describedby={errors.photoTitle ? "photoTitle-error" : undefined}
        />
        {errors.photoTitle && (
          <p id="photoTitle-error" role="alert">
            {errors.photoTitle.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="photoUrl">Photo URL</label>
        <input
          id="photoUrl"
          type="url"
          {...register("photoUrl")}
          aria-invalid={!!errors.photoUrl}
          aria-describedby={errors.photoUrl ? "photoUrl-error" : undefined}
        />
        {errors.photoUrl && (
          <p id="photoUrl-error" role="alert">
            {errors.photoUrl.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          {...register("description")}
          aria-invalid={!!errors.description}
          aria-describedby={errors.description ? "description-error" : undefined}
        />
        {errors.description && (
          <p id="description-error" role="alert">
            {errors.description.message}
          </p>
        )}
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            {...register("acceptsRules")}
            aria-invalid={!!errors.acceptsRules}
            aria-describedby={errors.acceptsRules ? "acceptsRules-error" : undefined}
          />
          I own the copyright
        </label>
        {errors.acceptsRules && (
          <p id="acceptsRules-error" role="alert">
            {errors.acceptsRules.message}
          </p>
        )}
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            {...register("acceptsTerms")}
            aria-invalid={!!errors.acceptsTerms}
            aria-describedby={errors.acceptsTerms ? "acceptsTerms-error" : undefined}
          />
          I accept the terms
        </label>
        {errors.acceptsTerms && (
          <p id="acceptsTerms-error" role="alert">
            {errors.acceptsTerms.message}
          </p>
        )}
      </div>

      <button type="submit" disabled={isBusy}>
        {isBusy ? "Submitting..." : "Submit entry"}
      </button>

      {mutation.isSuccess && (
        <p className="success-message">Entry submitted successfully!</p>
      )}
      {mutation.isError && (
        <p role="alert">Failed to submit entry. Please try again.</p>
      )}
    </form>
  );
}