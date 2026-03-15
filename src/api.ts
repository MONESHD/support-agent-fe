import { AskRequest, AskResponse, HealthResponse, ApiError } from './types';

const API_BASE_URL = 'http://localhost:8000';

export const apiService = {
  async ask(request: AskRequest): Promise<AskResponse> {
    const response = await fetch(`${API_BASE_URL}/ask`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      let detail = 'Unknown error occurred';
      try {
        const errorData = await response.json();
        detail = errorData.detail || detail;
      } catch {
        // If JSON parsing fails, use default error message
      }
      
      const error: ApiError = {
        status: response.status,
        detail,
        type: this.getErrorType(response.status)
      };
      
      throw error;
    }

    return response.json();
  },

  async health(): Promise<HealthResponse> {
    const response = await fetch(`${API_BASE_URL}/health`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  },

  getErrorType(status: number): ApiError['type'] {
    if (status === 429) return 'rate_limit';
    if (status === 401) return 'auth_error';
    if (status >= 500) return 'server_error';
    return 'unknown';
  }
};
