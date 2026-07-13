export interface PreviewData {
	headers: string[];
	rows: Record<string, unknown>[];
}

export interface ChatMessage {
	id: string;
	role: 'user' | 'assistant';
	content: string;
}
