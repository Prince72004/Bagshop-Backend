# 👜 BagShop — Bag Shopping App

Node.js + Express + EJS + Mongoose ka full shopping backend with User & Admin panels.

---

## 🚀 Setup — Step by Step

### Step 1: Dependencies Install Karo
```bash
cd bagshop
npm install
```

### Step 2: MongoDB Setup (2 options)

#### ✅ Option A: MongoDB Atlas (Free — No Local Server Needed)
1. https://www.mongodb.com/atlas pe jao
2. Free account banao
3. **"Build a Database"** → **M0 Free** (free tier) select karo
4. Username & password set karo (yaad rakh lo)
5. **"Network Access"** → **"Add IP Address"** → **"Allow Access from Anywhere"** click karo
6. **"Database"** → **"Connect"** → **"Drivers"** → connection string copy karo
7. `.env` file mein paste karo:
```
MONGODB_URI=mongodb+srv://myuser:mypassword@cluster0.abc123.mongodb.net/bagshop?retryWrites=true&w=majority
```

#### ✅ Option B: Local MongoDB (agar pehle se install hai)
```
MONGODB_URI=mongodb://localhost:27017/bagshop
```

### Step 3: Server Start Karo
```bash
npm run dev    # development (auto-restart)
# ya
npm start      # production
```

### Step 4: Admin Account Banao (Pehli Baar)
Browser mein jao: **http://localhost:3000/admin/setup**
- Apna admin name, email, password daalo
- Submit karo — yeh page sirf ek baar kaam karta hai

---

## 🌐 URLs

| URL | Description |
|-----|-------------|
| `http://localhost:3000` | Home Page |
| `http://localhost:3000/signup` | User Sign Up |
| `http://localhost:3000/login` | User Login |
| `http://localhost:3000/bag` | Shop (all bags) |
| `http://localhost:3000/cart` | Shopping Cart |
| `http://localhost:3000/orders` | My Orders |
| `http://localhost:3000/profile` | User Profile |
| `http://localhost:3000/admin/setup` | Admin Setup (1st time only) |
| `http://localhost:3000/admin/login` | Admin Login |
| `http://localhost:3000/admin/dashboard` | Admin Dashboard |
| `http://localhost:3000/admin/bags` | Manage Products |
| `http://localhost:3000/admin/users` | Manage Users |
| `http://localhost:3000/admin/orders` | Manage Orders |

---

## 📁 Project Structure

```
bagshop/
├── server.js              ← Entry point
├── .env                   ← Config (MongoDB URI etc.)
├── package.json
│
├── models/
│   ├── User.js            ← User model (cart + orders embedded)
│   ├── Admin.js           ← Admin model
│   └── Bag.js             ← Product model
│
├── controllers/
│   ├── userController.js  ← Signup, Login, Profile, Orders
│   ├── adminController.js ← Dashboard, CRUD bags/users/orders
│   ├── bagController.js   ← Shop, Product detail
│   └── cartController.js  ← Cart, Checkout
│
├── routes/
│   ├── userRoutes.js
│   ├── adminRoutes.js
│   ├── bagRoutes.js
│   └── cartRoutes.js
│
├── middleware/
│   └── auth.js            ← Session-based auth guards
│
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── user/
│   │   ├── home.ejs
│   │   ├── signup.ejs
│   │   ├── login.ejs
│   │   ├── shop.ejs
│   │   ├── bagDetail.ejs
│   │   ├── cart.ejs
│   │   ├── profile.ejs
│   │   └── orders.ejs
│   ├── admin/
│   │   ├── adminHeader.ejs
│   │   ├── adminFooter.ejs
│   │   ├── setup.ejs
│   │   ├── login.ejs
│   │   ├── dashboard.ejs
│   │   ├── bags.ejs
│   │   ├── addBag.ejs
│   │   ├── editBag.ejs
│   │   ├── users.ejs
│   │   └── orders.ejs
│   └── 404.ejs
│
└── public/
    ├── css/
    │   ├── style.css      ← User frontend styles
    │   └── admin.css      ← Admin panel styles
    └── images/            ← Bag product images yahan rakh
```

---

## ✨ Features

### User Side
- ✅ Sign Up / Login / Logout (session based)
- ✅ Browse bags with search, filter by category, sort by price
- ✅ Bag detail page with related products
- ✅ Add to cart / Remove from cart
- ✅ Place order (checkout)
- ✅ Order history with status
- ✅ Profile update

### Admin Side
- ✅ Separate admin login & session
- ✅ Dashboard with stats (users, bags, orders)
- ✅ Add / Edit / Delete bags
- ✅ View all users, delete users
- ✅ View all orders, update order status (Pending → Shipped → Delivered etc.)

---

## 🔧 Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (via Mongoose)
- **Frontend:** EJS templates
- **Auth:** express-session + bcryptjs
- **Other:** connect-flash, method-override, dotenv
