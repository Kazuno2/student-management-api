
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware: allows our server to receive JSON data
app.use(express.json());

// Temporary student storage
const students = [
    {
        id: 1,
        name: "Rezan Shemsedin",
        age: 21,
        course: "Software Engineering",
        email: "rezan@example.com"
    },
    {
        id: 2,
        name: "Sara Ahmed",
        age: 22,
        course: "Computer Science",
        email: "sara@example.com"
    }
];

// Welcome route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to the Student Management API!",
        status: "Server is running successfully"
    });
});

// GET: Retrieve all students
app.get("/api/students", (req, res) => {
    res.status(200).json({
        message: "Students retrieved successfully",
        total: students.length,
        data: students
    });
});

// POST: Create a new student
app.post("/api/students", (req, res) => {
    const { name, age, course, email } = req.body;

    // Validate required fields
    if (!name || !age || !course || !email) {
        return res.status(400).json({
            message: "Please provide name, age, course, and email."
        });
    }

    // Validate age
    if (typeof age !== "number" || age <= 0) {
        return res.status(400).json({
            message: "Age must be a positive number."
        });
    }

    // Generate a new unique ID
    const newId = students.length > 0
        ? Math.max(...students.map(student => student.id)) + 1
        : 1;

    // Create the new student
    const newStudent = {
        id: newId,
        name,
        age,
        course,
        email
    };

    // Add student to the array
    students.push(newStudent);

    // Send success response
    res.status(201).json({
        message: "Student created successfully!",
        data: newStudent
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
