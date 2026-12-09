import StatCard from "../components/StatCard";

function Dashboard() {
    return (
        <main className="flex-1 bg-slate-50 p-8">
            <h1 className="text-2xl font-bold text-slate-800">
                Overview
            </h1>

            <p className="mt-2 text-slate-500">
                Here's what's happening with your life today.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <StatCard
                    title="Total Tasks"
                    value="24"
                    description="Tasks created"
                />

                <StatCard
                    title="Completed Tasks"
                    value="16"
                    description="Tasks completed"
                />

                <StatCard
                    title="Active Habits"
                    value="5"
                    description="Habits you're tracking"
                />
            </div>
        </main>
    );
}

export default Dashboard;