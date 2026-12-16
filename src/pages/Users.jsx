import { getUsers, deleteUser } from "../services/userService";
import { useState, useEffect } from "react";

import UserDataForm from "../components/UserDataForm";

function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editingUser, setEditingUser] = useState(null);

    function handleAddUser(newUser) {
        setUsers((prevUsers) => [...prevUsers, newUser]);
    }

    function handleUpdateUser(updatedUser) {
        setUsers((prevUsers) => 
            prevUsers.map((user) => 
                user.id === updatedUser.id ? updatedUser : user
        ));
    }

    async function handleDeleteUser(userId) {
        try {
            await deleteUser(userId);

            setUsers((prevUsers) =>
                prevUsers.filter((user) => user.id !== userId)
            );
        } catch (error) {
            setError("Gagal menghapus data pengguna.");
        }
    }

    function handleEditingUser(user) {
        setEditingUser(user);
    }

    function handleCancelEdit() {
        setEditingUser(null);
    }

    useEffect(() => {
    async function fetchUsers() {
        try {
            const data = await getUsers();
            setUsers(data);
        } catch (error) {
            setError("Gagal mengambil data pengguna.");
        } finally {
            setLoading(false);
        }
    }

    fetchUsers();
    }, []);

    if (loading) {
        return <p>Memuat data pengguna...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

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

            <UserDataForm 
                onAddUser={handleAddUser}
                onUpdateUser={handleUpdateUser}
                editingUser={editingUser}
                onCancelEdit={handleCancelEdit}
            />

            <div className="mt-6 space-y-3">
                {users.length === 0 ? (
                    <p>Belum ada data pengguna.</p>
                ) : (
                    users.map((user) => (
                        <div key={user.id} className="rounded-lg bg-white p-4 shadow">
                            <h3 className="font-bold text-slate-800">
                                {user.name}
                            </h3>

                            <p className="text-sm text-slate-500">
                                {user.email}
                            </p>

                            <button
                                type="button"
                                onClick={() => handleEditingUser(user)}
                                className="mt-3 rounded-lg bg-blue-500 px-4 py-2 text-sm text-white hover:bg-blue-600 active:bg-blue-700"
                            >
                                Edit
                            </button>

                            <button
                                type="button"
                                onClick={() => handleDeleteUser(user.id)}
                                className="mt-3 ml-2 rounded-lg bg-slate-500 px-4 py-2 text-sm text-white hover:bg-slate-600 active:bg-slate-700"
                            >
                                Delete
                            </button>
                        </div>
                    ))
                )}
                
            </div>
        </main>
    );
}

export default Users;