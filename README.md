# MERN Authentication System

A full-stack authentication system built with MongoDB, Express.js, React, and Node.js featuring modern UI design and comprehensive authentication features.

## 🚀 Features

### Frontend

- **Modern UI Design**: Clean, glassmorphism design with custom color palette
- **Responsive Layout**: Mobile-friendly responsive design
- **Authentication Pages**: Login, Signup, Password Reset with multi-step flow
- **Real-time Notifications**: Toast notifications for user feedback
- **Form Validation**: Client-side validation with error handling
- **Loading States**: Visual feedback for async operations

### Backend

- **User Registration & Login**: Secure authentication with JWT
- **Email Verification**: OTP-based email verification system
- **Password Reset**: Secure password reset via email OTP
- **Cookie-based Sessions**: Secure HTTP-only cookies
- **Input Validation**: Server-side validation and sanitization
- **Error Handling**: Comprehensive error handling and logging

## 🎨 Design System

### Color Palette

- **Primary**: #6C698D
- **Secondary**: #D4D2D5  
- **Accent**: #BFAFA6
- **Muted**: #AA968A
- **Dark**: #6E6A6F

### Technologies Used

#### Frontend Modules

- React 19.1.1
- Vite (Build tool)
- Tailwind CSS v4
- React Toastify (Notifications)
- Axios (HTTP client)
- Lucide React (Icons)

#### Backend Modules

- Node.js with Express.js
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing
- Nodemailer for email services
- Cookie Parser for session management

## 🛠 Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- Gmail account (for email services)

### Backend Setup

1. Navigate to server directory:

```bash
cd server
```

1. Install dependencies:

```bash
npm install
```

1. Create `.env` file in server directory:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/mernauth
JWT_SECRET=your_jwt_secret_key_here
SENDER_EMAIL=your_gmail@gmail.com
SENDER_PASSWORD=your_app_password_here
```

1. Start the backend server:

```bash
npm run dev
```

Backend will run on `http://localhost:3000`

### Frontend Setup

1. Navigate to client directory:

```bash
cd mern-auth-client
```

1. Install dependencies:

```bash
npm install
```

1. Start the development server:

```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 🚀 Quick Start

Use the provided batch script to start both servers:

```bash
# From the root directory
start-servers.bat
```

This will open both backend and frontend in separate terminal windows.

## 📱 Usage

### User Registration

1. Click "Sign up" on the login page
2. Fill in name, email, and password
3. Submit the form
4. Check email for verification (if email service is configured)

### User Login

1. Enter email and password on login page
2. Click "Sign In"
3. Successful login will store authentication cookie

### Password Reset

1. Click "Forgot password?" on login page
2. Enter your email address
3. Check email for reset OTP
4. Enter OTP and new password
5. Password will be updated

## 🔧 API Endpoints

### Authentication Routes (`/api/auth`)

- `POST /register` - User registration
- `POST /login` - User login
- `POST /logout` - User logout
- `POST /send-verify-otp` - Send email verification OTP
- `POST /verify-account` - Verify email with OTP
- `POST /is-auth` - Check authentication status
- `POST /send-reset-otp` - Send password reset OTP
- `POST /reset-password` - Reset password with OTP

### User Routes (`/api/user`)

- `GET /profile` - Get user profile
- `PUT /profile` - Update user profile

## 🔒 Security Features

- **Password Hashing**: Bcrypt with salt rounds
- **JWT Tokens**: Secure token-based authentication
- **HTTP-Only Cookies**: Prevent XSS attacks
- **CORS Configuration**: Secure cross-origin requests
- **Input Validation**: Server-side validation
- **Rate Limiting**: Built-in Express rate limiting

## 🎯 Project Structure

```code
MernAuth/
├── server/                 # Backend
│   ├── config/            # Database & email config
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Authentication middleware
│   ├── models/           # MongoDB schemas
│   ├── route/            # API routes
│   └── server.js         # Entry point
├── mern-auth-client/      # Frontend
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── context/      # Context providers
│   │   ├── hooks/        # Custom hooks
│   │   └── services/     # API services
│   └── public/           # Static assets
└── start-servers.bat     # Quick start script
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📧 Email Configuration

To enable email features, configure Gmail App Password:

1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password
3. Use the App Password in your `.env` file

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env`

2. **Email Not Sending**
   - Verify Gmail App Password
   - Check SENDER_EMAIL and SENDER_PASSWORD in `.env`

3. **CORS Errors**
   - Ensure frontend URL is in CORS configuration
   - Check if both servers are running

## 📄 License

This project is licensed under the MIT License.
