import { useMutation } from "@tanstack/react-query";
import {
    registerUser,
    type RegisterUserRequest,
    type RegisterUserResponse,
} from "../api/userApi";

export const useRegisterUser = () => {
    return useMutation<RegisterUserResponse, unknown, RegisterUserRequest>({
        mutationFn: registerUser,
    });
};
