import express from "express";
import dashboard from "./src/routes/dashboard.js";

const app = express();
const PORT = 3000;

// middleware
// app.use(express.json());

// routes
app.use("/", dashboard);

// run server
app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
