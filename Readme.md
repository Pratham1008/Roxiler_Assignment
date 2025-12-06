# 🚀 Store Rating Platform

**Roxiler Fullstack Challenge**

A full-stack web application that allows users to submit **ratings (1–5)** for registered stores. The system supports **role-based authentication**, a unified login system, admin management features, and a modern responsive UI.

---

## 🛠️ Tech Stack

### Backend

* Node.js
* Express.js
* Sequelize ORM
* PostgreSQL (Neon)

### Frontend

* React 19
* TypeScript
* Tailwind CSS
* shadcn/ui

### Authentication & Security

* JWT-based authentication (7-day expiry)
* bcrypt password hashing
* Role-Based Access Control (RBAC)
* CORS configuration
* Secure HTTP headers
* SQL injection protection via ORM

### Validation

* express-validator
* Zod

---

## 📁 Project Structure

```
store-rating-platform/
├── backend/                    
│   ├── controllers/            
│   ├── middleware/             
│   ├── models/                 
│   ├── routes/                
│   ├── config/                
│   ├── .env
│   └── server.js
├── frontend/                   
│   ├── src/
│   │   ├── components/ui/      
│   │   ├── pages/             
│   │   ├── services/           
│   │   ├── contexts/          
│   │   └── types/              
│   ├── .env
│   └── tailwind.config.js
└── README.md
```

---

## 👥 User Roles

1. **System Administrator**
2. **Normal User**
3. **Store Owner**

All users authenticate via a **single login system**, with permissions determined by their role.

---

## 🎯 Functional Requirements

### 👑 System Administrator

* Can add:

    * New stores
    * Normal users
    * Admin users
* Has access to an **Admin Dashboard** displaying:

    * Total number of users
    * Total number of stores
    * Total number of submitted ratings
* Can create users with the following fields:

    * Name
    * Email
    * Password
    * Address
* Can view a list of all stores with:

    * Store Name
    * Email
    * Address
    * Overall Rating
* Can view a list of all users (admin & normal) with:

    * Name
    * Email
    * Address
    * Role
* Can view detailed information of each user

    * If user is a Store Owner, store rating is also shown
* Can filter and sort **all listings** by:

    * Name
    * Email
    * Address
    * Role
* Can log out

---

### 👤 Normal User

* Can sign up and log in
* Signup form collects:

    * Name
    * Email
    * Address
    * Password
* Can update password after login
* Can view a list of all registered stores
* Can search stores by:

    * Name
    * Address
* Store listing displays:

    * Store Name
    * Store Address
    * Overall Rating
    * User’s submitted rating
* Can submit ratings (1–5) for stores
* Can modify previously submitted ratings
* Can log out

---

### 🏪 Store Owner

* Can log in
* Can update password after login
* Store dashboard allows:

    * Viewing all users who rated the store
    * Viewing the average store rating
    * Viewing total number of ratings
* Can log out

---

## 📋 API Endpoints

| Method | Endpoint              | Authentication | Role        | Description             |
| ------ | --------------------- | -------------- | ----------- | ----------------------- |
| POST   | /auth/signup          | ❌              | Public      | User registration       |
| POST   | /auth/login           | ❌              | Public      | Login & JWT issuance    |
| PUT    | /auth/update-password | ✅              | All         | Update password         |
| GET    | /admin/dashboard      | ✅              | Admin       | Dashboard statistics    |
| POST   | /admin/users          | ✅              | Admin       | Create user             |
| POST   | /admin/stores         | ✅              | Admin       | Create store + owner    |
| GET    | /admin/users          | ✅              | Admin       | List & filter users     |
| GET    | /admin/stores         | ✅              | Admin       | List & filter stores    |
| GET    | /user/stores          | ✅              | User        | View all stores         |
| POST   | /user/ratings         | ✅              | User        | Submit or update rating |
| GET    | /store/dashboard      | ✅              | Store Owner | Store analytics         |

---

## ✅ Form Validation Rules

| Field        | Constraint                                                                            |
| ------------ |---------------------------------------------------------------------------------------|
| **Name**     | Minimum 10 characters, Maximum 60 characters                                          |
| **Email**    | Must follow valid email format                                                        |
| **Password** | 8–16 characters, must include at least one uppercase letter and one special character |
| **Address**  | Maximum 400 characters                                                                |
| **Rating**   | Integer value between 1 and 5                                                         |

---

## 📊 Database Schema

### Users

* id (Primary Key)
* name
* email (unique)
* password (hashed)
* address
* role (admin / user / store_owner)
* storeId (nullable)

### Stores

* id (Primary Key)
* name
* email
* address

### Ratings

* id (Primary Key)
* userId (Foreign Key)
* storeId (Foreign Key)
* rating (1–5)
* Unique constraint on (userId, storeId)

---

## 🛡️ Security Measures

* JWT authentication with expiration
* Passwords hashed using bcrypt
* Role-based route authorization
* Input sanitization and validation
* Secure HTTP headers
* ORM-based SQL injection protection

---

## 📌 Additional Notes

* All tables support sorting (ascending/descending)
* Filters available on name, email, address, and role
* Best practices followed for frontend and backend
* Database schema designed following normalization principles

---

## 👨‍💻 Author

**Prathamesh Rajkumar Patil**
