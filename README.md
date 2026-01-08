# 🎓 Student Registration System - MERN Stack

A full-stack web application for managing student records using MongoDB, Express.js, React.js, and Node.js. This project demonstrates complete CRUD operations with a modern **multi-page interface** using React Router, perfect for college lab assignments and learning MERN stack development.

## 📋 Features

- ✅ **Multi-page Application** with 5 distinct pages and navigation
- ✅ **Home/Dashboard** - Welcome page with feature highlights
- ✅ **Add Student** - Dedicated page to register new students
- ✅ **View Students** - Browse all students with search and filter
- ✅ **Student Details** - View and edit individual student information
- ✅ **About** - Complete project documentation and tech stack info
- ✅ Form validation and error handling
- ✅ Responsive design with Bootstrap 5
- ✅ Success/Error message notifications
- ✅ RESTful API architecture
- ✅ Modern UI with gradient designs

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management

### Frontend
- **React.js** - UI library
- **React Router v6** - Multi-page navigation
- **Axios** - HTTP client
- **Bootstrap 5** - CSS framework
- **React Hooks** - useState, useEffect, useParams, useNavigate
- **Custom CSS** - Modern gradient designs

## 📁 Project Structure

```
Student_Registration/
│
├── backend/
│   ├── models/
│   │   └── Student.js          # Student schema
│   ├── routes/
│   │   └── studentRoutes.js    # API routes
│   ├── .env                     # Environment variables
│   ├── server.js                # Entry point
│   └── package.json             # Backend dependencies
│
├── frontend/
│   ├── public/
│   │   └── index.html           # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js        # Navigation component
│   │   │   ├── Navbar.css       # Navigation styles
│   │   │   ├── StudentForm.js   # (Legacy - not used in routing)
│   │   │   └── StudentList.js   # (Legacy - not used in routing)
│   │   ├── pages/
│   │   │   ├── Home.js          # Home/Dashboard page
│   │   │   ├── Home.css         # Home page styles
│   │   │   ├── AddStudent.js    # Add student page
│   │   │   ├── AddStudent.css   # Add student styles
│   │   │   ├── ViewStudents.js  # View all students page
│   │   │   ├── ViewStudents.css # View students styles
│   │   │   ├── StudentDetails.js # Individual student details page
│   │   │   ├── StudentDetails.css # Student details styles
│   │   │   ├── About.js         # About/Documentation page
│   │   │   └── About.css        # About page styles
│   │   ├── App.js               # Main app with routing
│   │   ├── App.css              # App styles
│   │   ├── index.js             # Entry point
│   │   └── index.css            # Global styles
│   └── package.json             # Frontend dependencies
│
├── .gitignore
└── README.md
```

## 🌐 Application Pages

### 1. **Home Page** (`/`)
   - Welcome screen with feature highlights
   - Overview of MERN stack technologies
   - Quick action buttons to add or view students
   - Statistics and key features display

### 2. **Add Student** (`/add-student`)
   - Dedicated form to register new students
   - Input validation and error handling
   - Automatic redirect to student list after successful addition
   - Form reset functionality

### 3. **View Students** (`/students`)
   - Complete list of all registered students
   - Search functionality (by name, ID, or email)
   - Filter by course and year
   - Quick actions: View details and Delete
   - Real-time student count

### 4. **Student Details** (`/student/:id`)
   - Detailed view of individual student information
   - Edit mode to update student details
   - Delete student option
   - Creation and update timestamps
   - Back navigation to student list

### 5. **About** (`/about`)
   - Complete project documentation
   - Technology stack details
   - API endpoints reference
   - Database schema information
   - Learning objectives and use cases

## 🚀 Installation and Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas cloud)
- npm or yarn package manager

### Step 1: Clone or Download the Project
```bash
cd Student_Registration
```

### Step 2: Setup Backend

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Open `.env` file
   - Update MongoDB connection string:
   
   **For Local MongoDB:**
   ```
   MONGO_URI=mongodb://localhost:27017/student_registration
   PORT=5000
   ```
   
   **For MongoDB Atlas:**
   ```
   MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/student_registration
   PORT=5000
   ```

4. Start the backend server:
```bash
npm start
```
   Or for development with auto-restart:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Step 3: Setup Frontend

1. Open a new terminal and navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/students` | Add a new student |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get student by ID |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

## 💾 Student Schema

```javascript
{
  studentId: String (unique, required),
  name: String (required),
  email: String (required, valid email format),
  course: String (required),
  year: Number (1-4, required),
  createdAt: Date,
  updatedAt: Date
}
```

## 🎯 Usage Guide

1. **Adding a Student:**
   - Fill in all fields in the form
   - Click "Add Student" button
   - Student will appear in the table below

2. **Editing a Student:**
   - Click "Edit" button in the student row
   - Form will populate with student data
   - Update fields and click "Update Student"

3. **Deleting a Student:**
   - Click "Delete" button in the student row
   - Confirm deletion in the popup

## 🔧 Troubleshooting

### Backend Issues

**MongoDB Connection Error:**
- Ensure MongoDB is running locally or check Atlas connection string
- Verify network access in MongoDB Atlas
- Check username/password in connection string

**Port Already in Use:**
- Change PORT in `.env` file
- Kill process using port 5000: 
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # macOS/Linux
  lsof -ti:5000 | xargs kill
  ```

### Frontend Issues

**CORS Error:**
- Ensure backend server is running
- Check CORS is enabled in `server.js`

**API Connection Error:**
- Verify backend URL in `App.js` matches your backend port
- Check both servers are running

## 📚 Learning Objectives

This project covers:
- RESTful API design
- MongoDB CRUD operations
- React component architecture
- State management with hooks
- Async/await and Promises
- Error handling
- Form validation
- HTTP requests with Axios
- Environment configuration

## 🎓 Ideal For

- College lab assignments
- MERN stack learning projects
- Web development course projects
- Portfolio projects for beginners
- Understanding full-stack architecture

## 📝 Future Enhancements

- User authentication and authorization
- Search and filter functionality
- Pagination for large datasets
- File upload for student photos
- Export data to CSV/PDF
- Advanced validation
- Unit and integration tests

## 👨‍💻 Development

**Backend Development:**
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

**Frontend Development:**
```bash
cd frontend
npm start    # Hot reload enabled
```

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📄 License

This project is open source and available for educational purposes.

## 📧 Support

For issues or questions, please create an issue in the project repository.

---

**Happy Coding! 🚀**

Made with ❤️ for learning MERN Stack Development
