// const express = require("express");
// const cors = require("cors");

// const employeeRoutes = require("./routes/employeeRoutes");

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Routes
// app.use("/api", employeeRoutes);

// // Server start
// const PORT = 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

const express = require("express");
const cors = require("cors");

const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.send("Backend Working");
});

// API routes
app.use("/api", employeeRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});