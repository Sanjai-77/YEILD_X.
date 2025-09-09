const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB Atlas
mongoose.connect("mongodb+srv://Sanjai:Sanjai181218@users.w1idkek.mongodb.net/YEILD_X?retryWrites=true&w=majority")
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch(err => console.error("❌ Error connecting:", err));

// User Schema
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  username: String,
  password: String,
  land: {
    location: String,
    area: Number
  }
});

const User = mongoose.model("User", UserSchema);

// Signup route
app.post("/signup", async (req, res) => {
  try {
    const { name, email, phone, username, password } = req.body;
    const existingUser = await User.findOne({ username });
    if (existingUser) return res.status(400).send("Username already exists");

    const newUser = new User({ name, email, phone, username, password });
    await newUser.save();
    res.json({ message: "User registered successfully!", username });
  } catch (err) {
    res.status(500).send("Error during signup");
  }
});

// Land details route
app.post("/land", async (req, res) => {
  try {
    const { username, location, area } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(404).send("User not found");

    user.land = { location, area };
    await user.save();

    res.send("Land details saved successfully!");
  } catch (err) {
    res.status(500).send("Error saving land details");
  }
});

// Login route
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username, password });
    if (user) {
      res.send("Login successful!");
    } else {
      res.status(401).send("Invalid credentials");
    }
  } catch (err) {
    res.status(500).send("Error during login");
  }
});

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
