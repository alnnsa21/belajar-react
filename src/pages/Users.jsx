import UserDataForm from "../components/UserDataForm";

function Users() {
    return (
        <main className="flex-1 bg-slate-50 p-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-800">
                    Users
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Manage and register user information.
                </p>
            </div>

            <UserDataForm />
        </main>
    );
}

export default Users;