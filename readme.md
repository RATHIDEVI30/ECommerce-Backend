http://localhost:3000/api-docs/

A backend application built using Node.js, Express, and MongoDB.  
It provides APIs for user authentication, product management, and cart operations.

---

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- dotenv
- Swagger

---

## Project Structure
- docs – Swagger API documentation
- middleware – Authentication middleware
- models – Database models
- routes – API routes
- server.js – Server entry point
- package.json – Dependencies and scripts

---

## Setup
1. Install dependencies:
   npm install

2. Create `.env` file:
   PORT=3000  
   MONGO_URI=your_mongodb_connection_string  
   JWT_SECRET=your_secret_key  

3. Start server:
   npm start

---

## Server Status
- Server running on port 3000
- MongoDB connected

---

## API Docs
Swagger UI available at:
http://localhost:3000/api-docs

---

## Features
- User registration and login
- JWT-based authentication
- Product CRUD operations
- Cart management
- API documentation with Swagger

---

## API Testing
Test APIs using Swagger or Postman.

