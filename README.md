# 💰 MERN Financial Tracker

A comprehensive full-stack financial management application built with the MERN stack (MongoDB, Express.js, React, Node.js). Track your income and expenses with beautiful visualizations, secure authentication, and data export capabilities.

![Financial Tracker](https://img.shields.io/badge/MERN-Financial%20Tracker-blue)
![React](https://img.shields.io/badge/React-19.1.0-61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green)

## ✨ Features

### 🔐 Authentication & Security
- **User Registration & Login** - Secure account creation with email validation
- **Password Reset** - Email-based password recovery system
- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - bcryptjs for secure password storage
- **Profile Management** - Upload and manage profile pictures

### 📊 Financial Management
- **Income Tracking** - Add, view, and manage income sources with custom icons
- **Expense Tracking** - Categorize and track expenses with visual indicators
- **Real-time Dashboard** - Comprehensive overview of financial health
- **Balance Calculation** - Automatic calculation of total balance (Income - Expenses)

### 📈 Data Visualization
- **Interactive Charts** - Multiple chart types using Recharts library
  - Pie charts for financial overview
  - Bar charts for expense/income breakdown
  - Line charts for trend analysis
- **Recent Transactions** - Quick view of latest financial activities
- **30/60 Days Analytics** - Historical data analysis with visualizations

### 📁 Data Export
- **Excel Export** - Download income and expense data as Excel files
- **Data Backup** - Export functionality for data portability

### 🎨 User Experience
- **Responsive Design** - Mobile-first design with Tailwind CSS
- **Dark/Light Theme** - Theme context for user preference
- **Modern UI** - Clean, intuitive interface with React Icons
- **Toast Notifications** - User feedback with react-hot-toast
- **Emoji Picker** - Custom icons for transactions

## 🛠️ Technology Stack

### Frontend
- **React 19.1.0** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **Tailwind CSS 4.1.11** - Utility-first CSS framework
- **React Router DOM 7.7.0** - Client-side routing
- **Recharts 3.1.0** - Data visualization library
- **Axios 1.10.0** - HTTP client for API calls
- **React Icons 5.5.0** - Icon library
- **Moment.js 2.30.1** - Date manipulation
- **Emoji Picker React 4.13.2** - Emoji selection component

### Backend
- **Node.js** - JavaScript runtime
- **Express.js 5.1.0** - Web application framework
- **MongoDB 8.16.4** - NoSQL database with Mongoose ODM
- **JWT (jsonwebtoken 9.0.2)** - Authentication tokens
- **bcryptjs 3.0.2** - Password hashing
- **Multer 2.0.2** - File upload handling
- **Nodemailer 7.0.5** - Email service
- **XLSX 0.18.5** - Excel file generation
- **CORS 2.8.5** - Cross-origin resource sharing

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/mern-fin-tracker.git
   cd mern-fin-tracker
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Configuration**
   
   Create a `.env` file in the `backend` directory:
   ```env
   MONGO_URI=mongodb://localhost:27017/fin-tracker
   JWT_SECRET=your_jwt_secret_key
   PORT=8000
   CLIENT_URL=http://localhost:3000
   
   # Email Configuration (for password reset)
   EMAIL_SERVICE=gmail
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=your_app_password
   ```

5. **Start the Application**
   
   **Terminal 1 - Backend:**
   ```bash
   cd backend
   npm run dev
   ```
   
   **Terminal 2 - Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

6. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000

## 📱 Application Structure

```
mern-fin-tracker/
├── backend/
│   ├── config/
│   │   └── db.js              # Database connection
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   ├── dashboardController.js # Dashboard data
│   │   ├── expenseController.js   # Expense management
│   │   └── incomeController.js    # Income management
│   ├── middleware/
│   │   ├── authMiddleware.js  # JWT verification
│   │   └── uploadMiddleware.js # File upload handling
│   ├── models/
│   │   ├── User.js           # User schema
│   │   ├── Income.js         # Income schema
│   │   └── Expense.js        # Expense schema
│   ├── routes/
│   │   ├── authRoutes.js     # Authentication routes
│   │   ├── dashboardRoutes.js # Dashboard routes
│   │   ├── expenseRoutes.js  # Expense routes
│   │   └── incomeRoutes.js   # Income routes
│   ├── utils/
│   │   └── emailService.js   # Email functionality
│   └── server.js             # Express server setup
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Cards/        # Reusable card components
│   │   │   ├── Charts/       # Chart components
│   │   │   ├── Dashboard/    # Dashboard widgets
│   │   │   ├── Expense/      # Expense management
│   │   │   ├── Income/       # Income management
│   │   │   ├── Inputs/       # Form components
│   │   │   └── Layouts/      # Layout components
│   │   ├── context/
│   │   │   ├── themeContext.jsx # Theme management
│   │   │   └── userContext.jsx  # User state
│   │   ├── hooks/
│   │   │   └── useUserAuth.jsx  # Authentication hook
│   │   ├── pages/
│   │   │   ├── Auth/         # Authentication pages
│   │   │   └── Dashboard/    # Main application pages
│   │   └── utils/
│   │       ├── apiPaths.js   # API endpoint definitions
│   │       ├── axiosInstance.js # HTTP client setup
│   │       └── helper.js     # Utility functions
│   └── package.json
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `GET /api/v1/auth/getUser` - Get user information
- `POST /api/v1/auth/forgot-password` - Request password reset
- `POST /api/v1/auth/reset-password` - Reset password with token
- `GET /api/v1/auth/verify-reset-token/:token` - Verify reset token
- `POST /api/v1/auth/upload-image` - Upload profile picture

### Dashboard
- `GET /api/v1/dashboard` - Get dashboard data (totals, recent transactions, charts data)

### Income Management
- `POST /api/v1/income/add` - Add new income entry
- `GET /api/v1/income/get` - Get all income entries
- `DELETE /api/v1/income/:id` - Delete income entry
- `GET /api/v1/income/downloadexcel` - Download income data as Excel

### Expense Management
- `POST /api/v1/expense/add` - Add new expense entry
- `GET /api/v1/expense/get` - Get all expense entries
- `DELETE /api/v1/expense/:id` - Delete expense entry
- `GET /api/v1/expense/downloadexcel` - Download expense data as Excel

## 🎯 Key Features Explained

### Dashboard Analytics
- **Total Balance**: Calculated as Total Income - Total Expenses
- **Recent Transactions**: Latest 5 transactions across income and expenses
- **Financial Overview**: Pie chart showing balance, income, and expense distribution
- **Last 30 Days**: Expense trend analysis with bar charts
- **Last 60 Days**: Income analysis with pie chart breakdown

### Data Models
- **User**: Full name, email, hashed password, profile image, reset tokens
- **Income**: User reference, source, amount, date, custom icon
- **Expense**: User reference, category, amount, date, custom icon

### Security Features
- Password hashing with bcryptjs (salt rounds: 10)
- JWT tokens for session management
- Password reset with secure token generation
- CORS configuration for cross-origin requests
- Input validation and sanitization

## 🚀 Deployment

### Backend Deployment (Heroku/Railway/DigitalOcean)
1. Set environment variables in your hosting platform
2. Ensure MongoDB Atlas connection string is configured
3. Deploy the backend directory

### Frontend Deployment (Vercel/Netlify)
1. Build the frontend: `npm run build`
2. Update API base URL in `frontend/src/utils/apiPaths.js`
3. Deploy the `dist` folder or connect your repository

### Environment Variables for Production
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/fin-tracker
JWT_SECRET=your_production_jwt_secret
PORT=5000
CLIENT_URL=https://your-frontend-domain.com
EMAIL_SERVICE=gmail
EMAIL_USER=your_production_email@gmail.com
EMAIL_PASSWORD=your_production_app_password
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - Frontend library
- [Express.js](https://expressjs.com/) - Backend framework
- [MongoDB](https://www.mongodb.com/) - Database
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Recharts](https://recharts.org/) - Data visualization
- [React Icons](https://react-icons.github.io/react-icons/) - Icon library

---

⭐ **Star this repository if you found it helpful!**
