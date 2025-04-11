export interface User {
    id: number;
    email: string;
    name: string;
    phone: string;
    password?: string;
    gender?: 'male' | 'female' | undefined;
    nationality?: string;
}
