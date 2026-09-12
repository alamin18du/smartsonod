# SmartSonod - ডিজিটাল সনদ সেবা প্ল্যাটফর্ম

## প্রকল্পের বর্ণনা
SmartSonod হল একটি সম্পূর্ণ অনলাইন সনদ সেবা প্ল্যাটফর্ম যেখানে নাগরিকরা নিম্নলিখিত সনদ আবেদন করতে পারেন:

- **জন্ম নিবন্ধন সনদ**
- **মৃত্যু নিবন্ধন সনদ**
- **বিবাহ নিবন্ধন সনদ**
- **শিক্ষাগত সনদ**
- **চরিত্র সনদ**

## প্রধান বৈশিষ্ট্য

### ব্যবহারকারী বৈশিষ্ট্য
- ✅ ব্যবহারকারী নিবন্ধন এবং লগইন
- ✅ নিজস্ব প্রোফাইল ব্যবস্থাপনা
- ✅ সনদ আবেদন ফর্ম
- ✅ আবেদনের অবস্থা ট্র্যাক করা
- ✅ অনলাইন পেমেন্ট (Stripe)
- ✅ ডাউনলোডযোগ্য ডিজিটাল সনদ
- ✅ ইমেইল বিজ্ঞপ্তি

### প্রশাসক বৈশিষ্ট্য
- ✅ সকল আবেদন পরিচালনা
- ✅ সনদ অনুমোদন/বাতিল
- ✅ ব্যবহারকারী ব্যবস্থাপনা
- ✅ ড্যাশবোর্ড এবং পরিসংখ্যান
- ✅ পেমেন্ট ট্র্যাকিং

## প্রযুক্তি স্ট্যাক

### ব্যাকএন্ড
- Node.js + Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Stripe Payment Gateway

### ফ্রন্টএন্ড
- React.js
- Redux (State Management)
- Tailwind CSS
- Axios

## ইনস্টলেশন

### প্রয়োজনীয়তা
- Node.js (v14+)
- MongoDB
- npm / yarn

### সেটআপ ধাপ

1. **রিপোজিটরি ক্লোন করুন**
```bash
git clone https://github.com/adminvai23-tech/smartsonod.git
cd smartsonod
```

2. **ব্যাকএন্ড সেটআপ**
```bash
npm install
cp .env.example .env
```

3. **.env ফাইল সম্পাদনা করুন**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/smartsonod
JWT_SECRET=your_secret_key
STRIPE_SECRET_KEY=your_stripe_key
```

4. **সার্ভার চালান**
```bash
npm run dev
```

5. **ফ্রন্টএন্ড সেটআপ**
```bash
cd client
npm install
npm start
```

## API এন্ডপয়েন্ট

### প্রমাণীকরণ
- `POST /api/auth/register` - নতুন ব্যবহারকারী নিবন্ধন
- `POST /api/auth/login` - ব্যবহারকারী লগইন

### সনদ
- `POST /api/certificates/apply` - সনদের জন্য আবেদন
- `GET /api/certificates/my-certificates` - আমার সনদ
- `GET /api/certificates/:id` - সনদ বিস্তারিত

### পেমেন্ট
- `POST /api/payments/create-payment-intent` - পেমেন্ট উদ্দেশ্য তৈরি
- `POST /api/payments/confirm-payment` - পেমেন্ট নিশ্চিত করুন

### প্রশাসক
- `GET /api/admin/certificates` - সকল আবেদন
- `PUT /api/admin/certificate/:id/approve` - আবেদন অনুমোদন
- `PUT /api/admin/certificate/:id/reject` - আবেদন বাতিল
- `GET /api/admin/stats` - ড্যাশবোর্ড পরিসংখ্যান

## ফাইল স্ট্রাকচার
```
smarsonod/
├── models/           # MongoDB স্কিমা
├── routes/           # API রুট
├── middleware/       # কাস্টম মিডলওয়্যার
├── client/           # React ফ্রন্টএন্ড
├── server.js         # মূল সার্ভার ফাইল
├── package.json      # ডিপেন্ডেন্সি
└── .env.example      # পরিবেশ ভেরিয়েবল টেমপ্লেট
```

## সনদের মূল্য নির্ধারণ
- জন্ম নিবন্ধন: ৫০০ টাকা
- মৃত্যু নিবন্ধন: ৫০০ টাকা
- বিবাহ নিবন্ধন: ৬০০ টাকা
- শিক্ষাগত সনদ: ৪০০ টাকা
- চরিত্র সনদ: ৩০০ টাকা

## অবদান
অবদান রাখতে স্বাগতম! দয়া করে একটি পুল অনুরোধ তৈরি করুন।

## লাইসেন্স
MIT License

## যোগাযোগ
📧 Email: admin@smartsonod.com
📱 Phone: +880 1XXX XXXXXX

---
**SmartSonod দিয়ে আপনার সনদ পান সহজেই!** ✨
