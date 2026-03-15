export interface HistoryItem {
  role: 'user' | 'assistant';
  content: string;
}

export interface AskRequest {
  message: string;
  customer_name?: string;
  history?: HistoryItem[];
}

export interface AskResponse {
  response: string;
  customer: string;
  status: string;
}

export interface HealthResponse {
  status: string;
  agent: string;
  kb_sections: string[];
}

export interface ApiError {
  status: number;
  detail: string;
  type: 'rate_limit' | 'auth_error' | 'server_error' | 'network_error' | 'unknown';
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'agent' | 'error';
  timestamp: Date;
  customerName?: string;
  isError?: boolean;
  canRetry?: boolean;
  retryMessage?: string;
}
