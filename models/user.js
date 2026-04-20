// Import mongoose
const mongoose = require("mongoose");

// Create the schema for the User collection
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // name is required
    },
    email: {
      type: String,
      required: true, // email is required
      unique: true,   // no two users should have the same email
    },
    age: {
      type: Number,
      required: true, // age is required
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

// Export the model so it can be used in server.js
module.exports = mongoose.model("User", userSchema);