# Nova Customer Support Frontend

A modern React frontend for the Nova AI Customer Support Agent. This application provides a clean, intuitive interface for customers to interact with Nova, an AI-powered support assistant.

## Features

- **Real-time Chat Interface**: Clean messaging interface with user and agent message differentiation
- **Customer Name Collection**: Personalized experience by collecting customer names upfront
- **Health Status Monitoring**: Shows connection status to the Nova API
- **Loading States**: Visual feedback during API calls
- **Error Handling**: Graceful error handling with user-friendly messages
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Built with TailwindCSS for a professional appearance

## Technology Stack

- **React 18** - UI framework with hooks
- **TypeScript** - Type safety and better development experience
- **Vite** - Fast build tool and development server
- **TailwindCSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons

## API Integration

The frontend integrates with the Nova API (http://localhost:8000):

- **POST /ask** - Send customer queries to Nova AI
- **GET /health** - Check API service status

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn
- Nova API server running on http://localhost:8000

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to http://localhost:3000

### Build for Production

```bash
npm run build
```

## Usage

1. **Enter Your Name**: When you first open the app, enter your name to personalize the experience
2. **Start Chatting**: Type your questions in the input field and press Enter or click Send
3. **View Responses**: Nova will respond with AI-generated answers based on the knowledge base
4. **Monitor Status**: The online/offline indicator shows your connection to the Nova API

## Project Structure

```
src/
├── components/     # React components
├── api.ts         # API service functions
├── types.ts       # TypeScript type definitions
├── App.tsx        # Main application component
├── main.tsx       # Application entry point
└── index.css      # Global styles with TailwindCSS
```

## Configuration

The API base URL is configured in `src/api.ts`. Update the `API_BASE_URL` constant if your Nova API is running on a different port or domain.

```typescript
const API_BASE_URL = 'http://localhost:8000';
```

## Development

The application uses Vite for fast development and building. Key commands:

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Error Handling

The application includes comprehensive error handling:

- Network errors are caught and displayed to users
- Loading states prevent duplicate requests
- Graceful fallback messages when the API is unavailable

## Browser Support

This application supports all modern browsers including:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
# support-agent-fe
