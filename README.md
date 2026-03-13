# 🏥 MediCare Pro — Backend API (MongoDB)

## ⚙️ Setup

```bash
npm install
cp .env.example .env
# Fill in your MongoDB URI and other keys
npm run seed    # Seed sample data (optional)
npm run dev     # Start dev server
```

## 🔐 .env Variables

```
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/medicare_pro
JWT_SECRET=your_secret_key
ANTHROPIC_API_KEY=sk-ant-xxxxx
FRONTEND_URL=https://your-app.vercel.app
```

## 🌱 Seed Data
```bash
npm run seed
# Creates: admin@medicare.com / admin123
# + 5 doctors, 5 patients, 4 appointments
```

## 🚀 Deploy to Render (Free)

1. Push to GitHub
2. render.com → New Web Service → connect repo
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Add all env variables in Render dashboard

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Login |
| POST | /api/auth/register | Register user |
| GET | /api/dashboard/stats | Live stats from MongoDB |
| GET | /api/patients | List patients (search, filter, paginate) |
| POST | /api/patients | Create patient |
| PUT | /api/patients/:id | Update patient |
| DELETE | /api/patients/:id | Delete patient |
| GET | /api/doctors | List doctors |
| POST | /api/doctors | Add doctor |
| PUT | /api/doctors/:id | Update doctor |
| GET | /api/appointments | List appointments |
| GET | /api/appointments/today | Today's appointments |
| POST | /api/appointments | Book appointment |
| PATCH | /api/appointments/:id/status | Update status |
| DELETE | /api/appointments/:id | Cancel appointment |
| POST | /api/ai/chat | AI medical chatbot |
| POST | /api/ai/symptom-check | Symptom analysis |
| POST | /api/ai/report-summary | Report summarizer |
| GET | /health | Server + DB health check |
