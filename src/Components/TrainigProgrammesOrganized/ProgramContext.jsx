import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';

const ProgramContext = ({ mode}) => {
    const { register, handleSubmit, reset } = useForm();

    useEffect(() => {
        if (mode === "modify") {
            const savedEntries = JSON.parse(localStorage.getItem("entries")) || [];

            if (savedEntries.length > 0) {
                const lastEntry = savedEntries[savedEntries.length - 1]; // pick last saved entry
                reset(lastEntry); // prefill the form
            }
        }
    }, [mode, reset]);

    const onSubmit = (data) => {
        let savedEntries = JSON.parse(localStorage.getItem("entries")) || [];

        if (mode === "create") {
            const newEntry = { id: Date.now(), ...data };
            savedEntries.push(newEntry);
        } else if (mode === "modify") {
            if (savedEntries.length > 0) {
                savedEntries[savedEntries.length - 1] = {
                    ...savedEntries[savedEntries.length - 1],
                    ...data,
                };
            }
        }

        localStorage.setItem("entries", JSON.stringify(savedEntries));
        alert("Entry saved!!");
    };
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input {...register("title")} placeholder="Title" required />
            <input {...register("description")} placeholder="Description" required />
            <button type="submit">{mode === "create" ? "Create" : "Update"}</button>
        </form>
    )
}

export default ProgramContext