// 1️⃣ dotenv load
const dotenv = require("dotenv");
dotenv.config();

// 2️⃣ Libraries
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// 3️⃣ Express app
const app = express();

// 4️⃣ Middleware
app.use(cors());
app.use(express.json());

// 5️⃣ MongoDB connect (Mongoose 7+ style)
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected ✅"))
.catch((err) => console.log("MongoDB connection error:", err));

// 6️⃣ Test route
app.get("/", (req, res) => {
  res.send("Hello from Backend!");
});

const contactRoutes = require("./routes/contacts");
app.use("/api/contacts", contactRoutes);


// 7️⃣ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
