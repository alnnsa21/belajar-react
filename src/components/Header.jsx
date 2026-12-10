import { useLocation } from "react-router";

function Header() {
    const location = useLocation();

    const pageInfo = {
        "/": {
            title: "Dashboard",
            subtitle: "Welcome back! Here's your daily overview.",
        },
        "/tasks": {
            title: "Tasks",
            subtitle: "Manage your daily tasks here.",
        },
        "/habits": {
            title: "Habits",
            subtitle: "Track your daily habits here.",
        },
        "/calendar": {
            title: "Calendar",
            subtitle: "Manage your upcoming schedule.",
        },
        "/profile": {
            title: "Profile",
            subtitle: "Manage your personal information.",
        },
        "/users": {
            title: "Users",
            subtitle: "Manage your user information.",
        },
    };

    const currentPage = pageInfo[location.pathname] || {
        title: "Page Not Found",
        subtitle: "The requested page does not exist.",
    };

    return (
        <header className="flex items-center justify-between border-b border-slate-200 px-8 py-5">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">
                    {currentPage.title}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    {currentPage.subtitle}
                </p>
            </div>

            <div className="flex items-center gap-3">
                <div className="text-right">
                    <p className="font-semibold text-slate-800">
                        Alex Morgan
                    </p>

                    <p className="text-xs text-slate-500">
                        Personal Account
                    </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                    A
                </div>
            </div>
        </header>
    );
}

export default Header;