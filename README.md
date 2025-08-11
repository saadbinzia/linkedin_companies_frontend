# Frontend - Vue.js Application

This is the frontend application built with Vue.js for the Location Scraping application.

## Features

- Modern Vue.js 3 with Composition API
- Vite for fast development and building
- Axios for API communication
- Environment configuration
- Proxy configuration for backend communication
- Responsive design

## Installation

```bash
npm install
```

## Environment Setup

Copy the environment example file and configure your variables:

```bash
cp env.example .env
```

### Environment Variables

- `VITE_APP_TITLE`: Application title (default: Location Scraping App)
- `VITE_API_BASE_URL`: Backend API URL (default: http://localhost:3001)
- `VITE_API_TIMEOUT`: API request timeout in milliseconds (default: 10000)
- `VITE_DEV_SERVER_PORT`: Development server port (default: 3000)
- `VITE_DEV_SERVER_HOST`: Development server host (default: localhost)
- `VITE_ENABLE_DEBUG`: Enable debug mode (default: true)
- `VITE_ENABLE_LOGGING`: Enable API logging (default: true)

## Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run serve` - Alias for preview
- `npm run lint` - Run linter

## Project Structure

```
src/
├── components/     # Vue components
├── services/      # API services
│   └── api.js    # Axios configuration and API methods
├── App.vue        # Main application component
└── main.js        # Application entry point
```

## API Communication

The frontend communicates with the NestJS backend through the `apiService` in `src/services/api.js`. The service includes:

- Automatic request/response logging
- Error handling
- Timeout configuration
- Health check endpoint
- Generic CRUD methods

## URLs

- **Development**: http://localhost:3000
- **Backend API**: http://localhost:3001 (configured via proxy)

## Proxy Configuration

The Vite development server is configured with a proxy to forward API requests to the backend:

- `/api/*` → `http://localhost:3001/*`

This allows seamless API communication during development.
