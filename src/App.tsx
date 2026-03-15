import React, { useState, useEffect } from 'react';
import { Message, HistoryItem, ApiError } from './types';
import { apiService } from './api';
import { Bot, User, Send, Loader2, RefreshCw } from 'lucide-react';

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isNameSet, setIsNameSet] = useState(false);
  const [healthStatus, setHealthStatus] = useState<string>('');
  const [lastUserMessage, setLastUserMessage] = useState<string>('');

  useEffect(() => {
    checkHealth();
  }, []);

  const checkHealth = async () => {
    try {
      const health = await apiService.health();
      setHealthStatus(health.status);
    } catch (error) {
      setHealthStatus('error');
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date(),
      customerName: customerName || 'Customer'
    };

    const userHistoryItem: HistoryItem = {
      role: 'user',
      content: inputMessage
    };

    setMessages(prev => [...prev, userMessage]);
    setHistory(prev => [...prev, userHistoryItem]);
    setLastUserMessage(inputMessage);
    setInputMessage('');
    setIsLoading(true);

    try {
      const lastTenHistory = [...history, userHistoryItem].slice(-10);
      
      const response = await apiService.ask({
        message: inputMessage,
        customer_name: customerName || 'Customer',
        history: lastTenHistory
      });

      const agentMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.response,
        sender: 'agent',
        timestamp: new Date(),
        customerName: 'Nova'
      };

      const agentHistoryItem: HistoryItem = {
        role: 'assistant',
        content: response.response
      };

      setMessages(prev => [...prev, agentMessage]);
      setHistory(prev => [...prev, agentHistoryItem]);
      setLastUserMessage('');
    } catch (error) {
      const apiError = error as ApiError;
      let errorMessage: Message;
      
      if (apiError.type === 'rate_limit') {
        errorMessage = {
          id: (Date.now() + 1).toString(),
          text: 'Nova is a bit overwhelmed right now — please wait a few seconds and try again.',
          sender: 'error',
          timestamp: new Date(),
          customerName: 'Nova',
          isError: true,
          canRetry: true,
          retryMessage: lastUserMessage
        };
      } else if (apiError.type === 'auth_error' || apiError.type === 'server_error') {
        errorMessage = {
          id: (Date.now() + 1).toString(),
          text: `${apiError.detail}. Please contact support if this issue persists.`,
          sender: 'error',
          timestamp: new Date(),
          customerName: 'Nova',
          isError: true
        };
      } else if (apiError.type === 'network_error' || apiError.status === undefined) {
        errorMessage = {
          id: (Date.now() + 1).toString(),
          text: 'Could not reach Nova — please check your connection and make sure the server is running.',
          sender: 'error',
          timestamp: new Date(),
          customerName: 'Nova',
          isError: true
        };
      } else {
        errorMessage = {
          id: (Date.now() + 1).toString(),
          text: apiError.detail || 'An unexpected error occurred. Please try again.',
          sender: 'error',
          timestamp: new Date(),
          customerName: 'Nova',
          isError: true
        };
      }
      
      setMessages(prev => [...prev, errorMessage]);
      setLastUserMessage('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNameSubmit = () => {
    if (customerName.trim()) {
      setIsNameSet(true);
    }
  };

  const handleRetry = (retryMessage: string) => {
    setInputMessage(retryMessage);
    setTimeout(() => handleSendMessage(), 100);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isNameSet) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
              <Bot className="w-8 h-8 text-primary-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Nova Support</h1>
            <p className="text-gray-600">Your AI customer support assistant</p>
          </div>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                What's your name?
              </label>
              <input
                id="name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleNameSubmit()}
                placeholder="Enter your name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
                autoFocus
              />
            </div>
            <button
              onClick={handleNameSubmit}
              disabled={!customerName.trim()}
              className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200 font-medium"
            >
              Start Chat
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white flex">
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-primary-100 rounded-full">
                  <Bot className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">Nova Support</h1>
                  <p className="text-sm text-gray-500">AI Customer Assistant</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${healthStatus === 'ok' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className="text-sm text-gray-600">
                  {healthStatus === 'ok' ? 'Online' : 'Offline'}
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <div className="space-y-4">
            {messages.length === 0 && (
              <div className="text-center py-8">
                <Bot className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Hello {customerName}! How can I help you today?</p>
              </div>
            )}
            
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-2 max-w-lg ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${message.sender === 'user' ? 'bg-primary-600' : 'bg-gray-200'}`}>
                    {message.sender === 'user' ? (
                      <User className="w-5 h-5 text-white" />
                    ) : (
                      <Bot className="w-5 h-5 text-gray-600" />
                    )}
                  </div>
                  <div className={`message-bubble ${
                    message.sender === 'user' ? 'user-message' : 
                    message.sender === 'error' ? 
                    (message.canRetry ? 'rate-limit-message' : 'error-message') : 
                    'agent-message'
                  }`}>
                    <p className="text-sm">{message.text}</p>
                    {message.canRetry && (
                      <button
                        onClick={() => handleRetry(message.retryMessage!)}
                        className="mt-2 flex items-center space-x-1 text-xs bg-amber-600 text-white px-2 py-1 rounded hover:bg-amber-700 transition-colors"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>Retry</span>
                      </button>
                    )}
                    <p className="text-xs mt-1 opacity-70">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2 max-w-lg">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gray-200">
                    <Bot className="w-5 h-5 text-gray-600" />
                  </div>
                  <div className="message-bubble agent-message">
                    <div className="flex items-center space-x-2">
                      <Loader2 className="w-4 h-4 animate-spin text-primary-600" />
                      <p className="text-sm text-gray-500">Nova is thinking...</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>

        <footer className="bg-white border-t border-gray-200 px-6 py-4">
          <div className="flex space-x-4">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              disabled={isLoading}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition disabled:opacity-50"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isLoading}
              className="bg-primary-600 text-white p-2 rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
