# Database Schema

## Collections

### Users
```
{
  _id: ObjectId,
  firstName: String,
  lastName: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  role: String (admin|gym_owner|member|trainer),
  profilePicture: String,
  dateOfBirth: Date,
  gender: String,
  address: String,
  city: String,
  state: String,
  zipCode: String,
  isVerified: Boolean,
  isActive: Boolean,
  gymId: ObjectId (ref: Gym),
  createdAt: Date,
  updatedAt: Date
}
```

### Gyms
```
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  phone: String,
  address: String,
  city: String,
  state: String,
  zipCode: String,
  latitude: Number,
  longitude: Number,
  description: String,
  logo: String,
  banner: String,
  website: String,
  owner: ObjectId (ref: User),
  facilities: [String],
  amenities: [String],
  totalMembers: Number,
  rating: Number,
  isVerified: Boolean,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Memberships
```
{
  _id: ObjectId,
  member: ObjectId (ref: User),
  gym: ObjectId (ref: Gym),
  planType: String (monthly|quarterly|yearly),
  startDate: Date,
  endDate: Date,
  price: Number,
  status: String (active|expired|suspended|cancelled),
  autoRenew: Boolean,
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Payments
```
{
  _id: ObjectId,
  user: ObjectId (ref: User),
  gym: ObjectId (ref: Gym),
  amount: Number,
  currency: String,
  paymentMethod: String (bkash|nagad|ssl_commerz|credit_card),
  transactionId: String (unique),
  status: String (pending|success|failed|refunded),
  membership: ObjectId (ref: Membership),
  description: String,
  metadata: Mixed,
  createdAt: Date,
  updatedAt: Date
}
```

### Attendance
```
{
  _id: ObjectId,
  member: ObjectId (ref: User),
  gym: ObjectId (ref: Gym),
  checkInTime: Date,
  checkOutTime: Date,
  status: String (present|absent|late),
  createdAt: Date,
  updatedAt: Date
}
```

### Equipment
```
{
  _id: ObjectId,
  name: String,
  gym: ObjectId (ref: Gym),
  category: String,
  quantity: Number,
  condition: String (excellent|good|fair|poor),
  purchaseDate: Date,
  lastMaintenanceDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Trainers
```
{
  _id: ObjectId,
  user: ObjectId (ref: User),
  gym: ObjectId (ref: Gym),
  specialization: [String],
  experience: Number,
  certification: [String],
  hourlyRate: Number,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Classes
```
{
  _id: ObjectId,
  name: String,
  gym: ObjectId (ref: Gym),
  trainer: ObjectId (ref: Trainer),
  schedule: String,
  capacity: Number,
  duration: Number,
  participants: [ObjectId (ref: User)],
  createdAt: Date,
  updatedAt: Date
}
```

### Reviews
```
{
  _id: ObjectId,
  user: ObjectId (ref: User),
  gym: ObjectId (ref: Gym),
  rating: Number (1-5),
  comment: String,
  isApproved: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Indexes
- `users.email` - unique index
- `gyms.email` - unique index
- `payments.transactionId` - unique index
- `memberships(member, gym)` - compound index
