import { log } from "console";
import dotenv from "dotenv";
import connectDb from "./config/dataBase.js";
import app from "./server.js";
dotenv.config();
connectDb();
const port = process.env.PORT;

app.listen(port, () => {
  log(`Server runnning on port ${port}`);
});
