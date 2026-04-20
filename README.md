# Gym Management System (GymHub)

A comprehensive full-stack gym management application designed for gym owners and members. Built with modern technologies including React, Node.js/Express, MongoDB, and React Native.

## 🎯 Overview

GymHub is an enterprise-level gym management system that streamlines operations, membership management, payment processing, and attendance tracking. It provides a complete solution for gym owners to manage their facilities and members efficiently.

## ✨ Features

### Core Management
- **User Management**: Multi-role system (Admin, Gym Owners, Members, Trainers)
- **Gym Registration & Verification**: Complete gym onboarding and approval workflow
- **Membership Management**: Flexible membership plans (Monthly, Quarterly, Yearly) with auto-renewal
- **Equipment Management**: Track equipment inventory with maintenance scheduling
- **Trainer Management**: Manage trainer profiles, specializations, and certifications

### Payment & Billing
- **Payment Processing**: Multiple gateway support
  - BKash (Bangladesh)
  - Nagad (Bangladesh)
  - SSLCommerz
  - Credit/Debit Cards
- **Transaction Management**: Complete payment history and receipts
- **Fee Management**: Configurable transaction fees per payment method
- **Refund Management**: Process and track payment refunds

### Operations
- **Attendance Tracking**: Real-time member check-in/check-out system
- **Class Management**: Schedule, manage, and track fitness classes
- **Class Scheduling**: Automated reminders and conflict prevention

### Analytics & Reporting
- **Reports & Analytics**: Comprehensive business insights
  - Revenue reports by method and time period
  - Membership renewal rates and projections
  - Attendance analytics with member insights
  - Gym-wise performance metrics
- **Dashboard Statistics**: Real-time key metrics and KPIs
- **Data Export**: Generate and download reports as JSON/CSV

### User Interfaces
- **Admin Dashboard**: Full system management and oversight
- **Gym Owner Portal**: Manage gym operations and member information
- **Member Portal**: Purchase memberships, track attendance, view history
- **Trainer Dashboard**: Manage classes and member interactions
- **Mobile App**: React Native app for on-the-go access

### Additional Features
- **Reviews & Ratings**: Member reviews for gym facilities
- **Email Notifications**: Transactional emails for important events
- **Search & Filtering**: Advanced search and filtering capabilities
- **Authentication**: Secure JWT-based authentication
- **Authorization**: Role-based access control

## 📁 Project Structure

```
gym-management-system/
├── client/                          # React Frontend (Member Portal)
│   ├── public/
│   ├── src/
│   │   ├── components/              # Reusable components
│   │   │   ├── admin/               # Admin-specific components
│   │   │   ├── auth/                # Authentication components
│   │   │   ├── common/              # Common UI components
│   │   │   ├── gym/                 # Gym-related components
│   │   │   ├── member/              # Member dashboard components
│   │   │   └── payment/             # Payment components
│   │   ├── context/                 # Context API state management
│   │   ├── hooks/                   # Custom React hooks
│   │   ├── pages/                   # Page components
│   │   ├── services/                # API service calls
│   │   └── utils/                   # Utility functions
│   └── package.json
│
├── server/                          # Node.js/Express Backend API
│   ├── src/
│   │   ├── app.js                   # Express app setup
│   │   ├── config/                  # Configuration files
│   │   ├── controllers/             # Route controllers (8 files)
│   │   ├── middleware/              # Express middleware
│   │   ├── models/                  # Mongoose schemas
│   │   ├── routes/                  # API routes
│   │   ├── services/                # Business logic
│   │   └── utils/                   # Utility functions
│   ├── server.js                    # Server entry point
│   ├── .env                         # Environment variables
│   └── package.json
│
├── admin/                           # React Admin Panel
│   ├── src/
│   │   ├── components/              # Admin components
│   │   │   ├── Dashboard/
│   │   │   ├── Gyms/
│   │   │   ├── Payments/
│   │   │   ├── Settings/
│   │   │   └── Users/
│   │   ├── layouts/                 # Layout components
│   │   ├── pages/                   # Page components
│   │   ├── redux/                   # Redux store setup
│   │   │   ├── slices/
│   │   │   └── store.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── mobile/                          # React Native Mobile App
│   ├── src/
│   │   ├── components/
│   │   ├── navigation/
│   │   ├── screens/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
│
├── database/                        # Database scripts
│   ├── migrations/                  # Schema migrations
│   │   └── 001_initial_schema.js
│   └── seeds/                       # Sample data
│       └── seed.js
│
├── docker/                          # Docker configuration
│   ├── Dockerfile.client
│   ├── Dockerfile.server
│   └── docker-compose.yml
│
├── docs/                            # Documentation
│   ├── API_DOCS.md                  # API endpoint documentation
│   ├── DATABASE_SCHEMA.md           # Database schema details
│   └── DEPLOYMENT.md                # Deployment guide
│
└── package.json                     # Root package.json

## 🛠 Tech Stack

### Frontend (Client)
- **React** 18.2.0 - UI library
- **React Router DOM** 6.10.0 - Client-side routing
- **Formik** 2.4.2 - Form state management
- **Yup** 1.0.2 - Form validation
- **Axios** 1.3.4 - HTTP client with interceptors
- **React Toastify** 9.1.2 - Toast notifications
- **Chart.js** & **React ChartJS 2** - Data visualization
- **React Icons** 4.8.0 - Icon library
- **Context API** - State management

### Backend (Server)
- **Node.js** & **Express.js** 4.18.2 - Web framework
- **MongoDB** 5.0+ & **Mongoose** 7.0.0 - Database & ODM
- **JWT (jsonwebtoken)** 9.0.0 - Authentication
- **Passport.js** - Authentication middleware (Local & JWT strategies)
- **Bcryptjs** 2.4.3 - Password hashing
- **Multer** 1.4.5 - File upload handling
- **Cloudinary** 1.32.0 - Image storage
- **Nodemailer** 6.9.1 - Email service
- **Express Rate Limiter** - Rate limiting
- **Express Validator** - Input validation
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment variables

### Admin Panel
- **React** 18 - UI framework
- **Redux Toolkit** - State management
- **React Router** - Routing
- **Axios** - HTTP client
- **Recharts** - Charts & graphs
- **React Icons** - Icons

### Mobile App
- **React Native** - Mobile framework
- **React Navigation** - Navigation
- **Axios** - HTTP client
- **AsyncStorage** - Local storage

### DevOps & Deployment
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Node.js** servers

### Database
- **MongoDB** - NoSQL database
- **Mongoose** - ODM with schema validation

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18.0.0 or higher
- **npm** v8.0.0 or higher (or Yarn)
- **MongoDB** v5.0 or higher (local or cloud instance)
- **Git** for version control

### Quick Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/gym-management-system.git
cd gym-management-system
```

#### 2. Install Dependencies for All Modules

**Server Setup:**
```bash
cd server
npm install
```

**Client Setup:**
```bash
cd ../client
npm install
```

**Admin Panel Setup:**
```bash
cd ../admin
npm install
```

**Mobile App Setup (Optional):**
```bash
cd ../mobile
npm install
```

#### 3. Configure Environment Variables

**Server (.env):**
```env
# Database
MONGODB_URI=mongodb://localhost:27017/gym-management
MONGODB_OPTIONS_USEUNIFIEDTOPOLOGY=true

# JWT
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
JWT_EXPIRE=7d

# Server
NODE_ENV=development
PORT=5000

# Email Service (Gmail SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# Cloudinary (Image Storage)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Payment Gateways
SSL_STORE_ID=your_ssl_store_id
SSL_STORE_PASSWD=your_ssl_store_password
BKASH_APP_KEY=your_bkash_app_key
BKASH_APP_SECRET=your_bkash_app_secret
BKASH_USERNAME=your_bkash_username
BKASH_PASSWORD=your_bkash_password
NAGAD_MERCHANT_ID=your_nagad_merchant_id
NAGAD_API_KEY=your_nagad_api_key
```

**Client (.env):**
```env
REACT_APP_API_BASE_URL=http://localhost:5000/api
REACT_APP_PAYMENT_API_URL=https://sandbox.sslcommerz.com
REACT_APP_BKASH_API_URL=https://checkout.bkash.com
REACT_APP_NAGAD_API_URL=https://api.nagad.com
```

**Admin (.env):**
```env
REACT_APP_API_BASE_URL=http://localhost:5000/api
```

#### 4. Start MongoDB
```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in server/.env with your connection string
```

#### 5. Start the Application

**Terminal 1 - Backend Server:**
```bash
cd server
npm run dev
# Server runs on http://localhost:5000
# API available at http://localhost:5000/api
```

**Terminal 2 - Frontend Client:**
```bash
cd client
npm start
# Client runs on http://localhost:3000
```

**Terminal 3 - Admin Panel (Optional):**
```bash
cd admin
npm start
# Admin panel runs on http://localhost:3001
```

### Default Credentials

After running seed.js:
```
Admin Account:
Email: admin@gymhub.com
Password: password123

Gym Owner Account:
Email: owner@gym.com
Password: password123

Member Account:
Email: member@gym.com
Password: password123
```

## 📚 API Documentation

The API follows RESTful conventions with the following main endpoints:

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh-token` - Refresh JWT token

### Gyms
- `GET /api/gyms` - Get all gyms
- `POST /api/gyms` - Create new gym
- `GET /api/gyms/:id` - Get gym details
- `PUT /api/gyms/:id` - Update gym
- `DELETE /api/gyms/:id` - Delete gym

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/change-password` - Change password
- `GET /api/users` - Get all users (admin)

### Memberships
- `GET /api/memberships` - Get memberships
- `POST /api/memberships` - Create membership
- `GET /api/memberships/:id` - Get membership details
- `PUT /api/memberships/:id` - Update membership
- `DELETE /api/memberships/:id` - Delete membership

### Payments
- `POST /api/payments/initiate` - Initiate payment
- `POST /api/payments/verify` - Verify payment
- `GET /api/payments/history` - Get payment history

### Attendance
- `POST /api/attendance/check-in` - Check in member
- `POST /api/attendance/check-out` - Check out member
- `GET /api/attendance/history` - Get attendance history

### Reports (Admin)
- `POST /api/reports/generate` - Generate report
- `GET /api/reports/revenue` - Revenue report
- `GET /api/reports/attendance` - Attendance report
- `GET /api/reports/membership` - Membership report

For detailed API documentation, see [API_DOCS.md](docs/API_DOCS.md)

## 🗄 Database Schema

The system uses the following main collections:

- **Users** - User accounts and profiles
- **Gyms** - Gym facilities and information
- **Memberships** - Member subscriptions
- **Payments** - Transaction records
- **Attendance** - Member check-in/out records
- **Equipment** - Gym equipment inventory
- **Trainers** - Trainer profiles
- **Classes** - Fitness classes
- **Reviews** - Member reviews

For detailed schema information, see [DATABASE_SCHEMA.md](docs/DATABASE_SCHEMA.md)

## 🐳 Docker Deployment

Run the entire application with Docker Compose:

```bash
cd docker
docker-compose up -d
```

This will start:
- MongoDB container
- Backend server (port 5000)
- Frontend client (port 3000)
- Admin panel (port 3001)

### Docker Commands

```bash
# View logs
docker-compose logs -f

# Stop containers
docker-compose down

# Rebuild containers
docker-compose up -d --build

# View running containers
docker ps
```

## 🔧 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB service
mongod

# For Windows, ensure MongoDB service is running
net start MongoDB

# Test connection
mongo "mongodb://localhost:27017/gym-management"
```

### Port Already in Use
```bash
# Find process using port 5000 (backend)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Find process using port 3000 (frontend)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install

# Clear npm cache
npm cache clean --force
npm install
```

### JWT Token Issues
- Ensure `JWT_SECRET` is set in `.env`
- Check token expiration: `JWT_EXPIRE=7d`
- Clear localStorage and try again

### Email Service Issues
- Enable "Less secure app access" for Gmail
- Use App Passwords instead of regular password
- Check SMTP credentials in `.env`

### Payment Gateway Issues
- Verify API keys and credentials
- Check if using sandbox/test environment
- Enable CORS on backend for payment domains

## 📱 User Roles & Permissions

### Admin
- Full system access
- Manage all users and gyms
- Generate reports
- Configure payment settings
- View system analytics

### Gym Owner
- Manage gym information
- View gym members
- Manage equipment
- Schedule classes
- View gym-specific reports

### Member
- Purchase memberships
- Track attendance
- View payment history
- Rate gyms
- View classes

### Trainer
- Manage classes
- Track member attendance
- Update class schedules

## 🧪 Testing

### Backend Tests
```bash
cd server
npm test
```

### Frontend Tests
```bash
cd client
npm test
```

### E2E Testing (Coming Soon)
```bash
npm run test:e2e
```

## 📝 Environment Variables Checklist

**Server:**
- [ ] MONGODB_URI
- [ ] JWT_SECRET
- [ ] JWT_EXPIRE
- [ ] SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
- [ ] CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
- [ ] Payment gateway credentials

**Client:**
- [ ] REACT_APP_API_BASE_URL

**Admin:**
- [ ] REACT_APP_API_BASE_URL

## 🚀 Performance Optimization

- JWT token caching in localStorage
- React memo for component optimization
- Image compression via Cloudinary
- Database query indexing
- API response pagination
- Rate limiting on sensitive endpoints

## 🔒 Security Features

- JWT-based authentication
- Bcrypt password hashing
- CORS configuration
- Rate limiting
- SQL injection prevention
- XSS protection via sanitization
- HTTPS ready (requires SSL certificate)
- Environment variable protection

## 📊 Monitoring & Logging

- Console logging for development
- Error middleware for exception handling
- Transaction logging for payments
- User activity tracking (in progress)

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Coding Standards
- Use ES6+ syntax
- Follow React hooks best practices
- Keep components reusable
- Add comments for complex logic
- Write meaningful commit messages

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support & Contact

- **Email**: support@gymhub.com
- **Documentation**: [docs/](docs/)
- **Issues**: GitHub Issues
- **Discussions**: GitHub Discussions

## 🙏 Acknowledgments

- MongoDB community and documentation
- React and Node.js communities
- All contributors and beta testers
- Open-source libraries and frameworks used

## 📈 Roadmap

### v1.1.0 (Coming Soon)
- [ ] SMS notifications
- [ ] Advanced reporting with custom date ranges
- [ ] Bulk member import
- [ ] Class scheduling conflicts prevention
- [ ] Member mobile app improvements

### v1.2.0 (Planned)
- [ ] AI-powered gym recommendations
- [ ] Fitness tracking and goals
- [ ] Personal trainer booking system
- [ ] Nutrition tracking
- [ ] Social features (challenges, leaderboards)

### v2.0.0 (Future)
- [ ] Mobile app for iOS/Android (complete overhaul)
- [ ] IoT integration with gym equipment
- [ ] Machine learning for member retention
- [ ] Biometric integration
- [ ] Advanced analytics dashboard

## 📊 Project Statistics

- **Total Files**: 100+
- **Lines of Code**: 15,000+
- **Components**: 40+
- **API Endpoints**: 30+
- **Database Collections**: 9
- **Testing Coverage**: In Progress

## 🔄 Version History

### v1.0.0 (Released - 2024)
- ✅ Initial release
- ✅ Core gym management features
- ✅ Payment integration (4 gateways)
- ✅ Admin dashboard
- ✅ Mobile application
- ✅ Attendance tracking
- ✅ Reporting system
- ✅ Email notifications

## 💡 Tips & Best Practices

### For Developers
1. Always validate user input on both frontend and backend
2. Use environment variables for sensitive data
3. Test payment integration in sandbox mode
4. Keep database indexes optimized
5. Use pagination for large datasets
6. Implement proper error handling

### For Gym Owners
1. Keep member information updated
2. Regularly review attendance reports
3. Configure payment methods early
4. Test notifications before going live
5. Backup data regularly
6. Monitor subscription renewal rates

### For Members
1. Set up auto-renewal for memberships
2. Check attendance history regularly
3. Complete profile information
4. Use saved payment methods for faster checkout
5. Rate gyms and provide feedback

## 📝 Notes

- The system supports multiple gyms managed by different owners
- Payment gateways are configured for Bangladesh (can be adapted)
- Email service requires SMTP configuration
- All timestamps are stored in UTC
- Images are stored via Cloudinary for scalability

## 🔐 Security Recommendations

For production deployment:
1. Enable HTTPS/SSL
2. Use strong JWT_SECRET (minimum 32 characters)
3. Configure firewall rules
4. Set up database backups
5. Enable rate limiting
6. Use environment-specific configurations
7. Implement request validation
8. Set up monitoring and alerting

---

**Made with ❤️ by the GymHub Development Team**

**Last Updated**: April 2024
**Current Version**: 1.0.0
