# Student Management System

A full-stack web application built with **React, Spring Boot, and MySQL** to manage student academic records efficiently through a responsive and user-friendly interface.

---

## Overview

The Student Management System provides a centralized platform for managing student information.

It allows users to add, view, update, delete, search, filter, and sort student records. The application follows a frontend-backend architecture, where React handles the user interface and Spring Boot provides REST APIs connected to a MySQL database.

## Features

- **Dashboard:** Displays total students, average GPA, major distribution, and recently added students.
- **Student Management:** Add, view, edit, and delete student records.
- **Search:** Search students by name, email, or major.
- **Filtering:** Filter student records by major.
- **Sorting:** Sort students by name and GPA in ascending or descending order.
- **Pagination:** Navigate through student records page by page.
- **Form Validation:** Validate student information before submission.
- **Error Handling:** Handle API errors, invalid requests, and missing student records.
- **Responsive UI:** Bootstrap-based interface for different screen sizes.

---

## Application Screenshots

### 1. Login

Users can sign in with their account or choose to register or sign in with Google.

![Login](screenshots/0-Login_Page.png)

### 2. Dashboard

![Dashboard](screenshots/1-Dashboard.png)

### 3. Students List

Displays all student records in a structured table. Users can search by name, email, or major, filter by major, sort by name or GPA, and navigate through paginated results. View, Edit, and Delete actions are also available.

![Students List](screenshots/2-Students_List.png)

### 4. Add Student

Allows users to register new students by entering their name, email address, major, and GPA. Form validation helps ensure that submitted information is valid.

![Add Student](screenshots/3-Add_Student.png)

### 5. Student Details

Displays an individual student's profile, including their student ID, email address, major, and GPA.

![Student Details](screenshots/4-Student_Details_Page.png)

### 6. Student Management System Architecture
![Student Management System Architecture](screenshots/architecture.png)

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, JavaScript, HTML, CSS |
| Styling | Bootstrap 5 |
| Routing | React Router |
| Backend | Java, Spring Boot |
| API | Spring REST APIs |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| Frontend Build Tool | Vite |
| Backend Build Tool | Maven |
| Version Control | Git and GitHub |

---

## Project Architecture

The application follows a layered architecture with separate frontend and backend responsibilities.

```text
              USER
                |
                v
       REACT FRONTEND
                |
        React Components
                |
          React Router
                |
          Custom Hooks
                |
          API Services
                |
          HTTP Requests
                |
                v
       SPRING BOOT BACKEND
                |
           Controller
                |
            Service
                |
           Repository
                |
          Spring Data JPA
                |
                v
            MYSQL DB
```

### Backend Layers

- **Controller:** Handles incoming HTTP requests and returns API responses.
- **Service:** Contains business logic and application operations.
- **Repository:** Communicates with the database using Spring Data JPA.
- **Model:** Defines the Student entity and its database mapping.
- **Exception:** Handles application exceptions and provides structured error responses.

### Frontend Structure

- **Components:** Contains reusable UI components and dashboard components.
- **Pages:** Contains application pages such as Home, Students, Add Student, Edit Student, and Student Details.
- **Hooks:** Contains reusable React hooks for data fetching.
- **Services:** Handles communication with backend REST APIs.

---

## Project Structure

```text
Student-Management-System/
│
├── frontend/
│   ├── public/
│   │   └── images/
│   ├── src/
│   │   ├── Component/
│   │   │   ├── Dashboard/
│   │   │   ├── Navbar/
│   │   │   ├── StudentCard/
│   │   │   └── ReusableComponents/
│   │   ├── Hooks/
│   │   ├── Pages/
│   │   ├── Services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/studentmanagement/backend/
│   │       │   ├── Controller/
│   │       │   ├── Model/
│   │       │   ├── Repository/
│   │       │   ├── Service/
│   │       │   └── Exception/
│   │       └── resources/
│   │           └── application.properties
│   ├── .env.example
│   ├── .gitignore
│   └── pom.xml
│
├── screenshots/
│   ├── 0-Login_Page.png
│   ├── 1-Dashboard.png
│   ├── 2-Students_List.png
│   ├── 3-Add_Student.png
│   ├── 4-Student_Details_Page.png
│   └── architecture.png
│
└── README.md
```

---

## Database Configuration

The application uses MySQL to store student information.

### Create Database

Execute the following SQL command in MySQL:

```sql
CREATE DATABASE studentmanagment;
```

### Configure Environment

Copy `backend/.env.example` to `backend/.env` and update its values for your local setup. The environment variable names used by `application.properties` are:

```properties
DB_URL=jdbc:mysql://localhost:3306/studentmanagment
DB_USERNAME=your_username
DB_PASSWORD=your_password
JWT_SECRET=replace_with_a_strong_base64_secret
GOOGLE_CLIENT_SECRET=replace_with_google_client_secret
COOKIE_SECURE=false
COOKIE_SAME_SITE=Lax
FRONTEND_URL=http://localhost:5173
DB_DDL_AUTO=validate
DB_SHOW_SQL=false
DB_FORMAT_SQL=false
```

`DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`, and `GOOGLE_CLIENT_SECRET` must be set. Replace the sample credentials and secrets with your own values; do not commit them. The `.env` file is ignored by Git. Keep it private and do not upload it to GitHub.

For production, set `COOKIE_SECURE=true`, configure `COOKIE_SAME_SITE` as appropriate for your deployment, and set `FRONTEND_URL` to the deployed frontend origin.

---

## Getting Started

### Prerequisites

Make sure the following software is installed:

- Java Development Kit (JDK 25, matching the current project compiler configuration)
- Node.js and npm
- MySQL Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/paramesh-builds/StudentManagementSystem..git Student-Management-System
cd Student-Management-System
```

### 2. Configure the Database

Create the `studentmanagment` database in MySQL.

Copy `backend/.env.example` to `backend/.env` and provide your local configuration as described above.

### 3. Run the Backend

Open a terminal:

```bash
cd backend
```

Start the Spring Boot application on Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

On Linux or macOS:

```bash
./mvnw spring-boot:run
```

The backend will run at:

`http://localhost:8080`

### 4. Run the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

---

## REST API Documentation

**Base URL:** `http://localhost:8080/api`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/students` | Retrieve all students |
| GET | `/students/{id}` | Retrieve a student by ID |
| POST | `/students` | Add a new student |
| PUT | `/students/{id}` | Update student information |
| DELETE | `/students/{id}` | Delete a student |

### Student Entity Fields

| Field | Data Type | Description |
|---|---|---|
| studentId | Long | Unique student ID |
| studentName | String | Student name |
| studentEmail | String | Student email address |
| studentMajor | String | Student major |
| studentGpa | BigDecimal | Student GPA |

---

## Development Commands

### Frontend

```bash
# Start development server
npm run dev

# Create production build
npm run build

# Run code quality checks
npm run lint

# Preview production build
npm run preview
```

### Backend

```bash
# Clean and compile
./mvnw clean compile

# Run application
./mvnw spring-boot:run

# Package application
./mvnw package
```

On Windows, use `.\mvnw.cmd` instead of `./mvnw`.

---

## Future Improvements

- User authentication and authorization.
- Role-based access control.
- Advanced student analytics and reporting.
- Deployment to a cloud platform.

---

## Author

Developed as a full-stack development project using React, Spring Boot, and MySQL.

