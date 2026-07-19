export interface User {
    id: string;
    email: string;
    name: string;
    selectedAssistant?: 'voyager' | 'skye';
    archetype?: string;
    bio?: string;
    avatar?: string;
    trips?: string[]; // IDs of trips
    createdAt: string;
}

export interface AuthCredentials {
    email: string;
    password: string;
}

export interface SignUpCredentials extends AuthCredentials {
    name: string;
}
