import { useState } from "react";
import { useNavigate } from "react-router";

function Login({ onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    function handleLogin(e) {
        e.preventDefault();

        if (!email.trim() || !password.trim()) {
            return;
        }

        onLogin();
        navigate("/", { replace: true });
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
            <form
                onSubmit={handleLogin}
                className="w-full max-w-md rounded-xl bg-white p-8 shadow-md"
            >
                <h1 className="text-2xl font-bold text-slate-800">
                    Welcome to LifeSpace
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                    Login to access your account.
                </p>

                <div className="mt-6 space-y-4">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email address"
                        className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                    />

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                    />
                </div>

                <button
                    type="submit"
                    className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-medium text-white hover:bg-blue-700"
                >
                    Login
                </button>
            </form>
        </main>
    );
}

export default Login;