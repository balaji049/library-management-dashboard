# 📚 Library Management Dashboard (MERN Stack)

A full-stack **Library Management Dashboard** built using **React, Node.js, Express, and MongoDB**.
This system helps manage books, students, borrow history, and real-time analytics through an interactive dashboard.

---

## 🚀 Features

### 📊 Dashboard Analytics

* Total books borrowed
* Active issues
* Overdue books
* Returned today
* 📈 Borrow vs Return chart
* 📊 Popular books chart

---

### 📚 Books Inventory

* View all books with:

  * Author
  * ISBN
  * Category
  * Year
  * Availability
* Search & filter books
* Color-coded stock status:

  * 🟢 Available
  * 🟡 Low Stock
  * 🔴 Out of Stock

---

### 🧑‍🎓 Student Directory

* View student details:

  * Name, Roll No, Course
  * Email, Contact
* Search students
* Track borrowed books per student

---

### 📜 Borrow History

* Track issued books
* Status indicators:

  * Returned
  * Borrowed
  * Late
* Real-time updates from backend

---

### ⏰ Due Soon Alerts

* Shows books nearing due date
* Helps avoid overdue penalties

---

## 🛠 Tech Stack

### Frontend

* React.js
* CSS (Custom UI + Animations)
* Chart.js (Data Visualization)

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)

---

## 📁 Project Structure

```
library-management-dashboard/
├── frontend/        # React UI
│   ├── src/
│   └── package.json
├── backend/         # Node + Express API
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```
git clone https://github.com/balaji049/library-management-dashboard.git
cd library-management-dashboard
```

---

### 2️⃣ Setup Backend

```
cd backend
npm install
```

Create `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Run backend:

```
npm run dev
```

---

### 3️⃣ Setup Frontend

```
cd frontend
npm install
npm start
```

---

## 🌱 Seed Database (Important)

To insert sample data:

```
node src/seed.js
```

This will populate:

* Books
* Students
* Borrow History

---

## 🔗 API Endpoints

| Route                          | Description       |
| ------------------------------ | ----------------- |
| `/api/dashboard/stats`         | Dashboard stats   |
| `/api/dashboard/popular-books` | Top books         |
| `/api/books`                   | Books inventory   |
| `/api/students`                | Student directory |
| `/api/borrows/history`         | Borrow history    |
| `/api/borrows/due-soon`        | Due alerts        |

---

## 🎯 Future Enhancements

* 🔐 Admin Authentication (Login System)
* 📥 Add/Edit/Delete (CRUD UI)
* 📊 Advanced filters & sorting
* 📄 Export reports (PDF/Excel)
* ☁️ Deployment (Render / Vercel)

---

## 👨‍💻 Author

**Balaji Bhairwad**

* GitHub: https://github.com/balaji049

---

## ⭐ If you like this project

Give it a ⭐ on GitHub!
