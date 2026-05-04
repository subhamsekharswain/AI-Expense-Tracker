# Development Guide

This guide helps developers set up and work on the AI Expense Tracker project.

## Project Structure

```
├── app.js                    # Application entry point
├── config/                   # Configuration files
│   ├── mongoose.js          # MongoDB connection
│   └── passport.js          # Passport authentication setup
├── controllers/              # Request handlers
│   ├── userController.js    # User-related logic
│   └── recordController.js  # Record-related logic
├── middleware/               # Express middleware
│   ├── auth.js              # Authentication middleware
│   ├── logger.js            # Request logging
│   ├── rateLimiter.js       # Rate limiting
│   └── security.js          # Security headers
├── models/                   # Database schemas
│   ├── user.js
│   ├── record.js
│   ├── category.js
│   └── seeds/               # Database seeders
├── routes/                   # API routes
│   ├── index.js
│   └── modules/
│       ├── auth.js          # Authentication routes
│       ├── home.js          # Home routes
│       ├── records.js       # Record routes
│       └── users.js         # User routes
├── services/                 # Business logic layer
│   ├── userService.js
│   ├── recordService.js
│   └── categoryService.js
├── utils/                    # Utility functions
│   ├── constants.js         # App constants
│   ├── errorHandler.js      # Error handling
│   ├── validators.js        # Input validation
│   ├── responseFormatter.js # Response formatting
│   ├── records.js           # Record utilities
│   └── handlebars-helper.js # Template helpers
├── views/                    # Handlebars templates
│   ├── layouts/
│   ├── partials/
│   └── users/
├── public/                   # Static files
│   ├── javascripts/         # Client-side scripts
│   ├── stylesheets/         # CSS files
│   └── photos/              # Images
└── tests/                    # Test files
```

## Setup Instructions

### Prerequisites
- Node.js v14+
- MongoDB
- Redis
- npm

### Installation Steps

1. **Clone Repository**
   ```bash
   git clone <repo-url>
   cd AI-Expense-Tracker
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment**
   ```bash
   cp .env.example .env
   # Edit .env with your values
   ```

4. **Start Services**
   ```bash
   # Using Docker (recommended)
   docker-compose up -d

   # Or manually start MongoDB and Redis
   mongod
   redis-server
   ```

5. **Seed Database**
   ```bash
   npm run seed
   ```

6. **Start Application**
   ```bash
   # Development
   npm run dev

   # Production
   npm start
   ```

## Development Workflow

### Making Changes

1. **Create Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make Changes**
   - Follow existing code style
   - Add tests for new features
   - Update documentation

3. **Commit Changes**
   ```bash
   git add .
   git commit -m "descriptive lowercase message"
   ```

4. **Push and Create PR**
   ```bash
   git push origin feature/your-feature-name
   ```

### Code Standards

- Use lowercase commit messages
- Write descriptive commit messages (50 chars max)
- Add comments for complex logic
- Use async/await over callbacks
- Handle errors properly

## Testing

```bash
# Run tests
npm test

# Run with coverage
npm run test:coverage
```

## Common Tasks

### Add New Feature

1. Create service in `services/`
2. Create controller logic in `controllers/`
3. Add routes in `routes/modules/`
4. Create tests in `tests/`
5. Update documentation

### Add New Endpoint

1. Create route in appropriate `routes/modules/` file
2. Implement controller method
3. Add service layer logic
4. Add input validation
5. Document in API_DOCUMENTATION.md

### Fix Bug

1. Create test that reproduces bug
2. Fix the bug
3. Ensure test passes
4. Commit with "fix: description" message

## Debugging

### Enable Debug Logs
```bash
DEBUG=expense-tracker:* npm run dev
```

### MongoDB Queries
Check `config/mongoose.js` for connection and query logging

### Passport Issues
Check `config/passport.js` for strategy configuration

## Deployment

### Using Docker
```bash
docker build -t expense-tracker .
docker run -p 3000:3000 --env-file .env expense-tracker
```

### Using Docker Compose
```bash
docker-compose up -d
```

### Manual Deployment
1. Ensure MongoDB and Redis are running
2. Install dependencies: `npm install --production`
3. Set environment variables
4. Run: `npm start`

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify network connectivity

### Redis Connection Error
- Ensure Redis is running
- Check REDIS_ENDPOINT_URI in .env
- Verify password (if needed)

### OAuth Errors
- Verify Client IDs and Secrets
- Check callback URLs match GitHub settings
- Ensure redirect URIs are correct

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Passport.js Documentation](https://www.passportjs.org/)
- [Mongoose Documentation](https://mongoosejs.com/)

## Contact

For questions or issues, please create a GitHub issue.
