import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type ContestFormValues, contestSchema, listCategories, listLevels } from "../schemas/photoContestSchema";

export function ContestForm() {
    const { 
        register, 
        handleSubmit, 
        formState: { isSubmitting },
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

    async function onSubmit(data: ContestFormValues) { 
        console.log("Valid submission:", data);
        await new Promise((r) => setTimeout(r, 800)); 
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>

            <div>
                <label htmlFor="name">First name</label>
                <input id="name" {...register("name")} />
            </div>

            <div>
                <label htmlFor="surname">Last name</label>
                <input id="surname" {...register("surname")} />
            </div>

            <div>
                <label htmlFor="email">Email</label>
                <input id="email" type="email" {...register("email")} />
            </div>

            <div>
                <label htmlFor="age">Age</label>
                <input id="age" type="number" {...register("age")} />
            </div>

            <div>
                <label htmlFor="level">Level</label>
                <select id="level" {...register("level")}>
                {listLevels.map((lvl) => (
                    <option key={lvl} value={lvl}>{lvl}</option>
                ))}
                </select>
            </div>

            <div>
                <label htmlFor="category">Category</label>
                <select id="category" {...register("category")}>
                {listCategories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                ))}
                </select>
            </div>

            <div>
                <label htmlFor="photoTitle">Photo title</label>
                <input id="photoTitle" {...register("photoTitle")} />
            </div>

            <div>
                <label htmlFor="photoUrl">Photo URL</label>
                <input id="photoUrl" type="url" {...register("photoUrl")} />
            </div>

            <div>
                <label htmlFor="description">Description</label>
                <textarea id="description" {...register("description")} />
            </div>

            <div>
                <label>
                <input type="checkbox" {...register("acceptsRules")} />
                I own the copyright
                </label>
            </div>

            <div>
                <label>
                <input type="checkbox" {...register("acceptsTerms")} />
                I accept the terms
                </label>
            </div>
            
            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit entry"}
            </button>
        </form>
    );
}