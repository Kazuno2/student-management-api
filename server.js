
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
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

// GET: Retrieve a student by ID
app.get("/api/students/:id", (req, res) => {
    const studentId = Number(req.params.id);

    // Validate the ID
    if (!Number.isInteger(studentId) || studentId <= 0) {
        return res.status(400).json({
            message: "Please provide a valid student ID."
        });
    }

    // Find the student
    const student = students.find(student => student.id === studentId);

    // Check whether the student exists
    if (!student) {
        return res.status(404).json({
            message: `Student with ID ${studentId} was not found.`
        });
    }

    // Return the student
    res.status(200).json({
        message: "Student retrieved successfully",
        data: student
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

    // Generate a unique ID
    const newId = students.length > 0
        ? Math.max(...students.map(student => student.id)) + 1
        : 1;

    // Create student
    const newStudent = {
        id: newId,
        name,
        age,
        course,
        email
    };

    // Add student
    students.push(newStudent);

    res.status(201).json({
        message: "Student created successfully!",
        data: newStudent
    });
});


// PUT: Update an existing student
app.put("/api/students/:id", (req, res) => {
    const studentId = Number(req.params.id);

    // Validate the ID
    if (!Number.isInteger(studentId) || studentId <= 0) {
        return res.status(400).json({
            message: "Please provide a valid student ID."
        });
    }

    // Find the student
    const student = students.find(student => student.id === studentId);

    // Check whether the student exists
    if (!student) {
        return res.status(404).json({
            message: `Student with ID ${studentId} was not found.`
        });
    }

    // Get updated information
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

    // Update the existing student
    student.name = name;
    student.age = age;
    student.course = course;
    student.email = email;

    // Return updated student
    res.status(200).json({
        message: "Student updated successfully!",
        data: student
    });
});


// DELETE: Remove a student
app.delete("/api/students/:id", (req, res) => {
    const studentId = Number(req.params.id);

    // Validate the ID
    if (!Number.isInteger(studentId) || studentId <= 0) {
        return res.status(400).json({
            message: "Please provide a valid student ID."
        });
    }

    // Find the student's index
    const studentIndex = students.findIndex(
        student => student.id === studentId
    );

    // Check whether the student exists
    if (studentIndex === -1) {
        return res.status(404).json({
            message: `Student with ID ${studentId} was not found.`
        });
    }

    // Remove the student and keep the deleted record
    const deletedStudent = students.splice(studentIndex, 1)[0];

    // Return success response
    res.status(200).json({
        message: "Student deleted successfully!",
        data: deletedStudent
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
