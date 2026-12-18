import { getUsers, deleteUser } from "../services/userService";
import { useState, useEffect } from "react";

import UserDataForm from "../components/UserDataForm";

function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editingUser, setEditingUser] = useState(null);
    const [searchInput, setSearchInput] = useState("");
    const [searchKeyword, setSearchKeyword] = useState("");
    const [selectedCity, setSelectedCity] = useState("");
    const [sortOrder, setSortOrder] = useState("asc");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(5);

    useEffect(() =>  {
        const timer = setTimeout(() => {
            setSearchKeyword(searchInput);
        }, 500);

        return () => clearTimeout(timer);
    }, [searchInput]);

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

    function handleSearch(event) {
        event.preventDefault();
        setSearchKeyword(searchInput);
    }

    function handleReset() {
        setSearchInput("");
        setSearchKeyword("");
        setSelectedCity("");
        setSortOrder("asc");
        setCurrentPage(1);
    }

    const filteredUsers = users.filter((user) => {
        const matchesSearch = user.name
            .toLowerCase()
            .includes(searchKeyword.toLowerCase());

        const matchesCity = selectedCity === "" ||
            user.address?.city === selectedCity;

        return matchesSearch && matchesCity;
    });

    const sortedUsers = [...filteredUsers].sort((a, b) => {
        return sortOrder === "asc"
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name);
    });

    const totalPages = Math.ceil(sortedUsers.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentUsers = sortedUsers.slice(startIndex, endIndex);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchKeyword, selectedCity, sortOrder]);

    useEffect(() => {
        if (totalPages === 0) {
            setCurrentPage(1);
        } else if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [totalPages, currentPage]);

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

            <form onSubmit={handleSearch} className="flex gap-2 mb-2">
                <input 
                    type="text" 
                    value={searchInput}    
                    onChange={(event) => setSearchInput(event.target.value)}
                    className="bg-white p-2 w-75 border rounded-md"
                    placeholder="Cari nama pengguna..."
                />

                <button 
                    type="submit"
                    className="w-15 border rounded-md bg-gray-300 active:bg-gray-400"
                >
                    Cari
                </button>

                <button 
                    type="button"
                    onClick={handleReset}
                    className="w-15 border rounded-md bg-gray-300 active:bg-gray-400"
                >
                    Reset
                </button>
            </form>

            <select 
                value={selectedCity}
                onChange={(event) => setSelectedCity(event.target.value)}
            >
                <option value="">Semua Kota</option>
                <option value="Gwenborough">Gwenborough</option>
                <option value="Wisokyburgh">Wisokyburgh</option>
                <option value="McKenziehaven">McKenziehaven</option>
                <option value="South Christy">South Christy</option>
            </select>

            <select 
                value={sortOrder} 
                onChange={(event) => setSortOrder(event.target.value)}
            >
                <option value="asc">Nama A-Z</option>
                <option value="desc">Nama Z-A</option>
            </select>

            <UserDataForm 
                onAddUser={handleAddUser}
                onUpdateUser={handleUpdateUser}
                editingUser={editingUser}
                onCancelEdit={handleCancelEdit}
            />

            <div className="mt-6 space-y-3">
                {sortedUsers.length === 0 ? (
                    <p>Data pengguna tidak ditemukan.</p>
                ) : (
                    currentUsers.map((user) => (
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

                {totalPages > 1 && (
                    <div className="mt-6 flex gap-2">
                        <button
                            type="button"
                            onClick={() => setCurrentPage(currentPage - 1)}
                            disabled={currentPage === 1}
                        >
                            Previous
                        </button>

                        {Array.from({ length: totalPages }, (_, index) => (
                            <button
                                key={index + 1}
                                type="button"
                                onClick={() => setCurrentPage(index + 1)}
                            >
                                {index + 1}
                            </button>
                        ))}

                        <button 
                            type="button"
                            onClick={() => setCurrentPage(currentPage + 1)}
                            disabled={currentPage === totalPages}
                        >
                            Next
                        </button>
                    </div>
                )}
                
            </div>

            
        </main>
    );
}

export default Users;