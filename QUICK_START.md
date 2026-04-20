# Gym Management System - Quick Start Guide

## 🚀 Quick Setup (5 Minutes)

### Option 1: Manual Setup

#### Step 1: Install Dependencies
```bash
cd gym-management-system

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install

# Install admin dependencies
cd ../admin
npm install

# Install mobile dependencies (optional)
cd ../mobile
npm install
```

#### Step 2: Configure Environment Variables

**Server (.env)**
```
MONGODB_URI=mongodb://localhost:27017/gym-management
JWT_SECRET=your_secure_jwt_secret_here
JWT_EXPIRE=7d
NODE_ENV=development
PORT=5000
```

**Client (.env)**
```
REACT_APP_API_BASE_URL=http://localhost:5000/api
```

#### Step 3: Start MongoDB
```bash
# Windows
mongod

# Mac/Linux
mongod
```

#### Step 4: Run Services (in separate terminals)

**Terminal 1 - Backend Server**
```bash
cd server
npm run dev
# Server running at http://localhost:5000
```

**Terminal 2 - Frontend Client**
```bash
cd client
npm start
# Client running at http://localhost:3000
```

**Terminal 3 - Admin Panel**
```bash
cd admin
npm start
# Admin running at http://localhost:3001
```

---

### Option 2: Docker Setup (Fastest)

#### Prerequisites
- Docker installed
- Docker Compose installed

#### Run Everything
```bash
cd gym-management-system
docker-compose up -d
```

#### Access Applications
- Client: http://localhost:3000
- Admin: http://localhost:3001
- Server API: http://localhost:5000
- MongoDB: localhost:27017

#### Stop All Services
```bash
docker-compose down
```

---

## 📋 Available Scripts

### Server
```bash
npm start      # Start server in production
npm run dev    # Start server in development (with nodemon)
npm test       # Run tests
```

### Client
```bash
npm start      # Start development server
npm run build  # Build for production
npm test       # Run tests
npm run eject  # Eject from create-react-app
```

### Admin
```bash
npm start      # Start admin panel
npm run build  # Build for production
```

---

## 🔐 Default Admin Credentials

After running seed data:
```
Email: admin@gymhub.com
Password: password123 (change in production!)
Role: Admin
```

---

## 📝 First Steps After Setup

1. **Create a Gym Owner Account**
   - Navigate to http://localhost:3000/register
   - Sign up as a new user
   - Create a gym via the platform

2. **Access Admin Dashboard**
   - Navigate to http://localhost:3001
   - Login with admin credentials
   - Approve gym owner's gym
   - View statistics

3. **Test Payment Gateway**
   - Create a membership purchase
   - Test payment processing
   - Verify payment status

---

## 🧪 API Testing

### Using Postman/Thunder Client

#### Login
```
POST http://localhost:5000/api/auth/login
Body: {
  "email": "admin@gymhub.com",
  "password": "password123"
}
```

#### Get All Gyms
```
GET http://localhost:5000/api/gyms
```

#### Create Gym (Requires Auth)
```
POST http://localhost:5000/api/gyms
Headers: Authorization: Bearer {token}
Body: {
  "name": "FitZone",
  "email": "fitzone@gym.com",
  "phone": "+1-800-000-0000",
  "address": "123 Fitness St",
  "city": "New York",
  "state": "NY",
  "zipCode": "10001"
}
```

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
Solution: Ensure MongoDB is running (mongod)
```

### Port Already in Use
```
Port 3000/5000 already in use
Solution: 
# Kill process on Windows
netstat -ano | findstr :3000
taskkill /PID {PID} /F

# Kill process on Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Dependencies Issue
```
npm ERR! peer dependencies missing
Solution: 
rm -rf node_modules package-lock.json
npm install
```

### CORS Error
```
Access to XMLHttpRequest blocked by CORS
Solution: Check CORS configuration in server/src/app.js
```

---

## 📚 Documentation

- **API Docs**: See `docs/API_DOCS.md`
- **Database Schema**: See `docs/DATABASE_SCHEMA.md`
- **Deployment**: See `docs/DEPLOYMENT.md`
- **Project Summary**: See `PROJECT_COMPLETION_SUMMARY.md`
- **Directory Structure**: See `DIRECTORY_STRUCTURE.md`

---

## 🔗 Key URLs

### Development
- Frontend: http://localhost:3000
- Admin: http://localhost:3001
- API: http://localhost:5000
- MongoDB: mongodb://localhost:27017

### Features by URL
- Login: http://localhost:3000/login
- Register: http://localhost:3000/register
- Gyms: http://localhost:3000/gyms
- Admin Dashboard: http://localhost:3001

---

## 📦 Project Structure

```
gym-management-system/
├── client/          (React Frontend)
├── server/          (Node.js Backend)
├── admin/           (Admin Panel)
├── mobile/          (React Native)
├── database/        (Migrations & Seeds)
├── docker/          (Docker Config)
├── docs/            (Documentation)
└── package.json     (Root config)
```

---

## 🎓 Key Technologies

### Frontend
- React 18
- React Router
- Formik & Yup
- Axios
- Chart.js

### Backend
- Node.js & Express
- MongoDB & Mongoose
- JWT Authentication
- Passport.js

### Admin
- React 18
- Redux Toolkit
- React Router

### DevOps
- Docker
- Docker Compose
- MongoDB

---

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] MongoDB is running
- [ ] Server starts without errors (http://localhost:5000)
- [ ] Client loads successfully (http://localhost:3000)
- [ ] Admin panel works (http://localhost:3001)
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Can create/view gyms
- [ ] Admin dashboard shows data

---

## 💡 Tips & Tricks

1. **Hot Reload**: Client and Admin use hot reload in dev
2. **Nodemon**: Server restarts automatically on changes
3. **Redux DevTools**: Install for Redux debugging
4. **MongoDB Atlas**: Use cloud MongoDB for production
5. **Environment Variables**: Always use .env for secrets

---

## 🚨 Important Notes

- Change all default passwords before production
- Never commit .env files with real credentials
- Update JWT_SECRET with a strong random string
- Configure payment gateway keys before testing
- Set up SSL certificates for production
- Enable database authentication
- Configure firewall rules

---

## 📞 Support

For issues or questions:
1. Check the documentation in `docs/`
2. Review error logs
3. Verify environment variables
4. Check MongoDB connection
5. Review API responses

---

## 🎉 You're All Set!

The application is now ready for development. Start building your gym management system!

Happy Coding! 🚀
