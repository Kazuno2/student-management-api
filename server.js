
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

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

// Validate student information
function validateStudentData(data) {
    const { name, age, course, email } = data || {};

    if (
        typeof name !== "string" || !name.trim() ||
        typeof course !== "string" || !course.trim() ||
        typeof email !== "string" || !email.trim() ||
        age === undefined || age === null
    ) {
        return "All fields (name, age, course, and email) are required.";
    }

    if (!Number.isInteger(age) || age <= 0) {
        return "Age must be a positive whole number.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
        return "Please provide a valid email address.";
    }

    return null;
}

// Check whether an email is already registered
function emailExists(email, excludedStudentId = null) {
    return students.some(
        student =>
            student.id !== excludedStudentId &&
            student.email.toLowerCase() === email.trim().toLowerCase()
    );
}

// Generate the next available student ID
function generateStudentId() {
    return students.length > 0
        ? Math.max(...students.map(student => student.id)) + 1
        : 1;
}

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
        message: "Students retrieved successfully.",
        total: students.length,
        data: students
    });
});

// GET: Retrieve a student by ID
app.get("/api/students/:id", (req, res) => {
    const studentId = Number(req.params.id);

    if (!Number.isInteger(studentId) || studentId <= 0) {
        return res.status(400).json({
            message: "Please provide a valid student ID."
        });
    }

    const student = students.find(
        student => student.id === studentId
    );

    if (!student) {
        return res.status(404).json({
            message: `Student with ID ${studentId} was not found.`
        });
    }

    res.status(200).json({
        message: "Student retrieved successfully.",
        data: student
    });
});

// POST: Create a new student
app.post("/api/students", (req, res) => {
    const { name, age, course, email } = req.body || {};

    const validationError = validateStudentData(req.body);

    if (validationError) {
        return res.status(400).json({
            message: validationError
        });
    }

    if (emailExists(email)) {
        return res.status(409).json({
            message: "A student with this email already exists."
        });
    }

    const newStudent = {
        id: generateStudentId(),
        name: name.trim(),
        age,
        course: course.trim(),
        email: email.trim().toLowerCase()
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student created successfully.",
        data: newStudent
    });
});

// PUT: Update an existing student
app.put("/api/students/:id", (req, res) => {
    const studentId = Number(req.params.id);

    if (!Number.isInteger(studentId) || studentId <= 0) {
        return res.status(400).json({
            message: "Please provide a valid student ID."
        });
    }

    const student = students.find(
        student => student.id === studentId
    );

    if (!student) {
        return res.status(404).json({
            message: `Student with ID ${studentId} was not found.`
        });
    }

    const { name, age, course, email } = req.body || {};

    const validationError = validateStudentData(req.body);

    if (validationError) {
        return res.status(400).json({
            message: validationError
        });
    }

    if (emailExists(email, studentId)) {
        return res.status(409).json({
            message: "Another student is already using this email."
        });
    }

    student.name = name.trim();
    student.age = age;
    student.course = course.trim();
    student.email = email.trim().toLowerCase();

    res.status(200).json({
        message: "Student updated successfully.",
        data: student
    });
});

// DELETE: Remove a student
app.delete("/api/students/:id", (req, res) => {
    const studentId = Number(req.params.id);

    if (!Number.isInteger(studentId) || studentId <= 0) {
        return res.status(400).json({
            message: "Please provide a valid student ID."
        });
    }

    const studentIndex = students.findIndex(
        student => student.id === studentId
    );

    if (studentIndex === -1) {
        return res.status(404).json({
            message: `Student with ID ${studentId} was not found.`
        });
    }

    const deletedStudent = students.splice(studentIndex, 1)[0];

    res.status(200).json({
        message: "Student deleted successfully.",
        data: deletedStudent
    });
});

// Handle requests to routes that do not exist
app.use((req, res) => {
    res.status(404).json({
        message: `Route ${req.originalUrl} not found.`
    });
});

// Centralized error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        message: "Something went wrong on the server."
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
