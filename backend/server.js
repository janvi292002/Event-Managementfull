// server.js

const express = require("express");
const dotenv = require("dotenv");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");

const rateLimiter = require("./middlewares/rateLimiter");
const { errorHandler, notFound } = require("./middlewares/errorMiddleware");

const connectDB = require("./config/db");
const eventRoutes = require("./routes/eventRoutes");
const organizationRoutes = require("./routes/organizationRoutes");
const userRoutes = require("./routes/userRoutes");
const sectionRoutes = require("./routes/sectionRoutes");
const studentRoutes = require("./routes/studentRoutes");
const volunteerRoutes = require("./routes/volunteerRoutes");
const authRoutes = require("./routes/authRoutes");

// Load environment variables from .env
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Expressg
const app = express();

// Middleware
app.use(express.json());
app.use(helmet());
app.use(cors({ origin: "*", credentials: true }));
app.use(rateLimiter);
app.use(morgan("combined"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/organizations", organizationRoutes);
app.use("/api/users", userRoutes);
app.use("/api/sections", sectionRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/volunteers", volunteerRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
