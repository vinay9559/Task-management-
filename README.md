# 📋 TaskFlow — Full Stack Task Management Application

A production-ready, full-stack Task Management Application built with **React**, **Node.js/Express**, and **MongoDB**. Features JWT authentication, drag-and-drop task ordering, dark mode, and full CRUD task management.

## ✨ Features

### 🔐 Authentication & Authorization
- Secure user registration and login with **bcrypt** password hashing
- **JWT-based** session management stored in localStorage
- Protected frontend routes and backend API middleware
- User profile management (update name, email, password)

### 📋 Task Management
- **Create, Read, Update, Delete** tasks
- Task fields: title, description, priority (low/medium/high), status (todo/in-progress/done), category (work/personal/other), due date
- **One-click status toggle** (mark complete/incomplete)
- **Drag-and-drop** task reordering with `@hello-pangea/dnd`
- Overdue task detection with visual indicators

### 🔍 Filtering & Sorting
- Filter by status, priority, and category
- Sort by custom order, newest, oldest, due date, priority, or alphabetical
- Live search by title and description

### 🎨 UI/UX
- **Premium design** with glassmorphism, gradient accents, and smooth animations
- **Dark mode** toggle with persistent theme preference
- Fully **responsive** layout for desktop and mobile
- Loading spinners, toast notifications, and visual feedback
- Statistics dashboard (total, completed, in-progress, overdue)

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, Vanilla CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| UI Library | react-hot-toast, @hello-pangea/dnd, date-fns |
| Routing | React Router DOM v6 |
| HTTP Client | Axios |
| Deployment | Heroku (backend), Netlify (frontend) |

## 📁 Project Structure

```
Task management/
├── client/                   # React frontend (Vite)
│   ├── src/
│   │   ├── api/              # Axios service layer
│   │   ├── components/
│   │   │   ├── Auth/         # ProtectedRoute
│   │   │   ├── Layout/       # Navbar
│   │   │   ├── Tasks/        # TaskList, TaskItem, TaskForm, TaskFilters
│   │   │   └── UI/           # Spinner, Modal, Badge, ConfirmDialog
│   │   ├── context/          # AuthContext, TaskContext
│   │   ├── pages/            # Login, Register, Dashboard, Profile
│   │   └── utils/            # helpers.js
│   ├── .env.example
│   ├── netlify.toml
│   └── vite.config.js
│
├── server/                   # Node.js + Express backend
│   ├── config/db.js
│   ├── controllers/          # authController, taskController
│   ├── middleware/            # authMiddleware, errorHandler
│   ├── models/               # User.js, Task.js
│   ├── routes/               # authRoutes, taskRoutes
│   ├── utils/generateToken.js
│   ├── .env.example
│   └── server.js
│
├── Procfile                  # Heroku deployment
├── .gitignore
└── README.md
```

## 🚀 Local Development Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier works)
- npm v9+

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/taskflow.git
cd taskflow
```

### 2. Setup the Backend
```bash
cd server
npm install

# Create .env file (copy from example and fill in values)
copy .env.example .env
```

Edit `server/.env`:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/taskmanager
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:5173
```

```bash
# Start the backend dev server
npm run dev
```

The API will be available at `http://localhost:5000`

### 3. Setup the Frontend
```bash
cd ../client
npm install

# Create .env file
copy .env.example .env
```

`client/.env` (default is fine for local dev):
```env
VITE_API_URL=http://localhost:5000
```

```bash
# Start the frontend dev server
npm run dev
```

The app will open at `http://localhost:5173`

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/api/auth/register` | Register new user | ❌ |
| `POST` | `/api/auth/login` | Login user | ❌ |
| `GET` | `/api/auth/me` | Get current user | ✅ |
| `PUT` | `/api/auth/profile` | Update profile/password | ✅ |

### Tasks
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/tasks` | Get all user tasks (with filters) | ✅ |
| `POST` | `/api/tasks` | Create a new task | ✅ |
| `PUT` | `/api/tasks/:id` | Update a task | ✅ |
| `DELETE` | `/api/tasks/:id` | Delete a task | ✅ |
| `PATCH` | `/api/tasks/:id/status` | Toggle task status | ✅ |
| `PUT` | `/api/tasks/reorder` | Reorder tasks (drag & drop) | ✅ |

### Query Parameters for `GET /api/tasks`
```
?status=todo|in-progress|done|all
?priority=low|medium|high|all
?category=work|personal|other|all
?sort=order|newest|oldest|dueDate|priority|title
?search=keyword
```

## ☁️ Deployment

### Backend → Heroku

1. Create a Heroku app: `heroku create your-app-name`
2. Set environment variables:
   ```bash
   heroku config:set MONGODB_URI=your_atlas_uri
   heroku config:set JWT_SECRET=your_secret
   heroku config:set JWT_EXPIRE=30d
   heroku config:set NODE_ENV=production
   heroku config:set CLIENT_URL=https://your-netlify-app.netlify.app
   ```
3. Push to Heroku: `git push heroku main`

### Frontend → Netlify

1. Connect your GitHub repo to Netlify
2. Set build settings:
   - **Base directory**: `client`
   - **Build command**: `npm run build`
   - **Publish directory**: `client/dist`
3. Set environment variables on Netlify:
   - `VITE_API_URL` = `https://your-heroku-app.herokuapp.com`
4. Deploy!

The `netlify.toml` handles SPA redirects automatically.

## 🔑 Environment Variables Reference

### Server (`server/.env`)
| Variable | Description | Required |
|----------|-------------|----------|
| `NODE_ENV` | `development` or `production` | ✅ |
| `PORT` | Server port (default: 5000) | ❌ |
| `MONGODB_URI` | MongoDB Atlas connection string | ✅ |
| `JWT_SECRET` | Secret key for signing JWTs | ✅ |
| `JWT_EXPIRE` | JWT expiry (default: `30d`) | ❌ |
| `CLIENT_URL` | Frontend URL for CORS | ✅ |

### Client (`client/.env`)
| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_API_URL` | Backend API base URL | ✅ |

## 🧪 Testing

Test each feature manually:
1. Register a new user account
2. Login with credentials
3. Create tasks with different priorities, categories, and due dates
4. Toggle tasks complete/incomplete
5. Edit and delete tasks (confirm dialog)
6. Use drag-and-drop to reorder
7. Filter and search tasks
8. Update profile name, email, and password
9. Toggle dark/light mode
10. Verify JWT is required for all task routes (use browser DevTools)

## 📦 Scripts

### Server
```bash
npm run dev    # Start with nodemon (hot reload)
npm start      # Start production server
```

### Client
```bash
npm run dev    # Start Vite dev server
npm run build  # Build for production
npm run preview # Preview production build
```

## 🎯 Optional Features Implemented
- ✅ **Dark Mode** — full dark/light theme toggle with persistence
- ✅ **Task Categories** — work, personal, other with filter support
- ✅ **Drag-and-Drop** — `@hello-pangea/dnd` for task reordering
- ✅ **User Profile** — update name, email, and password

## 📄 License
MIT

---
*Built with ❤️ using React, Express, and MongoDB*
