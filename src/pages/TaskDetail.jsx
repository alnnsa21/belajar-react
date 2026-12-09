import { useParams, Link } from "react-router";

function TaskDetail() {
    const { id } = useParams();

    return (
        <main className="flex-1 bg-slate-50 p-8">
            <h1 className="text-2xl font-bold text-slate-800">
                Task Detail
            </h1>

            <div className="mt-6 max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm text-slate-500">
                    ID Task
                </p>

                <h2 className="mt-2 text-3xl font-bold text-blue-600">
                    {id}
                </h2>

                <Link
                    to="/tasks"
                    className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
                >
                    Back to Tasks
                </Link>
            </div>
        </main>
    );
}

export default TaskDetail;