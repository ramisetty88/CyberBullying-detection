const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const axios = require("axios");
const bcrypt = require("bcrypt");

const app = express();
app.use(cors());
app.use(express.json());

// ------------------ MongoDB ------------------
mongoose.connect("mongodb://127.0.0.1:27017/cyberbullying")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

// ------------------ Schemas ------------------
const UserSchema = new mongoose.Schema({
  studentName: String,
  studentEmail: { type: String, unique: true },
  parentEmail: String,
  password: String,
  createdAt: { type: Date, default: Date.now },
});
const User = mongoose.model("User", UserSchema);

const MessageSchema = new mongoose.Schema({
  studentName: String,
  parentEmail: String,
  text: String,
  prediction: String,
  risk: Number,
  createdAt: { type: Date, default: Date.now },
});
const Message = mongoose.model("Message", MessageSchema);

// ------------------ Routes ------------------

// Register
app.post("/register", async (req, res) => {
  try {
    const { studentName, studentEmail, parentEmail, password } = req.body;
    if (!studentName || !studentEmail || !parentEmail || !password)
      return res.json({ success: false, message: "All fields required" });

    const existingUser = await User.findOne({ studentEmail });
    if (existingUser) return res.json({ success: false, message: "User exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ studentName, studentEmail, parentEmail, password: hashedPassword });
    await newUser.save();
    res.json({ success: true, message: "Registration successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ studentEmail: email });
    if (!user) return res.json({ success: false, message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.json({ success: false, message: "Incorrect password" });

    res.json({
      success: true,
      studentName: user.studentName,
      parentEmail: user.parentEmail,
      studentEmail: user.studentEmail,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Analyze message
app.post("/analyze", async (req, res) => {
  try {
    const { text, studentName, parentEmail } = req.body;

    const mlResponse = await axios.post("http://127.0.0.1:5000/predict", { text });
    const result = mlResponse.data;

    if (result.prediction === "Cyberbullying") {
      const msg = new Message({
        studentName,
        parentEmail,
        text,
        prediction: result.prediction,
        risk: result.risk,
      });
      await msg.save();
    }

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Analysis failed" });
  }
});

// Get alerts for parent
app.get("/alerts", async (req, res) => {
  try {
    const { parentEmail } = req.query;
    if (!parentEmail) return res.json([]);

    const alerts = await Message.find({ parentEmail, prediction: "Cyberbullying" }).sort({ createdAt: -1 });
    res.json(alerts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch alerts" });
  }
});

// ------------------ Start server ------------------
const PORT = 5001;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));