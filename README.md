# 🔐 Vaultly – MERN Stack Password Manager

A secure, full-stack Password Manager built using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)**. Vaultly allows users to securely store, manage, search, and retrieve their passwords with client-side AES-256-GCM encryption.

## 🚀 Technologies Used

<p align="left">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js"/>
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT"/>
  <img src="https://img.shields.io/badge/Web_Crypto_API-3178C6?style=for-the-badge&logo=webcrypto&logoColor=white" alt="Web Crypto API"/>
</p>

## 📸 Screenshots

<!-- Replace the image paths with your actual screenshot paths -->

### 1. Login Page

![Login Page](./screenshots/login.png)

### 2. Register Page

![Register Page](./screenshots/register.png)

### 3. Vault Dashboard

![Dashboard](./screenshots/dashboard.png)

### 4. Add Password

![Add Password](./screenshots/add-password.png)

### 5. Edit Password

![Edit Password](./screenshots/edit-password.png)

## ✨ Features

- **User Authentication:** Secure user registration and login using JWT authentication.
- **Password Hashing:** Account passwords are hashed using bcrypt.
- **Encrypted Password Vault:** Encrypts stored password entries using AES-256-GCM.
- **Master Password Protection:** Separate master password for unlocking the encrypted vault.
- **Client-Side Encryption:** Encryption and decryption happen locally in the browser.
- **Add Passwords:** Save website credentials, usernames, passwords, and notes.
- **Edit Passwords:** Update existing password entries.
- **Delete Passwords:** Remove unwanted saved credentials.
- **Show/Hide Passwords:** Toggle password visibility.
- **Copy Passwords:** Copy saved passwords to the clipboard.
- **Password Generator:** Generate random, strong passwords.
- **Search Functionality:** Quickly find saved credentials.
- **Responsive Design:** Dark-themed interface optimized for desktop and mobile devices.

## 🛠️ Tech Stack

**Frontend**

- React.js
- Vite
- JavaScript
- CSS3
- Lucide React
- Web Crypto API

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Cookie Parser
- Helmet
- CORS

## 📂 Project Structure

```text
mern-password-manager/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── lib/
│   │   │   ├── api.js
│   │   │   └── crypto.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── VaultItem.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   └── vault.js
│   │   └── index.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js (v20 or later)
- MongoDB (local installation or MongoDB Atlas)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/mern-password-manager.git
```

### 2. Navigate to the Project Directory

```bash
cd mern-password-manager
```

### 3. Install Dependencies

Install root dependencies:

```bash
npm install
```

Install frontend and backend dependencies:

```bash
npm run install:all
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/mern_password_manager

JWT_SECRET=your_generated_jwt_secret

CLIENT_ORIGIN=http://localhost:5173

NODE_ENV=development
```

**Important:** Generate a strong random JWT secret. Never share your `.env` file or upload it to GitHub.

### 5. Start the Application

Run both frontend and backend servers:

```bash
npm run dev
```

### 6. Open in Browser

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

## 🔐 Security Implementation

Vaultly uses multiple security mechanisms:

| Security Feature             | Implementation      |
| ---------------------------- | ------------------- |
| Account Authentication       | JWT                 |
| Password Hashing             | bcrypt              |
| Vault Encryption             | AES-256-GCM         |
| Key Derivation               | PBKDF2 with SHA-256 |
| Key Derivation Iterations    | 600,000             |
| Session Storage              | HTTP-only Cookies   |
| Random Initialization Vector | 12-byte IV          |
| Random Salt                  | 16-byte Salt        |

**Important Security Notes:**

- The vault master password is never sent to the backend.
- Vault entries are encrypted in the browser before being stored in MongoDB.
- The backend stores encrypted vault data rather than plaintext credentials.
- If you forget your vault master password, your encrypted vault cannot be recovered.
- This project is an educational implementation and has not undergone an independent security audit. Additional protections, including rate limiting, CSRF protection, and production deployment hardening, are recommended.

## 🔗 API Endpoints

### Authentication Routes

| Method | Endpoint             | Description            |
| ------ | -------------------- | ---------------------- |
| POST   | `/api/auth/register` | Register a new user    |
| POST   | `/api/auth/login`    | Login user             |
| POST   | `/api/auth/logout`   | Logout user            |
| GET    | `/api/auth/me`       | Get authenticated user |

### Password Vault Routes

| Method | Endpoint         | Description               |
| ------ | ---------------- | ------------------------- |
| GET    | `/api/vault`     | Get all encrypted entries |
| POST   | `/api/vault`     | Add a new encrypted entry |
| PUT    | `/api/vault/:id` | Update an entry           |
| DELETE | `/api/vault/:id` | Delete an entry           |

All vault endpoints require authentication.

## 🔮 Future Improvements

- Password strength checker.
- Password breach detection.
- Import and export encrypted vault backups.
- Two-factor authentication (2FA).
- Automatic password expiration reminders.
- Password categories and favorites.
- Secure sharing of credentials.
- Browser extension integration.

## 👨‍💻 Author

**Ajinkya Dhatrak**

<p align="left">
  <a href="https://github.com/ajinkya029">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
  </a>
</p>

## ⭐ Support

If you find this project useful, please consider giving it a ⭐ on GitHub!

---

**Built with ❤️ using the MERN Stack.**
