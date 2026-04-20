# Deployment Guide

## Prerequisites
- Node.js 18+
- MongoDB 5.0+
- Docker & Docker Compose (optional)
- Git

## Environment Setup

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/gym-management
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRE=7d
NODE_ENV=production
PORT=5000
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
SSL_STORE_ID=your_ssl_store_id
SSL_STORE_PASSWD=your_ssl_password
BKASH_APP_KEY=your_bkash_key
BKASH_APP_SECRET=your_bkash_secret
BKASH_USERNAME=your_bkash_username
BKASH_PASSWORD=your_bkash_password
NAGAD_MERCHANT_ID=your_nagad_merchant_id
NAGAD_API_KEY=your_nagad_api_key
STRIPE_SECRET_KEY=your_stripe_key
```

### Frontend (.env)
```
REACT_APP_API_BASE_URL=https://api.yourdomain.com
REACT_APP_PAYMENT_API_URL=https://sandbox.sslcommerz.com
REACT_APP_BKASH_API_URL=https://checkout.bkash.com
REACT_APP_NAGAD_API_URL=https://api.nagad.com
```

## Local Development

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/gym-management-system.git
cd gym-management-system
```

### 2. Install Dependencies
```bash
cd server && npm install
cd ../client && npm install
cd ../admin && npm install
cd ../mobile && npm install
```

### 3. Start MongoDB
```bash
mongod
```

### 4. Start Backend Server
```bash
cd server
npm run dev
```

### 5. Start Frontend Client
```bash
cd client
npm start
```

### 6. Start Admin Panel
```bash
cd admin
npm start
```

## Docker Deployment

### Build and Run with Docker Compose
```bash
docker-compose up -d
```

### Access Applications
- Client: http://localhost:3000
- Admin: http://localhost:3001
- Server API: http://localhost:5000

## Production Deployment

### Using AWS EC2

1. Launch EC2 instance (Ubuntu 20.04)
2. Install Node.js and MongoDB
3. Clone repository
4. Configure environment variables
5. Build and deploy using PM2:

```bash
npm install -g pm2
pm2 start server.js --name "gym-server"
pm2 save
pm2 startup
```

### Using Heroku

```bash
heroku create gym-management-api
git push heroku main
heroku config:set MONGODB_URI=your_mongodb_uri
```

### Using AWS S3 & CloudFront for Frontend
```bash
npm run build
aws s3 sync build/ s3://your-bucket-name/
```

## Database Backup

### Backup MongoDB
```bash
mongodump --uri "mongodb://username:password@localhost:27017/gym-management" --out ./backup
```

### Restore MongoDB
```bash
mongorestore --uri "mongodb://username:password@localhost:27017/gym-management" ./backup
```

## Security Checklist

- [ ] Use HTTPS/SSL certificates
- [ ] Set strong JWT_SECRET
- [ ] Enable CORS for specific domains only
- [ ] Rate limit API endpoints
- [ ] Validate all user inputs
- [ ] Use environment variables for sensitive data
- [ ] Enable database authentication
- [ ] Set up firewall rules
- [ ] Enable logging and monitoring
- [ ] Regular security audits

## Monitoring

### Application Health Check
```bash
curl http://localhost:5000/health
```

### View Logs
```bash
pm2 logs gym-server
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB service is running
- Check connection string in .env
- Verify network connectivity

### CORS Error
- Check CORS configuration in app.js
- Verify frontend domain is whitelisted

### Payment Gateway Issues
- Verify API credentials
- Check sandbox/production mode
- Review payment service logs
