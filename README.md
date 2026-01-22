# 🛒 E-Commerce MEAN Stack

A full-stack e-commerce web application built with the **MEAN Stack** (MongoDB, Express.js, Angular, Node.js). Features include user authentication, product management, shopping cart, and admin dashboard.

![Angular](https://img.shields.io/badge/Angular-19-DD0031?style=flat-square&logo=angular)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-8.x-47A248?style=flat-square&logo=mongodb)
![Express.js](https://img.shields.io/badge/Express.js-4.x-000000?style=flat-square&logo=express)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## ✨ Features

### Customer Features
- 🔐 **User Authentication** - Secure signup/login with JWT tokens
- 🛍️ **Product Browsing** - View products with details and images
- 🛒 **Shopping Cart** - Add/remove items, view cart summary
- 📦 **Order Management** - Place orders and track status
- 🌙 **Dark/Light Theme** - Toggle between themes

### Admin Features
- 📊 **Admin Dashboard** - Protected admin-only routes
- 📝 **Product Management** - Create, update, delete products
- 📂 **Category Management** - Organize products by category
- 👥 **User Management** - View and manage users
- 📋 **Order Management** - View and update order status

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|------------|---------|
| **Node.js** | Runtime environment |
| **Express.js** | Web framework |
| **MongoDB** | NoSQL database |
| **Mongoose** | ODM for MongoDB |
| **JWT** | Authentication tokens |
| **bcrypt** | Password hashing |
| **Multer** | File upload handling |

### Frontend
| Technology | Purpose |
|------------|---------|
| **Angular 19** | Frontend framework |
| **Bootstrap 5** | UI components |
| **RxJS** | Reactive programming |
| **jwt-decode** | Token decoding |

---

## 📁 Project Structure

```
E-Commerce_By_MEAN-Stack/
├── backend/
│   ├── config/           # Database & multer configuration
│   ├── controllers/      # Route controllers
│   ├── models/           # Mongoose schemas
│   ├── routers/          # Express routes
│   ├── utils/            # Utilities (auth, hashing)
│   ├── images/           # Uploaded product images
│   ├── app.js            # Express app entry point
│   └── .env.example      # Environment variables template
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/   # Reusable components
│   │   │   ├── services/     # API services
│   │   │   ├── guards/       # Route guards
│   │   │   └── ...
│   │   ├── environments/     # Environment configs
│   │   └── styles.css        # Global styles
│   └── angular.json
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- MongoDB Atlas account (or local MongoDB)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/E-Commerce_By_MEAN-Stack.git
   cd E-Commerce_By_MEAN-Stack
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   
   # Create .env file from template
   cp .env.example .env
   # Edit .env with your MongoDB connection string and JWT secret
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start Backend Server**
   ```bash
   cd backend
   npm start
   # Server runs on http://localhost:3001
   ```

2. **Start Frontend Development Server**
   ```bash
   cd frontend
   ng serve
   # App runs on http://localhost:4200
   ```

---

## 🔧 Environment Variables

Create a `.env` file in the `backend` directory:

```env
DATABASE_URL=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/ecommerce
PORT=3001
JWT_SECRET=your-super-secret-jwt-key
CORS_ORIGINS=http://localhost:4200
```

---

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/user` | Register new user |
| POST | `/user/login` | Login user |
| GET | `/user` | Get all users (Admin) |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/product` | Get all products |
| GET | `/product/:id` | Get product by ID |
| POST | `/product` | Create product (Admin) |
| PUT | `/product/:id` | Update product (Admin) |
| DELETE | `/product/:id` | Delete product (Admin) |

### Categories
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/category` | Get all categories |
| GET | `/category/:id` | Get category by ID |
| POST | `/category` | Create category (Admin) |
| PUT | `/category/:id` | Update category (Admin) |
| DELETE | `/category/:id` | Delete category (Admin) |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/order` | Get all orders |
| GET | `/order/:id` | Get order by ID |
| POST | `/order` | Create order |
| PUT | `/order/:id` | Update order |
| DELETE | `/order/:id` | Cancel order |

---

## 🔒 Security Features

- **JWT Authentication** - Secure token-based auth with 1-hour expiry
- **Password Hashing** - bcrypt with salt rounds
- **Role-Based Access** - Admin middleware for protected routes
- **CORS Protection** - Configured allowed origins
- **Environment Variables** - Sensitive data kept in .env

---

## 🎯 Future Enhancements

- [ ] Payment integration (Stripe/PayPal)
- [ ] Email notifications
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Advanced search and filters
- [ ] Order tracking with status updates
- [ ] Responsive mobile design improvements

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Your Name**
- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/YOUR_PROFILE)

---

<p align="center">
  Made with ❤️ using MEAN Stack
</p>
