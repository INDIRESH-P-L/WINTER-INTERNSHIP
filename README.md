# Winter Internship Project (Day 1 – Day 8)

> **Note:** This repository was built iteratively by updating and extending the same core files from **Day 1 through Day 8**, rather than creating separate folders for each day.

---

## What Was Built (Day 1 – Day 8 Summary)

1. **Frontend Fundamentals & React (`frontend/`)**
   - HTML & CSS practice pages (`d1.html`, `D2.html`, `INDEX.HTML`, `resume.html`, `style.css`).
   - React entry and component files (`main.jsx`, `app.jsx`) styled with Tailwind CSS (`@tailwindcss/vite`, `tailwindcss`).

2. **Node.js & Express Server Setup (`backend/`)**
   - Express 5 application setup with `helmet`, `cors`, `cookie-parser`, `dotenv`, and custom request logging (`middleware/logger.js`).
   - Entry points and practice scripts (`server.js`, `student_management.js`, `index.js`).

3. **MongoDB & Mongoose CRUD (`models/`, `backend/`)**
   - MongoDB connection helper (`backend/config/db.js`).
   - Mongoose schemas for `Student` (`models/Student.js`) and `User` (`models/User.js`).
   - REST CRUD routes for students (`backend/studentRoute.js`) and users (`backend/userRoute.js`).

4. **File Uploads & Integrations (`backend/`)**
   - Image upload validation and memory storage with `multer` (`middleware/upload.js`).
   - Config files for Cloudinary (`config/cloudinary.js`) and Gemini (`config/gemini.js`).

5. **Authentication, `HttpOnly` JWT Cookies & RBAC (`backend/`)**
   - Password hashing and comparison with `bcrypt` (`bcrypt-domain.js`, `controllers/authController.js`).
   - JWT generation stored inside an `HttpOnly` cookie (`utils/generateToken.js`, `jwt-demo.js`).
   - Protected routes that verify the cookie JWT and identify the logged-in user on `req.user` (`middleware/authMiddleware.js`).
   - Role-based access control (`middleware/checkrole.js`) restricting admin-only endpoints.
   - Auth endpoints for register, login, current user (`/me`), admin check, and logout (`routes/authRoutes.js`).

6. **AI Rate Limiting (`backend/`)**
   - Rate limiter middleware (`middleware/ailimmiter.js`) using `express-rate-limit` (20 requests per 15 minutes per IP).

---

## Folder Structure

```text
.
├── frontend/
│   ├── d1.html, D2.html, INDEX.HTML, resume.html
│   ├── style.css
│   ├── app.jsx, main.jsx
│   └── package.json
├── models/
│   ├── Student.js                     # Student Mongoose schema
│   └── User.js                        # User schema (name, email, bcrypt password, role)
└── backend/
    ├── config/
    │   ├── cloudinary.js              # Cloudinary configuration
    │   ├── db.js                      # MongoDB connection (Mongoose)
    │   └── gemini.js                  # Gemini configuration
    ├── controllers/
    │   └── authController.js          # register, login, getMe, logout
    ├── middleware/
    │   ├── ailimmiter.js              # AI endpoint rate limiter (20 req / 15 min)
    │   ├── authMiddleware.js          # protect: verify HttpOnly JWT cookie & set req.user
    │   ├── checkrole.js               # authorizeRoles(...roles) RBAC middleware
    │   ├── logger.js                  # Request logger
    │   └── upload.js                  # Multer memory upload & image filter
    ├── routes/
    │   └── authRoutes.js              # /api/auth/* routes
    ├── utils/
    │   └── generateToken.js           # Sign JWT & set HttpOnly cookie
    ├── .env                           # Environment variables (excluded from Git)
    ├── bcrypt-domain.js               # bcrypt hashing & comparison demo
    ├── jwt-demo.js                    # JWT signing demo
    ├── package.json
    ├── server.js                      # Express app entry point
    ├── studentRoute.js                # /students CRUD routes
    ├── student_management.js          # Standalone student management server
    └── userRoute.js                   # /users protected & admin-only routes
```

---

## Authentication & RBAC Flow

```mermaid
flowchart TD
    Start(["Client Request"]) --> Route{"Endpoint?"}

    Route -->|"POST /api/auth/register"| RegInput["Receive name, email, password, role"]
    RegInput --> CheckExists{"Email exists in MongoDB?"}
    CheckExists -- Yes --> Err409["Return 409 Conflict"]
    CheckExists -- No --> HashPwd["Hash password with bcrypt"]
    HashPwd --> SaveUser["Save user in MongoDB"]
    SaveUser --> RegOK["Return 201 Created"]

    Route -->|"POST /api/auth/login"| LoginInput["Receive email & password"]
    LoginInput --> FindUser{"User found in MongoDB?"}
    FindUser -- No --> Err401A["Return 401 Invalid credentials"]
    FindUser -- Yes --> ComparePwd{"bcrypt.compare matches?"}
    ComparePwd -- No --> Err401A
    ComparePwd -- Yes --> SignJWT["Sign JWT (id, email, role)"]
    SignJWT --> SetCookie["Store JWT in HttpOnly cookie"]
    SetCookie --> LoginOK["Return 200 Login successful"]

    Route -->|"Protected Route"| ReadCookie{"JWT cookie present?"}
    ReadCookie -- No --> Err401B["Return 401 Not authenticated"]
    ReadCookie -- Yes --> VerifyJWT{"JWT valid & user exists?"}
    VerifyJWT -- No --> Err401B
    VerifyJWT -- Yes --> IdentifyUser["Attach user to req.user"]
    IdentifyUser --> CheckRole{"Role allowed (RBAC)?"}
    CheckRole -- No --> Err403["Return 403 Forbidden"]
    CheckRole -- Yes --> Handler["Execute route handler & return 200"]

    Route -->|"POST /api/auth/logout"| ClearCookie["Clear HttpOnly token cookie"]
    ClearCookie --> LogoutOK["Return 200 Logged out"]
```

---

## Setup & Installation

1. **Install backend dependencies**:
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment variables** in `backend/.env`:
   ```env
   PORT=3000
   MONGODB_URI=<your-mongodb-connection-string>
   JWT_SECRET=<your-jwt-secret>
   ```

3. **Run the server**:
   ```bash
   # Production
   npm start

   # Development (watch mode)
   npm run dev
   ```

---

## API Endpoints

### Auth (`/api/auth`)

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a new user (`name`, `email`, `password`, optional `role`) |
| `POST` | `/api/auth/login` | Public | Authenticate user and set `HttpOnly` `token` cookie |
| `POST` | `/api/auth/logout` | Public | Clear the `token` cookie |
| `GET` | `/api/auth/me` | Protected | Return the currently logged-in user |
| `GET` | `/api/auth/admin` | Protected (`admin`) | Admin-only endpoint |

### Users (`/users`)

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/users` | Protected (`admin`) | List all users (passwords excluded) |
| `GET` | `/users/:id` | Protected | Get a single user by ID |
| `PUT` | `/users/:id` | Protected | Update a user by ID |
| `DELETE` | `/users/:id` | Protected (`admin`) | Delete a user by ID |

### Students (`/students`)

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/students` | Public | List all students |
| `GET` | `/students/:id` | Public | Get a student by ID |
| `POST` | `/students` | Public | Create a student |
| `PUT` | `/students/:id` | Public | Update a student |
| `DELETE` | `/students/:id` | Public | Delete a student |
