import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { createUser, updateUser } from "../services/userService";
import userSchema from "../schemas/userSchema";

function UserDataForm({ onAddUser, editingUser, onUpdateUser, onCancelEdit }) {
    const [submitError, setSubmitError] = useState("");
    const [submittedUser, setSubmittedUser] = useState(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: {
            errors,
            isSubmitting,
        },
    } = useForm({
        resolver: zodResolver(userSchema),

        defaultValues: {
            nama: "",
            email: "",
            telepon: "",
            usia: "",
        },
    });

    useEffect(() => {
        if (editingUser) {
            reset({
                nama: editingUser.name,
                email: editingUser.email,
                telepon: editingUser.phone,
                usia: "",
            });
        } else {
            reset({
                nama: "",
                email: "",
                telepon: "",
                usia: "",
            });
        }
    }, [editingUser, reset]);

    async function onSubmit(data) {
        setSubmitError("");
        setSubmittedUser(null);

        const userData = {
            name: data.nama,
            email: data.email,
            phone: data.telepon,
        };

        try {
            if (editingUser) {
                const updatedUser = await updateUser(editingUser.id, userData);

                onUpdateUser(updatedUser);
                onCancelEdit();

            } else {
                const newUser = await createUser(userData);

                onAddUser(newUser);
            }

            reset();
        } catch (error) {
            setSubmitError("Gagal menyimpan data pengguna.");
        }
    }

    return (
        <div className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-800">
                User Data Form
            </h2>

            <p className="mt-1 text-sm text-slate-500">
                Add a new user to your records.
            </p>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-6 space-y-5"
            >
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Full Name
                    </label>

                    <input
                        {...register("nama")}
                        type="text"
                        placeholder="Enter full name"
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                    />

                    {errors.nama && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.nama.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Email Address
                    </label>

                    <input
                        {...register("email")}
                        type="email"
                        placeholder="Enter email address"
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                    />

                    {errors.email && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Phone Number
                    </label>

                    <input
                        {...register("telepon")}
                        type="tel"
                        placeholder="Enter phone number"
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                    />

                    {errors.telepon && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.telepon.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Age
                    </label>

                    <input
                        {...register("usia")}
                        type="number"
                        placeholder="Enter age"
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                    />

                    {errors.usia && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.usia.message}
                        </p>
                    )}
                </div>

                {submitError && (
                    <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                        {submitError}
                    </p>
                )}

                {submittedUser && (
                    <div className="rounded-lg bg-green-50 p-4 text-sm text-green-700">
                        <p className="font-semibold">
                            User data submitted successfully!
                        </p>

                        <p className="mt-1">
                            Name: {submittedUser.nama}
                        </p>

                        <p>
                            Id: {submittedUser.id}
                        </p>

                        <p>
                            Email: {submittedUser.email}
                        </p>
                    </div>
                )}

                <div className="flex gap-3">
                    <button
                        type="button"
                        onClick={() => {
                            reset({
                                nama: "",
                                email: "",
                                telepon: "",
                                usia: "",
                            });

                            setSubmitError("");
                            setSubmittedUser(null);
                        }}
                        className="flex-1 rounded-lg border border-slate-300 px-4 py-3 font-medium text-slate-700 hover:bg-slate-50 active:bg-gray-200"
                    >
                        Reset
                    </button>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700 active:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isSubmitting ? "Submitting..." : "Submit"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default UserDataForm;