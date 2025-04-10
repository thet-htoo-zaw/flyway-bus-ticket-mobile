import { User } from "./user.models";

export interface AuthResponse {
    accessToken: string;
    user: User;
}
