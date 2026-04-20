# REST API with Express and Mongoose

## Project Overview
This project is a simple REST API built with **Node.js**, **Express**, and **Mongoose**.  
It connects to a MongoDB database and performs basic CRUD operations on a `User` resource.

The API allows you to:

- Get all users
- Add a new user
- Update a user by ID
- Delete a user by ID

This project was created as part of a checkpoint task focused on learning how to manipulate a MongoDB database using Mongoose.

---

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas / Local MongoDB
- Mongoose
- dotenv

---

## Project Structure

```bash
project-folder/
│
├── config/
│   └── .env
│
├── models/
│   └── User.js
│
├── server.js
├── package.json
└── README.md
Installation and Setup
1. Clone the repository
git clone <your-repository-link>
cd <your-project-folder>
2. Initialize dependencies
npm install
3. Configure environment variables

Create a .env file inside the config folder and add:

PORT=3000
MONGO_URI=your_mongodb_connection_string

Replace your_mongodb_connection_string with your real MongoDB connection string.

4. Start the server
npm start

If everything is set up correctly, you should see:

Server is running on port 3000
MongoDB connected successfully
API Endpoints
1. Get all users

Method: GET
Route: /users

Example:

GET http://localhost:3000/users
2. Add a new user

Method: POST
Route: /users

Example body:

{
  "name": "Ezekiel Folarin",
  "email": "john@example.com",
  "age": 25
}
3. Update a user by ID

Method: PUT
Route: /users/:id

Example:

PUT http://localhost:3000/users/USER_ID

Example body:

{
  "name": "Ezekiel Updated",
  "age": 25
}
4. Delete a user by ID

Method: DELETE
Route: /users/:id

Example:

DELETE http://localhost:3000/users/USER_ID
User Model

The User schema contains the following fields:

name - String, required
email - String, required, unique
age - Number, required
Features
Express server setup
MongoDB connection using Mongoose
Environment variable configuration with dotenv
CRUD operations for users
Clean project structure
Error handling with proper status codes
Testing

The API can be tested with tools such as:

Postman
Thunder Client
Browser for GET requests
Author

EZEKIEL FOLARIN

License

This project is for learning purposes.