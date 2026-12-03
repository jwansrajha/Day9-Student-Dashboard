# 🎓 Day 9 – Student Dashboard

A simple full-stack Student Dashboard project developed as part of my internship training at Asal.

## 📌 Project Overview

This project displays student information stored in a PostgreSQL database using an Angular frontend and a Spring Boot backend.

The dashboard shows the student's name and includes a button to show or hide their grade.

## 🛠️ Technologies Used

- **Frontend:** Angular, TypeScript, HTML, CSS
- **Backend:** Java, Spring Boot, REST API
- **Database:** PostgreSQL
- **Tools:** VS Code, pgAdmin 4, Maven, GitHub

## ✨ Features

- Display student information on a dashboard.
- Retrieve student data from PostgreSQL through a Spring Boot REST API.
- Show or hide the student's grade using an Angular button.
- Connect the frontend, backend, and database.

## 📂 Project Structure

```text
Day9-Student-Dashboard/
├── student-frontend/    # Angular application
└── student-backend/     # Spring Boot application
```

## 🔗 API Endpoint

**GET** `/api/database`

Example response:

```json
{
  "name": "Jwan",
  "grade": 90
}
```

## ▶️ How to Run

### 1. Database

Start PostgreSQL and create a database named `student_db`.

Create a `students` table:

```sql
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    grade INTEGER
);

INSERT INTO students (name, grade)
VALUES ('Jwan', 90);
```

### 2. Backend

Configure the PostgreSQL connection in `student-backend/src/main/resources/application.properties`.

Start the Spring Boot application:

```bash
cd student-backend
./mvnw spring-boot:run
```

Backend runs at `http://localhost:8082`.

### 3. Frontend

```bash
cd student-frontend
npm install
npm start
```

Open `http://localhost:4207` in your browser.

## 🎯 Learning Outcomes

Through this project, I practiced:

- Building a simple Angular user interface.
- Creating REST APIs with Spring Boot.
- Working with PostgreSQL databases.
- Fetching backend data using Angular HttpClient.
- Connecting the frontend, backend, and database.

---

**Internship Training – Day 9 | Asal**

### Local ports

Angular: http://localhost:4207 · Spring Boot: http://localhost:8082.
Start Angular with `npm start` in `student-frontend`.
