import { NavLink } from "react-router";

function Sidebar() {
    const menus = [
        { name: "Dashboard", path: "/" },
        { name: "Tasks", path: "/tasks" },
        { name: "Habits", path: "/habits" },
        { name: "Calendar", path: "/calendar" },
        { name: "Profile", path: "/profile" },
        { name: "Users", path: "/users" },
    ];

    return (
        <aside className="w-64 min-h-screen bg-slate-900 p-6 text-white">
            <h1 className="text-2xl font-bold">
                LifeSpace
            </h1>

            <p className="mt-1 text-sm text-slate-400">
                Manage your daily life
            </p>

            <nav className="mt-10 space-y-2">
                {menus.map((menu) => (
                    <NavLink
                        key={menu.path}
                        to={menu.path}
                        end={menu.path === "/"}
                        className={({ isActive }) =>
                            `block w-full rounded-lg px-4 py-3 transition ${
                                isActive
                                    ? "bg-blue-600 text-white"
                                    : "text-slate-300 hover:bg-slate-800"
                            }`
                        }
                    >
                        {menu.name}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}

export default Sidebar;