import { Outlet } from "react-router";
import Sidebar from "./Sidebar";
import Header from "./Header";

function Layout() {
    return (
        <div className="flex min-h-screen">
            <Sidebar />

            <div className="flex flex-1 flex-col">
                <Header />
                <Outlet />
            </div>
        </div>
    );
}

export default Layout;