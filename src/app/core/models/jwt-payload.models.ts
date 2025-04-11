export interface JwtPayload {

    sub: number;
    email: string;
    exp: number;
    name : string;
    phone: string;
    gender?: 'male' | 'female';
    nationality ?: string;
    iat?: number;
    password?: string;
}
