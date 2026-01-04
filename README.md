# Augustana Hub – Frontend

The frontend for **Augustana Hub**, a student discovery platform for Augustana Campus.  
This React application allows users to **register student profiles** and **browse other students** using filters such as course, start year, and demographics.

This frontend connects to a **Spring Boot + PostgreSQL REST API** and features a modern, responsive design with clean UI architecture.

---

## 🚀 Features (V1)

### Pages
- **Landing Page** with hero section, "How It Works" guide, stats, and call-to-action
- **Student Registration** form with validation and success state
- **Explore Students** page with advanced filtering sidebar
- **Student Detail** page with comprehensive profile information

### Functionality
- Student registration with required and optional fields
- Browse students in a modern card-based grid layout
- Filter students by:
  - First Name
  - Last Name
  - Course
  - Start Year
  - Country
  - Ethnicity
  - Gender
- Real-time filtering with URL query parameters
- Responsive design (mobile-first, desktop-optimized)
- Clean separation between UI and API logic

### Design Features
- Modern design system with neutral and accent color scheme
- Reusable UI components (Button, Input, Select)
- SVG icons throughout the interface
- Gradient backgrounds and smooth transitions
- Sticky navigation header
- Loading and error states

> **Note:** Authentication is intentionally excluded in V1.

---

## 🧱 Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **JavaScript (ES6+)** - No TypeScript (backend is Spring Boot)
- **Axios** - HTTP client for API calls
- **React Router** - Client-side routing
- **CSS** - Custom design system with CSS variables

---

## 📦 Project Structure

```text
src/
 ├─ components/       # Reusable UI components
 │   ├─ Button.jsx          # Button component with variants
 │   ├─ Input.jsx           # Input field component
 │   ├─ Select.jsx          # Select dropdown component
 │   ├─ Navbar.jsx          # Navigation header
 │   ├─ StudentCard.jsx     # Student card display
 │   └─ FilterPanel.jsx     # Filter sidebar component
 ├─ pages/            # Route-level pages
 │   ├─ Home.jsx            # Landing page with hero, stats, CTA
 │   ├─ Register.jsx        # Student registration form
 │   ├─ Explore.jsx          # Student browsing with filters
 │   └─ StudentDetail.jsx   # Individual student profile
 ├─ services/         # API service layer
 │   └─ studentService.js   # Centralized API calls
 ├─ App.jsx           # Main app with routing
 ├─ App.css           # App-level styles
 ├─ index.css         # Global styles and design system
 └─ main.jsx          # Application entry point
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
