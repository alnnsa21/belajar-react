import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Habits from "./pages/Habits";
import Calendar from "./pages/Calendar";
import Profile from "./pages/Profile";

function App() {
    const [activeMenu, setActiveMenu] = useState("Dashboard");

    const pageInfo = {
        Dashboard: {
            title: "Dashboard",
            subtitle: "Welcome back! Here's your daily overview.",
        },
        Tasks: {
            title: "Tasks",
            subtitle: "Manage your daily tasks here.",
        },
        Habits: {
            title: "Habits",
            subtitle: "Track your daily habits here.",
        },
        Calendar: {
            title: "Calendar",
            subtitle: "Manage your upcoming schedule.",
        },
        Profile: {
            title: "Profile",
            subtitle: "Manage your personal information.",
        },
    };

    return (
        <div className="flex min-h-screen">
            <Sidebar
                activeMenu={activeMenu}
                setActiveMenu={setActiveMenu}
            />

            <div className="flex flex-1 flex-col">
                <Header
                    title={pageInfo[activeMenu].title}
                    subtitle={pageInfo[activeMenu].subtitle}
                />

                {activeMenu === "Dashboard" && <Dashboard />}

                {activeMenu === "Tasks" && <Tasks />}

                {activeMenu === "Habits" && <Habits />}

                {activeMenu === "Calendar" && <Calendar />}

                {activeMenu === "Profile" && <Profile />}
            </div>
        </div>
    );
}

export default App;