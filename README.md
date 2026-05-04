# AI Expense Tracker

An intelligent expense tracking application built with Node.js, designed to help users manage their finances effectively through intuitive data visualization and categorization.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Data Flow](#data-flow)
- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Contributing](#contributing)
- [License](#license)

## Features

- **User Authentication**: Secure login and registration with support for local, Google, and Facebook OAuth
- **Expense Management**: Add, edit, delete, and categorize expense records
- **Budget Tracking**: Set personal budgets and monitor spending against limits
- **Data Visualization**: Interactive charts powered by Chart.js for expense analysis
- **Category Management**: Pre-seeded categories with icons for easy organization
- **File Uploads**: Avatar uploads with Imgur integration
- **Responsive Design**: Mobile-friendly interface
- **Session Management**: Redis-backed sessions for scalability

## Tech Stack

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **Passport.js**: Authentication middleware
- **Redis**: Session store
- **bcryptjs**: Password hashing

### Frontend
- **Handlebars**: Templating engine
- **Chart.js**: Data visualization library
- **CSS3**: Styling
- **JavaScript (ES6+)**: Client-side scripting

### Development Tools
- **Nodemon**: Development server with auto-restart
- **Dotenv**: Environment variable management
- **Connect-Flash**: Flash message middleware
- **Method-Override**: HTTP method override for RESTful routing

## System Architecture

The application follows the **MVC (Model-View-Controller)** architectural pattern:

```
├── Models/          # Data models (User, Record, Category)
├── Views/           # Handlebars templates
├── Controllers/     # Business logic
├── Routes/          # URL routing
├── Middleware/      # Authentication & utilities
├── Config/          # Database & Passport configuration
├── Utils/           # Helper functions
└── Public/          # Static assets (CSS, JS, images)
```

### Key Components

- **Models**: Define data schemas and relationships
  - `User`: User accounts with authentication details
  - `Record`: Individual expense entries
  - `Category`: Expense categories with icons

- **Controllers**: Handle HTTP requests and responses
  - `userController`: User management
  - `recordController`: Expense record operations

- **Routes**: Define API endpoints and middleware
  - Modular routing for different features
  - Authentication middleware protection

## Data Flow

1. **User Registration/Login**
   - User submits credentials or OAuth
   - Passport authenticates and creates session
   - User data stored in MongoDB

2. **Expense Entry**
   - User fills expense form
   - Data validated and stored as Record
   - Associated with User and Category

3. **Data Retrieval**
   - Controllers query MongoDB via Mongoose
   - Data processed and formatted
   - Rendered in Handlebars templates

4. **Visualization**
   - Records aggregated by category/date
   - Chart.js renders interactive charts
   - Real-time updates on dashboard

5. **Budget Monitoring**
   - User budget compared against total expenses
   - Alerts displayed via flash messages

## Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB
- Redis (for production)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-expense-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   NODE_ENV=development
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/expense-tracker
   SESSION_SECRET=your-secret-key
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   FACEBOOK_APP_ID=your-facebook-app-id
   FACEBOOK_APP_SECRET=your-facebook-app-secret
   IMGUR_CLIENT_ID=your-imgur-client-id
   REDIS_ENDPOINT_URI=redis://localhost:6379
   REDIS_PASSWORD=your-redis-password
   ```

4. **Database Setup**
   ```bash
   # Start MongoDB
   mongod

   # Seed initial data
   npm run seed
   ```

5. **Start the Application**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

6. **Access the Application**
   Open `http://localhost:3000` in your browser

## Usage

### User Registration
1. Navigate to `/auth/register`
2. Fill in user details and set budget
3. Upload avatar or use default

### Managing Expenses
1. Login to access dashboard
2. Click "New Record" to add expenses
3. Select category, enter amount, date, merchant
4. View records on dashboard with charts

### Budget Tracking
- Set monthly budget in profile
- Monitor spending against budget
- Receive visual indicators of budget status

## API Endpoints

### Authentication
- `GET /auth/login` - Login page
- `POST /auth/login` - Process login
- `GET /auth/register` - Registration page
- `POST /auth/register` - Process registration
- `GET /auth/logout` - Logout

### Records
- `GET /records` - List all records
- `GET /records/new` - New record form
- `POST /records` - Create record
- `GET /records/:id/edit` - Edit record form
- `PUT /records/:id` - Update record
- `DELETE /records/:id` - Delete record

### Users
- `GET /users/profile` - User profile
- `GET /users/edit` - Edit profile form
- `PUT /users/:id` - Update profile

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.