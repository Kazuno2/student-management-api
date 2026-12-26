# Student Management REST API

A RESTful API developed using **Node.js and Express.js** to manage student records through standard HTTP methods. The application supports creating, retrieving, updating, and deleting student information, with input validation and structured JSON responses.

## Project Overview

The Student Management REST API provides an interface for managing student records programmatically. It demonstrates fundamental REST API development concepts, including resource-based routing, HTTP methods, request handling, input validation, and appropriate HTTP status codes.

Each student record contains:

- **ID:** Unique identifier assigned to each student.
- **Name:** Student's full name.
- **Age:** Student's age.
- **Course:** Student's academic program.
- **Email:** Student's email address.

## Technologies Used

- Node.js
- Express.js 5
- JavaScript
- JSON
- Nodemon
- Git and GitHub

## Features

- Retrieve all registered students.
- Retrieve individual student records using their IDs.
- Create new student records.
- Update existing student information.
- Delete student records.
- Validate required fields and input data.
- Prevent duplicate email addresses.
- Handle invalid requests and nonexistent resources.
- Return structured JSON responses with appropriate HTTP status codes.
- Centralized error handling.

## Project Setup

### Prerequisites

Ensure the following are installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Kazuno2/student-management-api.git
   ```

2. Navigate to the project directory:

   ```bash
   cd student-management-api
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

### Running the Application

Start the server:

```bash
npm start
```

For development, use Nodemon to automatically restart the server when changes are detected:

```bash
npm run dev
```

The API runs at:

```text
http://localhost:3000
```

To verify that the server is running, access:

```text
GET http://localhost:3000/
```

## API Documentation

The API uses `/api/students` as its primary resource.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check server availability |
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| POST | `/api/students` | Create a new student |
| PUT | `/api/students/:id` | Update an existing student |
| DELETE | `/api/students/:id` | Delete a student |

### Creating a Student

**Endpoint:**

```http
POST /api/students
```

**Request body:**

```json
{
  "name": "Mika Johnson",
  "age": 23,
  "course": "Software Engineering",
  "email": "mika@example.com"
}
```

**Successful response — 201 Created:**

```json
{
  "message": "Student created successfully.",
  "data": {
    "id": 3,
    "name": "Mika Johnson",
    "age": 23,
    "course": "Software Engineering",
    "email": "mika@example.com"
  }
}
```

### Updating a Student

**Endpoint:**

```http
PUT /api/students/2
```

**Request body:**

```json
{
  "name": "Sara Ahmed",
  "age": 23,
  "course": "Software Engineering",
  "email": "sara@example.com"
}
```

The API updates the existing record and returns the updated student information. All student fields must be provided.

### Deleting a Student

**Endpoint:**

```http
DELETE /api/students/2
```

The API removes the specified student and returns the deleted record in its response.

## Validation and Error Handling

The application validates incoming data before creating or updating student records.

- All student fields are required.
- Names, courses, and emails cannot contain only whitespace.
- Age must be a positive whole number.
- Email addresses must follow a basic valid email format.
- Duplicate email addresses are not allowed, regardless of capitalization.
- Student IDs must be positive integers.

### HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Request completed successfully |
| 201 | Student created successfully |
| 400 | Invalid request or input data |
| 404 | Requested student or route not found |
| 409 | Conflict, such as a duplicate email |
| 500 | Internal server error |

## Testing

The API was tested using PowerShell's `Invoke-RestMethod` to send HTTP requests and inspect responses.

Testing covered:

- Retrieving all students and individual records.
- Creating new student records.
- Updating and deleting existing records.
- Handling invalid IDs and missing students.
- Validating incomplete and incorrect input.
- Preventing duplicate email addresses.
- Handling requests to undefined routes.
- Verifying centralized error handling.

## Data Storage

The current implementation uses an in-memory JavaScript array to store student records. Therefore, changes made during execution are temporary and are reset when the server restarts.

Persistent database storage is outside the scope of the current implementation.

## Author

**Rezan Shemsedin**

Software Engineering Student

GitHub: [Kazuno2](https://github.com/Kazuno2)

## License

This project was developed for educational purposes as part of a Node.js and Express.js development assignment.