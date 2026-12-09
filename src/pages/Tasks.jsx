
import { useState, useEffect } from "react";

function Tasks() {
    const [tasks, setTasks] = useState([
        { id: 1, title: "Belajar React", completed: false },
        { id: 2, title: "Mengerjakan tugas sekolah", completed: true },
        { id: 3, title: "Membaca dokumentasi JavaScript", completed: false },
    ]);

    const [newTask, setNewTask] = useState("");

    useEffect(() => {
        document.title = "Tasks | LifeSpace";
    }, []);

    function handleAddTask(e) {
        e.preventDefault();

        if (newTask.trim() === "") return;

        const task = {
            id: Date.now(),
            title: newTask,
            completed: false,
        };

        setTasks([...tasks, task]);
        setNewTask("");
    }

    function handleToggleTask(id) {
        setTasks(
            tasks.map((task) =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    }

    function handleDeleteTask(id) {
        setTasks(tasks.filter((task) => task.id !== id));
    }

    return (
        <main className="flex-1 bg-slate-50 p-8">
            <h1 className="text-2xl font-bold text-slate-800">
                My Tasks
            </h1>

            <p className="mt-2 text-slate-500">
                Organize and manage your daily activities.
            </p>

            <form
                onSubmit={handleAddTask}
                className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
                <input
                    type="text"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Enter a new task..."
                    className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <button
                    type="submit"
                    className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
                >
                    Add Task
                </button>
            </form>

            <div className="mt-8 space-y-3">
                {tasks.length === 0 ? (
                    <p className="rounded-xl bg-white p-6 text-center text-slate-500 shadow-sm">
                        No tasks available.
                    </p>
                ) : (
                    tasks.map((task) => (
                        <div
                            key={task.id}
                            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                        >
                            <label className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => handleToggleTask(task.id)}
                                    className="h-4 w-4 accent-blue-600"
                                />

                                <span
                                    className={
                                        task.completed
                                            ? "text-slate-400 line-through"
                                            : "text-slate-700"
                                    }
                                >
                                    {task.title}
                                </span>
                            </label>

                            <button
                                onClick={() => handleDeleteTask(task.id)}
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

export default Tasks;
