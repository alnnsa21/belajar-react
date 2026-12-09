import { Link } from "react-router";

function NotFound() {
    return (
        <main className="flex-1 bg-slate-50 p-8">
            <div className="flex min-h-[60vh] flex-col items-center justify-center">
                <h1 className="text-6xl font-bold text-blue-600">
                    404
                </h1>

                <h2 className="mt-4 text-2xl font-bold text-slate-800">
                    Page Not Found
                </h2>

                <p className="mt-2 text-slate-500">
                    The page you are looking for does not exist.
                </p>

                <Link
                    to="/"
                    className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
                >
                    Back to Dashboard
                </Link>
            </div>
        </main>
    );
}

export default NotFound;