# 📘 Group Task Binder

**Group Task Binder** is a full-stack task management app built with the MERN stack. It allows individuals or teams to manage, filter, and track tasks with real-time updates and an intuitive UI.

---

## 🚀 Getting Started

### 📥 Clone the repository
```bash
git clone https://github.com/PhillipH04/group-task-binder.git
cd group-task-binder
```

---

## 🖥️ Local Development Setup

### 🔧 Backend Setup
```bash
cd backend
npm install

# Create environment file
echo "MONGO_URI=your_mongodb_uri" > .env
echo "PORT=5000" >> .env

# Start backend server
npm start
```

### 💻 Frontend Setup
```bash
# In a new terminal
cd frontend
npm install
npm start
```

Open your browser and visit: [http://localhost:3000](http://localhost:3000)

---

## 🌐 Deployment Notes

### 📡 Backend on Render
1. Push `/backend` folder to GitHub
2. Create a new **Web Service** on [https://render.com](https://render.com)
3. Set the following:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**:
     - `MONGO_URI`: Your MongoDB Atlas URI
     - `PORT`: `5000` (optional)
4. Include a `Procfile` with this:
```bash
web: node server.js
```

### 🌍 Frontend on Netlify or Vercel
1. Push `/frontend` folder to GitHub
2. Set:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `build`
3. Connect repo and deploy

---

## 📁 Folder Structure
```bash
.
├── backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── .env
│   └── package.json
├── frontend
│   ├── src/
│   ├── public/
│   ├── styles.css
│   ├── App.js
│   └── package.json
```

---

## 👤 Author
**Phillip Howard** — [GitHub](https://github.com/PhillipH04)

---

## 📃 License
This project is licensed under the [MIT License](LICENSE).
