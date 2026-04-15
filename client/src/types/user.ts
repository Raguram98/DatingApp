export type User = {
    id: string;
    email: string;
    displayName: string;
    token: string;
    imageUrl?: string;
}

export type loginCreds = {
    email: string;
    password: string;
}
export type registerCreds = {
    email: string;
    displayName: string;
    password: string;
}