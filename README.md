# Student & Auth Backend API

A Node.js + Express + MongoDB backend featuring user registration and authentication with `bcrypt`, JWT stored in `HttpOnly` cookies, protected routes, role-based access control (RBAC), and AI endpoint rate limiting.

## Features

- **User Registration & Password Hashing**: Registers new users and hashes passwords with `bcrypt` before saving to MongoDB.
- **Login & JWT HttpOnly Cookies**: Verifies credentials with `bcrypt.compare`, signs a JWT, and stores it in an `HttpOnly` cookie (`token`).
- **Protected Routes & User Identification**: Middleware verifies the JWT cookie and attaches the logged-in user (excluding password) to `req.user`.
- **Role-Based Access Control (RBAC)**: Restricts routes by user role (e.g., `admin` vs `user`).
- **Logout**: Clears the `HttpOnly` JWT cookie.
- **AI Rate Limiting**: Limits repeated requests to AI endpoints using `express-rate-limit`.

## Folder Structure

```text
.
├── models/
│   ├── Student.js                     # Student Mongoose schema
│   └── User.js                        # User schema (name, email, hashed password, role)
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
    ├── .env                           # Environment variables
    ├── package.json
    ├── server.js                      # Express app entry point
    ├── studentRoute.js                # /students CRUD routes
    └── userRoute.js                   # /users protected & admin-only routes
```

## Authentication Flow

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

## Setup & Installation

1. **Install dependencies**:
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
