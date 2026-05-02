# 💰 Expense Tracker

A full-stack **Expense Tracker** web application built with **React.js** (frontend) and **Spring Boot** (backend), allowing users to register, log in, add expenses by category, and visualize spending with a pie chart dashboard.

---

## 🚀 Live Demo

> Frontend: [Deployed on Vercel](#) &nbsp;|&nbsp; Backend: [Deployed on Render](#)

---

## 📸 Screenshots

> *(Add screenshots of Login, Signup, and Dashboard here)*

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React.js 19 | UI Framework |
| React Router DOM v7 | Client-side routing |
| Axios | HTTP requests to backend |
| Chart.js + react-chartjs-2 | Pie chart visualization |
| Vite | Build tool & dev server |

### Backend
| Technology | Purpose |
|---|---|
| Java 17 | Programming language |
| Spring Boot 3.2 | Backend framework |
| Spring Data JPA + Hibernate | ORM & database access |
| MySQL | Relational database |
| Lombok | Boilerplate reduction |
| Maven | Build & dependency management |

---

## ✨ Features

- 🔐 **User Authentication** — Signup & Login with email/password
- ➕ **Add Expenses** — Track expenses with description, category, amount, and date
- 📋 **Expense List** — View all expenses per logged-in user
- 🥧 **Pie Chart Dashboard** — Visual breakdown of spending by category
- 💵 **Total Spent** — Real-time total calculation across all expenses
- 🌐 **CORS Enabled** — Frontend and backend run on separate ports seamlessly

---

## 📁 Project Structure

```
expense-tracker/
├── backend/
│   └── src/
│       └── main/
│           ├── java/com/example/expenses/
│           │   ├── controller/
│           │   │   ├── AuthController.java      # Signup & Login APIs
│           │   │   └── ExpenseController.java   # Add & Fetch Expense APIs
│           │   ├── model/
│           │   │   ├── User.java                # User entity
│           │   │   └── Expense.java             # Expense entity
│           │   ├── repository/
│           │   │   ├── UserRepository.java
│           │   │   └── ExpenseRepository.java
│           │   └── ExpenseApplication.java      # Main entry point
│           └── resources/
│               └── application.properties       # DB config
│
└── frontend/
    └── src/
        ├── components/
        │   ├── Login.jsx                        # Login form
        │   ├── Signup.jsx                       # Signup form
        │   ├── AddExpenseForm.jsx               # Add new expense
        │   └── ExpenseList.jsx                  # Display expense list
        ├── Dashboard.jsx                        # Main dashboard with charts
        ├── App.jsx                              # Root component & routing
        └── main.jsx                             # Entry point
```

---

## ⚙️ Getting Started

### Prerequisites

- Java 17+
- Node.js 18+
- MySQL 8+
- Maven 3.8+

---

### 🗄️ Database Setup

1. Open MySQL and run:

```sql
CREATE DATABASE expenses_db;
```

2. Tables are auto-created by Hibernate on first run (`ddl-auto=update`).

---

### 🔧 Backend Setup

1. Navigate to the backend folder:

```bash
cd backend
```

2. Open `src/main/resources/application.properties` and update your MySQL credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/expenses_db
spring.datasource.username=your_mysql_username
spring.datasource.password=your_mysql_password
```

3. Build and run the Spring Boot application:

```bash
mvn spring-boot:run
```

Backend runs on: **http://localhost:8080**

---

### 🎨 Frontend Setup

1. Navigate to the frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

Frontend runs on: **http://localhost:5173**

---

## 📡 API Endpoints

### Auth — `/api/auth`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| POST | `/api/auth/signup` | Register new user | `{ "email": "", "password": "" }` |
| POST | `/api/auth/login` | Login user | `{ "email": "", "password": "" }` |

### Expenses — `/api/expenses`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| POST | `/api/expenses` | Add new expense | `{ "email": "", "description": "", "category": "", "amount": 0.0, "date": "" }` |
| GET | `/api/expenses/{email}` | Get all expenses by user email | — |

---

## 🗃️ Database Schema

### `users` table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT (PK) | Auto-generated ID |
| email | VARCHAR | User email (unique) |
| password | VARCHAR | User password |

### `expense` table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT (PK) | Auto-generated ID |
| email | VARCHAR | Owner's email |
| description | VARCHAR | Expense description |
| category | VARCHAR | Category (Food, Travel, etc.) |
| amount | DOUBLE | Expense amount |
| date | VARCHAR | Date of expense |

---

## 🔮 Future Improvements

- [ ] JWT-based secure authentication
- [ ] Password hashing (BCrypt)
- [ ] Delete & Edit expense functionality
- [ ] Monthly budget limits & alerts
- [ ] Export expenses as CSV/PDF
- [ ] Mobile responsive UI

---

## 👨‍💻 Author

**Karan G**
- 📧 karanganesan324@gmail.com
- 🐙 [GitHub](https://github.com/karan0313)


---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).