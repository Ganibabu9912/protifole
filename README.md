# Portfolio Backend API

A comprehensive Node.js/Express backend API for portfolio websites with MySQL database integration, featuring contact form management, project showcase, analytics tracking, and admin authentication.

## 🚀 Features

- **Contact Form Management**: Handle contact form submissions with email notifications
- **Project Showcase**: CRUD operations for portfolio projects with categories and features
- **Analytics Tracking**: Comprehensive visitor analytics and engagement metrics
- **Admin Authentication**: Secure JWT-based authentication system
- **Email Integration**: Automated email sending with Nodemailer
- **File Upload**: Support for project images and file uploads
- **Rate Limiting**: Protection against abuse with configurable rate limits
- **Security**: Helmet.js security headers and input validation
- **MySQL Database**: Robust relational database with Sequelize ORM

## 📁 Project Structure

```
backend/
├── config/
│   ├── database.js      # MySQL/Sequelize configuration
│   └── email.js         # Nodemailer email configuration
├── middleware/
│   ├── auth.js          # JWT authentication middleware
│   ├── errorHandler.js  # Global error handling
│   └── validate.js      # Input validation middleware
├── models/
│   ├── Contact.js       # Contact form submissions model
│   ├── Project.js       # Portfolio projects model
│   └── Analytics.js     # Website analytics model
├── routes/
│   ├── contactRoutes.js # Contact form API endpoints
│   ├── projectRoutes.js # Project management API endpoints
│   ├── analyticsRoutes.js # Analytics tracking endpoints
│   └── authRoutes.js    # Authentication endpoints
├── uploads/             # File upload directory
├── config.env           # Environment variables
├── package.json         # Dependencies and scripts
├── server.js           # Main application entry point
├── setup.js            # Interactive setup script
└── README.md           # This file
```

## 🛠️ Installation

### Prerequisites

- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### Setup Instructions

1. **Clone and navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the setup script:**
   ```bash
   npm run setup
   ```
   This will guide you through configuring:
   - Server port and environment
   - MySQL database credentials
   - Gmail email settings
   - JWT secret key

4. **Create MySQL database:**
   ```sql
   CREATE DATABASE portfolio_db;
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```

## 📧 Email Setup

To enable email functionality:

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate an App Password**:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
3. **Use the app password** in the setup script (not your regular Gmail password)

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication:

- **Login**: `POST /api/auth/login`
- **Protected Routes**: Require `Authorization: Bearer <token>` header
- **Token Expiry**: 30 days (configurable)

### Default Admin Credentials
- Username: `admin`
- Password: `password`

**Important**: Change these credentials after first login!

## 📊 API Endpoints

### Contact Form
- `POST /api/contact` - Submit contact form (public)
- `GET /api/contact` - Get all submissions (admin)
- `GET /api/contact/stats` - Get contact statistics (admin)
- `PUT /api/contact/:id/read` - Mark as read (admin)
- `PUT /api/contact/:id/replied` - Mark as replied (admin)

### Projects
- `GET /api/projects` - Get all published projects (public)
- `GET /api/projects/featured` - Get featured projects (public)
- `GET /api/projects/:id` - Get specific project (public)
- `POST /api/projects` - Create new project (admin)
- `PUT /api/projects/:id` - Update project (admin)
- `DELETE /api/projects/:id` - Delete project (admin)

### Analytics
- `POST /api/analytics/pageview` - Track page view (public)
- `POST /api/analytics/interaction` - Track user interaction (public)
- `GET /api/analytics/overview` - Get analytics overview (admin)
- `GET /api/analytics/realtime` - Get real-time stats (admin)

### Authentication
- `POST /api/auth/login` - Admin login (public)
- `GET /api/auth/me` - Get current user (admin)
- `PUT /api/auth/change-password` - Change password (admin)
- `POST /api/auth/logout` - Logout (admin)

## 🗄️ Database Schema

### Contacts Table
- `id` (Primary Key)
- `name`, `email`, `subject`, `message`
- `ipAddress`, `userAgent`
- `status` (new, read, replied, archived)
- `emailSent`, `tags`, `notes`
- `createdAt`, `updatedAt`

### Projects Table
- `id` (Primary Key)
- `title`, `description`, `technologies` (JSON)
- `category` (web, mobile, desktop, api, other)
- `image`, `demoUrl`, `githubUrl`
- `features`, `challenges`, `solutions` (JSON)
- `status` (draft, published, archived)
- `isFeatured`, `isPublic`, `priority`
- `views`, `likes`, `comments` (JSON)
- `startDate`, `endDate`
- `createdAt`, `updatedAt`

### Analytics Table
- `id` (Primary Key)
- `ipAddress`, `userAgent`, `sessionId`
- `visitDate`, `visitDuration`
- `pageViews`, `interactions` (JSON)
- `deviceType`, `browser`, `os`
- `contactFormViews`, `contactFormSubmissions`
- `projectViews`, `conversions` (JSON)
- `isBounce`, UTM parameters
- `createdAt`, `updatedAt`

## ⚙️ Configuration

### Environment Variables

```env
# Server
PORT=5000
NODE_ENV=development

# MySQL Database
DB_HOST=localhost
DB_PORT=3306
DB_NAME=portfolio_db
DB_USER=root
DB_PASSWORD=your_password
DB_DIALECT=mysql

# Email (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=your_email@gmail.com

# JWT
JWT_SECRET=your_secret_key
JWT_EXPIRE=30d

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100

# CORS
CORS_ORIGIN=http://localhost:3000

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

## 🔒 Security Features

- **Rate Limiting**: Prevents abuse with configurable limits
- **Input Validation**: Comprehensive validation using express-validator
- **Security Headers**: Helmet.js for security headers
- **CORS Protection**: Configurable cross-origin resource sharing
- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs for password security
- **SQL Injection Protection**: Sequelize ORM with parameterized queries

## 📈 Analytics Features

- **Visitor Tracking**: IP, user agent, session management
- **Page Views**: Track which pages visitors view
- **User Interactions**: Click tracking, form submissions
- **Device Analytics**: Browser, OS, device type detection
- **Conversion Tracking**: Contact form submissions, project views
- **Real-time Stats**: Active sessions, today's visits
- **Bounce Rate**: Track single-page visits
- **UTM Tracking**: Campaign and source attribution

## 🚀 Deployment

### Production Setup

1. **Environment Variables**: Set `NODE_ENV=production`
2. **Database**: Use production MySQL instance
3. **Email**: Configure production email settings
4. **Security**: Use strong JWT secret and secure passwords
5. **SSL**: Enable HTTPS in production
6. **Process Manager**: Use PM2 or similar for process management

### Docker Deployment

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## 📝 API Documentation

### Request/Response Examples

#### Contact Form Submission
```javascript
// POST /api/contact
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "I'm interested in your work..."
}

// Response
{
  "success": true,
  "message": "Contact form submitted successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Project Inquiry",
    "status": "new",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

#### Project Creation
```javascript
// POST /api/projects (Admin only)
{
  "title": "E-commerce Platform",
  "description": "A full-stack e-commerce solution...",
  "technologies": ["React", "Node.js", "MySQL"],
  "category": "web",
  "demoUrl": "https://demo.example.com",
  "githubUrl": "https://github.com/user/project",
  "isFeatured": true
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the API documentation
- Review the configuration guide

## 🔄 Updates

### Version 1.0.0
- Initial release with MySQL database
- Contact form management
- Project showcase functionality
- Analytics tracking
- Admin authentication
- Email integration
- File upload support

---

**Note**: This backend is designed to work with the React frontend portfolio. Make sure to configure CORS settings to match your frontend URL. 