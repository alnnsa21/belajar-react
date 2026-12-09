
import { useEffect, useState } from "react";

function Calendar() {
    const [selectedDate, setSelectedDate] = useState("");

    const [events, setEvents] = useState([
        { id: 1, date: "2026-12-10", title: "Belajar React" },
        { id: 2, date: "2026-12-12", title: "Mengerjakan tugas" },
    ]);

    const [newEvent, setNewEvent] = useState("");

    useEffect(() => {
        document.title = "Calendar | LifeSpace";
    }, []);

    const filteredEvents = events.filter(
        (event) => event.date === selectedDate
    );

    function handleAddEvent(e) {
        e.preventDefault();

        if (!selectedDate || newEvent.trim() === "") return;

        setEvents([
            ...events,
            {
                id: Date.now(),
                date: selectedDate,
                title: newEvent,
            },
        ]);

        setNewEvent("");
    }

    function handleDeleteEvent(id) {
        setEvents(events.filter((event) => event.id !== id));
    }

    return (
        <main className="flex-1 bg-slate-50 p-8">
            <h1 className="text-2xl font-bold text-slate-800">
                My Calendar
            </h1>

            <p className="mt-2 text-slate-500">
                Organize your schedule and activities.
            </p>

            <div className="mt-8 max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <label className="font-medium text-slate-700">
                    Select Date
                </label>

                <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                {selectedDate && (
                    <>
                        <form
                            onSubmit={handleAddEvent}
                            className="mt-6 flex flex-col gap-3 sm:flex-row"
                        >
                            <input
                                type="text"
                                value={newEvent}
                                onChange={(e) => setNewEvent(e.target.value)}
                                placeholder="Enter an activity..."
                                className="min-w-0 flex-1 rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                            />

                            <button
                                type="submit"
                                className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
                            >
                                Add Event
                            </button>
                        </form>

                        <h2 className="mt-8 font-semibold text-slate-800">
                            Activities
                        </h2>

                        {filteredEvents.length === 0 ? (
                            <p className="mt-3 text-sm text-slate-400">
                                No activities for this date.
                            </p>
                        ) : (
                            <div className="mt-3 space-y-3">
                                {filteredEvents.map((event) => (
                                    <div
                                        key={event.id}
                                        className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-3"
                                    >
                                        <span className="text-slate-700">
                                            {event.title}
                                        </span>

                                        <button
                                            onClick={() => handleDeleteEvent(event.id)}
                                            className="text-sm text-red-500 hover:text-red-700"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </main>
    );
}

export default Calendar;
