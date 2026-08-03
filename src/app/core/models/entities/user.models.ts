export interface UserResponse {
    authType: string;
    user: User;
}

export interface User {
    _id: string;
    email: string;
    name: string;
    role: UserRole.Admin | UserRole.User;
    isActive: boolean;
}
export enum UserRole {
    Admin = 'admin',
    User = 'user',
}
