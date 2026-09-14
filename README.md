# Smart Expense Tracker

A full-stack MERN application that helps users manage their personal finances by tracking expenses and income, setting budgets and savings goals, monitoring bills, and analyzing their overall financial health.

## Features

- 🔐 User Registration and Login
- 🔑 JWT-based Authentication
- 💰 Expense Management
- 💵 Income Management
- 📊 Expense Analytics and Charts
- 📈 Income vs Expense Analysis
- 🎯 Budget Tracker
- 💳 Bill Reminders
- 🏦 Savings Goal Tracker
- ❤️ Financial Health Score
- 🤖 AI Spending Insights
- 👤 User Profile Management
- 🖼️ Profile Picture Upload
- 🔒 Change Password
- 📱 Responsive User Interface

## Tech Stack

### Frontend
- React.js
- JavaScript
- Bootstrap
- CSS
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Multer

## Project Structure

```text
Smart-Expense-Tracker/
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── uploads/
│   ├── config/
│   ├── server.js
│   ├── package.json
│   └── ...
│
├── .gitignore
├── LICENSE
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following are installed on your system:

- Node.js
- npm
- MongoDB or MongoDB Atlas
- Git

### 1. Clone the Repository

git clone https://github.com/Prajakta-Kulkarni24/Smart-Expense-Tracker.git

Navigate to the project folder:

cd Smart-Expense-Tracker

### 2. Backend Setup

Navigate to the backend folder:

cd backend

Install backend dependencies:

npm install

Create a `.env` file inside the `backend` folder and add:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

Start the backend server:

npx nodemon server.js

The backend server will run on:

http://localhost:5000


### 3. Frontend Setup

Open a new terminal and navigate to the frontend folder:

cd Smart-Expense-Tracker/frontend

Install frontend dependencies:

npm install

Start the frontend application:

npm run dev

The frontend will run on the local URL provided by Vite in the terminal.


## Environment Variables

The backend requires the following environment variables:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

Do not upload your actual `.env` file to GitHub because it may contain sensitive information such as your MongoDB connection string and JWT secret.


## Application Flow

User
  ↓
Register / Login
  ↓
Dashboard
  ↓
Manage Income and Expenses
  ↓
Budget / Bills / Savings Goals
  ↓
Financial Analytics
  ↓
Financial Health Score
  ↓
AI Spending Insights


## Main Modules

### Authentication

Users can create an account and securely log in using JWT-based authentication.

### Expense Management

Users can add, edit, delete, and view their expenses.

### Income Management

Users can record and manage their income with details such as title, amount, category, date, and description.

### Budget Tracker

Users can set a budget and monitor their spending against the available budget.

### Bill Reminders

Users can add bills, track their due dates, mark bills as paid, and delete bills.

### Savings Goal Tracker

Users can create savings goals and monitor their progress toward the target amount.

### Financial Health Score

The application analyzes income, expenses, and balance to provide a financial health score.

### AI Spending Insights

The application provides spending insights based on the user's financial activity.

### Analytics

Interactive charts help users understand their spending patterns and compare income with expenses.


## Security

- JWT-based authentication
- Password hashing using bcryptjs
- Protected backend routes
- Environment variables for sensitive information
- `.env` excluded using `.gitignore`
- Secure user-specific financial data handling


## Future Enhancements

- Mobile application
- Email notifications for bills
- Advanced financial reports
- Exportable financial reports
- Improved AI-based financial recommendations
- Recurring expense and income support


## GitHub Repository

https://github.com/Prajakta-Kulkarni24/Smart-Expense-Tracker


## License

This project is licensed under the MIT License.
