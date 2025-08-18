# Node.js Admin Panel

A simple admin panel built with Node.js and TypeScript for managing users. It supports authentication, CRUD operations, and security features.

## Admin Panel Features

**What Admin Can Do:**
- Create, edit, delete, and view user profiles
- Find users by username, first name, last name
- Show with flexible pagination
- Use sorting options (by username, first name and birth date)
- Grant users admin role and authenticate by them admin account (feature)

## What's Inside

- **Backend**: Node.js + TypeScript + Express
- **Database**: PostgreSQL with Sequelize ORM
- **Frontend**: EJS templates with styling
- **Security**: server-side session management, bcrypt passwords, CSRF, XSS protection

## Quick Start

### 1. Install

```bash
npm install
```

### 2. Setup Environment

Create `.env` file:
```bash
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/users_admin
SESSION_SECRET=secret-session-key
NODE_ENV=development
```

Sequelize ORM supports Postgres, MySQL, MariaDB, SQLite and SQL Server, and [more](https://sequelize.org/) databases. I choose PostgreSQL.


### 3. Database Setup

#### Option A: Using Docker

```bash
# Start PostgreSQL with Docker
docker-compose up -d postgres
```
Database will be automatically initialized with sample data (from database.sql)

#### Option B: Local PostgreSQL

If you have PostgreSQL installed locally:

```bash
# Make sure PostgreSQL is running
pg_isready -U postgres

# Create database and load data
psql -U postgres -c "CREATE DATABASE users_admin;"
psql -U postgres -d users_admin -f database.sql
```


### 4. Start the Application

```bash
# Development mode
npm run dev

# Production mode
npm run build
npm start
```

### 5. Open Your Browser

Go to: http://localhost:3000 (or your custom PORT from .env)

## Login Credentials

The database comes with sample users:

**Admin Account:**
- Username: `admin`
- Password: `password123`

**Regular Users:**
- 50 random entries
