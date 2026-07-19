export interface CompanionMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

export interface CompanionRequest {
    message: string;
    conversationHistory?: CompanionMessage[];
}

export interface CompanionResponse {
    message: string;
    error?: string;
}
