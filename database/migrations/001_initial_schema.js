db.createCollection("users");
db.createCollection("gyms");
db.createCollection("memberships");
db.createCollection("payments");
db.createCollection("attendance");
db.createCollection("equipment");
db.createCollection("trainers");
db.createCollection("classes");
db.createCollection("reviews");

db.users.createIndex({ email: 1 }, { unique: true });
db.gyms.createIndex({ email: 1 }, { unique: true });
db.payments.createIndex({ transactionId: 1 }, { unique: true });
db.memberships.createIndex({ member: 1, gym: 1 });
