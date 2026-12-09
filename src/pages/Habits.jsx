
import { useState, useEffect } from "react";

function Habits() {
    const [habits, setHabits] = useState([
        { id: 1, name: "Reading Books", completed: false },
        { id: 2, name: "Drinking Water", completed: true },
        { id: 3, name: "Morning Exercise", completed: false },
    ]);

    const [newHabit, setNewHabit] = useState("");

    useEffect(() => {
        document.title = "Habits | LifeSpace";
    }, []);

    function handleAddHabit(e) {
        e.preventDefault();

        if (newHabit.trim() === "") return;

        const habit = {
            id: Date.now(),
            name: newHabit,
            completed: false,
        };

        setHabits([...habits, habit]);
        setNewHabit("");
    }

    function handleToggleHabit(id) {
        setHabits(
            habits.map((habit) =>
                habit.id === id
                    ? { ...habit, completed: !habit.completed }
                    : habit
            )
        );
    }

    function handleDeleteHabit(id) {
        setHabits(habits.filter((habit) => habit.id !== id));
    }

    const completedHabits = habits.filter(
        (habit) => habit.completed
    ).length;

    return (
        <main className="flex-1 bg-slate-50 p-8">
            <h1 className="text-2xl font-bold text-slate-800">
                My Habits
            </h1>

            <p className="mt-2 text-slate-500">
                Build positive habits every day.
            </p>

            <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5">
                <p className="text-sm text-blue-700">
                    Completed Habits
                </p>

                <h2 className="mt-1 text-3xl font-bold text-blue-800">
                    {completedHabits} / {habits.length}
                </h2>
            </div>

            <form
                onSubmit={handleAddHabit}
                className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
                <input
                    type="text"
                    value={newHabit}
                    onChange={(e) => setNewHabit(e.target.value)}
                    placeholder="Enter a new habit..."
                    className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <button
                    type="submit"
                    className="rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
                >
                    Add Habit
                </button>
            </form>

            <div className="mt-8 space-y-3">
                {habits.length === 0 ? (
                    <p className="rounded-xl bg-white p-6 text-center text-slate-500 shadow-sm">
                        No habits available. Start building one!
                    </p>
                ) : (
                    habits.map((habit) => (
                        <div
                            key={habit.id}
                            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                        >
                            <label className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    checked={habit.completed}
                                    onChange={() =>
                                        handleToggleHabit(habit.id)
                                    }
                                    className="h-4 w-4 accent-blue-600"
                                />

                                <span
                                    className={
                                        habit.completed
                                            ? "text-slate-400 line-through"
                                            : "text-slate-700"
                                    }
                                >
                                    {habit.name}
                                </span>
                            </label>

                            <button
                                onClick={() =>
                                    handleDeleteHabit(habit.id)
                                }
                                className="rounded-lg px-3 py-2 text-sm text-red-500 hover:bg-red-50"
                            >
                                Delete
                            </button>
                        </div>
                    ))
                )}
            </div>
        </main>
    );
}

export default Habits;