# Fiberix Frontend

Professional WiFi Management System Frontend - Built with React

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Backend API running (see backend README)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## 📁 Project Structure

```
frontend/
├── public/                 # Static files
│   ├── index.html         # Main HTML template
│   ├── manifest.json      # PWA manifest
│   ├── sw.js             # Service worker
│   └── robots.txt        # SEO configuration
├── src/
│   ├── components/        # Reusable components
│   ├── pages/            # Page components
│   ├── contexts/         # React contexts
│   ├── utils/            # Utility functions
│   ├── config/           # Configuration files
│   ├── App.js            # Main app component
│   ├── index.js          # Entry point
│   └── index.css         # Global styles
├── package.json          # Dependencies and scripts
└── tailwind.config.js    # Tailwind CSS configuration
```

## 🛠️ Development

### Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run analyze` - Analyze bundle size

### Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:4000/api
REACT_APP_ENVIRONMENT=development
REACT_APP_ENABLE_PWA=true
```

### Code Style

This project uses:
- ESLint for code linting
- Prettier for code formatting
- Tailwind CSS for styling

## 🏗️ Production Deployment

### Build Process

```bash
# Install dependencies
npm ci

# Build for production
npm run build

# The build folder contains production files
```

### Docker Deployment

```bash
# Build Docker image
docker build -t fiberix-frontend .

# Run container
docker run -p 80:80 fiberix-frontend
```

### Environment Configuration

Set these environment variables for production:

```env
REACT_APP_API_URL=https://api.fiberix.com/api
REACT_APP_ENVIRONMENT=production
REACT_APP_ENABLE_PWA=true
REACT_APP_ENABLE_ANALYTICS=true
```

## 🔧 Features

### Production-Ready Features

- ✅ **Error Boundaries** - Graceful error handling
- ✅ **Lazy Loading** - Code splitting for better performance
- ✅ **PWA Support** - Progressive Web App capabilities
- ✅ **SEO Optimized** - Meta tags and structured data
- ✅ **Security Headers** - XSS protection and content security
- ✅ **Performance Monitoring** - Web Vitals tracking
- ✅ **Service Worker** - Offline support and caching
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **Accessibility** - WCAG 2.1 compliance

### Performance Optimizations

- Code splitting with React.lazy()
- Service worker for caching
- Optimized bundle size
- Critical CSS inlining
- Image optimization
- Gzip compression

### Security Features

- HTTPS enforcement
- XSS protection headers
- Content Security Policy
- Secure cookie handling
- Input sanitization

## 📱 PWA Features

The application includes Progressive Web App features:

- **Offline Support** - Works without internet connection
- **App-like Experience** - Installable on mobile devices
- **Push Notifications** - Real-time updates
- **Background Sync** - Sync data when online

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- --testPathPattern=LoginPage
```

## 📊 Performance

### Bundle Analysis

```bash
npm run analyze
```

### Web Vitals

The app tracks Core Web Vitals:
- **LCP** (Largest Contentful Paint)
- **FID** (First Input Delay)
- **CLS** (Cumulative Layout Shift)

## 🔒 Security

### Best Practices Implemented

- Environment variable validation
- Input sanitization
- XSS protection
- CSRF protection
- Secure headers
- Content Security Policy

## 🚨 Error Handling

### Error Boundaries

The app includes error boundaries at multiple levels:
- Global error boundary in `index.js`
- Route-level error boundaries
- Component-level error handling

### Error Reporting

In production, errors are logged and can be sent to:
- Console (development)
- Error reporting service (production)

## 📈 Monitoring

### Health Check

Access `/health` endpoint for application health status.

### Performance Monitoring

Web Vitals are automatically tracked and can be sent to:
- Google Analytics
- Custom analytics service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is proprietary software. All rights reserved.

## 🆘 Support

For support, contact the development team or create an issue in the repository. 