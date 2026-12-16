import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/users`;

export async function getUsers() {
    const response = await axios.get(API_URL);
    return response.data;
}

export async function createUser(userData) {
    const response = await axios.post(API_URL, userData);
    return response.data;
}

export async function updateUser(userId, userData) {
    const response = await axios.patch(
        `${API_URL}/${userId}`,
        userData
    );

    return response.data;
}

export async function deleteUser(userId) {
    const response = await axios.delete(
        `${API_URL}/${userId}`
    );

    return response.data;
}