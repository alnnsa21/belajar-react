function Sidebar({ activeMenu, setActiveMenu }) {
    const menus = [
        "Dashboard",
        "Tasks",
        "Habits",
        "Calendar",
        "Profile",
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
                    <button
                        key={menu}
                        onClick={() => setActiveMenu(menu)}
                        className={`w-full rounded-lg px-4 py-3 text-left transition ${
                            activeMenu === menu
                                ? "bg-blue-600 text-white"
                                : "text-slate-300 hover:bg-slate-800"
                        }`}
                    >
                        {menu}
                    </button>
                ))}
            </nav>
        </aside>
    );
}

export default Sidebar;