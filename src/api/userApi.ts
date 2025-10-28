import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export interface RegisterUserRequest {
    email: string;
    password: string;
    username: string;
}

export interface RegisterUserResponse {
    message: string;
}

export const registerUser = async (
    data: RegisterUserRequest
): Promise<RegisterUserResponse> => {
    const res = await axios.post(`${BASE_URL}/user/register`, data);
    return res.data;
};
