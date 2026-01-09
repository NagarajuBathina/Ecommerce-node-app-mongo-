import express from "express";
import cors from "cors";
import { PORT } from "./utils/keys";
import connectToDb from "./config/db";

import auth from "./middleware/auth";
import authRoute from "./routes/auth";
import adminRoute from "./routes/admin";
import productRoute from "./routes/produts";
import userRoute from "./routes/user";

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "*",
  })
);

app.use(authRoute);
app.use(auth);
app.use(adminRoute);
app.use(productRoute);
app.use(userRoute);

async function startSerer() {
  try {
    await connectToDb();
    app.listen(PORT, () => console.log(`Server running on port ${PORT} 🚀`));
  } catch (err) {
    console.error("Server failed to start due to DB connection error", err);
    process.exit(1);
  }
}

startSerer();
