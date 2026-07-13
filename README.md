# 🛒 North App API

A scalable and secure RESTful E-commerce Backend API built with **Node.js**, **Express.js**, and **MongoDB**. The project provides authentication, product management, categories, shopping cart, orders, and role-based authorization following modern backend development practices.

---

## 🚀 Features

- 🔐 JWT Authentication & Authorization
- 👥 User Registration & Login
- 🛍️ Product Management (CRUD)
- 📂 Category Management
- 🛒 Shopping Cart
- 📦 Order Management
- 🖼️ Image Upload with Multer
- ✅ Request Validation
- ⚡ Error Handling Middleware
- 🔒 Password Hashing
- 🌐 RESTful API Architecture
- 📄 Environment Variables Support
- 📁 Clean Project Structure

---

## 🛠️ Tech Stack

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

### Authentication

- JSON Web Token (JWT)
- bcrypt

### File Upload

- Multer

### Validation

- Joi

### Development Tools

- Nodemon
- dotenv
- Postman

---

## 📂 Project Structure

```
src/
│
├── controllers/
├── middlewares/
├── models/
├── routes/
├── services/
├── utils/
├── enums/
├── database/
├── uploads/
└── app.js
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/fahdkhodair/North-app.git
```

Navigate to the project

```bash
cd North-app
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=3000

MONGO_URI=your_mongodb_connection

JWT_SECRET=your_secret_key
```

Run the project

```bash
npm run dev
```

---

## 📌 API Modules

### Authentication

- Register
- Login
- Profile

### Categories

- Create Category
- Get Categories
- Update Category
- Delete Category

### Products

- Create Product
- Get Products
- Get Product By ID
- Update Product
- Delete Product

### Cart

- Add to Cart
- Get Cart
- Remove Item
- Update Quantity

### Orders

- Create Order
- Get Orders
- Update Order Status

---

## 🔒 Authentication

Most endpoints require a JWT token.

Example:

```
Authorization: Bearer YOUR_TOKEN
```

---

## 🧪 Testing

The API can be tested using:

- Postman

---

## 📸 API Response Example

```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "product": {}
  }
}
```

---

## 📈 Future Improvements

- Stripe Payment Integration
- Email Verification
- Forgot Password
- Product Reviews
- Wishlist
- Swagger Documentation
- Docker Support
- Unit Testing
- Redis Caching

---

## 👨‍💻 Author

**Fahd Khodair**

GitHub:
https://github.com/fahdkhodair

LinkedIn:
(Add your LinkedIn profile)

---

## 📄 License

This project is licensed under the MIT License.
