import express from "express";

import dashboard from "./src/routes/dashboard.js";
import user from "./src/routes/user.js";

const app = express();
const PORT = 3000;

// middleware
app.use(express.json());

// routes
app.use("/", dashboard);
app.use("/user", user);

// run server
app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
