# Finance Backend System

## 📌 Overview
This project is a backend system for managing financial records with role-based access control. It allows users to create, view, update, and delete financial transactions while enforcing permissions based on user roles.

---

## 🚀 Features
- User authentication using JWT
- Role-based access control (Admin, Analyst, Viewer)
- Financial records CRUD operations
- Filtering records by type and category
- Secure API endpoints
- MongoDB database integration

---

## 🛠️ Tech Stack
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication

---

## 📂 Project Structure
- controllers/
- models/
- routes/
- middleware/
- config/

---

## 🔐 Roles
- Viewer: Read-only access
- Analyst: View + insights
- Admin: Full access

---

## 📡 API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login

### Records
- POST /api/records (Admin)
- GET /api/records (All)
- PUT /api/records/:id (Admin)
- DELETE /api/records/:id (Admin)

### Dashboard
- GET /api/dashboard/summary

---

## ⚙️ Setup

```bash
git clone <repo-link>
cd finance-backend
npm install
npm run dev
