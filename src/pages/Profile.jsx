
import { useEffect, useState } from "react";

function Profile() {
    const [profile, setProfile] = useState({
        name: "Alex Morgan",
        email: "alex@example.com",
        occupation: "Student",
    });

    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        document.title = "Profile | LifeSpace";
    }, []);

    function handleChange(e) {
        const { name, value } = e.target;

        setProfile({
            ...profile,
            [name]: value,
        });
    }

    function handleSave(e) {
        e.preventDefault();
        setIsEditing(false);
    }

    return (
        <main className="flex-1 bg-slate-50 p-8">
            <h1 className="text-2xl font-bold text-slate-800">
                My Profile
            </h1>

            <p className="mt-2 text-slate-500">
                Manage your personal information.
            </p>

            <div className="mt-8 max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700">
                        {profile.name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold text-slate-800">
                            {profile.name}
                        </h2>

                        <p className="text-sm text-slate-500">
                            {profile.occupation}
                        </p>
                    </div>
                </div>

                {isEditing ? (
                    <form onSubmit={handleSave} className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-slate-700">
                                Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={profile.name}
                                onChange={handleChange}
                                className="mt-2 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-slate-700">
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={profile.email}
                                onChange={handleChange}
                                className="mt-2 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-slate-700">
                                Occupation
                            </label>

                            <input
                                type="text"
                                name="occupation"
                                value={profile.occupation}
                                onChange={handleChange}
                                className="mt-2 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                                type="submit"
                                className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
                            >
                                Save Changes
                            </button>

                            <button
                                type="button"
                                onClick={() => setIsEditing(false)}
                                className="rounded-lg bg-slate-100 px-5 py-3 text-slate-700 hover:bg-slate-200"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                ) : (
                    <div>
                        <div className="space-y-4">
                            <div>
                                <p className="text-sm text-slate-400">Name</p>
                                <p className="font-medium text-slate-800">{profile.name}</p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-400">Email</p>
                                <p className="font-medium text-slate-800">{profile.email}</p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-400">Occupation</p>
                                <p className="font-medium text-slate-800">{profile.occupation}</p>
                            </div>
                        </div>

                        <button
                            onClick={() => setIsEditing(true)}
                            className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
                        >
                            Edit Profile
                        </button>
                    </div>
                )}
            </div>
        </main>
    );
}

export default Profile;
