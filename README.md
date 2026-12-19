 🍕 Pizza House — Online Pizza Ordering System

A full-stack pizza ordering web application developed as part of the Oasis Infobyte (OIBSIP) Web Development & Designing Internship.

Pizza House provides customers with an attractive interface to explore pizza options, add items to their cart, and place orders. It also includes a secure administrator area for managing customer orders.

 ✨ Features

 Customer Features
- Responsive and modern user interface.
- Browse the pizza menu.
- View pizza images and prices.
- Add pizzas to the shopping cart.
- Manage cart items.
- Submit customer information and place orders.
- Navigate through Home, Menu, About, and Contact pages.

 Administrator Features
- Administrator login authentication.
- Protected admin dashboard.
- View customer orders.
- Search and filter orders.
- Update order statuses.
- Delete orders.
- Logout functionality.

 🛠️ Technologies Used

 Frontend
- React.js
- Vite
- JavaScript
- CSS3
- Axios
- React Router DOM

 Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Helmet
- CORS

 📁 Project Structure

```text
OIBSIP/
│
├── client/
│   ├── public/
│   │   └── images/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

 ⚙️ Installation and Setup

 1. Clone the Repository

```bash
git clone https://github.com/kalebg1118/OIBSIP.git
cd OIBSIP
```

 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

 4. Configure Environment Variables

Create a `.env` file inside the `server` directory.

Add the following variables with your own configuration:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD=your_admin_password
JWT_SECRET=your_secure_random_secret
```

Important: Never upload your `.env` file or expose database credentials, administrator passwords, or JWT secrets.

 5. Run the Application

Start the backend from the `server` directory:

```bash
npm run dev
```

Start the frontend from the `client` directory in another terminal:

```bash
npm run dev
```

Open the application in your browser:

Frontend: http://localhost:5173

Backend: http://localhost:5000

 🔐 Administrator Access

The administrator area is protected by authentication.

Configure your administrator username and password in the backend `.env` file before logging in.

 🎯 Project Objective

The objective of this project is to demonstrate practical full-stack web development skills, including frontend design, backend API development, database integration, authentication, order management, and responsive web design.

 👨‍💻 Internship

Program: Oasis Infobyte Internship (OIBSIP)

Track: Web Development & Designing

Project: Pizza House — Online Pizza Ordering System

 📄 License

This project was developed for educational and internship purposes.
