# Augustana Hub – Frontend

The frontend for **Augustana Hub**, a student discovery platform for Augustana Campus.  
This React application allows users to **register student profiles** and **browse other students** using filters such as course, start year, and demographics.

This frontend connects to a **Spring Boot + PostgreSQL REST API** and focuses on usability, clarity, and clean UI architecture.

---

## 🚀 Features (V1)

- Landing page with clear entry points (Sign Up / Explore)
- Student registration form
- Browse students in a card-based layout
- Filter students by:
  - First Name
  - Last Name
  - Course
  - Start Year
  - Country
  - Ethnicity
  - Gender
- Student detail page
- Responsive layout
- Clean separation between UI and API logic

> **Note:** Authentication is intentionally excluded in V1.

---

## 🧱 Tech Stack

- **React**
- **Vite**
- **JavaScript**
- **Axios**
- **React Router**
- **CSS**

---

## 📦 Project Structure

```text
src/
 ├─ api/              # API configuration
 ├─ components/       # Reusable UI components
 ├─ pages/            # Route-level pages
 │   ├─ Home.jsx
 │   ├─ Register.jsx
 │   ├─ Explore.jsx
 │   └─ StudentDetail.jsx
 ├─ services/         # API service layer
 │   └─ studentService.js
 ├─ App.jsx
 └─ main.jsx
```

---

## 🌐 Backend Integration

This frontend consumes the **Augustana Hub Backend API**:

- **POST** `/api/students`
- **GET** `/api/students`
- **GET** `/api/students/{id}`

Filtering is implemented via query parameters, for example:

```
/api/students?course=Computer Science&startYear=2022
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

This allows easy switching between local and deployed backends.

---

## ▶️ Running the Project Locally

### 1. Install dependencies

```bash
npm install
```

### 2. Start the dev server

```bash
npm run dev
```

The app will run at:

```
http://localhost:5173
```

---

## 🔁 CORS Requirements

Ensure the backend allows requests from:

```
http://localhost:5173
```

---

## 🧭 Roadmap (V2)

- Authentication (JWT-based)
- Profile ownership and editing
- Admin moderation
- Advanced search & sorting
- Profile images
- Analytics and insights

---

## 📄 License

MIT — free to use and modify.

---

## 👤 Author

**Chisom (Jason) Chiobi**  
Full-stack developer  
Augustana Campus, University of Alberta
