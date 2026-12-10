import { useState } from "react";

import {
    BrowserRouter,
    Routes,
    Route,
} from "react-router";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Habits from "./pages/Habits";
import Calendar from "./pages/Calendar";
import Profile from "./pages/Profile";
import TaskDetail from "./pages/TaskDetail";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Users from "./pages/Users";

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(
        () => sessionStorage.getItem("isAuthenticated") === "true"
    );

    function handleLogin() {
        sessionStorage.setItem("isAuthenticated", "true");
        setIsAuthenticated(true);
    }

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/login"
                    element={<Login onLogin={handleLogin} />}
                />

                <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
                    <Route element={<Layout />}>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/tasks" element={<Tasks />} />
                        <Route path="/tasks/:id" element={<TaskDetail />} />
                        <Route path="/habits" element={<Habits />} />
                        <Route path="/calendar" element={<Calendar />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/users" element={<Users />} />
                    </Route>
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;