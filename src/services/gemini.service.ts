import type { AIChat } from '../types';

const GEMINI_API_KEY_KEY = 'gemini_api_key';

export class GeminiService {
    private apiKey: string | null = null;

    constructor() {
        this.apiKey = localStorage.getItem(GEMINI_API_KEY_KEY);
    }

    setApiKey(key: string) {
        this.apiKey = key;
        localStorage.setItem(GEMINI_API_KEY_KEY, key);
    }

    getApiKey(): string | null {
        return this.apiKey;
    }

    async chat(message: string, history: AIChat[] = []): Promise<string> {
        if (!this.apiKey) {
            throw new Error('Gemini API Key not set. Please configure it in Settings.');
        }

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${this.apiKey}`;

        const contents = history.map(msg => ({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.content }]
        }));

        contents.push({
            role: 'user',
            parts: [{ text: message }]
        });

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ contents }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error?.message || 'Failed to fetch from Gemini API');
            }

            const data = await response.json();
            return data.candidates[0].content.parts[0].text;
        } catch (error) {
            console.error('Gemini API Error:', error);
            throw error;
        }
    }
}

export const geminiService = new GeminiService();
