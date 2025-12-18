# Product Management System

A full-stack Product Management System built using **Angular**, **Node.js (Express)**, **Sequelize ORM**, and **MySQL** as part of a Fullstack Developer technical assessment.

The project demonstrates clean backend architecture, relational database handling, and a minimal yet functional frontend.

---

## Tech Stack

### Frontend
- Angular (Standalone Components)
- TypeScript
- HTML & CSS
- HttpClient

### Backend
- Node.js
- Express.js
- Sequelize ORM
- MySQL
- Multer (for CSV upload)
- bcrypt (for password encryption)

---

## Features

### User Management (CRUD)
- Create user
- Get user(s)
- Update user password
- Delete user
- Passwords are encrypted using **bcrypt**

### Category Management (CRUD)
- Create category
- View categories
- Update category
- Delete category

### Product Management (CRUD)
- Create product (mapped to category)
- View products with:
  - Server-side pagination
  - Sorting by price (asc / desc)
  - Search by product name and category name
- Update product
- Delete product

### Bulk Upload
- Upload products via CSV
- Handles large data uploads safely
- Validates category existence to prevent DB constraint errors

### Reports
- Download product report in **CSV**
- Download product report in **XLSX**
- Optimized to avoid timeout errors

---
