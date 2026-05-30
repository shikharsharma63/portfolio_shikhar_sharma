# 🌐 Personal Portfolio Website
**Author:** Shikhar Sharma  
**College:** ABES Institute of Technology (AKTU, Batch 2024–2028)  
**Subject:** Full Stack Web Development Project

---

## 📋 Project Overview

A full-stack personal portfolio website built to showcase projects and skills.

| Layer    | Technology                      |
|----------|---------------------------------|
| Frontend | HTML, CSS, JavaScript           |
| Backend  | Node.js + Express.js            |
| Database | MongoDB (Mongoose) / MySQL      |
| Hosting  | Vercel (frontend) + Render (backend) |

---

## 📁 Project Structure

```
portfolio/
├── frontend/
│   ├── index.html          ← Main HTML page
│   ├── css/
│   │   └── style.css       ← All styles
│   └── js/
│       └── main.js         ← API calls, DOM logic
│
├── backend/
│   ├── server.js           ← Express app entry point
│   ├── package.json        ← Dependencies
│   ├── .env.example        ← Environment variable template
│   └── routes/
│       ├── projects.js     ← CRUD for projects (MongoDB)
│       └── contact.js      ← Contact form handler
│
└── database/
    └── schema.sql          ← MySQL/PostgreSQL alternative schema
```

---

## 🚀 How to Run Locally

### Step 1 — Clone / Download
```bash
# If using Git:
git clone https://github.com/shikhar/portfolio.git
cd portfolio
```

### Step 2 — Set Up MongoDB Atlas (Free)
1. Go to https://cloud.mongodb.com → Create free cluster
2. Create a database user
3. Copy the connection string

### Step 3 — Set Up Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and paste your MongoDB connection string
node server.js
```
Backend runs at: `http://localhost:5000`

### Step 4 — Seed the Database
Open browser and visit:
```
http://localhost:5000/api/projects/seed/init
```

### Step 5 — Open Frontend
Open `frontend/index.html` in your browser directly.  
Or use VS Code Live Server extension.

---

## 🌍 Deployment

### Frontend → Vercel (Free)
1. Push `frontend/` folder to GitHub
2. Go to https://vercel.com → Import project
3. Select the `frontend` folder as root
4. Deploy — get a live URL like `https://shikhar.vercel.app`

### Backend → Render (Free)
1. Push `backend/` folder to GitHub
2. Go to https://render.com → New Web Service
3. Connect repo → set build command: `npm install`
4. Set start command: `node server.js`
5. Add environment variable: `MONGO_URI=<your atlas connection string>`
6. Deploy → get URL like `https://portfolio-api.onrender.com`

### Connect Frontend to Backend
In `frontend/js/main.js`, update:
```js
const API_BASE = "https://portfolio-api.onrender.com/api";
```

---

## 🔌 API Endpoints

| Method | Endpoint              | Description            |
|--------|-----------------------|------------------------|
| GET    | /api/projects         | Get all projects       |
| GET    | /api/projects/:id     | Get single project     |
| POST   | /api/projects         | Add new project        |
| PUT    | /api/projects/:id     | Update project         |
| DELETE | /api/projects/:id     | Delete project         |
| POST   | /api/contact          | Submit contact form    |
| GET    | /api/contact          | View messages (admin)  |
| GET    | /api/projects/seed/init | Seed sample data    |

---

## ✅ Features Implemented

- [x] Responsive frontend (HTML + CSS + JS)
- [x] Node.js + Express.js backend
- [x] MongoDB database with Mongoose ODM
- [x] MySQL schema alternative (schema.sql)
- [x] Full CRUD API for projects
- [x] Contact form with database storage
- [x] Dynamic project loading from API
- [x] Mobile-responsive design
- [x] Deployment-ready (Vercel + Render)

---

## 📞 Contact

**Shikhar Sharma**  
B.Tech CSE, ABES Institute of Technology  
Email: shikhar@email.com  
LinkedIn: linkedin.com/in/shikhar  
GitHub: github.com/shikhar
