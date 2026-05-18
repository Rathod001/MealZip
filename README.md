# MealZip 🍔🚀

MealZip is a full-stack food delivery web application built using the MERN stack.  
It includes:

- Customer Frontend
- Admin Panel
- Backend API
- Authentication
- Cart System
- Stripe Payment Integration
- Order Management

---

# Tech Stack 🛠️

## Frontend
- React.js
- React Router DOM
- Axios
- CSS

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

## Payment
- Stripe Payment Gateway

---

# Features ✨

## User Features
- User Authentication
- Browse Food Items
- Search Food
- Add to Cart
- Remove from Cart
- Place Orders
- Stripe Payments
- View Order History

## Admin Features
- Add Food Items
- Delete Food Items
- Manage Orders
- Update Order Status

---

# Project Structure 📁

```bash
MealZip/
│
├── frontend/
├── admin/
└── backend/
```

---

# Installation ⚙️

## Clone Repository

```bash
git clone https://github.com/Rathod001/MealZip.git
```

---

# Backend Setup

```bash
cd backend
npm install
npm run server
```

Create `.env` file inside backend:

```env
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret_key
STRIPE_SECRET_KEY=your_stripe_secret
```

---

# Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

# Admin Setup

```bash
cd admin
npm install
npm run dev
```

---

# Ports Used 🌐

| Service | Port |
|---|---|
| Frontend | 5173 |
| Admin | 5174 |
| Backend | 4000 |

---

# API Routes 🔗

## User
- `/api/user/register`
- `/api/user/login`

## Cart
- `/api/cart/add`
- `/api/cart/remove`
- `/api/cart/get`

## Food
- `/api/food/add`
- `/api/food/list`
- `/api/food/remove`

## Orders
- `/api/order/place`
- `/api/order/verify`
- `/api/order/userorders`
- `/api/order/list`

---

# Future Improvements 🚀

- Razorpay Integration
- Email Notifications
- Live Order Tracking
- Responsive Mobile UI
- Admin Analytics Dashboard

---

# Author 👨‍💻

Meghavath Mahender Rathod

- Certified Ethical Hacker
- Cybersecurity Graduate
- MERN Stack Developer

---

# License 📜

This project is licensed under the MIT License.
